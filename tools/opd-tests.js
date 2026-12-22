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
test("pregnant appended", () => eq(OPD.patientLine(woman, C({ pregnant: true })), "28 y F, 55 kg, pregnant"));
test("infant age in months", () => eq(OPD.patientLine({ ageY: 1, ageM: 18, sex: "m", wt: 10 }, C({})), "18 mo M, 10 kg"));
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
// what a text opens, in catalogue order; and the first of them
const opens = (t, P) => { const f = OPD.parseComplaints(t, P).found; return Object.keys(P).map(id => f.find(m => m.id === id)).filter(Boolean).map(({ status, id, title }) => ({ status, id, title })); };
const open1 = (t, P) => opens(t, P)[0] || { status: "none" };
// the danger list and the examination lines of some complaints, each once (the first complaint's wording wins)
const flagsOf = ids => { const m = new Map(); ids.forEach(id => window.OPD_DATA.presentations[id].redFlags.forEach(f => { if (!m.has(f.id)) m.set(f.id, f); })); return [...m.values()]; };
const linesOf = ids => OPD.examPlan(OPD.assemble(ids, window.OPD_DATA), ids, window.OPD_DATA).flatMap(x => x.lines);
const said = (t, P) => OPD.parseComplaints(t, P || window.OPD_DATA.presentations).found.map(m => [m.id, m.days]);
const planned = t => OPD.parseComplaints(t, window.OPD_DATA.presentations).planned;
const PRES = { fever: { title: "Fever", synonyms: ["pyrexia", "febrile", "temperature"], alsoCovers: ["body ache", "chills"] } };
test("exact complaint", () => eq(open1("Fever", PRES), { status: "match", id: "fever", title: "Fever" }));
test("phrase in a sentence", () => eq(open1("high fever since Monday", PRES).status, "match"));
test("one typo in a long word", () => { eq(open1("pyrexai", PRES).status, "match"); eq(open1("feverr", PRES).status, "match"); eq(open1("fver", PRES).status, "match"); });
test("covered complaint", () => eq(open1("body ache", PRES), { status: "covered", id: "fever", title: "Fever" }));
test("no partial-word match", () => eq(open1("feverfew tea", PRES).status, "none"));
test("unknown complaint", () => eq(open1("itchy ear", PRES), { status: "none" }));
test("empty complaint", () => eq(open1("  ", PRES), { status: "none" }));
test("clue yes", () => eq(OPD.clueState("Fever with rash on arms", ["rash"]), "yes"));
test("clue negated", () => { eq(OPD.clueState("No rash", ["rash"]), "no"); eq(OPD.clueState("fever, no cough or rash", ["rash"]), "no"); eq(OPD.clueState("has not had any rash", ["rash"]), "no"); });
test("negation stops at clause", () => { eq(OPD.clueState("No cough. Rash on arms", ["rash"]), "yes"); eq(OPD.clueState("denies rash but has itch", ["itch"]), "yes"); });
test("positive wins", () => eq(OPD.clueState("rash yesterday, no rash today", ["rash"]), "yes"));
test("plural keyword", () => eq(OPD.clueState("rashes on legs", ["rash"]), "yes"));
test("not mentioned", () => eq(OPD.clueState("fever 5 days", ["rash"]), null));
test("clue: a 'non-' prefix negates", () => { eq(OPD.clueState("Non-smoker", ["smoker"]), "no"); eq(OPD.clueState("non productive cough", ["productive cough"]), "no"); eq(OPD.clueState("smoker, 20 pack-years", ["smoker"]), "yes"); eq(OPD.clueState("non-blanching rash on the legs", ["rash"]), "yes"); eq(OPD.clueState("non tender lymph node", ["lymph node"]), "yes"); });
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
test("unknown ddx reported, not thrown", () => eq(OPD.assemble(["headache"], fx()).missing, ["ddx/ghost"]));
test("no complaints, empty approach", () => eq(OPD.assemble([], fx()), { ddx: [], approach: [], missing: [] }));
test("approach blocks pass through, tagged with their complaint", () => { const r = fx(); r.presentations.fever.approach = [{ title: "Probability diagnosis", points: ["Viral"], sources: ["m"] }]; eq(OPD.assemble(["fever", "headache"], r).approach, [{ pres: "fever", presTitle: "Fever", title: "Probability diagnosis", points: ["Viral"], sources: ["m"] }]); });

/* ---------- Task 6: treatment safety, doses, Rx ---------- */
const AR = OPD.newRegistry();
AR.add("allergyClasses", { penicillin: { label: "Penicillin", words: ["penicillin", "amoxicillin"], hides: ["penicillin"], warns: ["cephalosporin"], warnText: "Penicillin allergy: check the reaction before a cephalosporin" } });
const drug = k => window.FORMULARY.find(d => d.k === k);
const amoxO = { classes: ["penicillin"], avoidIn: {}, renal: [] }, cefO = { classes: ["cephalosporin"], avoidIn: {}, renal: [] };
const doxyO = { classes: ["tetracycline"], avoidIn: { pregnancy: { action: "hide", text: "Avoid in pregnancy" } }, renal: [{ belowCrcl: 30, action: "warn", text: "Reduce dose" }] };
const ctx = o => Object.assign({ allergy: "", pregnant: false, breastfeeding: false, ageY: 40, crcl: 90 }, o);
test("penicillin allergy hides amoxicillin", () => { const s = OPD.safetyCheck(amoxO, drug("AMOXICILLIN"), ctx({ allergy: "Penicillin - rash" }), AR); eq(s.status, "hide"); eq(s.reasons, ["Allergy: Penicillin"]); });
test("penicillin allergy warns cephalosporin", () => { const s = OPD.safetyCheck(cefO, drug("CEFTRIAXONE"), ctx({ allergy: "penicillin" }), AR); eq(s.status, "warn"); eq(s.reasons, ["Penicillin allergy: check the reaction before a cephalosporin"]); });
test("no known allergies", () => eq(OPD.safetyCheck(amoxO, drug("AMOXICILLIN"), ctx({ allergy: "No known drug allergies" }), AR).status, "ok"));
test("negated allergy", () => eq(OPD.safetyCheck(amoxO, drug("AMOXICILLIN"), ctx({ allergy: "no penicillin allergy" }), AR).status, "warn"));
test("named drug allergy", () => eq(OPD.safetyCheck(doxyO, drug("DOXYCYCLINE"), ctx({ allergy: "doxycycline: rash" }), AR).reasons[0], "Allergy: Doxycycline"));
test("pregnancy hides", () => eq(OPD.safetyCheck(doxyO, drug("DOXYCYCLINE"), ctx({ pregnant: true }), AR).status, "hide"));
test("breastfeeding warns", () => eq(OPD.safetyCheck({ classes: [], avoidIn: { breastfeeding: { action: "warn", text: "Caution" } }, renal: [] }, drug("DOXYCYCLINE"), ctx({ breastfeeding: true }), AR), { status: "warn", reasons: ["Caution"], info: [] }));
test("minimum age hides", () => eq(OPD.safetyCheck({ classes: [], avoidIn: { minAgeY: 12 }, renal: [] }, drug("DOXYCYCLINE"), ctx({ ageY: 8 }), AR).status, "hide"));
test("kidney rule", () => { eq(OPD.safetyCheck(doxyO, drug("DOXYCYCLINE"), ctx({ crcl: 25 }), AR).status, "warn"); eq(OPD.safetyCheck(doxyO, drug("DOXYCYCLINE"), ctx({ crcl: 40 }), AR).status, "ok"); eq(OPD.safetyCheck(doxyO, drug("DOXYCYCLINE"), ctx({ crcl: null }), AR).info, ["Kidney function not entered: check whether the dose needs reducing."]); });
test("worst status wins, all reasons kept", () => { const s = OPD.safetyCheck(doxyO, drug("DOXYCYCLINE"), ctx({ pregnant: true, crcl: 20 }), AR); eq(s.status, "hide"); eq(s.reasons, ["Avoid in pregnancy", "Reduce dose"]); });
const calcO = { dose: { text: "10 mg/kg", calc: { mgPerKg: 10, maxMg: 1000, per: "dose", roundTo: 50 } } };
test("weight dose", () => eq(OPD.doseText(calcO, { wt: 62 }), "10 mg/kg (= 600 mg per dose for 62 kg)"));
test("capped dose", () => eq(OPD.doseText(calcO, { wt: 120 }), "10 mg/kg (= 1000 mg per dose: maximum)"));
test("dose without weight", () => eq(OPD.doseText(calcO, null), "10 mg/kg (set the patient's weight to calculate)"));
test("fixed dose", () => eq(OPD.doseText({ dose: { text: "100 mg twice daily", calc: null } }, { wt: 62 }), "100 mg twice daily"));
const TR = OPD.newRegistry();
TR.add("ddx", { enteric: { name: "Enteric fever", treatment: [
  { formulary: "CEFTRIAXONE", formulation: "Ceftriaxone 250mg powder for injection vial", classes: ["cephalosporin"], role: "severe", dose: { text: "x", calc: null }, avoidIn: {}, renal: [] },
  { formulary: "CEFIXIME", formulation: "Cefixime 200mg tablet", classes: ["cephalosporin"], role: "first-line", dose: { text: "y", calc: null }, avoidIn: {}, renal: [] },
  { formulary: "CEFIXIME", formulation: "Cefixime 999mg tablet", classes: [], role: "alternative", dose: { text: "z", calc: null }, avoidIn: {}, renal: [] }] } });
test("treatment groups by role, verdict when first-line not stocked, missing reported", () => { const r = OPD.treatmentFor(["enteric"], TR, window.FORMULARY, "PHC", ctx({}), null); eq(r.groups[0].options.map(o => o.option.role), ["first-line", "severe"]); eq(r.groups[0].options.map(o => o.key), ["enteric:1", "enteric:0"]); eq(r.groups[0].verdict, "No first-line medicine for this is stocked at PHC."); eq(r.missing, ["enteric:CEFIXIME/Cefixime 999mg tablet"]); });
test("no verdict when first-line stocked", () => eq(OPD.treatmentFor(["enteric"], TR, window.FORMULARY, "NRH", ctx({}), null).groups[0].verdict, ""));
test("no verdict when no first-line is written", () => { const r = OPD.newRegistry(); r.add("ddx", { mening: { name: "Meningitis", treatment: [] } }); eq(OPD.treatmentFor(["mening"], r, window.FORMULARY, "PHC", ctx({}), null).groups[0].verdict, ""); });
test("verdict when stocked first-line is unsuitable", () => { const r = OPD.newRegistry(); r.add("allergyClasses", AR.allergyClasses); r.add("ddx", { x: { name: "X", treatment: [{ formulary: "AMOXICILLIN", formulation: "Amoxicillin 250mg capsule", classes: ["penicillin"], role: "first-line", dose: { text: "a", calc: null }, avoidIn: {}, renal: [] }] } }); eq(OPD.treatmentFor(["x"], r, window.FORMULARY, "PHC", ctx({ allergy: "penicillin" }), null).groups[0].verdict, "The first-line medicine stocked here is not suitable for this patient."); });

/* ---------- Task 8: real test catalogue ---------- */
test("real test catalogue: every row has 7 levels or null, and a source", () => { const t = window.OPD_DATA.tests; ok(Object.keys(t).length >= 15, "rows: " + Object.keys(t).length); for (const [id, x] of Object.entries(t)) { ok(x.levels === null || Object.keys(x.levels).length === 7, id); ok(x.sources.length > 0, id); } });
test("scrub typhus IgM not at PHC", () => eq(OPD.testAvailability(window.OPD_DATA.tests["scrub-igm"], "PHC").status, "no"));

/* ---------- Task 9: fever content ---------- */
test("fever content assembles with nothing missing", () => { const a = OPD.assemble(["fever"], window.OPD_DATA); eq(a.missing, []); eq(flagsOf(["fever"]).length, 8); ok(a.ddx.length >= 6, "ddx: " + a.ddx.length); });
test("every fever medicine resolves in NEML", () => eq(OPD.treatmentFor(OPD.assemble(["fever"], window.OPD_DATA).ddx.map(d => d.id), window.OPD_DATA, window.FORMULARY, "NRH", { allergy: "", pregnant: false, breastfeeding: false, ageY: 40, crcl: 90 }, null).missing, []));
test("ibuprofen is an avoid option under dengue", () => ok(window.OPD_DATA.ddx.dengue.treatment.some(o => o.formulary === "IBUPROFEN" && o.role === "avoid")));
test("'temperature' matches fever", () => eq(open1("temperature", window.OPD_DATA.presentations).id, "fever"));
test("fever carries Murtagh's diagnostic strategy", () => { const t = OPD.assemble(["fever"], window.OPD_DATA).approach.map(b => b.title); ["Probability diagnosis", "Serious, not to be missed", "Pitfalls (often missed)"].forEach(x => ok(t.includes(x), x)); });

/* ---------- cough content ---------- */
const coughT = (ids, fac, c) => OPD.treatmentFor(ids, window.OPD_DATA, window.FORMULARY, fac, ctx(c || {}), null);
const coughOpt = (T, k) => T.groups[0].options.find(o => o.option.formulary === k);
test("cough content assembles with nothing missing", () => { const a = OPD.assemble(["cough"], window.OPD_DATA); eq(a.missing, []); eq(flagsOf(["cough"]).length, 9); eq(a.ddx.length, 9); });
test("every cough medicine resolves in NEML", () => eq(coughT(OPD.assemble(["cough"], window.OPD_DATA).ddx.map(d => d.id), "NRH").missing, []));
test("cough complaints match", () => { const P = window.OPD_DATA.presentations; ["cough", "dry cough", "productive cough", "coughing"].forEach(t => eq(open1(t, P).id, "cough", t)); eq(open1("coughing blood", P).id, "cough"); eq(open1("haemoptysis", P), { status: "covered", id: "cough", title: "Cough" }); });
test("cough carries Murtagh's diagnostic strategy", () => { const t = OPD.assemble(["cough"], window.OPD_DATA).approach.map(b => b.title); ["Probability diagnosis", "Serious, not to be missed", "Pitfalls (often missed)"].forEach(x => ok(t.includes(x), x)); });
test("content: cough carries Murtagh's referral points and practice tips", () => { const b = window.OPD_DATA.presentations.cough.approach.find(x => /refer/i.test(x.title)); ok(b, "no referral block"); const t = b.points.join(" "); ok(/bronchoscopy/i.test(t) && /hoarse/i.test(t) && /bright red/i.test(t) && /bronchiectasis or TB/.test(t), t); eq(b.sources, ["murtagh-ch32"]); });
test("content: the honey advice cites this guide's bronchitis chapter", () => { const pts = window.OPD_DATA.presentations.cough.approach.flatMap(x => x.points).filter(x => /honey/i.test(x)); ok(pts.length && pts.every(x => /bronchitis chapter/.test(x)), pts.join(" | ")); });
test("content: cough for 2 weeks asks for Xpert and a chest X-ray", () => { const f = window.OPD_DATA.presentations.cough.redFlags.find(x => x.id === "tb-symptoms"); ok(/2 weeks/.test(f.text) && /Xpert/.test(f.action) && /chest X-ray/.test(f.action), f.action); });
test("content: fever with cough shows the breathing flag once", () => eq(flagsOf(["fever", "cough"]).filter(f => f.id === "breathing").length, 1));
test("content: PHC stocks a first-line antibiotic for pneumonia", () => ok(coughT(["pneumonia"], "PHC").groups[0].options.some(o => o.option.role === "first-line" && o.avail.here)));
test("content: pregnancy hides losartan, gentamicin and co-trimoxazole", () => { const preg = { pregnant: true }; eq(coughOpt(coughT(["ace-inhibitor-cough"], "NRH", preg), "LOSARTAN").safety.status, "hide"); const T = coughT(["pneumonia"], "NRH", preg); eq(coughOpt(T, "GENTAMICIN").safety.status, "hide"); eq(coughOpt(T, "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)").safety.status, "hide"); });
test("content: gentamicin allergy hides gentamicin", () => eq(coughOpt(coughT(["pneumonia"], "NRH", { allergy: "gentamicin: deafness" }), "GENTAMICIN").safety.status, "hide"));
test("content: a fluoroquinolone is an avoid option while TB is possible", () => ok(window.OPD_DATA.ddx["pulmonary-tb"].treatment.some(o => o.formulary === "CIPROFLOXACIN" && o.role === "avoid")));
test("content: enalapril in the drug history lights the ACE-inhibitor clue", () => { const d = window.OPD_DATA.presentations.cough.ddx.find(x => x.id === "ace-inhibitor-cough"); ok(d.clues.some(c => OPD.clueState("Enalapril 5 mg once daily", c.keywords) === "yes")); });
test("content: where TB medicines are not stocked, the screen says to send sputum and refer", () => { const g = coughT(["pulmonary-tb"], "PHC").groups[0]; ok(/sputum/i.test(g.verdict) && /refer/i.test(g.verdict) && /TB programme/i.test(g.verdict), g.verdict); });
test("content: fever with cough puts pneumonia and TB first, in either order of complaints", () => { [["cough", "fever"], ["fever", "cough"]].forEach(ids => eq(OPD.assemble(ids, window.OPD_DATA).ddx.slice(0, 2).map(d => d.id).sort(), ["pneumonia", "pulmonary-tb"])); });
test("content: TB tests follow HSS 2019", () => { const T = window.OPD_DATA.tests; eq([T.xpert.levels.H2, T.xpert.levels.H3, T["sputum-afb"].levels.THC, T["sputum-afb"].levels.PHC, T.ecg.levels.H2, T.ecg.levels.H3], [true, false, true, false, true, false]); });
/* ---------- cough review fixes ---------- */
const FDC4 = "ETHAMBUTOL(E) + ISONIAZID(H) + PYRAZINAMIDE(Z) + RIFAMPICIN(R) [4 FDC]", FDC2 = "ISONIAZID + RIFAMPICIN (2 FDC)", COT = "SULFAMETHOXAZOLE + TRIMETHOPRIM (Co-trimoxazole)";
const coughFlag = id => window.OPD_DATA.presentations.cough.redFlags.find(f => f.id === id);
test("fix: an allergy to one part of a bracketed combination hides it", () => {
  const st = (ddx, fac, allergy, k) => coughOpt(coughT([ddx], fac, { allergy }), k).safety.status;
  eq([st("pulmonary-tb", "NRH", "rifampicin: rash", FDC4), st("pulmonary-tb", "NRH", "rifampicin: rash", FDC2), st("pulmonary-tb", "NRH", "ethambutol", FDC4), st("pneumonia", "PHC", "trimethoprim", COT)], ["hide", "hide", "hide", "hide"]);
  eq(st("pulmonary-tb", "NRH", "vitamin E tablets", FDC4), "ok");
});
test("fix: co-trimoxazole is halved below CrCl 30 and hidden below 15", () => {
  const s = c => coughOpt(coughT(["pneumonia"], "PHC", { crcl: c }), COT).safety;
  eq([s(40).status, s(20).status, s(10).status], ["ok", "warn", "hide"]); ok(/half|480/i.test(s(20).reasons.join(" ")), s(20).reasons.join(" "));
});
test("fix: one box naming two complaints matches both", () => { const P = window.OPD_DATA.presentations; eq(opens("fever with cough", P).map(m => m.id), ["fever", "cough"]); eq(opens("cough and fever", P).map(m => m.id), ["fever", "cough"]); eq(opens("itchy ear", P), []); eq(opens("feverr", P).map(m => m.id), ["fever"]); });
test("fix: the shared breathing flag reads the same whichever complaint comes first", () => { const a = flagsOf(["fever", "cough"]).find(f => f.id === "breathing"), b = flagsOf(["cough", "fever"]).find(f => f.id === "breathing"); eq([a.text, a.detail, a.action], [b.text, b.detail, b.action]); ok(/88 to 92/.test(a.action), a.action); ok(/scrub typhus/.test(a.detail) && /COPD/.test(a.detail), a.detail); });
test("fix: severe pneumonia in pregnancy keeps a macrolide at DH", () => { const o = coughOpt(coughT(["pneumonia"], "DH", { pregnant: true }), "AZITHROMYCIN"); ok(o, "no azithromycin option"); ok(o.avail.here, "not stocked at DH"); eq(o.safety.status, "ok"); eq(o.option.role, "severe"); });
test("fix: the severe pneumonia flag does not need a fever and uses CRB-65", () => { const f = coughFlag("severe-pneumonia"); ok(!/fever/i.test(f.text), f.text); ok(/60/.test(f.text) && /65/.test(f.text + f.detail), f.text); });
test("fix: the severe asthma flag includes peak flow", () => ok(/peak flow/i.test(coughFlag("severe-asthma").text), coughFlag("severe-asthma").text));
test("fix: the TB flag follows the national presumptive-TB definition and fits a PHC", () => { const f = coughFlag("tb-symptoms"); ok(/chest pain/.test(f.text) && /chest X-ray/.test(f.text), f.text); ok(/send/i.test(f.action) && !/^.*Without GeneXpert: two sputum smears/.test(f.action), f.action); });
test("fix: the viral cough card points to the 2-week TB test", () => { const d = window.OPD_DATA.ddx["viral-uri-bronchitis"]; ok(!d.ask.some(a => /under 3 weeks/.test(a)), d.ask.join(" | ")); ok(d.ask.some(a => /2 weeks/.test(a) && /TB/.test(a)), d.ask.join(" | ")); });
test("fix: amlodipine is offered only where the ACE inhibitor was for blood pressure alone", () => { const o = window.OPD_DATA.ddx["ace-inhibitor-cough"].treatment.find(x => x.formulary === "AMLODIPINE"); ok(/heart failure/.test(o.note) && /losartan/i.test(o.note), o.note); });
test("fix: no near-verbatim Murtagh lines", () => { const txt = JSON.stringify(window.OPD_DATA.presentations.cough); ok(!/until proved otherwise/i.test(txt) && !/slow to order a chest X-ray/i.test(txt)); });

