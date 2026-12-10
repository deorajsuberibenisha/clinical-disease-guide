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

/* ---------- Task 3: patient, saved consult, history note ---------- */
const man = { ageY: 42, ageM: 504, sex: "m", wt: 62 }, woman = { ageY: 28, ageM: 336, sex: "f", wt: 55 };
const C = o => Object.assign(OPD.emptyConsult(), o);
test("history note omits empty fields", () => eq(OPD.buildHistoryNote(C({ cc: [{ c: "Fever", d: "5 days" }], hpi: " Fever 5 days, chills ", allergy: "  " }), man), "42 y M, 62 kg\nC/O: Fever × 5 days.\nHPI: Fever 5 days, chills"));
test("complaints joined, duration optional", () => ok(OPD.buildHistoryNote(C({ cc: [{ c: "Headache", d: "" }, { c: "Fever", d: "3 days" }] }), man).includes("C/O: Headache; Fever × 3 days.")));
test("blank complaint rows dropped", () => eq(OPD.buildHistoryNote(C({ cc: [{ c: " ", d: "2 days" }] }), man), "42 y M, 62 kg"));
test("no patient, no summary line", () => eq(OPD.buildHistoryNote(C({ hpi: "x" }), null), "HPI: x"));
test("pregnant appended", () => eq(OPD.patientLine(woman, C({ pregnant: true })), "28 y F, 55 kg, pregnant"));
test("infant age in months", () => eq(OPD.patientLine({ ageY: 1, ageM: 18, sex: "m", wt: 10 }, C({})), "18 mo M, 10 kg"));
test("obstetric history hidden for men", () => ok(!OPD.buildHistoryNote(C({ obs: "G2P1" }), man).includes("Obs")));
test("obstetric history shown for women", () => ok(OPD.buildHistoryNote(C({ obs: "G2P1" }), woman).includes("Menstrual/Obs Hx: G2P1")));
test("pregnancy toggles", () => { ok(OPD.showPregnancyToggles(woman)); ok(!OPD.showPregnancyToggles({ ageY: 60, ageM: 720, sex: "f" })); ok(!OPD.showPregnancyToggles(man)); ok(OPD.showPregnancyToggles({ sex: "f", ageY: null, ageM: null })); });
test("child boundary", () => { ok(OPD.isChild({ ageM: 155 })); ok(!OPD.isChild({ ageM: 156 })); ok(!OPD.isChild({ ageM: null })); });
test("consult kept under 12 h, cleared after", () => { const s = memStore(); OPD.saveConsult(s, C({ hpi: "x" }), 0); eq(OPD.loadConsult(s, 43199999).hpi, "x"); eq(OPD.loadConsult(s, 43200001).hpi, ""); eq(s.getItem("cdg-opd-consult"), null); });
test("corrupt consult gives empty", () => eq(OPD.loadConsult(memStore({ "cdg-opd-consult": "{bad" }), 0).hpi, ""));
test("readPatient coerces and computes CrCl", () => { const p = OPD.readPatient(memStore({ "cdg-patient": JSON.stringify({ ay: "42", wt: "62", sex: "m", cr: "76", cru: "umol" }) })); eq(p.wt, 62); ok(Math.abs(p.crcl - 98.2) < 0.05, "crcl " + p.crcl); });
test("readPatient measured CrCl wins", () => eq(OPD.readPatient(memStore({ "cdg-patient": JSON.stringify({ ay: 42, wt: 62, sex: "m", cr: 76, crclM: 40 }) })).crcl, 40));
test("readPatient with nothing stored", () => eq(OPD.readPatient(memStore()), null));
test("facility defaults and falls back", () => { eq(OPD.loadFacility(memStore()), { fac: "PHC", size: null }); eq(OPD.loadFacility(memStore({ "cdg-opd-facility": JSON.stringify({ fac: "BHU", size: "15" }) })), { fac: "PHC", size: null }); });
test("facility round trip", () => { const s = memStore(); OPD.saveFacility(s, { fac: "DH", size: "20" }); eq(OPD.loadFacility(s), { fac: "DH", size: "20" }); });

/* ---------- Task 4: matcher, clues, alerts ---------- */
const PRES = { fever: { title: "Fever", synonyms: ["pyrexia", "febrile", "temperature"], alsoCovers: ["body ache", "chills"] } };
test("exact complaint", () => eq(OPD.matchComplaint("Fever", PRES), { status: "match", id: "fever", title: "Fever" }));
test("phrase in a sentence", () => eq(OPD.matchComplaint("high fever since Monday", PRES).status, "match"));
test("one typo in a long word", () => { eq(OPD.matchComplaint("pyrexai", PRES).status, "match"); eq(OPD.matchComplaint("feverr", PRES).status, "match"); eq(OPD.matchComplaint("fver", PRES).status, "none"); });
test("covered complaint", () => eq(OPD.matchComplaint("body ache", PRES), { status: "covered", id: "fever", title: "Fever" }));
test("no partial-word match", () => eq(OPD.matchComplaint("feverfew tea", PRES).status, "none"));
test("unknown complaint", () => eq(OPD.matchComplaint("itchy ear", PRES), { status: "none" }));
test("empty complaint", () => eq(OPD.matchComplaint("  ", PRES), { status: "none" }));
test("clue yes", () => eq(OPD.clueState("Fever with rash on arms", ["rash"]), "yes"));
test("clue negated", () => { eq(OPD.clueState("No rash", ["rash"]), "no"); eq(OPD.clueState("fever, no cough or rash", ["rash"]), "no"); eq(OPD.clueState("has not had any rash", ["rash"]), "no"); });
test("negation stops at clause", () => { eq(OPD.clueState("No cough. Rash on arms", ["rash"]), "yes"); eq(OPD.clueState("denies rash but has itch", ["itch"]), "yes"); });
test("positive wins", () => eq(OPD.clueState("rash yesterday, no rash today", ["rash"]), "yes"));
test("plural keyword", () => eq(OPD.clueState("rashes on legs", ["rash"]), "yes"));
test("not mentioned", () => eq(OPD.clueState("fever 5 days", ["rash"]), null));
test("multi-word keyword", () => eq(OPD.clueState("does field work daily", ["paddy", "field work"]), "yes"));
test("negator far away does not count", () => eq(OPD.clueState("no cough for many days with rash", ["rash"]), "yes"));
test("long pasted history stays fast", () => { const t = "fever with chills, no rash. ".repeat(750); const s = performance.now(); OPD.clueState(t, ["rash", "eschar", "jaundice"]); ok(performance.now() - s < 50, "took too long"); });
const ALERTS = { "metformin-sickday": { words: ["metformin"], fields: ["pmh", "drug"], text: "Sick-day rule", sources: ["x"] } };
test("context alert fires", () => eq(OPD.contextAlerts(Object.assign(OPD.emptyConsult(), { drug: "Metformin 500 mg BD" }), ALERTS).map(a => a.id), ["metformin-sickday"]));
test("negated alert does not fire", () => eq(OPD.contextAlerts(Object.assign(OPD.emptyConsult(), { pmh: "not on metformin" }), ALERTS), []));

