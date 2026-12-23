/* Malignant fungating wounds — NEW (batch N-285, 22 Dec 2026). Related: palliative-care, breast-cancer-adult, skin-cancer, wounds, cancer-pain, pressure-ulcer, oral-cancer, leg-ulcer-approach, malignant-bowel-obstruction, palliative-sedation. Sources: no search run for this topic this batch — content recalled from EONS recommendations on malignant fungating wounds (2015), Wounds UK best practice, Palliative Care Formulary (topical metronidazole, tranexamic acid, adrenaline 1:1000 gauze, topical morphine), Alexander S. Malignant fungating wounds reviews (J Wound Care 2009), marked. Calculator: mfwcalc. */
registerPage({
id: "malignant-fungating-wounds",
title: "Malignant fungating wounds",
subtitle: "Cancer infiltrating the skin and its blood and lymph vessels, from a primary tumour (breast, which accounts for about 60%; head and neck; skin; vulva) or from metastases. They affect about 5–10% of people with metastatic cancer and are usually incurable, so the aim is symptom control and quality of life. Main problems: Malodour (anaerobic bacteria, necrotic tissue): the most distressing for patients; Exudate; Bleeding (fragile vessels; risk of catastrophic haemorrhage if a major vessel is involved); Pain (nociceptive and neuropathic, worse at dressing changes); Pruritus, infection; Psychological effects: body image, isolation, shame; Management (recalled; palliative wound care guidance, e.g. EONS and Wounds UK): Oncological: palliative radiotherapy (for bleeding, pain, exudate), chemotherapy or hormone therapy, electrochemotherapy, or surgery in selected cases; Odour: gentle cleansing (saline or water, showering); topical metronidazole gel to necrotic areas or systemic metronidazole; activated charcoal dressings; honey; room deodorisers; Exudate: absorbent dressings (foams, alginates, superabsorbents); protect surrounding skin with barrier films; Bleeding: non-adherent dressings, moisten before removal; haemostatic dressings (alginate); topical adrenaline-soaked gauze (1:1000) or tranexamic acid-soaked gauze; oral tranexamic acid; radiotherapy. Catastrophic bleed plan: dark towels, crisis medication (midazolam), stay with the patient; Pain: analgesia before dressing changes (short-acting opioid); topical morphine in gel for painful wounds (limited evidence); treat neuropathic pain; Infection: systemic antibiotics for cellulitis; Psychosocial support; patient-chosen dressing aesthetics; involve palliative care and tissue-viability nurses;",
age: "Adults with advanced cancer", specs: ["pall","onc","derm"],
keywords: ["malignant fungating wound","fungating breast cancer","wound malodour metronidazole","charcoal dressing odour","exudate management palliative","bleeding wound tranexamic acid topical","adrenaline soaked gauze","catastrophic haemorrhage palliative","topical morphine gel wound pain","palliative radiotherapy skin tumour","tissue viability palliative","body image cancer wound"],
related: ["palliative-care","breast-cancer-adult","skin-cancer","wounds","cancer-pain","pressure-ulcer","oral-cancer","leg-ulcer-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fungating cancers (breast commonest) are usually incurable — target odour (cleanse, metronidazole topical/oral, charcoal dressings), exudate (absorbent dressings, skin barrier), bleeding (non-adherent dressings, tranexamic or adrenaline-soaked gauze, radiotherapy, catastrophic-bleed plan), pain (pre-dressing analgesia, topical morphine) and the psychological burden; consider palliative radiotherapy or systemic therapy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Odour</h4><p>Metronidazole, charcoal.</p></div>
<div><h4>Exudate</h4><p>Absorb, protect skin.</p></div>
<div><h4>Bleed</h4><p>TXA/adrenaline gauze.</p></div>
<div><h4>Pain</h4><p>Pre-dressing analgesia.</p></div>
<div><h4>Oncology</h4><p>Palliative RT.</p></div>
<div><h4>Mind</h4><p>Body image.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Late-presenting breast and head-and-neck cancers in Bhutan often present with fungating wounds — district nurses and the JDWNRH palliative care team can teach families dressing changes; crushed metronidazole tablets applied topically and simple absorbent pads are affordable options ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Symptom-focused care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tumour proliferation, hypoxia, necrosis, anaerobic colonisation, fragile neovessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Topical morphine and honey evidence limited.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Odour, exudate, bleeding, pain, itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pressure ulcer, infected wound, radiation dermatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Swab only if clinical infection; FBC if bleeding.</li></ul>
` },

{ id: "staging", title: "Fungating wound care planner", html: `
<p>Tick problems: the tool lists interventions.</p>
<div class="calc" data-calc="mfwcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Problem-based dressing and medication plan.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metronidazole")}; tranexamic acid; ${dr("morphine")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Near major vessel: catastrophic bleed plan.</li><li>Home care: family training.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Overwhelming odour", "Metronidazole + charcoal dressing"],["Oozing bleeding at dressing change", "Moisten, TXA gauze, haemostatic dressing"],["Wound on neck near carotid", "Crisis plan, dark towels, midazolam"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, infection, isolation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent dressing review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fungating wound", [F.s("Main symptom?"), F.a, F.d("Bleeding?"), F.b([["Yes", F.e("Haemostatic measures, RT, crisis plan")], ["No", F.e("Odour/exudate/pain plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dry adherent dressings", "Bleeding, pain", "Non-adherent, moisten"],["Ignoring odour", "Isolation", "Metronidazole/charcoal"],["No analgesia before dressing", "Pain", "Pre-emptive dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest primary?", "Breast cancer.")}
${qa("Intern/MO", "Odour treatment?", "Metronidazole + charcoal.")}
${qa("Specialist", "Topical haemostatic?", "Tranexamic acid or adrenaline-soaked gauze.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EONS. Recommendations for malignant fungating wounds (2015) (recalled, not searched). <a href="https://cancernurse.eu/" target="_blank" rel="noopener">EONS</a></li>
<li id="ref-2">Alexander S. Malignant fungating wounds (J Wound Care 2009) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Palliative Care Formulary (recalled). <a href="https://www.medicinescomplete.com/" target="_blank" rel="noopener">PCF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "mfwcalc"]], "qc")}
` }
]
});