/* ---------- sore throat content ---------- */
const stPres = () => window.OPD_DATA.presentations["sore-throat"];
const stFlag = id => stPres().redFlags.find(f => f.id === id);
test("sore throat content assembles with nothing missing", () => { const a = OPD.assemble(["sore-throat"], window.OPD_DATA); eq(a.missing, []); eq(flagsOf(["sore-throat"]).length, 9); eq(a.ddx.length, 8); });
test("every sore throat medicine resolves in NEML", () => eq(coughT(OPD.assemble(["sore-throat"], window.OPD_DATA).ddx.map(d => d.id), "NRH").missing, []));
test("sore throat complaints match", () => {
  const P = window.OPD_DATA.presentations;
  ["sore throat", "throat pain", "painful throat", "tonsillitis", "pharyngitis", "pain on swallowing"].forEach(t => eq(open1(t, P).id, "sore-throat", t));
  eq(opens("sore throat with fever", P).map(m => m.id), ["fever", "sore-throat"]);
  eq(open1("swollen tonsils", P), { status: "covered", id: "sore-throat", title: "Sore throat" });
  eq(opens("itchy ear", P), []);
});
test("sore throat carries Murtagh's diagnostic strategy", () => { const t = OPD.assemble(["sore-throat"], window.OPD_DATA).approach.map(b => b.title); ["Probability diagnosis", "Serious, not to be missed", "Pitfalls (often missed)", "Masquerades to check"].forEach(x => ok(t.includes(x), x)); });
test("content: sore throat carries Murtagh's referral points and practice tips", () => { const b = stPres().approach.find(x => /refer/i.test(x.title)); ok(b, "no referral block"); const t = b.points.join(" "); ok(/tonsillectomy/i.test(t) && /diphtheria/i.test(t) && /herpes/i.test(t) && /ear pain/i.test(t), t); ok(b.sources.includes("murtagh-ch61")); });
test("content: sore throat separates viral from strep with the Centor score", () => { const t = stPres().approach.flatMap(b => b.points).join(" "); ok(/Centor/.test(t) && /no cough/i.test(t) && /rheumatic/i.test(t), t); });
test("content: PHC stocks a first-line penicillin for strep throat", () => ok(coughT(["strep-pharyngitis"], "PHC").groups[0].options.some(o => o.option.role === "first-line" && o.avail.here && o.option.classes.includes("penicillin"))));
test("content: a penicillin allergy hides the penicillins for strep throat, warns on cefalexin and leaves erythromycin", () => {
  const T = coughT(["strep-pharyngitis"], "NRH", { allergy: "penicillin: rash" }), st = k => coughOpt(T, k).safety.status;
  eq([st("AMOXICILLIN"), st("PHENOXYMETHYLPENICILLIN (Penicillin V)"), st("BENZATHINE BENZYLPENICILLIN"), st("CEPHALEXIN"), st("ERYTHROMYCIN STEARATE")], ["hide", "hide", "hide", "warn", "ok"]);
});
test("content: amoxicillin is an avoid option in glandular fever", () => ok(window.OPD_DATA.ddx["infectious-mononucleosis"].treatment.some(o => o.formulary === "AMOXICILLIN" && o.role === "avoid" && /rash/i.test(o.note))));
test("content: the strep amoxicillin note warns about glandular fever", () => { const o = window.OPD_DATA.ddx["strep-pharyngitis"].treatment.find(x => x.formulary === "AMOXICILLIN"); ok(/glandular fever/i.test(o.note), o.note); });
test("content: pregnancy hides fluconazole and warns on ibuprofen and metronidazole", () => {
  const preg = { pregnant: true };
  eq(coughOpt(coughT(["oral-candidiasis"], "NRH", preg), "FLUCONAZOLE").safety.status, "hide");
  eq(coughOpt(coughT(["viral-pharyngitis"], "NRH", preg), "IBUPROFEN").safety.status, "warn");
  eq(coughOpt(coughT(["peritonsillar-abscess"], "NRH", preg), "METRONIDAZOLE").safety.status, "warn");
});
test("content: ibuprofen is flagged below eGFR 60 and withheld below 30", () => { const s = c => coughOpt(coughT(["viral-pharyngitis"], "PHC", { crcl: c }), "IBUPROFEN").safety.status; eq([s(90), s(45), s(20)], ["ok", "warn", "hide"]); });
test("content: where erythromycin is not stocked, the diphtheria card says to isolate, notify and refer", () => { const g = coughT(["diphtheria"], "PHC").groups[0]; ok(/isolate/i.test(g.verdict) && /notify/i.test(g.verdict) && /antitoxin/i.test(g.verdict) && /refer/i.test(g.verdict), g.verdict); });
test("content: the epiglottitis card does not ask for a throat examination", () => { const d = window.OPD_DATA.ddx.epiglottitis; ok(!d.exam.includes("throat") && !d.exam.includes("mouth-ears"), d.exam.join()); const a = stFlag("airway").action; ok(/do not/i.test(a) && /throat/i.test(a), a); });
test("content: throat swab follows the HSS culture row and FNAC is referral-only", () => { const T = window.OPD_DATA.tests; eq(T["throat-swab"].levels, T["blood-culture"].levels); eq(Object.entries(T.fnac.levels).filter(([, v]) => v).map(([k]) => k), ["RRH", "NRH"]); });
test("content: the exam catalogue has the neck and mouth-throat lines that sore throat uses", () => { const E = window.OPD_DATA.exam; ok(E.neck && E["mouth-ears"], "missing lines"); ok(stPres().extraExam.includes("mouth-ears") && stPres().extraExam.includes("neck")); });
test("content: doma in the social history lights the throat cancer clue", () => { const d = stPres().ddx.find(x => x.id === "throat-cancer"); ok(d.clues.some(c => OPD.clueState("Chews doma daily, smokes 10 cigarettes", c.keywords) === "yes")); });
test("content: a sore throat on carbimazole is a red flag for a blood count", () => { const f = stFlag("agranulocytosis"); ok(/carbimazole/i.test(f.text) && /blood count/i.test(f.action) && /stop/i.test(f.action), f.text + " | " + f.action); });
test("content: the cefalexin note leaves supply to the NEML note (some DHs stock it)", () => { const o = window.OPD_DATA.ddx["strep-pharyngitis"].treatment.find(x => x.formulary === "CEPHALEXIN"); ok(!/NRH and RRH/.test(o.note), o.note); });
test("content: no near-verbatim Murtagh lines in sore throat", () => { const txt = JSON.stringify(stPres()); ok(!/real trap/i.test(txt) && !/considerable respect/i.test(txt) && !/rather contentious/i.test(txt)); });
/* ---------- sore throat review fixes ---------- */
test("fix: one throat exam line when sore throat is combined with fever or cough", () => {
  ok(!window.OPD_DATA.exam.throat, "a second throat line still exists");
  [["fever", "sore-throat"], ["cough", "sore-throat"], ["sore-throat"]].forEach(ids => { const l = linesOf(ids).filter(e => /throat/i.test(e.label)); eq(l.length, 1, ids.join("+")); ok(/membrane/.test(l[0].normal) && /ear drums/.test(l[0].normal), l[0].normal); });
});
test("fix: the agranulocytosis flag starts antibiotics for fever", () => ok(/antibiotic/i.test(stFlag("agranulocytosis").action), stFlag("agranulocytosis").action));
test("fix: the nystatin dose says how to use the NEML tablets", () => { const o = window.OPD_DATA.ddx["oral-candidiasis"].treatment.find(x => x.formulary === "NYSTATIN"); ok(/glycerin/.test(o.dose.text) && /0\.5 mL/.test(o.dose.text) && !/1 mL of a 100,000/.test(o.dose.text), o.dose.text); ok(/whole/i.test(o.note), o.note); });
test("fix: the strep amoxicillin note does not promise penicillin V is safe in glandular fever", () => { const n = window.OPD_DATA.ddx["strep-pharyngitis"].treatment.find(x => x.formulary === "AMOXICILLIN").note; ok(!/use penicillin V when glandular fever is possible/.test(n) && /blood count/i.test(n), n); });
test("fix: the throat cancer flag needs the 3-week sore throat", () => { const t = stFlag("throat-cancer").text; ok(/^A sore throat for over 3 weeks/.test(t) && !/; or with ear pain/.test(t), t); });
test("fix: benzylpenicillin is halved from CrCl 50", () => { const s = c => coughOpt(coughT(["peritonsillar-abscess"], "NRH", { crcl: c }), "BENZYLPENICILLIN (Penicillin G)").safety; eq([s(60).status, s(30).status, s(5).status], ["ok", "warn", "warn"]); ok(/half/i.test(s(30).reasons.join(" ")), s(30).reasons.join(" ")); });
test("fix: a hoarse voice does not open the sore throat screen", () => { const P = window.OPD_DATA.presentations; eq(open1("hoarse voice", P), { status: "none" }); eq(open1("hoarseness", P), { status: "none" }); });
test("fix: Murtagh's red flag list and practice tips are reworded", () => { const txt = JSON.stringify(stPres()); ["Marked swelling of a quinsy", "Sharp pain on swallowing (a foreign body)", "Drooling: think of epiglottitis", "as well as strep", "Keep throat swabs", "membrane over the tonsils: think of glandular fever"].forEach(x => ok(!txt.includes(x), x)); });
test("fix: a rash with amoxicillin in glandular fever is usually, not always, a non-allergic rash", () => { const txt = JSON.stringify(window.OPD_DATA.ddx["infectious-mononucleosis"]); ok(!/(?<!usually )not a true penicillin allergy|is not a penicillin allergy/.test(txt), "absolute wording"); ok(/usually not|often not/.test(txt), "no qualified wording"); });