/* ---------- Task 5: approach assembly and notes ---------- */
function fx() {
  const r = OPD.newRegistry();
  r.add("exam", { skin: { label: "Skin", order: 30, normal: "No rash" }, neck: { label: "Neck", order: 20, normal: "Supple" }, general: { label: "General", order: 10, normal: "Well" } });
  r.add("ddx", { scrub: { name: "Scrub typhus", exam: ["skin"] }, dengue: { name: "Dengue", exam: ["skin"] }, mening: { name: "Meningitis", exam: ["neck"] }, migraine: { name: "Migraine", exam: [] } });
  r.add("presentations", {
    fever: { title: "Fever", redFlags: [{ id: "neck-stiff", text: "Neck stiffness" }], ddx: [{ id: "scrub", tag: "Most likely" }, { id: "dengue" }, { id: "mening" }], extraExam: ["general"] },
    headache: { title: "Headache", redFlags: [{ id: "neck-stiff", text: "Neck stiffness" }], ddx: [{ id: "mening" }, { id: "migraine" }, { id: "ghost" }] }
  });
  return r;
}
test("ddx shared by two complaints comes first", () => eq(OPD.assemble(["fever", "headache"], fx()).ddx.map(d => d.id), ["mening", "scrub", "dengue", "migraine"]));
test("red flags deduped", () => eq(OPD.assemble(["fever", "headache"], fx()).redFlags.length, 1));
test("exam lines sorted with why", () => { const e = OPD.assemble(["fever"], fx()).exam; eq(e.map(x => x.id), ["general", "neck", "skin"]); eq(e[2].why, ["Scrub typhus", "Dengue"]); });
test("unknown ddx reported, not thrown", () => eq(OPD.assemble(["headache"], fx()).missing, ["ddx/ghost"]));
test("no complaints, empty approach", () => eq(OPD.assemble([], fx()), { redFlags: [], ddx: [], exam: [], missing: [] }));
const examLines = () => OPD.assemble(["fever"], fx()).exam;
test("exam note leaves blanks out", () => eq(OPD.buildExamNote({ T: "38.6", P: "104" }, { skin: "Eschar left axilla" }, examLines(), false), "O/E:\nVitals: T 38.6 °C, P 104/min\nSkin: Eschar left axilla"));
test("exam note keeps blanks", () => { const n = OPD.buildExamNote({}, {}, examLines(), true); ok(n.includes("General: ___"), n); ok(n.includes("T ___ °C"), n); });
test("exam note SpO2 label", () => ok(OPD.buildExamNote({ SpO2: "97" }, {}, examLines(), false).includes("SpO₂ 97%")));
test("empty exam gives empty string", () => eq(OPD.buildExamNote({}, {}, examLines(), false), ""));
test("Ix line", () => { eq(OPD.buildIxLine(["cbc", "rdt"], { cbc: { name: "FBC" }, rdt: { name: "Malaria RDT" } }), "Ix: FBC, Malaria RDT"); eq(OPD.buildIxLine([], {}), ""); });
const DL = [{ id: "scrub", name: "Scrub typhus" }, { id: "dengue", name: "Dengue" }, { id: "mening", name: "Meningitis" }];
test("impression line", () => { eq(OPD.buildImpression({ scrub: "working", dengue: "considering", mening: "considering" }, DL), "Imp: Scrub typhus; DDx: Dengue, Meningitis"); eq(OPD.buildImpression({ dengue: "considering" }, DL), "DDx: Dengue"); eq(OPD.buildImpression({}, DL), ""); });
test("full note skips empty parts", () => eq(OPD.buildFullNote(["A", "", "B"]), "A\n\nB"));

/* ---------- runner ---------- */
addEventListener("DOMContentLoaded", async () => {
  let passed = 0;
  const fails = [];
  for (const [name, fn] of TESTS) {
    try { await fn(); passed++; } catch (e) { fails.push(`FAIL ${name}: ${(e && e.message) || e}`); }
  }
  document.getElementById("opd-results").textContent = [`OPD-TESTS passed=${passed} failed=${fails.length}`, ...fails].join("\n");
});
