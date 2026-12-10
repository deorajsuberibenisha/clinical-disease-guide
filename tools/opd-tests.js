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

/* ---------- runner ---------- */
addEventListener("DOMContentLoaded", async () => {
  let passed = 0;
  const fails = [];
  for (const [name, fn] of TESTS) {
    try { await fn(); passed++; } catch (e) { fails.push(`FAIL ${name}: ${(e && e.message) || e}`); }
  }
  document.getElementById("opd-results").textContent = [`OPD-TESTS passed=${passed} failed=${fails.length}`, ...fails].join("\n");
});