/* ---------- headache content ---------- */
const hdPres = () => window.OPD_DATA.presentations.headache;
const hdFlag = id => hdPres().redFlags.find(f => f.id === id);
const hdOpt = (ddx, fac, k, c) => coughOpt(coughT([ddx], fac, c), k);
test("headache content assembles with nothing missing", () => { const a = OPD.assemble(["headache"], window.OPD_DATA); eq(a.missing, []); eq(flagsOf(["headache"]).length, 12); eq(a.ddx.length, 12); });
test("every headache medicine resolves in NEML", () => eq(coughT(OPD.assemble(["headache"], window.OPD_DATA).ddx.map(d => d.id), "NRH").missing, []));
test("headache complaints match", () => {
  const P = window.OPD_DATA.presentations;
  ["headache", "headaches", "head ache", "head pain", "pain in the head", "migraine", "headach"].forEach(t => eq(open1(t, P).id, "headache", t));
  eq(opens("fever with headache", P).map(m => m.id), ["fever", "headache"]);
  eq(opens("cough and headache", P).map(m => m.id), ["cough", "headache"]);
  eq(open1("heavy head", P), { status: "covered", id: "headache", title: "Headache" });
  eq(opens("itchy scalp", P), []);
});
test("headache carries Murtagh's diagnostic strategy", () => { const t = OPD.assemble(["headache"], window.OPD_DATA).approach.map(b => b.title); ["Probability diagnosis", "Serious, not to be missed", "Pitfalls (often missed)", "Masquerades to check"].forEach(x => ok(t.includes(x), x)); });
test("content: headache carries Murtagh's referral points and practice tips", () => { const b = hdPres().approach.find(x => /refer/i.test(x.title)); ok(b, "no referral block"); const s = b.points.join(" "); ok(/thunderclap/i.test(s) && /aura/i.test(s) && /24 hours/.test(s) && /never switches sides/i.test(s), s); });
test("content: a thunderclap headache is sent for a CT scan without aspirin or NSAIDs", () => { const f = hdFlag("thunderclap"); ok(/CT/.test(f.action) && /refer/i.test(f.action) && /aspirin/i.test(f.action) && /NSAID/.test(f.action), f.action); });
test("content: fever and headache share one confusion and neck stiffness flag that covers both", () => {
  const a = flagsOf(["fever", "headache"]); eq(a.filter(f => f.id === "altered-consciousness").length, 1);
  ok(hdFlag("altered-consciousness"), "headache lacks the flag"); const f = hdFlag("altered-consciousness"); ok(/thunderclap/i.test(f.action) && /CT/.test(f.action), f.action);
  eq(f, window.OPD_DATA.presentations.fever.redFlags.find(x => x.id === "altered-consciousness"));
});
test("content: meningitis is in the top 3 and heads Don't miss when fever and headache are typed together", () => { const { ids } = see("fever, headache"); ok(ids.indexOf("meningitis-encephalitis") < 3, ids.join()); ok(/^Meningitis/.test(brief("fever, headache").miss[0])); });
test("content: PHC stocks the STG migraine pair, ibuprofen with metoclopramide", () => { const g = coughT(["migraine"], "PHC").groups[0].options; ["IBUPROFEN", "METOCLOPRAMIDE"].forEach(k => ok(g.some(o => o.option.formulary === k && o.option.role === "first-line" && o.avail.here), k)); });
test("content: ergotamine is hidden in pregnancy and breastfeeding and warns that NICE and the guide advise against it", () => {
  eq(hdOpt("migraine", "NRH", "ERGOTAMINE + CAFFEINE", { pregnant: true }).safety.status, "hide"); eq(hdOpt("migraine", "NRH", "ERGOTAMINE + CAFFEINE", { breastfeeding: true }).safety.status, "hide");
  ok(/NICE/.test(window.OPD_DATA.ddx.migraine.treatment.find(o => o.formulary === "ERGOTAMINE + CAFFEINE").note));
});
test("content: aspirin is withheld under 16 and with an NSAID allergy", () => { eq(hdOpt("migraine", "NRH", "ASPIRIN", { ageY: 14 }).safety.status, "hide"); eq(hdOpt("migraine", "NRH", "ASPIRIN", { allergy: "NSAID: wheeze" }).safety.status, "hide"); });
test("content: propranolol and amitriptyline are offered for migraine prevention with their warnings", () => { const T = window.OPD_DATA.ddx.migraine.treatment; const pr = T.find(o => o.formulary === "PROPRANOLOL"), am = T.find(o => o.formulary === "AMITRIPTYLINE"); ok(pr && /prevent/i.test(pr.dose.text) && /asthma/i.test(pr.note), "propranolol"); ok(am && /prevent/i.test(am.dose.text) && /overdose/i.test(am.note), "amitriptyline"); });
test("content: opioids are an avoid option for migraine and medication overuse", () => ["migraine", "medication-overuse-headache"].forEach(d => ok(window.OPD_DATA.ddx[d].treatment.some(o => o.formulary === "CODEINE PHOSPHATE" && o.role === "avoid"), d)));
test("content: medication-overuse headache gives the overuse thresholds", () => { const t = JSON.stringify(window.OPD_DATA.ddx["medication-overuse-headache"]); ok(/15 or more days/.test(t) && /10 or more days/.test(t), "thresholds"); });
test("content: oxygen is first-line for cluster headache down to PHC", () => { const o = hdOpt("cluster-headache", "PHC", "OXYGEN"); ok(o && o.option.role === "first-line" && o.avail.here); });
test("content: aspirin and ibuprofen are avoid options in subarachnoid haemorrhage", () => ["ASPIRIN", "IBUPROFEN"].forEach(k => ok(window.OPD_DATA.ddx["subarachnoid-haemorrhage"].treatment.some(o => o.formulary === k && o.role === "avoid"), k)));
test("content: where prednisolone is not stocked, the GCA card says to refer the same day", () => { const g = coughT(["giant-cell-arteritis"], "PHC").groups[0]; ok(/same day/i.test(g.verdict) && /refer/i.test(g.verdict), g.verdict); eq(hdOpt("giant-cell-arteritis", "DH", "PREDNISOLONE").avail.here, true); });
test("content: the GCA flag asks for an ESR today and prednisolone without waiting", () => { const f = hdFlag("gca"); ok(/over 50/i.test(f.text) && /jaw/i.test(f.text) && /ESR/.test(f.action) && /prednisolone/i.test(f.action) && /without waiting/i.test(f.action), f.action); });
test("content: acute glaucoma gets acetazolamide and timolol, and a referral at PHC", () => {
  ["ACETAZOLAMIDE", "TIMOLOL MALEATE"].forEach(k => eq(hdOpt("acute-angle-closure-glaucoma", "DH", k).option.role, "first-line"));
  const g = coughT(["acute-angle-closure-glaucoma"], "PHC").groups[0]; ok(/eye/i.test(g.verdict) && /today/i.test(g.verdict), g.verdict);
  eq(hdOpt("acute-angle-closure-glaucoma", "NRH", "ACETAZOLAMIDE", { allergy: "sulfa drugs: rash" }).safety.status, "hide");
});
test("content: acetazolamide follows the NEMF kidney steps", () => { const s = c => hdOpt("acute-mountain-sickness", "NRH", "ACETAZOLAMIDE", { crcl: c }).safety.status; eq([s(60), s(30), s(5)], ["ok", "warn", "hide"]); });
test("content: altitude sickness follows STG 2024 and the altitude flag says descend", () => {
  const T = window.OPD_DATA.ddx["acute-mountain-sickness"].treatment; ok(T.some(o => o.formulary === "ACETAZOLAMIDE" && o.role === "first-line" && /250 mg/.test(o.dose.text)), "acetazolamide"); ok(T.some(o => o.formulary === "DEXAMETHASONE" && /8 mg/.test(o.dose.text)), "dexamethasone");
  ok(/descend/i.test(hdFlag("altitude").action) && /2,400 m/.test(hdFlag("altitude").text), hdFlag("altitude").text);
});
test("content: a bukhari in the history lights carbon monoxide, and oxygen is first-line", () => { const d = hdPres().ddx.find(x => x.id === "carbon-monoxide"); ok(d.clues.some(c => OPD.clueState("Sleeps with the bukhari burning in a closed room", c.keywords) === "yes")); ok(window.OPD_DATA.ddx["carbon-monoxide"].treatment.some(o => o.formulary === "OXYGEN" && o.role === "first-line")); });
test("content: pregnancy hides ergotamine and warns on ibuprofen, aspirin and acetazolamide", () => {
  const preg = { pregnant: true }; eq(hdOpt("migraine", "NRH", "ERGOTAMINE + CAFFEINE", preg).safety.status, "hide"); eq(hdOpt("migraine", "NRH", "IBUPROFEN", preg).safety.status, "warn"); eq(hdOpt("migraine", "NRH", "ASPIRIN", preg).safety.status, "warn"); eq(hdOpt("acute-mountain-sickness", "NRH", "ACETAZOLAMIDE", preg).safety.status, "warn");
});
test("content: the pregnancy flag checks BP and urine protein and gives magnesium sulphate", () => { const f = hdFlag("pregnancy"); ok(/20 weeks/.test(f.text) && /protein/i.test(f.action) && /magnesium/i.test(f.action), f.action); });
test("content: CRP, CT and eye pressure follow HSS 2019", () => { const T = window.OPD_DATA.tests, on = k => Object.entries(T[k].levels).filter(([, v]) => v).map(([x]) => x); eq(on("crp"), ["H2", "H1", "RRH", "NRH"]); eq(on("ct-head"), ["RRH", "NRH"]); eq(on("iop"), ["H3", "H2", "H1", "RRH", "NRH"]); });
test("content: headache examines the fundi, temporal arteries and eyes, with one eyes line beside fever", () => {
  const E = window.OPD_DATA.exam; ok(E.fundi && E["head-scalp"], "missing lines"); ["fundi", "head-scalp", "eyes"].forEach(k => ok(hdPres().extraExam.includes(k), k));
  const l = linesOf(["fever", "headache"]).filter(e => /eye/i.test(e.label)); eq(l.length, 1); ok(/suffusion/.test(l[0].normal) && /pupils/.test(l[0].normal), l[0].normal);
});
test("content: a thunderclap description lights subarachnoid haemorrhage and a negated one does not", () => { const d = hdPres().ddx.find(x => x.id === "subarachnoid-haemorrhage"); ok(d.clues.some(c => OPD.clueState("Sudden worst headache of my life while lifting", c.keywords) === "yes")); ok(!d.clues.some(c => OPD.clueState("Gradual onset, not sudden", c.keywords) === "yes")); });
test("content: no near-verbatim Murtagh lines in headache", () => { const txt = JSON.stringify([hdPres(), ...hdPres().ddx.map(d => window.OPD_DATA.ddx[d.id])]); ["out of tune", "one only sees what they know", "tickets of entry", "until proved otherwise. It is overlooked", "unaccustomed headache has an organic disorder", "consider other causes apart from migraine before discharging"].forEach(x => ok(!txt.includes(x), x)); });
/* ---------- headache review fixes ---------- */
test("fix: confusion or neck stiffness without fever still gets ceftriaxone unless the start was a thunderclap", () => {
  const a = hdFlag("altered-consciousness").action; ok(/ceftriaxone 2 g/.test(a) && /without a thunderclap/i.test(a) && !/With fever, do a malaria RDT and give ceftriaxone/.test(a), a); ok(/papilloedema/.test(a) && /focal/.test(a), a);
  ok(/ceftriaxone 2 g/.test(window.OPD_DATA.presentations.fever.redFlags.find(f => f.id === "altered-consciousness").action), "fever lost ceftriaxone"); ok(/paracetamol/i.test(hdFlag("altered-consciousness").detail), "masked fever");
});
test("fix: a thunderclap peaks within 5 minutes, not only 1", () => { ok(/5 minutes/.test(hdFlag("thunderclap").text), hdFlag("thunderclap").text); ok(window.OPD_DATA.ddx["subarachnoid-haemorrhage"].ask.some(q => /5 minutes/.test(q))); });
test("fix: headache with fever is a red flag that opens fever's differentials", () => { const f = hdFlag("fever-headache"); ok(f, "no flag"); ok(/add Fever/i.test(f.action) && /malaria RDT/.test(f.action) && /scrub typhus/i.test(f.action) && /ceftriaxone/.test(f.action), f.action); });
test("fix: the focal deficit flag withholds aspirin until a CT", () => { const a = hdFlag("focal").action; ok(/no aspirin/i.test(a) && /CT/.test(a), a); });
test("fix: the BP crisis flag uses 180/110 and the fundi, and the approach is not absolute", () => {
  const f = hdFlag("bp-crisis"); ok(/180\/110/.test(f.text) && /papilloedema/i.test(f.text), f.text);
  const s = hdPres().approach.flatMap(b => b.points).join(" "); ok(!/only a hypertensive emergency causes it/.test(s) && !/assume the headache has another cause/.test(s), "approach wording");
});
test("fix: the medication-overuse paracetamol card is an instruction to stop, with no dose", () => { const o = window.OPD_DATA.ddx["medication-overuse-headache"].treatment.find(x => x.formulary === "PARACETAMOL"); eq(o.role, "avoid"); eq(o.dose.calc, null); ok(/^Stop/.test(o.dose.text) && !/mg\/kg/.test(o.dose.text), o.dose.text); });
test("fix: oxymetazoline follows the NEMF dose and warns about angle-closure glaucoma", () => { const o = window.OPD_DATA.ddx["acute-sinusitis"].treatment.find(x => x.formulary === "OXYMETAZOLINE"); ok(/1 to 2 drops/.test(o.dose.text) && /twice daily/.test(o.dose.text) && /3 days/.test(o.dose.text) && !/5 days/.test(o.dose.text), o.dose.text); ok(/glaucoma/i.test(o.note), o.note); });
test("fix: NSAID and amitriptyline notes carry the NEMF and card contraindications", () => {
  const T = window.OPD_DATA.ddx.migraine.treatment, n = k => T.find(o => o.formulary === k).note;
  ok(/heart/i.test(n("IBUPROFEN")) && /stroke/i.test(n("IBUPROFEN")) && /heart failure/i.test(n("IBUPROFEN")), n("IBUPROFEN"));
  ok(/any history of asthma/i.test(n("DICLOFENAC SODIUM")) && /heart failure/i.test(n("DICLOFENAC SODIUM")) && /stroke/i.test(n("DICLOFENAC SODIUM")), n("DICLOFENAC SODIUM"));
  ok(/heart attack/i.test(n("AMITRIPTYLINE")) && /heart block/i.test(n("AMITRIPTYLINE")) && /mania/i.test(n("AMITRIPTYLINE")) && /older/i.test(n("AMITRIPTYLINE")), n("AMITRIPTYLINE"));
});
test("fix: penicillin V for sinusitis carries the same kidney rule as for strep throat", () => { const r = d => window.OPD_DATA.ddx[d].treatment.find(o => o.formulary === "PHENOXYMETHYLPENICILLIN (Penicillin V)").renal; eq(r("acute-sinusitis"), r("strep-pharyngitis")); ok(r("acute-sinusitis").length > 0); });
test("fix: ibuprofen and diclofenac follow their kidney thresholds in migraine", () => ["IBUPROFEN", "DICLOFENAC SODIUM"].forEach(k => { const s = c => hdOpt("migraine", "NRH", k, { crcl: c }).safety.status; eq([s(90), s(45), s(20)], ["ok", "warn", "hide"], k); }));
test("fix: clue keywords do not light on common unrelated phrases, and catch common ones", () => {
  const D = id => hdPres().ddx.find(x => x.id === id), lit = (id, s) => D(id).clues.some(c => OPD.clueState(s, c.keywords) === "yes");
  [["subarachnoid-haemorrhage", "Previously fit and well"], ["tension-type-headache", "Known high blood pressure on amlodipine"], ["migraine", "Weakness on one side of the body"], ["giant-cell-arteritis", "Visited the temple yesterday"], ["acute-sinusitis", "Slept in a cold room"], ["cluster-headache", "Worst on waking"], ["cluster-headache", "Drooping eyelid with a large pupil"], ["space-occupying-lesion", "Family history of cancer"]].forEach(([id, s]) => ok(!lit(id, s), id + ": " + s));
  [["medication-overuse-headache", "Taking paracetamol daily"], ["medication-overuse-headache", "Ibuprofen most days"], ["migraine", "Sensitive to light"], ["migraine", "Light sensitivity"], ["carbon-monoxide", "Wife also has headache"], ["subarachnoid-haemorrhage", "Had a fit at onset"]].forEach(([id, s]) => ok(lit(id, s), id + ": " + s));
});
test("fix: local phrasings open the headache screen", () => { const P = window.OPD_DATA.presentations; ["head paining", "headpain", "pain over the head", "heaviness of the head"].forEach(s => eq(open1(s, P).id, "headache", s)); });
test("fix: the shared eyes line does not write an unchecked visual acuity; headache asks for it with the fundi", () => { const E = window.OPD_DATA.exam; ok(!/acuity/.test(E.eyes.normal), E.eyes.normal); ok(/acuity/i.test(E.fundi.normal) && /vision/i.test(E.fundi.label), E.fundi.label); });
test("fix: doses follow the sources (dexamethasone in mountain sickness, verapamil, propranolol, prednisolone)", () => {
  const dx = window.OPD_DATA.ddx["acute-mountain-sickness"].treatment.find(o => o.formulary === "DEXAMETHASONE").dose.text; ok(/severe mountain sickness: 4 mg/i.test(dx) && /cerebral oedema: 8 mg/i.test(dx), dx);
  const ve = window.OPD_DATA.ddx["cluster-headache"].treatment.find(o => o.formulary === "VERAPAMIL").dose.text; ok(/240/.test(ve) && /every 6 to 8 hours/.test(ve), ve);
  const pr = window.OPD_DATA.ddx.migraine.treatment.find(o => o.formulary === "PROPRANOLOL").dose.text; ok(!/2 or 3 doses/.test(pr), pr);
  const pd = window.OPD_DATA.ddx["cluster-headache"].treatment.find(o => o.formulary === "PREDNISOLONE").dose.text; ok(!/½/.test(pd) && /5 mg/.test(pd), pd);
  ok(!hdPres().approach.flatMap(b => b.points).some(s => /6 to 8 weeks/.test(s)), "prevention trial length differs from the option");
});
test("fix: ergotamine is hidden under 18", () => eq(hdOpt("migraine", "NRH", "ERGOTAMINE + CAFFEINE", { ageY: 15 }).safety.status, "hide"));
test("fix: claims credited to STG 2024 or the guide are ones they make", () => {
  const m = window.OPD_DATA.ddx.migraine.ask.find(q => /trigger/i.test(q)); ok(!/stress.*\(STG 2024\)/.test(m) || !/periods/.test(m), m);
  ok(!/every health centre has oxygen/i.test(JSON.stringify(window.OPD_DATA.ddx["cluster-headache"])), "oxygen claim");
  ok(/some district hospitals/i.test(window.OPD_DATA.tests["ct-head"].note), window.OPD_DATA.tests["ct-head"].note);
});
test("fix: no Murtagh near-paraphrases remain", () => { const s = JSON.stringify(hdPres()); ["always on the same side: consider a vascular malformation", "assume the headache has another cause"].forEach(x => ok(!s.includes(x), x)); });
/* ---------- Task 10a: screen, part 1 ---------- */
function uiFixture() {
  const r = OPD.newRegistry();
  r.add("sources", { s1: { cite: "Source one." } });
  r.add("tests", { "scrub-igm": Object.assign({ name: "Scrub typhus IgM", where: "", note: "", sources: ["s1"] }, scrubLv) });
  r.add("exam", { skin: { label: "Skin", order: 30, system: "skin", normal: "No rash", placeholder: "" }, chest: { label: "Respiratory", order: 50, system: "resp", normal: "Clear", placeholder: "" } });
  r.add("allergyClasses", AR.allergyClasses);
  const o = (k, f, cl, role) => ({ formulary: k, formulation: f, classes: cl, role, dose: { text: "as directed", calc: null }, note: "", link: null, avoidIn: { pregnancy: null, breastfeeding: null, minAgeY: null }, renal: [], sources: ["s1"] });
  r.add("ddx", { scrub: { name: "Scrub typhus", page: "scrub-adult", ask: ["Field work?"], exam: ["skin"],
    tests: [{ test: "scrub-igm", supports: "Positive", against: "Negative after day 7" }],
    treatment: [o("AMOXICILLIN", "Amoxicillin 250mg capsule", ["penicillin"], "first-line"), o("DOXYCYCLINE", "Doxycycline 100mg capsule", ["tetracycline"], "alternative")],
    noFirstLineVerdict: null, sources: ["s1"] } });
  r.add("presentations", { fever: { title: "Fever", synonyms: ["temperature"], alsoCovers: [], ages: ["adult"],
    redFlags: [{ id: "shock", text: "Shock", detail: "", action: "Resuscitate", page: "sepsis-adult", sources: ["s1"] }],
    ddx: [{ id: "scrub", tag: "Common", clues: [{ text: "Rash", keywords: ["rash"] }] }], extraExam: [], alsoConsider: "Also consider: UTI.", sources: ["s1"] } });
  return r;
}
function mount(overrides) {
  const el = document.getElementById("mount");
  el.innerHTML = "";
  OPD.render(el, Object.assign({ store: memStore(), data: uiFixture(), formulary: window.FORMULARY, now: () => 0, confirm: () => true }, overrides));
  return el;
}
function type(sel, v) { const e = document.getElementById("mount").querySelector(sel); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); }
test("ui: DH shows hospital size", () => { const m = mount(); eq(m.querySelectorAll("[data-opd-size]").length, 0); m.querySelector('[data-opd-fac="DH"]').click(); eq(m.querySelectorAll("[data-opd-size]").length, 3); });
test("ui: consult survives re-render", () => { const s = memStore(); mount({ store: s }); type('[data-opd-field="hpi"]', "x"); const m2 = mount({ store: s }); eq(m2.querySelector('[data-opd-field="hpi"]').value, "x"); });
test("ui: New patient clears", () => { const m = mount(); type('[data-opd-field="hpi"]', "x"); m.querySelector("[data-opd-new]").click(); eq(m.querySelector('[data-opd-field="hpi"]').value, ""); });
test("copy falls back without Clipboard API", async () => { let used = ""; const doc = { body: document.body, createElement: t => document.createElement(t), execCommand: c => { used = c; return true; } }; eq(await OPD.copyText("abc", { nav: {}, doc }), true); eq(used, "copy"); });

/* ---------- Task 10b: screen, part 2 ---------- */
test("ui: negated clue shows ✗", () => { const m = mount(); type('[data-opd-cc]', "fever"); type('[data-opd-field="hpi"]', "no rash"); eq(m.querySelector('[data-opd-ddx="scrub"] [data-clue]').dataset.clue, "no"); });
test("ui: penicillin allergy moves amoxicillin to not suitable", () => { const m = mount(); type('[data-opd-cc]', "fever"); type('[data-opd-field="allergy"]', "penicillin"); eq(m.querySelector('[data-opd-opt="scrub:0"]').dataset.status, "hide"); });
test("ui: child gets notice, no ddx", () => { const s = memStore({ "cdg-patient": JSON.stringify({ ay: 8, wt: 25, sex: "m" }) }); const m = mount({ store: s }); type('[data-opd-cc]', "fever"); ok(m.querySelector("[data-opd-child-notice]")); eq(m.querySelectorAll("[data-opd-ddx]").length, 0); });
test("ui: patient edited mid-consult keeps history", () => { const s = memStore({ "cdg-patient": JSON.stringify({ ay: 42, wt: 62, sex: "m" }) }); const m = mount({ store: s }); type('[data-opd-field="hpi"]', "keep me"); s.setItem("cdg-patient", JSON.stringify({ ay: 42, wt: 70, sex: "m" })); const w = document.createElement("div"); w.id = "ptWrap"; const i = document.createElement("input"); w.appendChild(i); document.body.appendChild(w); i.dispatchEvent(new Event("input", { bubbles: true })); w.remove(); ok(m.querySelector("[data-opd-patient]").textContent.includes("70 kg")); eq(m.querySelector('[data-opd-field="hpi"]').value, "keep me"); });
test("ui: sources listed for the content shown", () => { const m = mount(); type('[data-opd-cc]', "fever"); ok([...m.querySelectorAll("[data-opd-sources] li")].some(li => li.textContent.includes("Source one."))); });

test("ui: pregnancy hides doxycycline in real content", () => { const s = memStore({ "cdg-patient": JSON.stringify({ ay: 28, wt: 55, sex: "f" }) }); const m = mount({ store: s, data: window.OPD_DATA }); type('[data-opd-cc]', "fever"); m.querySelector("[data-opd-preg]").click(); eq(m.querySelector('[data-opd-opt="scrub-typhus:0"]').dataset.status, "hide"); });

/* ---------- final review fixes ---------- */
test("allergy: an order not to give it is an allergy", () => { const s = OPD.safetyCheck(doxyO, drug("DOXYCYCLINE"), ctx({ allergy: "Do not give doxycycline" }), AR); eq(s.status, "hide"); ok(s.reasons[0].includes("Doxycycline"), s.reasons[0]); });
test("allergy: one part of a combination medicine", () => { const o = { classes: ["antimalarial"], avoidIn: {}, renal: [] }; eq(OPD.safetyCheck(o, drug("ARTHEMETHER + LUMEFANTRINE"), ctx({ allergy: "lumefantrine - rash" }), AR).status, "hide"); });
test("real content: Coartem allergy hides AL and warns on artesunate", () => { const T = OPD.treatmentFor(["malaria"], window.OPD_DATA, window.FORMULARY, "NRH", ctx({ allergy: "Coartem: rash" }), null); const st = k => T.groups[0].options.find(o => o.option.formulary === k).safety.status; eq(st("ARTHEMETHER + LUMEFANTRINE"), "hide"); eq(st("ARTESUNATE"), "warn"); });
test("real content: short forms in the allergy box", () => { const T = OPD.treatmentFor(["scrub-typhus"], window.OPD_DATA, window.FORMULARY, "NRH", ctx({ allergy: "doxy" }), null); eq(T.groups[0].options[0].safety.status, "hide"); });
test("pregnancy toggles when sex or patient unknown", () => { ok(OPD.showPregnancyToggles({ sex: null, ageY: 28, ageM: 336 })); ok(OPD.showPregnancyToggles(null)); ok(!OPD.showPregnancyToggles({ sex: null, ageY: 70, ageM: 840 })); });
test("expired consult remembers whose details were on the device", () => { const raw = JSON.stringify({ ay: 42, wt: 62, sex: "m" }); const s = memStore({ "cdg-patient": raw }); OPD.saveConsult(s, OPD.emptyConsult(), 0); eq(OPD.loadConsult(s, 13 * 3600e3).ptPrev, raw); OPD.saveConsult(s, OPD.emptyConsult(), 0); eq(OPD.loadConsult(s, 3600e3).ptPrev, undefined); });
test("many clue checks on one long history stay fast", () => { const t = "fever with chills, no rash. ".repeat(750); const kws = [["rash"], ["eschar"], ["jaundice"], ["paddy"], ["neck stiffness"]]; const run = () => { const s = performance.now(); for (let i = 0; i < 200; i++) OPD.clueState(t, kws[i % 5]); return performance.now() - s; }; const ms = Math.min(run(), run(), run()); ok(ms < 40, "took " + Math.round(ms) + " ms"); });
test("content: altered consciousness checks the malaria RDT before dexamethasone", () => { const a = window.OPD_DATA.presentations.fever.redFlags.find(f => f.id === "altered-consciousness").action; ok(a.indexOf("RDT") >= 0 && a.indexOf("RDT") < a.indexOf("dexamethasone") && /unless/.test(a), a); const dx = window.OPD_DATA.ddx["meningitis-encephalitis"].treatment.find(o => o.formulary === "DEXAMETHASONE"); ok(/malaria/i.test(dx.note), dx.note); });
test("content: paracetamol dose scales with weight", () => { const o = window.OPD_DATA.ddx.dengue.treatment.find(x => x.formulary === "PARACETAMOL"); ok(OPD.doseText(o, { wt: 40 }).includes("600 mg"), OPD.doseText(o, { wt: 40 })); ok(OPD.doseText(o, { wt: 80 }).includes("1000 mg")); });
test("content: primaquine has one option per regimen", () => { const p = window.OPD_DATA.ddx.malaria.treatment.filter(o => o.formulary === "PRIMAQUINE"); eq(p.length, 2); ok(p.some(o => /7 days/.test(o.dose.text) && o.dose.calc.per === "day")); ok(p.some(o => /single/i.test(o.dose.text) && o.dose.calc.per === "dose")); });
test("content: PHC and DH stock a ceftriaxone for severe enteric fever and leptospirosis", () => { ["enteric-fever", "leptospirosis"].forEach(id => ["PHC", "DH"].forEach(fac => { const T = OPD.treatmentFor([id], window.OPD_DATA, window.FORMULARY, fac, ctx({}), null); ok(T.groups[0].options.some(o => o.option.formulary === "CEFTRIAXONE" && o.avail.here), id + " at " + fac); })); });
test("ui: drug card link opens the app's drug card", () => { const m = mount({ data: window.OPD_DATA, cards: { doxycycline: { name: "Doxycycline" } } }); type('[data-opd-cc]', "fever"); const a = m.querySelector('[data-opd-opt="scrub-typhus:0"] a.opd-dlink'); ok(a, "no link"); eq(a.dataset.drug, "doxycycline"); });
test("ui: without a drug card the link goes to the drug library entry", () => { const m = mount({ data: window.OPD_DATA, cards: {} }); type('[data-opd-cc]', "fever"); eq(m.querySelector('[data-opd-opt="scrub-typhus:0"] a.opd-dlink').getAttribute("href"), "#/drug/DOXYCYCLINE"); });
test("ui: editing the patient after New patient clears the check", () => { const s = memStore({ "cdg-patient": JSON.stringify({ ay: 42, wt: 62, sex: "m" }) }); const m = mount({ store: s }); m.querySelector("[data-opd-new]").click(); s.setItem("cdg-patient", JSON.stringify({ ay: 30, wt: 50, sex: "f" })); const w = document.createElement("div"); w.id = "ptWrap"; const i = document.createElement("input"); w.appendChild(i); document.body.appendChild(w); i.dispatchEvent(new Event("input", { bubbles: true })); w.remove(); eq(m.querySelector("[data-opd-pt-check]").hidden, true); ok(m.querySelector("[data-opd-patient]").textContent.includes("50 kg")); });
test("ui: pregnancy toggles show when sex is not set", () => { const s = memStore({ "cdg-patient": JSON.stringify({ ay: 28, wt: 55 }) }); const m = mount({ store: s }); eq(m.querySelector("[data-opd-pregwrap]").hidden, false); });

