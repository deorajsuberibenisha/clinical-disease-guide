/* Radiation in medical imaging (including pregnancy and children) — NEW (batch N-159, 22 Dec 2026). Related: chest-xray-interpretation, vte-pregnancy, abdominal-pain-pregnancy, appendicitis-adult, prescribing-pregnancy, contrast-reactions, headinjury-child, trauma-child. Sources (search summaries): MotherToBaby x-rays: background ~3 mSv/year, fetus ~1 mSv over pregnancy; chest X-ray ~0.1 mSv effective, fetal dose ~0.001–0.002 mGy. CMAJ 2015 and ACOG (Committee Opinion, conservative threshold ≤ 50 mGy): negligible risk ≤ 50 mGy; &gt; 5000 chest films to reach 50 mGy; indicated imaging should not be withheld. Fetal dose CT abdomen ~8 mGy (table) vs CT abdomen/pelvis ~30 mGy (Radiopaedia) — protocol dependent. StatPearls radiation in pregnancy (NBK551690). Effective doses for other tests, iodinated contrast/gadolinium advice and paediatric CT risk recalled, marked. Calculator: raddose. */
registerPage({
id: "imaging-radiation-safety",
title: "Radiation in medical imaging (including pregnancy and children)",
subtitle: "Know roughly how much radiation common tests give, so that you neither withhold needed imaging nor order unnecessary CT. Most diagnostic tests give a fetus well below 50 mGy, the level below which harm is considered negligible, so indicated imaging should not be withheld in pregnancy. Use ultrasound or MRI where they answer the question.",
age: "All ages", specs: ["medicine","emerg","obg","paeds"],
keywords: ["radiation dose","imaging in pregnancy","CT in pregnancy","x-ray pregnancy","fetal radiation","mSv","ALARA","contrast in pregnancy","radiation risk children"],
related: ["chest-xray-interpretation","vte-pregnancy","abdominal-pain-pregnancy","appendicitis-adult","prescribing-pregnancy","contrast-reactions","headinjury-child","trauma-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fetal dose ≤ 50 mGy carries negligible risk;${r(1,2)} a chest X-ray gives a fetus ~0.001 mGy — over 5000 films to reach 50 mGy.${r(1,2)} Do not withhold indicated imaging.${r(2)}</p>
<div class="glance">
<div><h4>CXR</h4><p>0.1 mSv.</p></div>
<div><h4>Background</h4><p>~3 mSv/yr.</p></div>
<div><h4>CT head</h4><p>~2 mSv.</p></div>
<div><h4>CT abdo</h4><p>~8–10 mSv.</p></div>
<div><h4>US/MRI</h4><p>No ionising.</p></div>
<div><h4>Children</h4><p>More sensitive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT is available at JDWNRH and the regional referral hospitals (Mongar, Gelephu) ${LB.loc()}; ultrasound is widely available. Pregnant women are often anxious about X-rays — explain the very small doses so needed imaging (e.g. CXR for TB, CTPA for PE) is not refused ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Typical doses", html: `
${tbl(["Examination", "Effective dose (mSv)", "Equivalent background", "Fetal dose (mGy)"], [["Chest X-ray", "0.02–0.1", "~3–10 days", "&lt; 0.01"],["Limb X-ray", "&lt; 0.01", "&lt; 1 day", "~0"],["Abdominal X-ray", "0.7", "~3 months", "1–3"],["CT head", "2", "~8 months", "&lt; 0.01"],["CT chest / CTPA", "7", "~2 years", "0.01–0.7"],["CT abdomen/pelvis", "8–10", "~3 years", "8–30"],["V/Q scan", "1–2", "~6 months", "0.1–0.5"]])}
<p>Chest and background per MotherToBaby;${r(1)} CT abdomen fetal range per sources;${r(3)} others ${LB.exp("APPROXIMATE")}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Ionising radiation causes DNA damage; deterministic effects (malformation, growth restriction) need fetal doses above ~100 mGy; stochastic cancer risk rises slightly with dose without a threshold.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fetal dose for CT abdomen varies by protocol (8 vs 30 mGy).${r(3)} Thresholds: 50 mGy (ACOG, conservative) to 100 mGy (deterministic effects) ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Principles", html: `
<ul><li>Justify (will it change management?), optimise (ALARA), choose non-ionising first.</li><li>Ask about pregnancy in women 12–50 before abdominal/pelvic imaging.</li><li>Do not withhold: CXR, CTPA, trauma CT when needed.</li></ul>
` },

{ id: "ddx", title: "Choosing a test in pregnancy", html: `
${tbl(["Question", "First choice"], [["Appendicitis", "Ultrasound → MRI"],["PE", "CXR then leg Doppler; CTPA or V/Q"],["Trauma", "FAST, then CT if indicated"],["Headache/stroke", "MRI or CT head (fetus not exposed)"]])}
` },

{ id: "invest", title: "Contrast", html: `
<ul><li>Iodinated contrast: may be used in pregnancy; check neonatal TSH ${LB.exp()}.</li><li>Gadolinium: avoid unless essential.</li><li>Breastfeeding: no need to interrupt after iodinated or gadolinium contrast ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Dose tool", html: `
<p>Add examinations: the tool sums estimated effective and fetal dose (approximate).</p>
<div class="calc" data-calc="raddose"></div>
` },

{ id: "manage", title: "Counselling", html: `
<ul><li>Use background comparison; state that diagnostic doses are far below harmful levels.</li><li>Inadvertent exposure in early pregnancy: almost always reassure; termination is not indicated on radiation grounds for diagnostic doses ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Not applicable — see contrast-reactions for premedication.</p>
` },

{ id: "populations", title: "Children", html: `
<ul><li>More radiosensitive and longer life — use clinical decision rules (e.g. PECARN head injury) and paediatric CT protocols.</li><li>Prefer ultrasound for intussusception, appendicitis, pyloric stenosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pregnant woman refuses CXR for suspected TB", "Explain tiny dose; shielding optional"],["CT abdomen done before pregnancy known (6 weeks)", "Estimate dose; reassure; document"],["Child with minor head injury, low PECARN risk", "Observe, no CT"]])}
` },

{ id: "complications", title: "Risks of over-imaging", html: `
<p>Cumulative dose from repeat CT, incidental findings, delays.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Record dose for repeated CT; radiation physicist estimate after high-dose fetal exposure.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Imaging decision", [F.d("Will result change management?"), F.b([["No", F.e("Do not image")], ["Yes", F.s("Non-ionising option answers it?")]]), F.a, F.e("If not → indicated X-ray/CT; do not withhold in pregnancy")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Withholding CTPA in pregnancy", "Missed PE — leading maternal death", "Dose is low"],["Routine CT for minor head injury in children", "Cancer risk", "Decision rules"],["Not asking about pregnancy", "Avoidable exposure", "Ask/test before pelvic CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Chest X-ray effective dose?", "About 0.02–0.1 mSv (days of background).")}
${qa("Intern/MO", "Fetal dose of negligible risk?", "≤ 50 mGy.")}
${qa("Specialist", "Breastfeeding after iodinated contrast?", "Continue — no interruption needed.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MotherToBaby. X-rays in pregnancy fact sheet (via search summary). <a href="https://mothertobaby.org/fact-sheets/x-rays/" target="_blank" rel="noopener">MotherToBaby</a></li>
<li id="ref-2">Imaging in pregnancy. CMAJ 2015;187:1309 (via search summary). <a href="https://www.cmaj.ca/content/187/17/1309" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-3">Radiopaedia. Radiation in pregnancy (via search summary). <a href="https://radiopaedia.org/articles/1345" target="_blank" rel="noopener">Radiopaedia</a></li>
<li id="ref-4">Radiation exposure in pregnancy. StatPearls (NBK551690) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK551690/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CXR, 50 mGy, background", "<span class='warn'>Search summary</span>", "MotherToBaby/CMAJ"],["Other doses, contrast", "<span class='warn'>Recalled</span>", "Marked approximate"],["Calculator", "<span class='pass'>Tested</span>", "raddose"]], "qc")}
` }
]
});
