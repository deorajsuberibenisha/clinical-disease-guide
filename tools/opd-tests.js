/* OPD tests. Run with: python -I tools/opd-run-tests.py (headless Edge/Chrome, no Node needed). */
const TESTS = [];
function test(name, fn) { TESTS.push([name, fn]); }
function eq(actual, expected) {
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  if (a !== e) throw new Error(`expected ${e}, got ${a}`);
}
function ok(cond, msg) { if (!cond) throw new Error(msg || "expected a true value"); }
function memStore(initial) {
  const m = new Map(Object.entries(initial || {}));
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
    removeItem: k => { m.delete(k); }
  };
}

/* ---------- Task 1: registry ---------- */
test("registry add merges entries", () => { const r = OPD.newRegistry(); r.add("exam", { skin: { label: "Skin", order: 30 } }); eq(r.exam.skin.label, "Skin"); });
test("registry rejects duplicate ids", () => { const r = OPD.newRegistry(); r.add("exam", { skin: {} }); let e = ""; try { r.add("exam", { skin: {} }); } catch (x) { e = x.message; } eq(e, "OPD_DATA: duplicate exam/skin"); });
test("registry rejects unknown category", () => { const r = OPD.newRegistry(); let e = ""; try { r.add("drugs", {}); } catch (x) { e = x.message; } eq(e, "OPD_DATA: unknown category drugs"); });
test("global registry exists", () => ok(window.OPD_DATA && typeof OPD_DATA.add === "function"));

/* ---------- Task 2: facility levels and availability ---------- */
const F = (k, i) => OPD.findFormulation(window.FORMULARY, k, i);
test("THC uses PHC medicines", () => eq(OPD.medLevel("THC"), "PHC"));
test("DH size maps to HSS column", () => { eq(OPD.testLevel("DH", "20"), "H2"); eq(OPD.testLevel("DH", "40-60"), "H1"); eq(OPD.testLevel("DH"), "H3"); eq(OPD.testLevel("THC"), "THC"); });
test("formulation match is exact", () => { ok(F("DOXYCYCLINE", "Doxycycline 100mg capsule")); eq(F("DOXYCYCLINE", "Doxycycline 100 mg capsule"), null); });
test("doxycycline capsule stocked at PHC", () => eq(OPD.drugAvailability(F("DOXYCYCLINE", "Doxycycline 100mg capsule").f, "PHC"), { here: true, from: "PHC" }));
test("IV doxycycline not at DH", () => eq(OPD.drugAvailability(F("DOXYCYCLINE", "Doxycycline 100mg injection IV").f, "DH"), { here: false, from: "RRH" }));
test("cefixime not at THC", () => eq(OPD.drugAvailability(F("CEFIXIME", "Cefixime 200mg tablet").f, "THC"), { here: false, from: "RRH" }));
test("IV azithromycin at DH", () => eq(OPD.drugAvailability(F("AZITHROMYCIN", "Azithromycin 500 mg injection IV").f, "DH").here, true));
const scrubLv = { levels: { PHC: false, THC: false, H3: false, H2: true, H1: true, RRH: true, NRH: true } };
const cultLv = { levels: { PHC: false, THC: false, H3: false, H2: false, H1: "selected", RRH: true, NRH: true } };
test("test not at PHC says where", () => eq(OPD.testAvailability(scrubLv, "PHC"), { status: "no", from: "H2" }));
test("test done at 20-bed DH", () => eq(OPD.testAvailability(scrubLv, "DH", "20").status, "yes"));
test("selected hospitals only", () => eq(OPD.testAvailability(cultLv, "DH", "40-60"), { status: "selected", from: "H1" }));
test("unlisted test is unknown", () => eq(OPD.testAvailability({ levels: null }, "NRH"), { status: "unknown", from: null }));
test("level labels", () => { eq(OPD.levelLabel("H2"), "20-bed hospital"); eq(OPD.levelLabel("H1"), "40–60 bed hospital"); eq(OPD.levelLabel("RRH"), "RRH"); });

/* ---------- runner ---------- */
addEventListener("DOMContentLoaded", async () => {
  let passed = 0;
  const fails = [];
  for (const [name, fn] of TESTS) {
    try { await fn(); passed++; } catch (e) { fails.push(`FAIL ${name}: ${(e && e.message) || e}`); }
  }
  document.getElementById("opd-results").textContent = [`OPD-TESTS passed=${passed} failed=${fails.length}`, ...fails].join("\n");
});