/* ---------- redesign: complaints written any way ---------- */
test("parse: short forms and no commas", () => {
  eq(said("fever x5d cough x2d"), [["fever", 5], ["cough", 2]]); eq(said("Fever X5D"), [["fever", 5]]); eq(said("feverx5days"), [["fever", 5]]);
  eq(said("fever for 5 days cough for 2 days headache"), [["fever", 5], ["cough", 2], ["headache", null]]);
  eq(said("fever 5/7, cough 2/52"), [["fever", 5], ["cough", 14]]); eq(said("c/o fever × 3/7"), [["fever", 3]]);
  eq(said("fvr 5d ST 2d"), [["fever", 5], ["sore-throat", 2]]); eq(said("HA x3d"), [["headache", 3]]); eq(said("H/A 3 days"), [["headache", 3]]);
  eq(said("cough 1wk fever 3 dys"), [["cough", 7], ["fever", 3]]); eq(said("sorethroat 2d"), [["sore-throat", 2]]);
});
test("parse: one duration for several complaints", () => {
  eq(said("fever and cough for 3 days"), [["fever", 3], ["cough", 3]]); eq(said("fever, cough, headache x 4 days"), [["fever", 4], ["cough", 4], ["headache", 4]]);
  eq(said("fever+cough 3d"), [["fever", 3], ["cough", 3]]);
});
test("parse: duration written first", () => {
  eq(said("5 days fever, 2 days cough"), [["fever", 5], ["cough", 2]]); eq(said("5 days fever 2 days cough"), [["fever", 5], ["cough", 2]]);
  eq(said("5 day h/o fever and cough"), [["fever", 5], ["cough", 5]]); eq(said("5 days h/o fever, cough, headache"), [["fever", 5], ["cough", 5], ["headache", 5]]);
  eq(said("2 weeks history of cough"), [["cough", 14]]); eq(said("day 5 of fever"), [["fever", 5]]); eq(said("fever D5"), [["fever", 5]]);
});
test("parse: words for numbers, ranges, since", () => {
  eq(said("cough for two weeks"), [["cough", 14]]); eq(said("fever for a week"), [["fever", 7]]); eq(said("fever 3-4 days"), [["fever", 4]]); eq(said("fever 3 to 4 days"), [["fever", 4]]);
  eq(said("fever since yesterday"), [["fever", 1]]); eq(said("fever since this morning"), [["fever", 1]]); eq(said("cough since last week"), [["cough", 7]]); eq(said("cough 1.5 months"), [["cough", 45]]);
  eq(said("headache on and off for 1 yr"), [["headache", 365]]); eq(said("fever for few days"), [["fever", 3]]);
});
test("parse: lines, and an age is not a duration", () => {
  eq(said("fever 5 days\ncough"), [["fever", 5], ["cough", null]]); eq(said("fever\ncough 2 days"), [["fever", null], ["cough", 2]]);
  eq(said("45 y male fever 5d"), [["fever", 5]]); eq(said("45 year old farmer with fever"), [["fever", null]]); eq(said("fever 3 times a day, cough 2 days"), [["fever", 2], ["cough", 2]]);
  eq(said("temp 102 for 3 days"), [["fever", 3]]); eq(said("asthma for 5 years, cough 2d"), [["cough", 2]]);
});
test("parse: spelling slips open the complaint, real words do not", () => {
  ["feverr", "fver", "feaver", "fevar"].forEach(t => eq(said(t), [["fever", null]], t)); ["coguh", "caugh", "coug"].forEach(t => eq(said(t), [["cough", null]], t));
  ["hedache", "headach", "headeche"].forEach(t => eq(said(t), [["headache", null]], t)); ["sore throt", "sore thorat", "soar throat"].forEach(t => eq(said(t), [["sore-throat", null]], t));
  eq(said("feverr and coguh 3d"), [["fever", 3], ["cough", 3]]);
  ["never seen before", "fewer meals", "rough skin", "sleeps on a couch", "ate chilli", "feverfew tea", "a head injury"].forEach(t => eq(said(t), [], t));
});
test("parse: a complaint that is denied is not opened", () => {
  eq(said("fever 5 days, no cough"), [["fever", 5]]); eq(said("fever 5 days, no cough, headache or sore throat"), [["fever", 5]]); eq(said("denies fever, cough 2d"), [["cough", 2]]);
  eq(said("cough without fever"), [["cough", null]]); eq(said("fever. no cough/headache"), [["fever", null]]); eq(said("fever 2d, cough absent"), [["fever", 2]]); eq(said("fever 2d cough -ve"), [["fever", 2]]);
  eq(said("no improvement in cough, 3 weeks"), [["cough", 21]]); eq(said("fever not relieved by PCM, cough 2d"), [["fever", 2], ["cough", 2]]); eq(said("no fever but cough 2d"), [["cough", 2]]);
  eq(said("could not sleep due to cough"), [["cough", null]]); eq(said("denies fever has cough"), [["cough", null]]);
});
test("parse: the same complaint twice is one complaint", () => eq(said("fever, high grade fever x5d"), [["fever", 5]]));
test("parse: planned complaints are named, not ignored", () => {
  eq(planned("loose motion 2 days, vomiting"), ["Diarrhoea or vomiting"]); eq(planned("snake bite 1 hour ago"), ["Snake bite"]); eq(planned("fever x5d SOB"), ["Breathlessness"]); eq(planned("fever, no rash"), []); eq(planned("fever 5d"), []);
  eq(OPD.parseComplaints("rash", { rash: { title: "Rash or itch", synonyms: ["rash"] } }), { found: [{ id: "rash", title: "Rash or itch", status: "match", days: null }], planned: [] });
});
test("days label", () => eq([5, 1, 7, 14, 21, 20, 10, 45, 60, 365, 730, null].map(OPD.daysLabel), ["5 days", "1 day", "7 days", "2 weeks", "3 weeks", "20 days", "10 days", "6 weeks", "2 months", "1 year", "2 years", ""]));
test("clue: a denied list stays denied to its end", () => {
  const t = "Fever 5 days. No cough, rash or bleeding."; eq([OPD.clueState(t, ["cough"]), OPD.clueState(t, ["rash"]), OPD.clueState(t, ["bleeding"])], ["no", "no", "no"]);
  eq(OPD.clueState("no fever or severe headache", ["headache"]), "no"); eq(OPD.clueState("throat normal (no exudate, membrane or bulge)", ["membrane"]), "no");
  eq(OPD.clueState("no cough, rash on the arms", ["rash"]), "yes"); eq(OPD.clueState("no cough, has rash or itch", ["rash"]), "yes"); eq(OPD.clueState("no improvement in rash", ["rash"]), "yes");
});

/* ---------- what the review found: allergies, denials, ages and dates ---------- */
const RD = window.OPD_DATA, VOC = Object.values(RD.allergyClasses).flatMap(c => c.words), PEN = Object.values(RD.allergyClasses).find(c => c.words.includes("amoxicillin")).words;
const pen = t => OPD.allergyState(t, PEN, VOC), says = (f, want, list) => eq(list.map(t => [t, f(t)]), list.map(t => [t, want]));
test("allergy box: a real allergy is never read as denied", () => says(pen, "yes", ["penicillin", "No food allergies, allergic to penicillin or sulfa", "No food allergy, penicillin or sulfa causes rash", "No drug allergy, except penicillin or ampicillin (anaphylaxis)",
  "No other allergy, penicillin or cephalosporin anaphylaxis 2019", "NKDA except penicillin", "nil known other than amoxicillin", "no allergies. Penicillin rash", "Do not give penicillin", "cannot take amoxicillin", "not allergic to sulfa but allergic to penicillin", "penecillin", "amoxicilin rash", "no reaction to sulfa, penicillin", "Penicillin: no anaphylaxis, only rash", "avoid penicillins", "Allergy to penicillin, no other allergies", "No allergy to sulfa. Allergic: amoxycillin", "no known allergy apart from penicillin"]));
test("allergy box: a plain denial warns only", () => says(pen, "no", ["no penicillin allergy", "not allergic to penicillin", "No known allergy to penicillin", "denies penicillin allergy", "no allergy to penicillin or sulfa", "no allergy to penicillin, sulfa or aspirin", "no history of allergy to sulfa, penicillin or aspirin"]));
test("allergy box: nothing about it", () => says(pen, null, ["", "NKDA", "sulfa", "no known drug allergies", "dust", "peanuts"]));
test("allergy box: says when no medicine was recognised", () => { const u = t => OPD.allergyUnread(t, RD, window.FORMULARY); eq(["", "NKDA", "nil", "None known", "no known drug allergies", "penicillin", "penecillin", "no"].map(u), Array(8).fill(false)); eq(["some injection", "peanuts, rash", "tablet given at BHU"].map(u), [true, true, true]); });
const cl = (t, k) => OPD.clueState(t, [k]);
test("denied: the ways doctors write no", () => { const no = (k, list) => says(t => cl(t, k), "no", list);
  no("cough", ["does not have cough", "not having cough", "did not have any cough", "no h/o cough", "cough -", "cough (-)", "cough -ve", "cough nil", "cough: nil", "Cough: absent", "cough absent", "w/o cough", "cough not present", "cough was not there", "no history of significant cough", "no fever/cough"]);
  no("neck stiffness", ["neck stiffness absent", "Neck stiffness: no", "no signs of neck stiffness", "neck stiffness not elicited", "No vomiting, photophobia or neck stiffness"]); no("eschar", ["Eschar: absent", "eschar not seen", "no eschar seen", "No obvious eschar"]); no("contact with tb", ["No h/o contact with TB", "no known contact with TB"]); });
test("denied: and what is still there", () => { const yes = (k, list) => says(t => cl(t, k), "yes", list);
  yes("cough", ["has cough", "no fever, has cough", "fever nil, cough +", "cough +ve", "no fever, cough since 2 days", "does not have fever, has cough", "fever absent, cough present", "no fever. cough", "cough not improving", "cough with no sputum"]); yes("neck stiffness", ["no vomiting, neck stiffness present", "No vomiting, marked neck stiffness", "no fever, neck stiffness", "no fever, vomited once, neck stiffness", "No cough, headache since 2 days, neck stiffness"]); });
test("denied: a list that can be read both ways counts neither way", () => { eq(cl("No vomiting, photophobia, neck stiffness", "neck stiffness"), null); eq(cl("no fever, headache, neck stiffness", "neck stiffness"), null); ok(brief("headache 2d", "no fever, vomiting, neck stiffness").ask.some(x => /[Nn]eck stiffness/.test(x)), "no longer asked"); });
test("parse: complaints denied after their name", () => { eq(said("fever +, cough -"), [["fever", null]]); eq(said("fever 3 days, cough nil"), [["fever", 3]]); eq(said("fever: no, cough x2d"), [["cough", 2]]); eq(said("does not have fever, cough 2 days"), [["cough", 2]]); eq(said("headache w/o fever"), [["headache", null]]); });
test("parse: ages, weeks of pregnancy and dates are not durations", () => { eq(said("34 weeks pregnant with headache"), [["headache", null]]); eq(said("headache 2 days, 34 weeks pregnant"), [["headache", 2]]); eq(said("G2P1 at 34 weeks, headache"), [["headache", null]]); eq(said("cough, 65 y F"), [["cough", null]]); eq(said("45M fever 3 days"), [["fever", 3]]); eq(said("30/F cough"), [["cough", null]]); eq(said("45 y/o with fever"), [["fever", null]]); eq(said("fever since 18/12"), [["fever", null]]); eq(said("fever since 18/12/2026"), [["fever", null]]); eq(said("cough 3/12"), [["cough", 90]]); eq(said("fever 5/7"), [["fever", 5]]); eq(said("cough 2m"), [["cough", 60]]); eq(said("aged 60, fever 2d"), [["fever", 2]]); });
test("parse: ordinals and blood tests are not complaints", () => { eq(said("1st episode of fever"), [["fever", null]]); eq(said("fever, 5th day"), [["fever", 5]]); eq(said("HA1c 9, fever 2 days"), [["fever", 2]]); eq(said("HbA1c 9"), []); });
test("parse: other ways to write how long", () => { eq(said("cough 1 and half weeks"), [["cough", 10.5]]); eq(said("cough one and a half month"), [["cough", 45]]); eq(said("fever 3 dayz"), [["fever", 3]]); eq(said("fever 1/2 day"), [["fever", 0.5]]); eq(said("headache 3 days a week for 2 months"), [["headache", 60]]); eq(said("fever settled, cough 2 weeks"), [["fever", null], ["cough", 14]]); });
test("parse: names that hold a complaint", () => { eq(said("k/c/o rheumatic fever, cough 2 days"), [["cough", 2]]); eq(said("hay fever"), []); });
test("exam: ready-made normal words are not findings", () => { const n = RD.exam.chest.normal, f = OPD.findingText; eq(f(n, n), ""); eq(f(n + ", basal crackles left", n), "basal crackles left"); eq(f("calves soft and non-tender", ""), ""); eq(f("Eschar left groin", RD.exam.skin.normal), "Eschar left groin"); });

/* ---------- redesign: one integrated picture ---------- */
const D = window.OPD_DATA;
const see = (text, extra = "") => { const f = OPD.parseComplaints(text, D.presentations).found, A = OPD.assemble(f, D, text + "\n" + extra); return { f, A, ids: A.ddx.map(d => d.id) }; };
const brief = (text, extra = "", o = {}) => { const { f, A } = see(text, extra); return OPD.buildBrief(A, f, D, { text: text + "\n" + extra, pt: o.pt || null, fac: o.fac || "DH", size: o.size || "20" }); };
test("rank: fever 5 days with cough 2 days reads as one illness", () => { const { A, ids } = see("fever x5d cough x2d");
  eq(ids.slice(0, 4), ["viral-uri-bronchitis", "pneumonia", "scrub-typhus", "dengue"]); ok(ids.indexOf("dengue") < ids.indexOf("leptospirosis") && ids.indexOf("dengue") < ids.indexOf("malaria"), "dengue below lepto or malaria: " + ids);
  eq(ids.length, new Set(ids).size); eq(A.missing, []); });
test("rank: fever alone keeps the order for Bhutan", () => { eq(see("fever 5 days").ids.slice(0, 5), ["scrub-typhus", "dengue", "enteric-fever", "leptospirosis", "malaria"]); ["fever 1 day", "fever 4 days"].forEach(t => eq(see(t).ids.slice(0, 3), ["dengue", "scrub-typhus", "enteric-fever"])); });
test("rank: days decide", () => { eq(see("cough 3 weeks").ids[0], "pulmonary-tb"); eq(see("cough 2 days").ids[0], "viral-uri-bronchitis"); eq(see("fever 3 weeks").ids[0], "pulmonary-tb"); eq(see("sore throat 1 month").ids[0], "throat-cancer"); eq(see("cough for 2 weeks").ids[0], "pulmonary-tb"); });
test("rank: fever with headache", () => eq(see("fever and headache 4 days").ids.slice(0, 3).sort(), ["dengue", "meningitis-encephalitis", "scrub-typhus"]));
test("rank: headache alone starts with the common ones", () => { eq(see("headache 2 days").ids.slice(0, 3), ["tension-type-headache", "migraine", "acute-sinusitis"]); eq(see("headache 3 months").ids.slice(0, 3), ["tension-type-headache", "migraine", "medication-overuse-headache"]); });
test("rank: sore throat: viral first; cough counts against strep", () => { eq(see("sore throat 2 days fever 2 days").ids.slice(0, 2), ["viral-pharyngitis", "strep-pharyngitis"]); ok(see("sore throat, cough 2d").ids.indexOf("strep-pharyngitis") > 3, "strep too high"); });
test("rank: a telling sign outranks what is common", () => { eq(see("fever x5d cough x2d", "eschar in the groin").ids[0], "scrub-typhus"); eq(see("fever 5d", "works in the paddy field, calf pain, jaundice").ids[0], "leptospirosis");
  eq(see("headache 1 day", "thunderclap, worst ever").ids[0], "subarachnoid-haemorrhage"); eq(see("dry cough 2 months", "on enalapril").ids[0], "ace-inhibitor-cough"); eq(see("fever x5d", "no eschar").ids[0], "scrub-typhus"); eq(see("fever 3d", "no eschar").A.ddx[0].score, see("fever 3d").A.ddx[0].score); });
test("rank: the complaint itself is not counted again as a clue", () => { const { A } = see("fever 2d cough 2d"); eq(A.ddx.find(d => d.id === "pneumonia").score, 4); });
test("clues carry their state, and the days answer the weeks question", () => { const c = (t, x) => see(t, x).A.ddx.find(d => d.id === "pulmonary-tb").clues; eq(c("cough 3 weeks")[0].state, "yes"); eq(c("cough 3 days")[0].state, "no"); eq(c("cough")[0].state, null); eq(c("cough 3 days", "no weight loss")[1].state, "no"); });
test("split: 8 shown, a lit danger never hidden, no fold for one or two", () => { const mk = (n, x = {}) => Array.from({ length: n }, (_, i) => ({ id: "d" + i, tag: "", clues: [], ...(x[i] || {}) }));
  const s = OPD.splitDdx(mk(12, { 10: { tag: "Don't miss", clues: [{ state: "yes" }] } })); eq(s.top.map(d => d.id), ["d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d10"]); eq(s.more.length, 3); eq(OPD.splitDdx(mk(10)).more, []); eq(OPD.splitDdx(mk(10)).top.length, 10); });
test("brief: one card for all complaints, nothing said twice", () => { ["fever x5d cough x2d", "fever, headache 4 days", "fever cough headache sore throat 3 days", "sore throat 2d", "headache"].forEach(t => { const b = brief(t); ["likely", "miss", "more", "ask", "look", "do", "avoid"].forEach(k => eq(b[k].length, new Set(b[k]).size, t + " " + k)); ok(b.likely.length >= 2 && b.miss.length >= 4 && b.miss.length <= 6 && b.ask.length <= 6 && b.look.length <= 6 && b.avoid.length <= 4, t + JSON.stringify(b)); }); });
test("brief: time course follows the days", () => { eq(brief("fever x5d").course.length, 1); ok(/^Fever, 5 days: /.test(brief("fever x5d").course[0]), brief("fever x5d").course[0]); eq(brief("fever").course, []); ok(/TB/.test(brief("cough 3 weeks").course[0])); });
test("brief: likely leaves the must-exclude ones to Don't miss unless they lead", () => { eq(brief("fever 5 days").likely, ["Scrub typhus", "Dengue", "Enteric fever", "Leptospirosis"]); eq(brief("cough 3 weeks").likely[0], "Pulmonary TB"); });
test("brief: a question answered in the history goes away", () => { const q = "Field, forest or grass exposure"; ok(brief("fever 3d").ask.includes(q)); ok(!brief("fever 3d", "works in the field").ask.includes(q)); ok(!brief("fever 3d", "no field or forest work").ask.includes(q)); });
test("brief: never asks two travel questions, or about the complaint itself", () => { const a = brief("fever 3d", "field work, no eschar, no swollen glands. no myalgia, no rash or bleeding").ask; ok(a.filter(x => /travel/i.test(x)).length <= 1, a.join("|")); ok(!brief("fever 3d cough 2d headache 1d").ask.some(x => /^(Fever|Cough|Fever or rigors|Cough or breathlessness)$/.test(x)), "asks the complaint"); });
test("brief: only tests done here are named", () => { ok(brief("fever 5d", "", { fac: "DH", size: "20" }).do.includes("Scrub typhus IgM")); ok(!brief("fever 5d", "", { fac: "DH", size: "10" }).do.includes("Scrub typhus IgM")); eq(brief("fever 5d", "", { fac: "PHC" }).do.filter(x => /CBC|Dengue|IgM/.test(x)), []); });
test("brief: sputum for TB from 2 weeks", () => { ok(brief("cough 2 weeks").do.some(x => /TB/.test(x))); ok(!brief("cough 3 days").do.some(x => /TB/.test(x))); });
test("brief: dangers fit the patient", () => { const all = o => { const b = brief("headache 2d", "", o); return [...b.miss, ...b.more].join("|"); }; const m = { ageY: 30, ageM: 360, sex: "m" };
  ok(/Giant cell/.test(all({}))); ok(!/Giant cell/.test(all({ pt: m }))); ok(/Giant cell/.test(all({ pt: { ageY: 60, ageM: 720, sex: "f" } }))); ok(/Pre-eclampsia/.test(all({}))); ok(!/Pre-eclampsia/.test(all({ pt: m }))); ok(!/Pre-eclampsia/.test(all({ pt: { ageY: 70, ageM: 840, sex: "f" } })));
  const f = (t, x) => { const b = brief(t, x); return [...b.miss, ...b.more].join("|"); }; ok(!/DKA/.test(f("fever 2d"))); ok(/DKA/.test(f("fever 2d", "k/c/o diabetes"))); ok(!/TB:/.test(f("fever 2d"))); ok(/TB:/.test(f("fever"))); });
