/* Extravasation injury (chemotherapy and other vesicant infusions) — NEW (batch N-284, 22 Dec 2026). Related: chemo-symptoms, iv-cannula-phlebitis, neonatal-hypocalcaemia, medication-safety, breast-cancer-adult, leukaemia-lymphoma, burns-adult, wounds, central-venous-catheter, infusion-reactions. Sources (search summaries): ESMO–EONS Clinical Practice Guidelines: management of chemotherapy extravasation (Pérez Fidalgo JA, et al. Ann Oncol 2012;23 Suppl 7); ONS/ASCO extravasation guideline (J Oncol Pract 2026; doi 10.1200/OP-25-00579; ASCO Post Nov 2025): dexrazoxane for anthracycline extravasation, hyaluronidase for vinca alkaloids, paclitaxel and docetaxel; central-line extravasation referred for surgical evaluation; thermal compress use addressed; DMSO reported for mitomycin/mitoxantrone and anthracyclines when dexrazoxane unavailable; monitor ≥ 3 weeks for DNA-binding vesicants. Agent lists, timing details, phentolamine and prevention recalled, marked. Calculator: extravcalc. */
registerPage({
id: "extravasation-injury",
title: "Extravasation injury (chemotherapy and other vesicant infusions)",
subtitle: "Leakage of an IV drug or fluid from the vein into the surrounding tissue. The severity depends on the agent: Vesicants cause blistering, ulceration and necrosis: anthracyclines (doxorubicin, epirubicin), vinca alkaloids (vincristine, vinblastine), mitomycin, dactinomycin, some taxanes. Non-chemotherapy vesicants include calcium salts, potassium chloride (concentrated), hypertonic dextrose (10% or more), sodium bicarbonate, vasopressors (noradrenaline, adrenaline, dopamine), phenytoin, contrast and TPN; Irritants cause pain and inflammation without necrosis; Non-vesicants usually cause little harm; Risk factors: small or fragile veins, multiple cannulation attempts, hand or antecubital sites, infants, elderly, inability to report pain (sedation, neuropathy), pressure infusion pumps, poorly secured cannulas, central line problems (port needle dislodgement). Recognition: pain, burning, swelling, blanching or redness at or around the site, slowed infusion, no blood return. DNA-binding vesicants (anthracyclines) can cause delayed injury, so monitor for at least 3 weeks. Management (ESMO/EONS 2012 and ONS/ASCO 2025, search summary plus recall): STOP the infusion immediately; leave the cannula in place and aspirate as much drug as possible; then remove the cannula (unless an antidote is to be given through it); Mark the area and photograph; elevate the limb; analgesia; Specific measures: anthracyclines: IV dexrazoxane within 6 hours (3 days of treatment), with cold compresses (stop cold for 15 minutes before and during dexrazoxane infusion); DMSO topically if dexrazoxane is unavailable. Vinca alkaloids, paclitaxel and docetaxel: hyaluronidase subcutaneously around the site plus warm compresses (to disperse). Vasopressors: phentolamine locally (or topical nitroglycerin); Refer to plastic surgery early for large-volume vesicant extravasation, central line extravasation, persistent pain, blistering or necrosis; Document, report as an incident, and inform the patient. Follow up at 24 hours, 1 week and longer for DNA-binding vesicants; Prevention: trained staff; secure, appropriate access (central line for prolonged vesicant infusions); check blood return before and during infusion; give vesicants by slow push into a free-flowing infusion with regular site checks; teach patients to report pain;",
age: "All ages (infants and older adults at higher risk)", specs: ["onc","medicine","neo"],
keywords: ["extravasation injury","chemotherapy extravasation","vesicant extravasation","dexrazoxane anthracycline extravasation","hyaluronidase vinca alkaloid extravasation","cold or warm compress extravasation","DMSO dimethyl sulfoxide","phentolamine vasopressor extravasation","calcium potassium dextrose extravasation neonate","ESMO EONS extravasation guideline","ONS ASCO extravasation 2025","plastic surgery referral necrosis"],
related: ["chemo-symptoms","iv-cannula-phlebitis","neonatal-hypocalcaemia","medication-safety","breast-cancer-adult","leukaemia-lymphoma","burns-adult","wounds","central-venous-catheter","infusion-reactions"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">If an infusion site hurts, swells or blanches — STOP, aspirate through the cannula, mark and elevate; then treat by agent: anthracyclines → dexrazoxane within 6 h with cold (DMSO if unavailable); vinca alkaloids/taxanes → hyaluronidase with warm compresses; vasopressors → phentolamine; refer early to plastic surgery for large vesicant volumes, central-line leaks, blistering or necrosis; document, report and follow up ≥ 3 weeks for DNA-binding vesicants.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Stop, aspirate.</p></div>
<div><h4>Anthracycline</h4><p>Dexrazoxane.</p></div>
<div><h4>Vinca/taxane</h4><p>Hyaluronidase.</p></div>
<div><h4>Pressor</h4><p>Phentolamine.</p></div>
<div><h4>Refer</h4><p>Plastics early.</p></div>
<div><h4>Watch</h4><p>≥ 3 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>At JDWNRH oncology and paediatric/neonatal units in Bhutan, keep an extravasation kit (hyaluronidase, cold/warm packs, written protocol) and check cannula sites hourly during vesicant infusions, including calcium and dextrose in neonates ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable iatrogenic tissue injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>DNA-binding vesicants persist in tissue causing progressive necrosis; non-DNA-binding cause local toxicity cleared faster.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thermal compress choice; saline flush-out techniques.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, erythema, blanching, blistering, necrosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Phlebitis, flare reaction (anthracycline), hypersensitivity, infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; photograph; imaging if central line suspected.</li></ul>
` },

{ id: "staging", title: "Extravasation action tool", html: `
<p>Enter agent and findings: the tool suggests specific measures.</p>
<div class="calc" data-calc="extravcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop, aspirate, agent-specific antidote, refer.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Dexrazoxane; hyaluronidase; phentolamine; DMSO; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: calcium, dextrose, TPN extravasation — saline flush-out/hyaluronidase per neonatal protocol.</li><li>Ports: needle dislodgement — urgent imaging/surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Doxorubicin leak, 3 mL, 1 h ago", "Aspirate, cold, dexrazoxane within 6 h, plastics review"],["Vincristine swelling at hand", "Hyaluronidase + warm compress"],["Noradrenaline extravasation, blanched skin", "Phentolamine locally"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Necrosis, contracture, nerve injury, delayed chemotherapy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>24 h, 1 week, ≥ 3 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected extravasation", [F.s("Stop, aspirate, mark, elevate"), F.a, F.d("Vesicant?"), F.b([["Yes", F.e("Agent-specific antidote + plastics if severe")], ["No", F.e("Elevate, compress, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Flushing the line", "Pushes more drug", "Aspirate instead"],["Warm packs on anthracycline", "More damage", "Cold"],["No follow-up", "Missed delayed necrosis", "Review ≥ 3 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First action?", "Stop the infusion.")}
${qa("Intern/MO", "Anthracycline antidote?", "Dexrazoxane.")}
${qa("Specialist", "Vinca alkaloid antidote?", "Hyaluronidase with warm compress.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESMO–EONS. Management of chemotherapy extravasation (2012) (via search summary). <a href="https://www.esmo.org/guidelines/supportive-and-palliative-care/chemotherapy-extravasation" target="_blank" rel="noopener">ESMO</a></li>
<li id="ref-2">ONS/ASCO. Extravasation guideline (2025/2026) (via search summary). <a href="https://ascopubs.org/doi/10.1200/OP-25-00579" target="_blank" rel="noopener">ASCO</a></li>
<li id="ref-3">NHS England Midlands. Management of extravasation of SACT (via search summary). <a href="https://www.england.nhs.uk/midlands/wp-content/uploads/sites/46/2019/05/management-extravasation-of-a-systemic-anti-cancer-therapy-including-cytotoxic-agents.pdf" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antidotes, central-line referral, monitoring", "<span class='warn'>Search summary</span>", "ONS/ASCO, ESMO"],["Agent lists, compresses, phentolamine", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "extravcalc"]], "qc")}
` }
]
});