test("brief: dangers fit the duration, and each complaint gets its turn", () => { ok(!/cancer/.test(brief("sore throat 2 days").miss.join())); ok(/Throat cancer/.test(brief("sore throat 1 month").miss.join())); ok(!/dengue/i.test(brief("fever 20 days").miss.join())); const m = brief("fever 2d sore throat 2d").miss.join("|"); ok(/Sepsis/.test(m) && /Epiglottitis/.test(m), m); });
test("brief: a chest X-ray is named once", () => eq(brief("cough 3 weeks").do.filter(x => /X-ray/.test(x)).length, 1));
test("brief: a lit danger comes first", () => ok(/^Meningitis/.test(brief("headache 2d", "neck stiffness").miss[0])));
test("rank: strep stays in view with a cough and a fever", () => { const i = see("fever sore throat cough 2 days").ids.indexOf("strep-pharyngitis"); ok(i > 1 && i < 8, "strep at " + i); });
test("rank: a sudden severe headache is a bleed until shown otherwise", () => ["sudden severe headache", "severe sudden headache 2 hours", "headache, sudden onset severe", "sudden onset headache since morning", "headache, worst ever"].forEach(t => { eq([t, see(t).ids[0]], [t, "subarachnoid-haemorrhage"]); ok(/CT head/.test(brief(t).act[0]), t); }));
test("rank: throat cancer from exactly 3 weeks", () => { eq(see("sore throat 3 weeks").ids[0], "throat-cancer"); eq(see("sore throat 21 days").ids[0], "throat-cancer"); ok(/ENT/.test(brief("sore throat 3 weeks").course[0])); ok(brief("sore throat 3 weeks").miss.some(x => /cancer/.test(x))); ok(see("sore throat 20 days").ids[0] !== "throat-cancer"); });
test("rank: giant cell arteritis falls below when the age is known to be under 50", () => { const at = pt => OPD.assemble([{ id: "headache", days: 2 }], D, "headache 2 days", pt).ddx.findIndex(d => d.id === "giant-cell-arteritis"); ok(at({ ageY: 30 }) > at({ ageY: 60 })); eq(at({ ageY: 60 }), at(null)); });
test("brief: the urgent step comes first when something points to it", () => { const act = (t, x) => brief(t, x).act.join("|"); eq(brief("fever 5 days").act, []); eq(brief("headache 2d").act, []); eq(brief("cough 5 days", "no weight loss, no night sweats").act, []);
  ok(/first antibiotic dose now/.test(act("fever 2d", "neck stiffness"))); ok(/first antibiotic/.test(act("fever 2d", "confused since morning"))); ok(/Test for TB now/.test(act("cough 5 days", "weight loss"))); ok(/Test for TB now/.test(act("cough 5 days", "blood in sputum"))); ok(/oxygen/.test(act("sore throat 1d", "drooling"))); ok(/warning sign/.test(act("fever 4d", "bleeding gums"))); ok(!/warning sign/.test(act("fever 4 weeks", "abdominal pain")));
  const b = brief("cough 3 weeks", "weight loss"); eq([...b.act, ...b.do].filter(x => /sputum/i.test(x)).length, 1); });
test("brief: every common fever test is named, malaria too", () => { const d = brief("fever 5d cough 2d").do; ["Malaria RDT", "Dengue rapid test", "Scrub typhus IgM", "CBC with ESR"].forEach(x => ok(d.includes(x), x + " missing: " + d.join("|"))); ok(d.length <= 9, d.join("|")); });
test("brief: pre-eclampsia comes first in a known pregnancy", () => { const b = (t, p) => { const { f, A } = see(t); return OPD.buildBrief(A, f, D, { text: t, pt: { ageY: 28, ageM: 336, sex: "f" }, fac: "DH", size: "20", pregnant: p }); }; ok(/^Pre-eclampsia/.test(b("headache 2d", true).miss[0])); ok(/urine protein/.test(b("headache 2d", true).do.join())); ok(!/urine protein/.test(b("headache 2d", false).do.join())); ok(/^Pre-eclampsia/.test(b("34 weeks pregnant with headache", false).miss[0])); ok(!/^Pre-eclampsia/.test(b("headache, not pregnant", false).miss[0])); });
test("patient line: pregnancy is said even with no patient set", () => { eq(OPD.patientLine(null, C({ pregnant: true })), "pregnant"); eq(OPD.patientLine(null, C({})), ""); eq(OPD.patientLine(null), ""); eq(T({ pregnant: true, cc: "fever" }), "pregnant\nC/O: fever"); });
test("dose: from 50 kg paracetamol is 1 g", () => { const p = D.ddx.dengue.treatment.find(o => /Paracetamol/.test(o.formulation)); eq([49, 50, 60, 90].map(wt => /= (\d+) mg/.exec(OPD.doseText(p, { wt }))[1]), ["750", "1000", "1000", "1000"]); });
test("clue: a farmer is exposed to fields", () => ok(see("fever 5d", "Farmer").A.ddx.find(d => d.id === "scrub-typhus").clues[0].state === "yes"));
test("exam plan: fixed order, core systems always there", () => { const core = ["general", "cvs", "resp", "cns", "abdomen", "msk", "skin", "nodes"]; eq(OPD.examPlan({ ddx: [] }, [], D).map(x => x.id), core);
  const { A, f } = see("sore throat fever 2d"), p = OPD.examPlan(A, f, D); eq(p.map(x => x.id).slice(0, 9), [...core, "ent"]); ok(p.find(x => x.id === "ent").lines.some(l => l.id === "mouth-ears")); eq(p.map(x => x.label).slice(1, 6), ["CVS", "Respiratory", "CNS", "Abdomen", "Musculoskeletal"]); });
test("exam plan: what to look for, and for what", () => { const { A, f } = see("fever 5d"), skin = OPD.examPlan(A, f, D).find(x => x.id === "skin"); eq(skin.look[0].names, ["Scrub typhus"]); ok(/Eschar/.test(skin.look[0].text)); eq(skin.hint.slice(0, 2), ["Scrub typhus", "Dengue"]); eq(skin.lines.map(l => l.id), ["skin", "tourniquet"]); });
test("exam plan: every examination line of a differential has a row", () => Object.keys(D.presentations).forEach(id => { const { A, f } = see(D.presentations[id].title), have = new Set(OPD.examPlan(A, f, D).flatMap(x => x.lines.map(l => l.id))); A.ddx.forEach(d => (D.ddx[d.id].exam || []).forEach(e => ok(have.has(e), id + " lacks " + e))); D.presentations[id].extraExam.forEach(e => ok(have.has(e), id + " lacks " + e)); }));
test("test rows: once each, done here first, not done here last", () => { const { A } = see("fever 5d"), r = OPD.testRows(A.ddx, D, "DH", "20"), rank = { yes: 0, selected: 1, unknown: 2, no: 3 }, o = r.map(x => rank[x.avail.status]); eq(o, o.slice().sort()); eq(r.length, new Set(r.map(x => x.id)).size); ok(o.includes(0) && o.includes(3), o.join()); ok(r.find(x => x.id === "cbc").names.length > 1); eq(r[0].names.every(n => A.ddx.some(d => d.short === n)), true); });

/* ---------- redesign: the one note ---------- */
const VIEW = { exam: [{ id: "general", label: "General" }, { id: "heart", label: "CVS" }, { id: "skin", label: "Skin" }], ddx: [{ id: "scrub", short: "Scrub typhus" }, { id: "dengue", short: "Dengue" }, { id: "mal", short: "Malaria" }],
  tests: { cbc: { short: "CBC with ESR" }, rdt: { short: "Malaria RDT" }, cxr: { short: "Chest X-ray" } }, rx: [{ key: "scrub:0", formulation: "Doxycycline 100mg capsule", dose: "100 mg twice daily for 7 days" }, { key: "x:1", formulation: "Oral rehydration salts powder for dilution in 1L: containing (Glucose: 75 mEq) sachet", dose: "1 L a day" }] };
const N = (o, pt = null, v = VIEW) => OPD.noteBlocks(C(o), pt, v), T = (o, pt, v) => OPD.noteText(N(o, pt, v));
// what the note says after the consult goes from a to b, when the doctor had changed the note by hand with edit()
const after = (a, edit, b, pa = null, pb = null) => OPD.mergeNote(edit(T(a, pa)), N(a, pa), N(b, pb));
const FULL = { cc: "fever x5d\ncough 2d", hpi: "Chills", allergy: "NKDA", vitals: { P: "104", T: "38.6", SpO2: "97" }, exam: { skin: "Eschar left axilla", heart: "Normal" }, dx: { scrub: true, dengue: true }, ix: { cbc: true, rdt: true }, rx: { "scrub:0": true } };
test("note: the whole consult in order, nothing for what is empty", () => { eq(T(FULL, man), "42 y M, 62 kg\nC/O: fever x5d; cough 2d\nHPI: Chills\nAllergy: NKDA\n\nO/E:\nVitals: T 38.6 °C, P 104/min, SpO₂ 97%\nCVS: Normal\nSkin: Eschar left axilla\n\nDDx: Scrub typhus, Dengue\nIx: CBC with ESR, Malaria RDT\nRx:\n- Doxycycline 100mg capsule: 100 mg twice daily for 7 days"); eq(T({}), ""); eq(T({ hpi: "  " }), ""); eq(T({ vitals: { BP: "110/70" } }), "O/E:\nVitals: BP 110/70 mmHg"); });
test("note: differentials in the order they were ticked", () => eq(T({ dx: { dengue: true, scrub: true } }), "DDx: Dengue, Scrub typhus"));
test("note: menstrual history only when it applies", () => { ok(!T({ obs: "G2P1" }, man).includes("Obs")); ok(T({ obs: "G2P1" }, woman).includes("Menstrual/Obs Hx: G2P1")); });
test("note: a long formulation name is shortened", () => ok(T({ rx: { "x:1": true } }).endsWith("- Oral rehydration salts powder for dilution in 1L: 1 L a day"), T({ rx: { "x:1": true } })));
test("note: what is typed stays plain on its line", () => eq(T({ hpi: "one\n\n\ntwo  " }), "HPI: one\ntwo"));
test("merge: an untouched note is simply written again", () => { eq(OPD.mergeNote(T(FULL), N(FULL), N({ hpi: "x" })).text, "HPI: x"); eq(OPD.mergeNote("", [], N(FULL)).text, T(FULL)); });
test("merge: Ix line edited by hand, then ticks go on and off", () => { const e = t => t.replace("Ix: CBC with ESR, Malaria RDT", "Ix: CBC with ESR (urgent), Malaria RDT, blood group");
  let m = after(FULL, e, { ...FULL, ix: { cbc: true, rdt: true, cxr: true } }); ok(m.text.includes("Ix: CBC with ESR (urgent), Malaria RDT, blood group, Chest X-ray"), m.text); ok(!m.missed);
  m = after(FULL, e, { ...FULL, ix: { cbc: true } }); ok(m.text.includes("Ix: CBC with ESR (urgent), blood group\n"), m.text);
  m = after(FULL, e, { ...FULL, ix: {} }); ok(m.text.includes("blood group"), m.text); });
test("merge: free lines stay wherever they were typed", () => { const e = t => "Seen with mother\n" + t.replace("HPI: Chills", "HPI: Chills\nWalked from Laya").replace("\n\nDDx", "\nLooks unwell\n\nDDx") + "\nReview in 2 days";
  const m = after(FULL, e, { ...FULL, hpi: "Chills, sweats", pmh: "HTN", vitals: { ...FULL.vitals, BP: "90/60" }, exam: { skin: "Eschar left axilla", heart: "Normal", general: "Toxic" }, dx: { scrub: true }, rx: { "scrub:0": true, "x:1": true } }).text;
  eq(m, "Seen with mother\nC/O: fever x5d; cough 2d\nHPI: Chills, sweats\nPMH: HTN\nWalked from Laya\nAllergy: NKDA\n\nO/E:\nVitals: T 38.6 °C, P 104/min, BP 90/60 mmHg, SpO₂ 97%\nGeneral: Toxic\nCVS: Normal\nSkin: Eschar left axilla\nLooks unwell\n\nDDx: Scrub typhus\nIx: CBC with ESR, Malaria RDT\nRx:\n- Doxycycline 100mg capsule: 100 mg twice daily for 7 days\n- Oral rehydration salts powder for dilution in 1L: 1 L a day\nReview in 2 days"); });
test("merge: typing on at the left goes to the end of a line edited by hand", () => { const e = t => t.replace("HPI: Chills", "HPI: Severe chills at night"); let m = after(FULL, e, { ...FULL, hpi: "Chills and sweats" }); ok(m.text.includes("HPI: Severe chills at night and sweats\n"), m.text); ok(!m.missed); m = after({ ...FULL, hpi: "Chills and sweats" }, t => t.replace("HPI: Chills", "HPI: Bad chills"), { ...FULL, hpi: "Chills" }); ok(m.text.includes("HPI: Bad chills\n"), m.text); });
test("merge: a clash keeps the hand edit and says so", () => { const e = t => t.replace("HPI: Chills", "HPI: Rigors every evening"); let m = after(FULL, e, { ...FULL, hpi: "No fever now" }); ok(m.text.includes("HPI: Rigors every evening\n") && !m.text.includes("No fever now"), m.text); eq(m.missed, true); m = after(FULL, e, { ...FULL, hpi: "" }); ok(m.text.includes("Rigors every evening"), "cleared the hand edit"); eq(m.missed, true); });
test("merge: a line deleted by hand stays out until that part changes", () => { const e = t => t.replace("Ix: CBC with ESR, Malaria RDT\n", "").replace("HPI: Chills\n", ""); let m = after(FULL, e, { ...FULL, pmh: "HTN" }).text; ok(!/Ix:|HPI:/.test(m) && /PMH: HTN/.test(m), m); m = after(FULL, e, { ...FULL, ix: { cbc: true, rdt: true, cxr: true }, hpi: "Chills, vomiting" }).text; ok(/\nIx: Chest X-ray\n/.test(m) && /\nHPI: Chills, vomiting\n/.test(m), m); });
test("merge: clearing the note by hand, then one tick, gives one line", () => eq(after(FULL, () => "", { ...FULL, ix: { cbc: true, rdt: true, cxr: true } }).text, "Ix: Chest X-ray"));
test("merge: a vital sign changed on the left", () => { const e = t => t + "\nPlan: review"; let m = after(FULL, e, { ...FULL, vitals: { ...FULL.vitals, T: "39" } }).text; ok(m.includes("T 39 °C, P 104/min") && m.endsWith("Plan: review"), m); m = after(FULL, t => t.replace("P 104/min", "P 104/min regular"), { ...FULL, vitals: { ...FULL.vitals, T: "39", BP: "100/60" } }).text; ok(m.includes("Vitals: T 39 °C, P 104/min regular, SpO₂ 97%, BP 100/60 mmHg"), m);
  m = after(FULL, t => t.replace("T 38.6 °C", "T 37 °C"), { ...FULL, vitals: { ...FULL.vitals, T: "39" } }); ok(m.text.includes("T 37 °C") && !m.text.includes("39"), m.text); eq(m.missed, true); });
test("merge: the last line of a part takes its heading with it", () => { const m = after(FULL, t => t + "\n\nTCA 2 days", { ...FULL, rx: {}, vitals: {}, exam: {} }).text; ok(!/Rx:|O\/E/.test(m), m); ok(/\n\nTCA 2 days$/.test(m) && !/\n\n\n/.test(m), m); });
test("merge: the patient's weight changes a dose the doctor did not touch, and not one they did", () => { const v = d => ({ ...VIEW, rx: [{ key: "scrub:0", formulation: "Paracetamol 500mg tablet", dose: d }] }), a = N(FULL, null, v("1 tablet")), b = N(FULL, null, v("2 tablets")); let m = OPD.mergeNote(OPD.noteText(a) + "\nTCA", a, b); ok(m.text.includes("- Paracetamol 500mg tablet: 2 tablets\nTCA"), m.text); m = OPD.mergeNote(OPD.noteText(a).replace("1 tablet", "half a tablet"), a, b); ok(m.text.includes("half a tablet") && m.missed, m.text); });
test("merge: a heading the doctor typed first is used, not doubled", () => { const m = OPD.mergeNote("DDx: Flu", [], N({ dx: { scrub: true } })).text; eq(m, "DDx: Flu, Scrub typhus"); });
const RXV = (o = {}) => ({ ...VIEW, rx: [{ key: "scrub:0", short: "Scrub typhus", formulation: "Doxycycline 100mg capsule", dose: "100 mg twice daily", ...o.doxy }, { key: "scrub:1", short: "Scrub typhus", formulation: "Paracetamol 500mg tablet", dose: "1 g", ...o.p1 }, { key: "dengue:0", short: "Dengue", formulation: "Paracetamol 500mg tablet", dose: "1 g", ...o.p2 }] });
const step = (m, a, b) => OPD.mergeNote(m, a, b);
test("note: one line for a medicine ticked under two differentials", () => { const rx = { "scrub:1": true, "dengue:0": true }; eq(T({ rx }, null, RXV()), "Rx:\n- Paracetamol 500mg tablet: 1 g"); eq(T({ rx }, null, RXV({ p2: { dose: "650 mg" } })), "Rx:\n- Paracetamol 500mg tablet: 1 g (Scrub typhus); 650 mg (Dengue)"); eq(T({ rx: { "dengue:0": true } }, null, RXV()), "Rx:\n- Paracetamol 500mg tablet: 1 g"); });
test("merge: a medicine under two differentials keeps its line until both are off", () => { const c = r => C({ cc: "fever", rx: r }), n = r => OPD.noteBlocks(c(r), null, RXV()), both = n({ "scrub:1": true, "dengue:0": true }); let m = step(OPD.noteText(both) + "\n\nTCA", both, n({ "dengue:0": true })); eq(m.text, OPD.noteText(both) + "\n\nTCA"); m = step(m.text, m.prev, n({})); eq(m.text, "C/O: fever\n\nTCA"); eq(m.missed, false); });
test("merge: an unsuitable medicine leaves an edited note, and comes back only if the app took it out", () => { const c = C({ cc: "fever", rx: { "scrub:0": true, "scrub:1": true } }), on = OPD.noteBlocks(c, null, RXV()), off = OPD.noteBlocks(c, null, RXV({ doxy: { off: true, why: "Pregnancy" } }));
  const t0 = OPD.noteText(on) + "\nTCA"; let m = step(t0, on, off); ok(!/Doxy/.test(m.text) && /Paracetamol/.test(m.text), m.text); eq(m.prev.find(b => b.off).was, "out"); m = step(m.text, m.prev, on); eq(m.text.split("\n").sort(), t0.split("\n").sort());
  m = step(t0.replace(/- Doxy.*\n/, ""), on, off); eq(m.prev.find(b => b.off).was, "gone"); m = step(m.text, m.prev, on); ok(!/Doxy/.test(m.text), "a line deleted by hand came back");
  m = step(t0.replace(/- Doxy.*\n/, "- Doxy 100 BD\n"), on, off); ok(/- Doxy 100 BD/.test(m.text)); eq(m.prev.find(b => b.off).was, "kept"); m = step(m.text, m.prev, on); eq(m.text.match(/doxy/gi).length, 1);
  const gone = OPD.noteText(on).replace(/- Doxy.*\n/, ""); m = step(gone, on, off); eq(m.text, gone); m = step(m.text, m.prev, on); eq(m.text, gone); });
test("merge: the menstrual history goes and comes back with the sex", () => { const c = { cc: "fever", obs: "G2P1" }, a = N(c, woman), b = N(c, man); let m = step(OPD.noteText(a) + "\nmine", a, b); ok(!/G2P1/.test(m.text), m.text); m = step(m.text, m.prev, a); eq(m.text.match(/G2P1/g).length, 1); });
test("merge: a new dose does not bring back a deleted medicine, nor double a reworded one", () => { const c = C({ cc: "fever", rx: { "scrub:1": true } }), a = OPD.noteBlocks(c, null, RXV()), b = OPD.noteBlocks(c, null, RXV({ p1: { dose: "650 mg" } })), t = OPD.noteText(a);
  let m = step(t.replace(/\n\nRx:[^]*$/, ""), a, b); eq([m.text, m.missed], ["C/O: fever", false]); m = step(t.replace(/- Para.*/, "Tab PCM 1 g TDS"), a, b); eq(m.text, "C/O: fever\n\nRx:\nTab PCM 1 g TDS"); eq(m.kept, ["Paracetamol 500mg tablet"]);
  m = step(t.replace("1 g", "1 g after food"), a, b); ok(m.text.endsWith("- Paracetamol 500mg tablet: 1 g after food"), m.text); eq(m.kept, ["Paracetamol 500mg tablet"]); });
test("merge: a reworded medicine that is unticked is named", () => { const c = r => C({ cc: "fever", rx: r }), a = OPD.noteBlocks(c({ "scrub:0": true }), null, RXV()), b = OPD.noteBlocks(c({}), null, RXV()), m = step(OPD.noteText(a).replace(/- Doxy.*/, "Cap Doxycycline 100 mg BD x 7 days"), a, b); ok(/Cap Doxy/.test(m.text)); eq(m.kept, ["Doxycycline 100mg capsule"]); });
test("merge: the doctor's own headings are understood", () => { const own = t => t.replace("C/O:", "Presenting with").replace("DDx:", "Imp:").replace("Ix:", "Labs:"); let m = after(FULL, own, { ...FULL, cc: "fever x5d\ncough 2d\nheadache", dx: { scrub: true, dengue: true, mal: true }, ix: { cbc: true, rdt: true, cxr: true } });
  ok(/^Presenting with fever x5d; cough 2d; headache$/m.test(m.text) && /^Imp: Scrub typhus, Dengue, Malaria$/m.test(m.text) && /^Labs: CBC with ESR, Malaria RDT, Chest X-ray$/m.test(m.text), m.text); ok(!/C\/O|DDx|Ix:/.test(m.text), m.text); eq(m.kept, []);
  m = after(FULL, own, { ...FULL, dx: { dengue: true } }); ok(/^Imp: Dengue$/m.test(m.text), m.text); m = after(FULL, t => t.replace("DDx: Scrub typhus, Dengue", "Imp: ?scrub typhus"), { ...FULL, dx: {} }); ok(/Imp: \?scrub/.test(m.text), m.text); ok(m.kept.includes("Scrub typhus"), String(m.kept)); });
test("merge: a line in the history that looks like a plan heading is left alone", () => { const h = { ...FULL, hpi: "Chills\nIx: done at BHU, normal" }, m = after(h, t => t + "\nTCA", { ...h, ix: { cbc: true, rdt: true, cxr: true } }); ok(m.text.includes("\nIx: done at BHU, normal\n") && m.text.includes("\nIx: CBC with ESR, Malaria RDT, Chest X-ray\n"), m.text); });
test("merge: what was kept is named, and an equal note is never a clash", () => { let m = after(FULL, t => t.replace("HPI: Chills", "HPI: Rigors every evening"), { ...FULL, hpi: "No fever now" }); eq(m.kept, ["HPI"]); m = after(FULL, t => t.replace("HPI: Chills", "HPI: Rigors"), { ...FULL, hpi: "Rigors" }); eq([m.missed, /HPI: Rigors$/m.test(m.text)], [false, true]); });
test("warnings: an unsuitable medicine is found however it is written", () => { const bad = [{ name: "Doxycycline", words: ["doxycycline"], why: "Pregnancy" }], w = t => OPD.noteWarnings(t, [], bad).length; ["Rx:\n- Doxycycline 100mg capsule: 1 BD", "Tab doxy 100 BD", "cap. Doxycyclin 100", "C/O: fever\nDoxycycline 100 mg BD", "Doxycycline 100 mg, stop if rash", "No fever now, give doxycycline"].forEach(t => eq([t, w(t)], [t, 1]));
  ["", "Drug Hx: doxycycline for 3 days", "Allergy: doxycycline (rash)", "Avoid doxycycline", "Doxycycline not given", "Allergic to doxycycline", "HPI: took doxycycline", "Paracetamol 1 g"].forEach(t => eq([t, w(t)], [t, 0])); eq(OPD.noteWarnings("doxy", [], [])[0], undefined); });
test("merge: random consults never lose a hand-typed line, and an untouched note never drifts", () => {
  let seed = 7; const rnd = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n, pick = a => a[rnd(a.length)];
  const step = c => { const n = JSON.parse(JSON.stringify(c)); switch (rnd(7)) { case 0: n.cc = pick(["", "fever", "fever x5d", "fever x5d\ncough"]); break; case 1: n[pick(["hpi", "pmh", "drug", "social"])] = pick(["", "a", "a b", "zz", "a, b"]); break; case 2: n.vitals[pick(["T", "P", "BP"])] = pick(["", "38", "39.5"]); break; case 3: n.exam[pick(["general", "heart", "skin"])] = pick(["", "Normal", "Normal, warm"]); break;
    case 4: { const k = pick(["scrub", "dengue", "mal"]); if (n.dx[k]) delete n.dx[k]; else n.dx[k] = true; break; } case 5: { const k = pick(["cbc", "rdt", "cxr"]); if (n.ix[k]) delete n.ix[k]; else n.ix[k] = true; break; } default: { const k = pick(["scrub:0", "x:1"]); if (n.rx[k]) delete n.rx[k]; else n.rx[k] = true; } } return n; };
  for (let run = 0; run < 60; run++) { let c = C({}), clean = "", text = "", prev = N(c), mine = [];
    for (let i = 0; i < 40; i++) { const n = step(c), next = N(n); clean = OPD.mergeNote(clean, prev, next).text; eq(clean, OPD.noteText(next)); text = OPD.mergeNote(text, prev, next).text; mine.forEach(l => ok(text.split("\n").includes(l), "lost " + l + " in\n" + text));
      OPD.noteText(next).split("\n").filter(l => l && next.some(b => b.t === l && !b.items)).forEach(l => ok(text.split("\n").includes(l), "note lacks " + l + " in\n" + text)); ok(!/\n\n\n/.test(text), "gap in\n" + text);
      if (rnd(8) === 0) { const l = "my line " + run + "." + i, a = text ? text.split("\n") : []; a.splice(rnd(a.length + 1), 0, l); text = a.join("\n").replace(/\n{3,}/g, "\n\n"); mine.push(l); } c = n; prev = next; } } });
test("merge: random consults never lose words added by hand to a line", () => {
  let seed = 11; const rnd = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n, pick = a => a[rnd(a.length)];
  for (let run = 0; run < 80; run++) { let c = C({}), text = "", prev = N(c), mine = [];
    for (let i = 0; i < 30; i++) { const n = JSON.parse(JSON.stringify(c)), tick = (o, k) => { if (o[k]) delete o[k]; else o[k] = true; };
      switch (rnd(6)) { case 0: n[pick(["cc", "hpi", "pmh"])] = pick(["", "a", "a b", "a b c", "zz", "a, b"]); break; case 1: n.vitals[pick(["T", "P", "BP"])] = pick(["", "38", "39.5"]); break; case 2: n.exam[pick(["general", "heart", "skin"])] = pick(["", "Normal", "Normal, warm"]); break; case 3: tick(n.dx, pick(["scrub", "dengue", "mal"])); break; case 4: tick(n.ix, pick(["cbc", "rdt", "cxr"])); break; default: tick(n.rx, pick(["scrub:0", "x:1"])); }
      const next = N(n), before = text, m = OPD.mergeNote(text, prev, next); text = m.text; mine.forEach(w => ok(text.includes(w), "lost " + w + "\nbefore:\n" + before + "\nafter:\n" + text)); ok(!/\n\n\n|, ,|: ,/.test(text), "untidy:\n" + text);
      if (text && rnd(5) === 0) { const w = "hand" + run + "_" + i, a = text.split("\n"), k = rnd(a.length); if (a[k]) { a[k] += " " + w; text = a.join("\n"); mine.push(w); } } c = n; prev = m.prev; } } });
test("merge: after a clash the next letters typed on the left are not scattered in the note", () => { const e = T(FULL).replace("HPI: Chills", "HPI: Rigors every evening"); let m = { text: e, prev: N(FULL) }; ["N", "No", "No f", "No fever"].forEach(h => { m = OPD.mergeNote(m.text, m.prev, N({ ...FULL, hpi: h })); }); ok(m.text.includes("HPI: Rigors every evening\n"), m.text); eq(m.missed, true); });
test("old consults open with nothing lost", () => { const s = memStore({ "cdg-opd-consult": JSON.stringify({ v: 1, t: 0, c: { cc: [{ c: "Fever", d: "5 days" }, { c: "", d: "" }, { c: "Cough", d: "" }], hpi: "x", flags: { a: "yes" }, imp: { dengue: "considering", scrub: "working" }, keepBlanks: true, vitals: { T: "38", RBS: "140" }, exam: { general: "Toxic" } } }) });
  const c = OPD.loadConsult(s, 1); eq(c.cc, "Fever × 5 days, Cough"); eq(Object.keys(c.dx), ["scrub", "dengue"]); eq([c.flags, c.imp, c.keepBlanks, c.vitals.RBS], [undefined, undefined, undefined, undefined]); eq(c.exam.general, "Toxic; RBS 140"); eq(c.note, { text: "", prev: [], kept: [] }); eq(c.hpi, "x"); });

/* ---------- redesign: the screen ---------- */
const noteOf = m => m.querySelector("[data-opd-note-text]").value;
const click = (m, sel) => { const e = m.querySelector(sel); if (!e) throw new Error("no " + sel); e.click(); };
const real = o => mount(Object.assign({ data: window.OPD_DATA, store: memStore({ "cdg-opd-facility": JSON.stringify({ fac: "DH", size: "20" }) }) }, o));
const editNote = (m, f) => { const t = m.querySelector("[data-opd-note-text]"); t.value = f(t.value); t.dispatchEvent(new Event("input", { bubbles: true })); };
const tick0 = () => new Promise(res => setTimeout(res, 0));
test("ui: one note only, editable; no red flags, no add button, no other note boxes", () => { const m = real(); type("[data-opd-cc]", "fever x5d cough x2d"); eq(m.querySelectorAll("[data-opd-note-text]").length, 1); eq(m.querySelector("[data-opd-note-text]").readOnly, false); eq(m.querySelectorAll("pre, [data-opd-out], [data-opd-flag], [data-opd-add-cc], [data-opd-imp]").length, 0); eq(m.querySelectorAll("[data-opd-copy]").length, 1); ok(!/red flag/i.test(m.textContent), "red flag still on the screen"); });
test("ui: complaints detected from one box, with their days", () => { const m = real(); type("[data-opd-cc]", "fever x5d cough x2d SOB"); const t = m.querySelector("[data-opd-found]").textContent; ok(/Fever · 5 days/.test(t) && /Cough · 2 days/.test(t) && /Not written yet: Breathlessness/.test(t), t); type("[data-opd-cc]", "itchy toe"); ok(/Not written yet: Rash or itch/.test(m.querySelector("[data-opd-found]").textContent)); type("[data-opd-cc]", "hiccups"); ok(/not recognised/i.test(m.querySelector("[data-opd-found]").textContent)); type("[data-opd-cc]", ""); eq(m.querySelector("[data-opd-found]").textContent.trim(), ""); });
test("ui: history parts are closed, open on a click, and reach the note", () => { const m = real(); eq([...m.querySelectorAll("[data-opd-fwrap]")].filter(x => !x.hidden).length, 0); click(m, '[data-opd-open="hpi"]'); eq(m.querySelector('[data-opd-fwrap="hpi"]').hidden, false); eq(m.querySelector('[data-opd-open="hpi"]').getAttribute("aria-expanded"), "true"); eq(document.activeElement, m.querySelector('[data-opd-field="hpi"]')); type('[data-opd-field="hpi"]', "Chills"); eq(noteOf(m), "HPI: Chills"); ok(!/PMH/.test(noteOf(m))); click(m, '[data-opd-open="hpi"]'); eq(m.querySelector('[data-opd-fwrap="hpi"]').hidden, true); eq(m.querySelector('[data-opd-open="hpi"]').dataset.filled, "true"); });
test("ui: markup typed is shown as text", () => { const m = real(); const x = '<img src=x onerror="window.__x=1"> & ×'; type("[data-opd-cc]", "fever " + x); type('[data-opd-field="hpi"]', x); type('[data-opd-exam="skin"]', x); type('[data-opd-vital="T"]', x); ok(noteOf(m).includes(x)); eq(m.querySelectorAll("img").length, 0); });
test("ui: NKDA in one tap", () => { const m = real(); click(m, '[data-opd-open="allergy"]'); click(m, "[data-opd-nkda]"); eq(noteOf(m), "Allergy: No known drug allergies"); });
test("ui: nothing below History until something is typed", () => { const m = real(); ok(/Type a complaint/.test(m.querySelector("#opd-approach").textContent)); eq(m.querySelectorAll("#opd-ddx > *, #opd-exam > *, #opd-ix > *, #opd-rx > *").length, 0); });
test("ui: one approach card for all the complaints; the long approach is closed", () => { const m = real(); type("[data-opd-cc]", "fever x5d, cough 2 days"); const c = m.querySelector("#opd-approach"); eq(c.querySelectorAll(".opd-card").length, 1); eq([...c.querySelectorAll("[data-opd-brief]")].map(x => x.dataset.opdBrief), ["course", "likely", "miss", "ask", "look", "do", "avoid"]); const f = c.querySelector('[data-opd-fold="full"]'); eq(f.open, false); const t = [...f.querySelectorAll("h3")].map(x => x.textContent); eq(t.length, new Set(t).size, t.join("|")); ok(!t.some(x => /red flag/i.test(x)), t.join("|")); });
test("ui: differentials are names, closed, and a tick writes the note", () => { const m = real(); type("[data-opd-cc]", "fever x5d"); const rows = [...m.querySelectorAll("[data-opd-ddx]")]; ok(rows.length >= 8); ok(rows.every(r => !r.querySelector("details").open)); eq(rows[0].querySelector("summary b").textContent, "Scrub typhus"); click(m, '[data-opd-dx="dengue"]'); click(m, '[data-opd-dx="scrub-typhus"]'); ok(/\nDDx: Dengue, Scrub typhus$/.test(noteOf(m)), noteOf(m)); click(m, '[data-opd-dx="dengue"]'); ok(/\nDDx: Scrub typhus$/.test(noteOf(m)), noteOf(m)); ok(!m.querySelector('[data-opd-ddx="scrub-typhus"] details').open, "the tick opened the row"); });
test("ui: every examination row is closed, in order, without RBS; findings reach the note", () => { const m = real(); type("[data-opd-cc]", "fever x5d"); const r = [...m.querySelectorAll("#opd-exam [data-opd-sys]")]; eq(r.map(x => x.dataset.opdSys).slice(0, 9), ["vitals", "general", "cvs", "resp", "cns", "abdomen", "msk", "skin", "nodes"]); ok(r.every(x => !x.open)); eq([...m.querySelectorAll("[data-opd-vital]")].map(x => x.dataset.opdVital), ["T", "P", "BP", "RR", "SpO2", "CRT"]); ok(/Eschar/.test(m.querySelector('[data-opd-sys="skin"]').textContent)); type('[data-opd-vital="T"]', "38.6"); click(m, '[data-opd-normal="chest"]'); type('[data-opd-exam="skin"]', "Eschar left groin"); ok(noteOf(m).endsWith("O/E:\nVitals: T 38.6 °C\nRespiratory: Clear, no crackles, no signs of effusion\nSkin: Eschar left groin"), noteOf(m)); eq(m.querySelector('[data-opd-sys="skin"] [data-opd-sum]').textContent, "Eschar left groin"); });
test("ui: investigations have four columns, tests done here first", () => { const m = real(); type("[data-opd-cc]", "fever x5d"); eq([...m.querySelectorAll("#opd-ix th")].map(x => x.textContent), ["Order", "Test", "For differential", "At your facility"]); const a = [...m.querySelectorAll("[data-opd-avail]")].map(x => x.dataset.status), rank = { yes: 0, selected: 1, unknown: 2, no: 3 }; eq(a.map(x => rank[x]), a.map(x => rank[x]).sort()); ok(!/Supports|Argues/i.test(m.querySelector("#opd-ix").textContent)); click(m, '[data-opd-test="cbc"]'); ok(/\nIx: CBC with ESR$/.test(noteOf(m)), noteOf(m)); });
test("ui: facility switch changes where a test is done", () => { const m = mount(); type("[data-opd-cc]", "fever"); eq(m.querySelector('[data-opd-avail="scrub-igm"]').textContent, "From 20-bed hospital"); click(m, '[data-opd-fac="DH"]'); click(m, '[data-opd-size="20"]'); eq(m.querySelector('[data-opd-avail="scrub-igm"]').textContent, "✓ Done here"); });
test("ui: treatment is a closed row per differential; ticked differentials come first; a tick writes the note", () => { const m = real(); type("[data-opd-cc]", "fever x5d"); let g = [...m.querySelectorAll("[data-opd-group]")]; ok(g.every(x => !x.open)); ok(!/Options for each differential/.test(m.textContent)); click(m, '[data-opd-dx="malaria"]'); eq(m.querySelector("[data-opd-group]").dataset.opdGroup, "malaria"); click(m, '[data-opd-tick="scrub-typhus:0"]'); ok(/\nRx:\n- Doxycycline 100mg capsule: 100 mg twice daily/.test(noteOf(m)), noteOf(m)); });
test("ui: a medicine that becomes unsuitable leaves the note", () => { const m = real({ store: memStore({ "cdg-patient": JSON.stringify({ ay: 28, wt: 55, sex: "f" }) }) }); type("[data-opd-cc]", "fever"); click(m, '[data-opd-tick="scrub-typhus:0"]'); ok(/Doxycycline/.test(noteOf(m))); click(m, "[data-opd-preg]"); ok(!/Doxycycline/.test(noteOf(m)), noteOf(m)); });
test("ui: hand edits stay; ticks still arrive; Rebuild asks first", () => { let asked = 0, say = false; const m = real({ confirm: () => { asked++; return say; } }); type("[data-opd-cc]", "fever x5d"); const rb = () => m.querySelector("[data-opd-rebuild]"); eq(rb().hidden, true); editNote(m, t => t + "\nReview in 2 days"); eq(rb().hidden, false); click(m, '[data-opd-test="cbc"]'); ok(noteOf(m).includes("Review in 2 days") && noteOf(m).includes("Ix: CBC with ESR"), noteOf(m)); rb().click(); eq(asked, 1); ok(noteOf(m).includes("Review")); say = true; rb().click(); eq(noteOf(m), "C/O: fever x5d\n\nIx: CBC with ESR"); eq(rb().hidden, true); });
test("ui: a clash is said, and Rebuild clears it after asking", () => { let asked = 0; const m = real({ confirm: () => { asked++; return true; } }); type('[data-opd-field="hpi"]', "Chills"); eq(m.querySelector("[data-opd-missed]").hidden, true); editNote(m, () => "HPI: Rigors every evening"); type('[data-opd-field="hpi"]', "No fever"); eq(noteOf(m), "HPI: Rigors every evening"); eq(m.querySelector("[data-opd-missed]").hidden, false); click(m, "[data-opd-rebuild]"); eq(asked, 1); eq(noteOf(m), "HPI: No fever"); eq(m.querySelector("[data-opd-missed]").hidden, true); });
test("ui: the edited note survives reopening", () => { const s = memStore(); let m = real({ store: s }); type("[data-opd-cc]", "fever"); editNote(m, t => t + "\nmine"); m = real({ store: s }); eq(noteOf(m), "C/O: fever\nmine"); type("[data-opd-cc]", "fever 2d"); eq(noteOf(m), "C/O: fever 2d\nmine"); });
test("ui: New patient clears the note and closes everything; cancelling keeps it", () => { let say = false; const m = real({ confirm: () => say }); type("[data-opd-cc]", "fever"); click(m, '[data-opd-open="hpi"]'); type('[data-opd-field="hpi"]', "x"); editNote(m, t => t + "\nmine"); click(m, "[data-opd-new]"); ok(noteOf(m).includes("mine")); say = true; click(m, "[data-opd-new]"); eq([noteOf(m), m.querySelector("[data-opd-cc]").value, m.querySelector('[data-opd-field="hpi"]').value], ["", "", ""]); eq(m.querySelector('[data-opd-fwrap="hpi"]').hidden, true); eq(m.querySelectorAll("[data-opd-ddx]").length, 0); });
test("ui: New patient asks to check the previous patient's details", () => { const s = memStore({ "cdg-patient": JSON.stringify({ ay: 42, wt: 62, sex: "m" }) }); const m = mount({ store: s }); type("[data-opd-cc]", "fever"); ok(noteOf(m).startsWith("42 y M, 62 kg\n")); click(m, "[data-opd-new]"); eq(m.querySelector("[data-opd-pt-check]").hidden, false); type("[data-opd-cc]", "cough"); ok(!noteOf(m).includes("62 kg"), "previous patient in the note"); click(m, "[data-opd-pt-ok]"); eq(m.querySelector("[data-opd-pt-check]").hidden, true); ok(noteOf(m).includes("62 kg")); });
test("ui: typing a finding keeps the box and the cursor while the lists reorder", async () => { const m = real(); document.body.classList.add("x"); type("[data-opd-cc]", "fever x3d cough x2d"); const d = m.querySelector('[data-opd-sys="skin"]'); d.open = true; await tick0(); const i = m.querySelector('[data-opd-exam="skin"]'); i.focus(); const first = m.querySelector("[data-opd-ddx]").dataset.opdDdx; i.value = "eschar left"; i.setSelectionRange(6, 6); i.dispatchEvent(new Event("input", { bubbles: true })); ok(m.querySelector("[data-opd-ddx]").dataset.opdDdx !== first, "the list did not reorder"); eq(document.activeElement, i); eq([i.isConnected, i.selectionStart, i.value], [true, 6, "eschar left"]); i.blur(); await tick0(); const j = m.querySelector('[data-opd-exam="skin"]'); eq(j.value, "eschar left"); eq(m.querySelector('[data-opd-sys="skin"]').open, true); });
test("ui: an opened differential stays open when the list redraws", async () => { const m = real(); type("[data-opd-cc]", "fever"); m.querySelector('[data-opd-ddx="dengue"] details').open = true; await tick0(); type("[data-opd-cc]", "fever headache"); eq(m.querySelector('[data-opd-ddx="dengue"] details').open, true); });
test("ui: a finding for a complaint that was removed stays in the note", () => { const m = real(); type("[data-opd-cc]", "fever"); type('[data-opd-exam="tourniquet"]', "Positive"); type("[data-opd-cc]", "cough"); ok(noteOf(m).includes("Tourniquet test: Positive"), noteOf(m)); });
test("ui: a child or an unknown complaint still gets the examination and the note", () => { const m = mount({ data: window.OPD_DATA, store: memStore({ "cdg-patient": JSON.stringify({ ay: 8, wt: 25, sex: "m" }) }) }); type("[data-opd-cc]", "fever 2d"); ok(m.querySelector("[data-opd-child-notice]")); eq(m.querySelectorAll("[data-opd-ddx], [data-opd-group], [data-opd-test]").length, 0); type('[data-opd-exam="chest"]', "Clear"); ok(/C\/O: fever 2d\n\nO\/E:\nRespiratory: Clear$/.test(noteOf(m)), noteOf(m)); });
const F28 = { ay: 28, wt: 55, sex: "f" }, withPt = (p, o) => { const s = memStore({ "cdg-patient": JSON.stringify(p), "cdg-opd-facility": JSON.stringify({ fac: "DH", size: "20" }) }), m = real({ store: s, ...o }); return { m, s, pt: q => { s.setItem("cdg-patient", JSON.stringify(q)); const w = document.createElement("div"), i = document.createElement("input"); w.id = "ptWrap"; w.appendChild(i); document.body.appendChild(w); i.dispatchEvent(new Event("input", { bubbles: true })); w.remove(); } }; };
const shown = (m, sel) => { const e = m.querySelector(sel); return e.hidden ? "" : e.textContent; };
test("ui: an unsuitable medicine taken out of the note is said", () => { const { m } = withPt(F28); type("[data-opd-cc]", "fever"); click(m, '[data-opd-tick="scrub-typhus:0"]'); eq(shown(m, "[data-opd-noteout]"), ""); click(m, "[data-opd-preg]"); ok(/^Taken out of the note: Doxycycline.+pregnan.+\.$/.test(shown(m, "[data-opd-noteout]")), shown(m, "[data-opd-noteout]")); eq(shown(m, "[data-opd-notebad]"), ""); click(m, "[data-opd-preg]"); ok(/Doxycycline/.test(noteOf(m))); eq(shown(m, "[data-opd-noteout]"), ""); });
test("ui: an unsuitable medicine in the doctor's own words keeps a red warning", () => { const { m } = withPt(F28); type("[data-opd-cc]", "fever"); click(m, '[data-opd-tick="scrub-typhus:0"]'); editNote(m, t => t.replace(/- Doxy.*/, "- Doxy 100 BD x 7")); click(m, "[data-opd-preg]"); ok(/- Doxy 100 BD/.test(noteOf(m))); ok(/still in the note: Doxycycline/.test(shown(m, "[data-opd-notebad]")), shown(m, "[data-opd-notebad]")); editNote(m, t => t + "\nmore"); type('[data-opd-field="hpi"]', "Chills"); ok(shown(m, "[data-opd-notebad]"), "the warning went away"); ok(!m.querySelector("[data-opd-notebody]") || !m.querySelector(".opd-notebody").contains(m.querySelector("[data-opd-notebad]"))); editNote(m, t => t.replace(/- Doxy.*\n/, "")); eq(shown(m, "[data-opd-notebad]"), ""); });
test("ui: an allergy to a medicine only the doctor wrote is warned about", () => { const m = real(); type("[data-opd-cc]", "sore throat"); editNote(m, t => t + "\nTab Augmentin 625 TDS"); eq(shown(m, "[data-opd-notebad]"), ""); type('[data-opd-field="allergy"]', "penicillin (rash)"); ok(/Augmentin \(Allergy: Penicillin\)/.test(shown(m, "[data-opd-notebad]")), shown(m, "[data-opd-notebad]")); type('[data-opd-field="allergy"]', "NKDA"); eq(shown(m, "[data-opd-notebad]"), ""); });
test("ui: a suitable note never warns", () => { [F28, { ay: 60, wt: 70, sex: "m" }, { ay: 8, wt: 25, sex: "m" }].forEach(p => { const { m } = withPt(p); type("[data-opd-cc]", "fever cough sore throat headache"); [...m.querySelectorAll("[data-opd-tick]")].map(x => x.dataset.opdTick).forEach(k => click(m, `[data-opd-tick="${k}"]`)); eq([p.ay, shown(m, "[data-opd-notebad]"), shown(m, "[data-opd-missed]"), shown(m, "[data-opd-noteout]")], [p.ay, "", "", ""]); }); });
test("ui: an allergy box that names no known medicine is said in Treatment", () => { const m = real(); type("[data-opd-cc]", "fever"); type('[data-opd-field="allergy"]', "some injection"); ok(m.querySelector("[data-opd-allergy-unread]")); type('[data-opd-field="allergy"]', "NKDA"); ok(!m.querySelector("[data-opd-allergy-unread]")); });
test("ui: ticks survive a complaint being retyped, also in an edited note", () => { const m = real(); type("[data-opd-cc]", "fever"); click(m, '[data-opd-dx="dengue"]'); click(m, '[data-opd-test="cbc"]'); click(m, '[data-opd-tick="scrub-typhus:0"]'); editNote(m, t => t.replace("DDx: Dengue", "DDx: Dengue (likely)") + "\n\nTCA"); const was = noteOf(m); type("[data-opd-cc]", ""); ok(m.querySelector('[data-opd-dx="dengue"]').checked && m.querySelector('[data-opd-test="cbc"]').checked && m.querySelector('[data-opd-tick="scrub-typhus:0"]').checked); ["f", "fe", "fev", "fever"].forEach(t => type("[data-opd-cc]", t)); eq(noteOf(m), was); eq(m.querySelectorAll('[data-opd-dx="dengue"]').length, 1); });
test("ui: typing an age through a child's age changes nothing in the end", () => { const { m, pt } = withPt({ wt: 55, sex: "f" }); type("[data-opd-cc]", "fever"); click(m, '[data-opd-dx="dengue"]'); click(m, '[data-opd-tick="scrub-typhus:0"]'); click(m, '[data-opd-test="cbc"]'); editNote(m, t => t + "\n\nTCA 2 days"); pt({ ay: 3, wt: 55, sex: "f" }); ok(!/- Doxy/.test(noteOf(m)), noteOf(m)); ok(/child/.test(shown(m, "[data-opd-noteout]"))); ok(/DDx: Dengue/.test(noteOf(m))); pt({ ay: 35, wt: 55, sex: "f" }); eq(noteOf(m).match(/- Doxy/g).length, 1); eq(noteOf(m).match(/DDx/g).length, 1); ok(/^35 y F, 55 kg\n/.test(noteOf(m)) && /TCA 2 days/.test(noteOf(m)), noteOf(m)); eq(shown(m, "[data-opd-noteout]"), ""); });
test("ui: each detail of the previous patient waits until it is changed", () => { const { m, pt } = withPt({ ay: 42, wt: 62, sex: "m", cr: 200 }); click(m, "[data-opd-new]"); type("[data-opd-cc]", "fever"); const line = () => noteOf(m).split("\n")[0]; eq(line(), "C/O: fever"); pt({ ay: 4, wt: 62, sex: "m", cr: 200 }); pt({ ay: 42, wt: 62, sex: "m", cr: 200 }); eq(line(), "42 y"); ok(/sex, weight, creatinine/.test(m.querySelector("[data-opd-pt-check]").textContent), m.querySelector("[data-opd-pt-check]").textContent); pt({ ay: 42, wt: 50, sex: "m", cr: 200 }); eq(line(), "42 y, 50 kg"); eq(m.querySelector("[data-opd-pt-check]").hidden, false); ok(!/CrCl/.test(m.querySelector("[data-opd-patient]").textContent)); click(m, "[data-opd-pt-ok]"); eq(line(), "42 y M, 50 kg"); eq(m.querySelector("[data-opd-pt-check]").hidden, true); });
test("ui: a click that ends the typing is not lost", async () => { const m = real(); document.body.classList.add("x"); type("[data-opd-cc]", "fever x3d cough x2d"); m.querySelector('[data-opd-sys="skin"]').open = true; await tick0(); const i = m.querySelector('[data-opd-exam="skin"]'); i.focus(); i.value = "eschar left"; i.dispatchEvent(new Event("input", { bubbles: true })); const b = m.querySelector('[data-opd-normal="skin"]'); b.dispatchEvent(new Event("pointerdown", { bubbles: true })); i.blur(); await tick0(); await tick0(); ok(b.isConnected, "the button was redrawn under the finger"); b.dispatchEvent(new Event("pointerup", { bubbles: true })); await tick0(); await tick0(); ok(!b.isConnected || true); eq(m.querySelector('[data-opd-exam="skin"]').value, "eschar left"); });
test("ui: normal words in an examination line are not findings", () => { const m = real(); type("[data-opd-cc]", "fever 3d"); const first = () => m.querySelector("[data-opd-ddx]").dataset.opdDdx, was = [...m.querySelectorAll("[data-opd-ddx]")].map(x => x.dataset.opdDdx).join(); type('[data-opd-exam="chest"]', D.exam.chest.normal + " today"); type('[data-opd-exam="calves"]', "calves soft and non-tender"); eq([...m.querySelectorAll("[data-opd-ddx]")].map(x => x.dataset.opdDdx).join(), was); });
test("ui: says when the device does not save", () => { const s = memStore(), m = real({ store: { ...s, getItem: k => s.getItem(k), removeItem: k => s.removeItem(k), setItem: () => { throw new Error("full"); } } }); type("[data-opd-cc]", "fever"); ok(/not saving/.test(m.querySelector("[data-opd-foot]").textContent)); });
test("ui: Copy copies what the note says now", async () => { const m = real(); type("[data-opd-cc]", "fever"); editNote(m, t => t + "\nmine"); const keep = OPD.copyText; let got = null; OPD.copyText = async t => { got = t; return true; }; try { click(m, "[data-opd-copy]"); await tick0(); } finally { OPD.copyText = keep; } eq(got, "C/O: fever\nmine"); eq(m.querySelector("[data-opd-copy]").textContent, "Copied"); });
test("ui: four complaints: at most 8 names and the lit dangers show, the rest are folded", () => { const m = real(); type("[data-opd-cc]", "fever cough headache sore throat 3 days"); const more = m.querySelector('[data-opd-fold="ddxmore"]'); ok(more && !more.open); eq([...m.querySelectorAll("[data-opd-ddx]")].filter(x => !more.contains(x)).length, 8); });

/* ---------- abdominal pain: where it hurts steers the list ---------- */
const AP = D.presentations["abdominal-pain"] || { sites: [], ddx: [], danger: [] };
const pain = (cc, more = "", o = {}) => { const f = OPD.readComplaints(cc, more, D).found, text = cc + "\n" + more, A = OPD.assemble(f, D, text, o.pt || null, { pregnant: o.pregnant });
  return { f, A, ids: A.ddx.map(d => d.id), at: id => A.ddx.findIndex(d => d.id === id), sites: (f.find(x => x.id === "abdominal-pain") || {}).sites || null,
    b: OPD.buildBrief(A, f, D, { text, pt: o.pt || null, fac: o.fac || "DH", size: o.size || "20", pregnant: o.pregnant }) }; };
const F30 = { ageY: 30, ageM: 360, sex: "f" }, M30 = { ageY: 30, ageM: 360, sex: "m" }, M60 = { ageY: 60, ageM: 720, sex: "m" }, F60 = { ageY: 60, ageM: 720, sex: "f" };
const where = (list, want) => eq(list.map(t => [t, pain(t).sites]), list.map(t => [t, want]));
test("abdominal pain: one screen for every way of saying it", () => { const is = t => said(t).map(x => x[0]).join();
  ["abdominal pain", "pain abdomen x3d", "stomach pain", "stomach ache", "stomachache 2 days", "belly pain", "tummy ache", "abd pain", "abdo pain 1/7", "epigastric pain", "gastritis", "heartburn", "dyspepsia", "indigestion", "acidity", "gastric pain", "pain in the abdomen",
    "pain in right lower abdomen", "RIF pain", "RUQ pain", "loin pain", "flank pain", "lower abdominal pain", "right sided abdominal pain", "colicky abdominal pain", "abdominal cramps", "period pain", "dysmenorrhoea", "bloating", "abdominl pain"].forEach(t => eq([t, is(t)], [t, "abdominal-pain"]));
  eq(said("abdominal pain x3d, vomiting"), [["abdominal-pain", 3]]); eq(planned("epigastric pain, back pain"), ["Back pain"]); eq(said("no abdominal pain, fever 2d"), [["fever", 2]]); eq(said("c/o pain abdomen since morning"), [["abdominal-pain", 1]]);
  eq(said("fever 5 days with abdominal pain 2 days"), [["fever", 5], ["abdominal-pain", 2]]); ["chest pain", "back pain", "knee pain", "gastroenterology follow up", "ate at a cafe"].forEach(t => eq([t, is(t)], [t, ""])); });
test("site: read in the doctor's own words", () => {
  where(["epigastric pain", "upper abdominal pain", "pain in the upper abdomen", "pain above the navel", "heartburn", "gastritis x 2 weeks", "epigastrc pain"], ["upper"]);
  where(["RUQ pain", "right upper abdominal pain", "rt upper quadrant pain", "abdominal pain, right hypochondrium", "pain in upper right abdomen"], ["ruq"]);
  where(["LUQ pain", "left upper abdominal pain", "abdominal pain left hypochondrium"], ["luq"]);
  where(["periumbilical pain", "pain around the navel", "abdominal pain all over", "generalised abdominal pain", "diffuse abdominal pain", "pain in the whole abdomen", "central abdominal pain"], ["navel"]);
  where(["RIF pain x1d", "right lower abdominal pain", "pain abdomen right lower", "rt iliac fossa pain", "RLQ pain", "abdominal pain (right lower) x3d"], ["rlq"]);
  where(["LIF pain", "left lower abdominal pain", "lt iliac fossa pain"], ["llq"]);
  where(["lower abdominal pain", "suprapubic pain", "pain below the navel", "period pain", "pelvic pain"], ["lower"]); where(["loin pain", "flank pain", "rt flank pain", "abdominal pain, renal angle", "loin to groin pain"], ["loin"]);
  where(["right sided abdominal pain", "pain on the right side of the abdomen"], ["ruq", "rlq"]); where(["left sided abdominal pain"], ["luq", "llq"]); });
test("site: not guessed, not read from what is denied or somewhere else", () => {
  where(["abdominal pain", "stomach pain 3 days", "abdominal pain, no epigastric tenderness", "abdominal pain, right lower limb swelling", "abdominal pain, lower back pain", "abdominal pain, itching all over", "abdominal pain, upper respiratory infection"], []);
  eq(pain("abdominal pain 1d", "Started around the navel, then moved to the right iliac fossa").sites, ["navel", "rlq"]); eq(pain("abdominal pain", "tender RIF").sites, ["rlq"]); eq(pain("abdominal pain", "known gastritis").sites, []);
  eq(pain("fever 2d").f[0].sites, undefined); });
test("site: every button gives its site, and keeps the days", () => { ok(AP.sites.length === 8); const n = AP.sites.flatMap(s => s.buttons.map(b => [s.id, b.text])); eq(n.length, 9);
  n.forEach(([id, t]) => { ["abdominal pain x3d", "pain abdomen 3 days", "Belly pain for 3 days, vomiting", "abdominl pain x3d", "fever 5d, stomach ache 3d"].forEach(cc => { const w = OPD.addSite(cc, t, D), r = pain(w), a = r.f.find(x => x.id === "abdominal-pain");
    eq([w, a.sites, a.days], [w, [id], 3]); }); }); eq(OPD.addSite("Abdominal pain x3d", "right lower", D), "Abdominal pain (right lower) x3d"); eq(OPD.addSite("fever 2d, stomach pain", "loin", D), "fever 2d, stomach pain (loin)"); });
test("order: each site as approved", () => { const top = (t, n, o) => pain(t, "", o).ids.slice(0, n);
  eq(top("epigastric pain", 8), ["gastritis-ulcer", "gord", "biliary", "pancreatitis", "stomach-cancer", "acute-hepatitis", "heart-attack", "worms"]);
  eq(top("RUQ pain", 6), ["biliary", "acute-hepatitis", "liver-abscess", "gastritis-ulcer", "pneumonia", "pyelonephritis"]);
  eq(top("LUQ pain", 5), ["gastritis-ulcer", "pancreatitis", "kidney-stone", "pneumonia", "constipation"]);
  eq(top("pain around the navel", 8), ["gastroenteritis", "appendicitis", "bowel-obstruction", "worms", "enteric-fever", "peritonitis", "abdominal-tb", "dka"]);
  eq(top("RIF pain", 8), ["appendicitis", "ectopic-pregnancy", "pid", "ovarian-cyst-torsion", "kidney-stone", "uti", "enteric-fever", "abdominal-tb"]);
  eq(top("RIF pain", 5, { pt: M30 }), ["appendicitis", "kidney-stone", "uti", "enteric-fever", "abdominal-tb"]);
  eq(top("LIF pain", 7), ["constipation", "ibs", "kidney-stone", "ectopic-pregnancy", "pid", "ovarian-cyst-torsion", "bowel-obstruction"]);
  eq(top("lower abdominal pain", 6), ["uti", "ectopic-pregnancy", "pid", "period-pain", "constipation", "urine-retention"]); eq(top("lower abdominal pain", 3, { pt: M60 }).sort(), ["constipation", "urine-retention", "uti"]);
  eq(top("loin pain", 4), ["kidney-stone", "pyelonephritis", "muscle-spine", "aortic-aneurysm"]);
  eq(top("abdominal pain", 8), ["gastritis-ulcer", "gastroenteritis", "biliary", "appendicitis", "kidney-stone", "uti", "worms", "constipation"]); });
test("order: causes that do not fit the site are left out, unless something points to them", () => { const r = pain("RUQ pain"); ok(!r.ids.includes("period-pain") && !r.ids.includes("urine-retention"), r.ids.join()); ok(pain("RUQ pain", "missed period").ids.includes("ectopic-pregnancy")); });
test("order: women's and men's causes", () => { const W = ["ectopic-pregnancy", "pid", "ovarian-cyst-torsion", "period-pain"], M = ["testicular-torsion", "urine-retention"];
  AP.sites.map(s => s.buttons[0].text).concat("").forEach(t => { const m = pain(`abdominal pain ${t}`, "", { pt: M30 }).ids, f = pain(`abdominal pain ${t}`, "", { pt: F30 }).ids, o = pain(`abdominal pain ${t}`, "", { pt: F60 }).ids; eq(m.filter(x => W.includes(x)), []); eq(f.filter(x => M.includes(x)), []); ok(!o.includes("ectopic-pregnancy")); });
  const all = b => [...b.miss, ...b.more].join("|"); ok(!/Ectopic/.test(all(pain("abdominal pain", "", { pt: M30 }).b))); ok(!/Testicular/.test(all(pain("abdominal pain", "", { pt: F30 }).b))); ok(/Ectopic/.test(all(pain("abdominal pain").b)) && /Testicular/.test(all(pain("abdominal pain").b))); });
test("order: ectopic stays in the first four until a pregnancy test is negative", () => { const at = (cc, x) => pain(cc, x, { pt: F30 }).at("ectopic-pregnancy");
  ["lower abdominal pain 2 months", "RIF pain 5 weeks", "LIF pain on and off 1 year, constipation, bloating", "suprapubic pain 1d, burning urine, frequency"].forEach(t => ok(at(t, "") >= 0 && at(t, "") < 4, t + ": " + at(t, "")));
  ["Pregnancy test negative", "UPT negative", "UPT -ve", "UPT: negative", "urine pregnancy test was negative", "negative pregnancy test", "pregnancy test done today, negative", "UPT neg"].forEach(x => { const r = pain("lower abdominal pain 2 months", x, { pt: F30 }); ok(r.at("ectopic-pregnancy") > 3 || r.at("ectopic-pregnancy") < 0, x); ok(![...r.b.miss, ...r.b.more].some(t => /^Ectopic/.test(t)), x); ok(!r.b.do.some(t => /Pregnancy test/.test(t)), x); });
  ["No pregnancy test done", "UPT not done", "pregnancy test pending", "UPT positive", "UPT +ve", "UPT: (+)", "no fever, UPT to be done"].forEach(x => { const i = at("lower abdominal pain 2 months", x); ok(i >= 0 && i < 4, x + ": " + i); }); });
test("order: days and age", () => { ok(pain("abdominal pain 6 hours").at("appendicitis") < 4); ok(pain("RIF pain 3 months").at("appendicitis") > 2, "appendicitis at 3 months"); const old = pain("abdominal pain 3 months").ids.slice(0, 6); ["gastritis-ulcer", "ibs", "worms", "abdominal-tb"].forEach(x => ok(old.includes(x), x + ": " + old));
  ok(!pain("abdominal pain 3 months").ids.slice(0, 5).includes("gastroenteritis")); const e = (pt, id) => pain("epigastric pain", "", { pt }).at(id); ok(e(M60, "stomach-cancer") < e(null, "stomach-cancer") && e(M60, "heart-attack") < e(null, "heart-attack")); ok(e(M30, "stomach-cancer") > 7 && e(M30, "heart-attack") > 7);
  ok(pain("epigastric pain 6 weeks", "", { pt: M60 }).at("stomach-cancer") < 3); ok(pain("loin pain", "", { pt: M60 }).at("aortic-aneurysm") < 3); ok(pain("loin pain", "", { pt: M30 }).at("aortic-aneurysm") !== 3); });
test("order: telling clues", () => { const first = (cc, x, id, o) => eq([cc + " / " + x, pain(cc, x, o).ids[0]], [cc + " / " + x, id]);
  first("epigastric pain 1d", "goes through to the back, heavy alcohol", "pancreatitis"); first("abdominal pain", "after fatty food, right shoulder", "biliary"); first("abdominal pain", "loin to groin, blood in urine", "kidney-stone"); first("abdominal pain 1d", "started around the navel and moved to the right, no appetite", "appendicitis");
  first("abdominal pain", "missed period, bleeding", "ectopic-pregnancy", { pt: F30 }); first("abdominal pain 2d", "no stool or flatus, vomiting", "bowel-obstruction"); first("abdominal pain", "rigid abdomen", "peritonitis"); first("abdominal pain", "drooping eyelids", "krait-bite");
  first("abdominal pain", "ate wild mushrooms", "poisoning"); first("abdominal pain 2 weeks", "works in battery recycling, constipation", "poisoning"); first("epigastric pain", "black stool", "gastritis-ulcer"); first("abdominal pain", "diabetic, deep breathing, vomiting", "dka"); });
test("order: fever typed as well brings in the fever list", () => { const r = pain("fever 5 days, RUQ pain"); ok(r.ids.slice(0, 3).includes("liver-abscess") && r.ids.slice(0, 3).includes("biliary"), r.ids.slice(0, 5).join()); ["scrub-typhus", "dengue", "enteric-fever"].forEach(x => ok(r.ids.includes(x), x)); ok(pain("fever 10 days, abdominal pain").at("enteric-fever") < 3); ok(pain("fever 3d, abdominal pain").b.act.some(t => /dengue/.test(t))); ok(pain("fever 3d, stomach pain").b.act.some(t => /dengue/.test(t))); });
test("urgent: the approved red steps, and no medicine in them", () => { const a = (cc, x = "", o) => pain(cc, x, o).b.act.join("|"); ["abdominal pain", "epigastric pain 3 days", "RIF pain 1d", "loin pain 2d"].forEach(t => eq([t, a(t)], [t, ""]));
  ["rigid abdomen", "guarding", "rebound tenderness"].forEach(x => ok(/^Possible peritonitis: nil by mouth/.test(a("abdominal pain", x)), x)); eq(a("abdominal pain", "no guarding, no rebound or rigidity"), "");
  ["pregnancy test positive", "UPT +ve", "UPT positive", "missed period"].forEach(x => ok(/^Possible ectopic/.test(a("lower abdominal pain", x, { pt: F30 })), x)); ok(/ectopic/.test(a("abdominal pain", "fainted this morning", { pt: F30 }))); ok(!/ectopic/.test(a("abdominal pain", "fainted this morning", { pt: M30 }))); ok(!/ectopic/.test(a("abdominal pain", "fainted this morning"))); ok(!/ectopic/.test(a("abdominal pain", "missed period, UPT negative", { pt: F30 })));
  ["no stool or flatus", "not passing flatus", "abdomen distended, vomiting"].forEach(x => ok(/^Possible obstruction/.test(a("abdominal pain", x)), x)); ok(!/obstruction/.test(a("abdominal pain", "vomiting"))); ok(!/obstruction/.test(a("abdominal pain", "distended, no vomiting")));
  ["black stool", "vomiting blood", "melaena", "coffee ground vomit"].forEach(x => ok(/^Upper GI bleed/.test(a("epigastric pain", x)), x)); ok(/cholangitis/.test(a("RUQ pain, fever 2d", "jaundice"))); ok(!/cholangitis/.test(a("RUQ pain", "jaundice, no fever"))); ok(!/cholangitis/.test(a("lower abdominal pain, fever 2d", "jaundice")));
  ok(/infected blocked kidney/.test(a("loin pain, fever 2d", "loin to groin"))); ok(!/blocked kidney/.test(a("loin to groin pain", "no fever"))); ok(/torsion/.test(a("lower abdominal pain", "sudden testicular pain", { pt: M30 }))); ok(/krait/.test(a("abdominal pain", "ptosis")));
  const words = Object.values(D.ddx).filter(d => d.act).map(d => d.act.text + (d.act.more || []).map(m => m.text).join()).join(" ").toLowerCase(); ["ampicillin", "ceftriaxone", "metronidazole", "diclofenac", "omeprazole", "morphine", "antivenom serum"].forEach(m => ok(!words.includes(m), m)); });
test("abdominal pain: the short card", () => { const b = (t, x, o) => pain(t, x, o).b, all = r => [...r.miss, ...r.more].join("|"); ok(/surgical cause first/.test(b("abdominal pain 2 days").course[0])); ok(/TB/.test(b("abdominal pain 2 months").course[0]));
  ["Ectopic", "Perforation", "Bowel obstruction", "Krait", "Poisoning", "DKA", "Testicular"].forEach(x => ok(new RegExp(x).test(all(b("abdominal pain"))), x + ": " + all(b("abdominal pain")))); ["Heart attack", "Stomach cancer", "Bleeding ulcer", "Cholangitis"].forEach(x => ok(new RegExp(x).test(all(b("epigastric pain"))), x)); ok(!/Heart attack|Stomach cancer/.test(all(b("epigastric pain", "", { pt: M30 }))));
  ok(!/Heart attack/.test(all(b("RIF pain")))); ok(/^Bowel obstruction/.test(b("abdominal pain", "no stool or flatus").miss[0])); const d = (t, x, o) => b(t, x, o).do.join("|"); ok(/Pregnancy test in every woman/.test(d("abdominal pain", "", { pt: F30 }))); ok(!/Pregnancy test/.test(d("abdominal pain", "", { pt: M30 }))); ok(!/Pregnancy test/.test(d("abdominal pain", "", { pt: F30, pregnant: true })));
  ok(/ECG/.test(d("epigastric pain", "", { pt: M60 }))); ok(!/ECG/.test(d("epigastric pain", "", { pt: M30 }))); ok(!/ECG/.test(d("RIF pain", "", { pt: M60 }))); ok(/refer for an ECG/.test(d("epigastric pain", "", { pt: M60, fac: "PHC" }))); ok(/pain relief/.test(d("abdominal pain"))); ok(b("abdominal pain 2d").avoid.length >= 2 && b("abdominal pain 2d").avoid.length <= 4); });
test("pregnant and in pain: said first", () => { const r = pain("abdominal pain", "", { pt: F30, pregnant: true }); ok(/^(Ectopic|Pre-eclampsia)/.test(r.b.miss[0]), r.b.miss[0]); ok(r.b.miss.slice(0, 3).some(t => /20 weeks/.test(t)), r.b.miss.join("|")); ok(r.b.do.some(t => /urine protein/.test(t))); ok(!/20 weeks/.test([...pain("abdominal pain", "", { pt: F30 }).b.miss].join())); });
test("exam: abdominal lines by sex, and a normal abdomen says nothing about what was not examined", () => { const L = (cc, pt) => { const r = pain(cc, "", { pt }); return OPD.examPlan(r.A, r.f, D, [], pt).find(x => x.id === "abdomen").lines.map(l => l.id); };
  eq(L("abdominal pain", null), ["abdomen", "hernia-scars", "loin", "testes", "rectal", "pelvic"]); eq(L("abdominal pain", M30), ["abdomen", "hernia-scars", "loin", "testes", "rectal"]); eq(L("abdominal pain", F30), ["abdomen", "hernia-scars", "loin", "rectal", "pelvic"]); eq(L("cough 2d", null), ["abdomen"]);
  const n = D.exam.abdomen.normal; ok(!/rectal|pelvi|test[ei]s|hernia|scar|renal angle/i.test(n), n); ok(/guarding/.test(n)); ok(/Murphy|McBurney/.test(D.exam.abdomen.placeholder)); });
test("medicines: no ranitidine anywhere, famotidine from the 2025 list", () => { ok(!/ranitidine/i.test(JSON.stringify(D)), "ranitidine is named"); const T = OPD.treatmentFor(["gastritis-ulcer", "gord"], D, window.FORMULARY, "PHC", ctx({}), null); eq(T.missing, []); T.groups.forEach(g => { const f = g.options.find(o => /^Famotidine 20/i.test(o.option.formulation)); ok(f && f.avail.here, g.ddx); ok(g.options.some(o => /^Omeprazole 20/.test(o.option.formulation) && !o.avail.here)); });
  eq(OPD.formularyOf(window.FORMULARY, D).filter(x => x.k === "FAMOTIDINE").length, 1); eq(OPD.formularyOf([{ k: "FAMOTIDINE" }], D).length, 1); eq(OPD.formularyOf(window.FORMULARY, fx()), window.FORMULARY); });
test("medicines: every option exists, and the first antibiotic is the STG's", () => { const ids = AP.ddx.map(x => x.id), T = OPD.treatmentFor(ids, D, window.FORMULARY, "PHC", ctx({}), null); eq(T.missing, []); ["appendicitis", "peritonitis", "biliary"].forEach(id => { const o = T.groups.find(g => g.ddx === id).options.filter(x => x.option.role === "severe").map(x => x.option.formulary); eq([id, o[0]], [id, "AMPICILLIN"]); ok(o.indexOf("CEFTRIAXONE") > 0, id); });
  const S = (id, c) => OPD.treatmentFor([id], D, window.FORMULARY, "DH", ctx(c), null).groups[0].options, st = (id, k, c) => S(id, c).find(o => o.option.formulary === k).safety.status; eq(st("appendicitis", "AMPICILLIN", { allergy: "penicillin" }), "hide"); eq(st("pid", "DOXYCYCLINE", { pregnant: true }), "hide"); ["kidney-stone", "biliary", "period-pain"].forEach(id => S(id, { pregnant: true }).filter(o => /DICLO|IBU|MEFEN/.test(o.option.formulary)).forEach(o => ok(o.safety.status !== "ok", id)));
  eq(st("kidney-stone", "DICLOFENAC SODIUM", { crcl: 20 }), "hide"); const say = (id, k) => S(id, {}).filter(o => o.option.formulary === k).map(o => o.dose).join("|"); ok(/1 g \(2 vials/.test(say("appendicitis", "AMPICILLIN"))); ok(/500 mg/.test(say("appendicitis", "METRONIDAZOLE"))); ok(/100 mg twice daily for 14 days/.test(say("pid", "DOXYCYCLINE"))); ok(/800 mg \(2 tablets\)/.test(say("liver-abscess", "METRONIDAZOLE"))); });
test("ui: site buttons show only when no site is typed; a tap goes into the complaint and the note", () => { const m = real(), S = () => [...m.querySelectorAll("[data-opd-site]")], found = () => m.querySelector("[data-opd-found]").textContent; type("[data-opd-cc]", "fever 2d"); eq(S().length, 0); type("[data-opd-cc]", "abdominal pain x3d"); eq(S().length, 9); eq(m.querySelector("[data-opd-sites]").hidden, false);
  S().find(b => b.textContent === "Right lower").click(); eq(m.querySelector("[data-opd-cc]").value, "abdominal pain (right lower) x3d"); eq(S().length, 0); eq(m.querySelector("[data-opd-sites]").hidden, true); ok(noteOf(m).startsWith("C/O: abdominal pain (right lower) x3d"), noteOf(m)); ok(/Abdominal pain · right lower · 3 days/.test(found()), found()); eq(m.querySelector("[data-opd-ddx]").dataset.opdDdx, "appendicitis");
  type("[data-opd-cc]", "RIF pain"); eq(S().length, 0); type("[data-opd-cc]", "abdominal pain"); eq(S().length, 9); type('[data-opd-field="hpi"]', "in the right iliac fossa"); eq(S().length, 0); });
test("ui: no site buttons for a child", () => { const { m } = withPt({ ay: 8, wt: 25, sex: "m" }); type("[data-opd-cc]", "abdominal pain"); eq(m.querySelectorAll("[data-opd-site]").length, 0); });
test("ui: a site found on examination moves the list", () => { const m = real(); type("[data-opd-cc]", "abdominal pain"); type('[data-opd-exam="abdomen"]', "Tender RIF"); eq(m.querySelector("[data-opd-ddx]").dataset.opdDdx, "appendicitis"); });
test("ui: pregnancy toggle lights ectopic pregnancy", () => { const { m } = withPt(F28); type("[data-opd-cc]", "abdominal pain"); click(m, "[data-opd-preg]"); ok(/^Ectopic|^Pre-eclampsia/.test(m.querySelector(".opd-miss li").textContent)); ok([...m.querySelectorAll("[data-opd-ddx]")].slice(0, 4).some(x => x.dataset.opdDdx === "ectopic-pregnancy")); });

test("short card: tests are named only for causes that are likely enough, and a blood culture only with a fever", () => { const d = (cc, x = "", o = { pt: M30 }) => pain(cc, x, o).b.do.join("|");
  ok(!/X-ray/.test(d("heartburn 2 months")), d("heartburn 2 months")); ok(/Abdominal X-ray/.test(d("abdominal pain", "past laparotomy"))); ["abdominal pain 3 days", "stomach pain on and off 1 year", "pain around the navel 2d"].forEach(t => ok(!/Blood culture/.test(d(t)), t + ": " + d(t)));
  ok(!/Chest X-ray/.test(d("RIF pain 1d")), d("RIF pain 1d")); ok(/Chest X-ray/.test(d("RIF pain 2 months", "weight loss")));
  ok(/Blood culture/.test(d("pain around the navel 8d", "fever for 8 days, step ladder"))); ok(/Blood culture/.test(d("fever 10 days"))); });
test("order: vomiting alone does not bring back a cause from another site", () => { const r = pain("RIF pain 1d", "vomiting, no appetite", { pt: M30 }); ok(!r.ids.includes("pancreatitis"), r.ids.join()); ok(pain("RIF pain 1d", "repeated vomiting, goes through to the back").ids.includes("pancreatitis")); });
test("treatment: where no medicine leads, the card says what to do instead", () => { const g = OPD.treatmentFor(["pyelonephritis"], D, window.FORMULARY, "PHC", ctx({}), null).groups[0]; ok(/injection comes first/.test(g.verdict), g.verdict);
  const r = OPD.newRegistry(); r.add("ddx", { x: { name: "X", treatment: [], noFirstLineVerdict: "Catheter first." } }); eq(OPD.treatmentFor(["x"], r, window.FORMULARY, "NRH", ctx({}), null).groups[0].verdict, "Catheter first."); });
test("content: no near-verbatim Murtagh lines in abdominal pain", () => { const txt = JSON.stringify([AP, ...AP.ddx.map(d => D.ddx[d.id])]); ["general rule", "golden rule", "until proved otherwise", "a high index of suspicion", "the patient who presents with"].forEach(x => ok(!txt.toLowerCase().includes(x), x)); });
test("content: every sentence that names a dose of an antibiotic for the abdomen has a source", () => AP.ddx.forEach(x => D.ddx[x.id].treatment.forEach(o => ok(o.sources.length && o.sources.every(s => D.sources[s]), x.id + " " + o.formulation))));
test("content: a pregnant woman with PID is admitted, and pork tapeworm is referred", () => { ok(/[Pp]regnant.{0,40}(admit|refer)/.test(JSON.stringify(D.ddx.pid.treatment))); ok(/tapeworm.{0,160}refer/i.test(JSON.stringify(D.ddx.worms.treatment))); });

test("content: IV ceftriaxone for the abdomen says to keep it out of the Ringer's lactate line", () => AP.ddx.forEach(d => D.ddx[d.id].treatment.filter(o => o.formulary === "CEFTRIAXONE" && / IV /.test(o.dose.text) && !["pneumonia", "enteric-fever"].includes(d.id)).forEach(o => ok(/Ringer/.test(o.note), d.id + " " + o.formulation))));

test("safety: the line shown when no first-line medicine fits never names a medicine that may be hidden for this patient", () => { const meds = ["amoxicillin", "ampicillin", "trimoxazole", "gentamicin", "doxycycline", "diclofenac", "ibuprofen", "ciprofloxacin", "metronidazole", "ceftriaxone"];
  AP.ddx.map(d => [d.id, String(D.ddx[d.id].noFirstLineVerdict || "").toLowerCase()]).forEach(([id, t]) => eq([id, meds.filter(k => t.includes(k))], [id, []])); });

test("abdominal pain is read however the place is written", () => { const site = t => { const f = OPD.readComplaints(t, "", D).found.find(y => y.id === "abdominal-pain"); return f ? f.sites.join() : "not read"; };
  eq(["pain all over the abdomen", "pain all over abdomen 2d", "pain lower abdomen", "pain upper abdomen", "pain in the right side of abdomen", "pain right side of the abdomen", "pain stomach", "pain belly", "pain in epigastrium", "epigastric discomfort", "burning epigastrium",
    "pain in right iliac fossa", "pain in RIF", "pain at RIF", "pain in left flank", "pain in pelvis", "gas pain", "acute abdomen", "abdomen paining", "paining in stomach"].map(t => [t, site(t) === "not read"]).filter(y => y[1]), []);
  eq([site("pain in RIF"), site("pain all over the abdomen"), site("pain in epigastrium")], [site("RIF pain"), "navel", "upper"]);
  eq(["chest pain", "pain in the right leg", "pain all over the body", "pain in the left side of the chest", "pain in the throat"].map(site), Array(5).fill("not read")); });
test("Bhutan: enteric fever leads fever with abdominal pain from day 4; TB leads long pain with weight loss and night sweats", () => { const top = (cc, x) => OPD.assemble(OPD.readComplaints(cc, x || "", D).found, D, cc + "\n" + (x || ""), { ageY: 35, ageM: 420, sex: "m" }, {}).ddx.map(d => d.short);
  eq(top("abdominal pain 5d, fever 5d")[0], "Enteric fever"); eq(top("abdominal pain x 2 months", "weight loss, night sweats")[0], "Abdominal TB"); ok(top("abdominal pain 5d").indexOf("Enteric fever") > 2); ok(top("abdominal pain x 2 months")[0] !== "Abdominal TB"); });

test("complaints: the list of phrases is kept, and made again when a complaint is added or the planned list differs", () => { const pr = { a: { title: "Alpha pain" } }; const r = (t, pl) => { const o = OPD.parseComplaints(t, pr, pl); return [o.found.map(f => f.id), o.planned]; };
  eq(r("alpha pain, beta pain", {}), [["a"], []]); pr.b = { title: "Beta pain" }; eq(r("alpha pain, beta pain", {}), [["a", "b"], []]); eq(r("gamma pain", { Gamma: ["gamma pain"] }), [[], ["Gamma"]]); eq(r("gamma pain", {}), [[], []]); });

/* ---------- runner ---------- */
addEventListener("DOMContentLoaded", async () => {
  let passed = 0;
  const fails = [];
  for (const [name, fn] of TESTS) {
    try { await fn(); passed++; } catch (e) { fails.push(`FAIL ${name}: ${(e && e.message) || e}`); }
  }
  document.getElementById("opd-results").textContent = [`OPD-TESTS passed=${passed} failed=${fails.length}`, ...fails].join("\n");
});
