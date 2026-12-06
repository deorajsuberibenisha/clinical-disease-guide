/* Oral candidiasis (thrush, denture stomatitis, angular cheilitis) — neonates, children, adults.
   NEW page (batch N-68, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Bhutan STG 2024 17.4.1 Oral candidiasis/thrush (Dr Sonam Choeki): opportunistic Candida albicans
   on oral mucosa; creamy white lesions on tongue or inner cheeks; also neonates (0–30 days); white patches on tongue, lips, cheeks,
   palate that can be wiped; slightly raised cottage-cheese lesions; redness, burning, soreness (may affect eating/swallowing); cracking
   and redness at mouth corners; cottony feeling; loss of taste; redness, irritation and pain under dentures; infants trouble feeding;
   risk — immunocompromise (HIV/AIDS, diabetes), corticosteroids, antibiotics, dentures, cancer treatment, poor hygiene; management —
   eliminate causative factors; nystatin 100,000 IU/mL PO 6-hourly for 7–14 days; severe in immunocompromised — itraconazole 100–200 mg
   PO daily 7 days or fluconazole 150 mg PO daily 7 days; refer; education — oral hygiene, healthy lifestyle, do not share utensils,
   avoid sugary/acidic food, avoid unnecessary antibiotics, disinfect dentures, probiotic foods (yoghurt), follow-up, dental check.
   Merck Manual Professional — Mucocutaneous Candidiasis (Aaron; Full Review Oct 2025, updated Jan 2026): Candida commensal; C. albicans
   70–80%; risks — antibiotics, glucocorticoids and immunosuppressants, pregnancy, diabetes, Cushing, hypoadrenalism, hypothyroidism,
   blood dyscrasias, advanced HIV, T-cell defects; oropharyngeal candidiasis common sign of local or systemic immunosuppression; thrush
   creamy white patches that may bleed when scraped; perlèche (angular cheilitis) — lip licking, thumb sucking, ill-fitting dentures;
   chronic mucocutaneous candidiasis — AIRE (APS1 with hypoparathyroidism, Addison) or IL-17 defects, long-term fluconazole; diagnosis
   clinical + KOH wet mount (yeast and pseudohyphae); culture for recurrent/resistant (positive culture alone unhelpful — commensal);
   oral treatment — clotrimazole troche dissolved 4–5 times a day for 14 days, nystatin suspension, or oral fluconazole; oral
   antifungals — hepatitis, neutropenia, CYP450 interactions (arrhythmia risk); infants with diaper candidiasis may receive oral nystatin.
   Merck Stomatitis (Mar 2026): candida commonest fungal stomatitis; overgrowth after antibiotics, steroids, immunocompromise (advanced
   HIV); whitish cheesy plaques leaving erosions; flat erythematous (erosive) form; denture-induced stomatitis is candidal infection of
   mucosa and denture surfaces. Merck Xerostomia (Oct 2026): candida in dry mouth often erythema and atrophy (loss of tongue papillae);
   white curd less common. NEML 2025: nystatin 500,000 IU tablet (and suspension per STG), clotrimazole, miconazole 2% cream, fluconazole
   listed; itraconazole per STG. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "oral-candidiasis",
title: "Oral Candidiasis (Thrush)",
subtitle: "White plaques that wipe off, red sore patches under dentures, cracked mouth corners — nystatin first, fluconazole if severe; always ask why (antibiotics, steroids, dentures, diabetes, HIV)",
age: "All ages", specs: ["dental", "id", "paeds", "medicine", "neo"],
keywords: ["oral candidiasis", "oral thrush", "thrush", "candida mouth", "oropharyngeal candidiasis", "pseudomembranous candidiasis", "erythematous candidiasis", "atrophic candidiasis", "denture stomatitis", "angular cheilitis", "perleche", "neonatal thrush", "nystatin", "fluconazole thrush", "clotrimazole troche", "inhaled steroid thrush", "chronic mucocutaneous candidiasis", "HIV thrush"],
related: ["stomatitis", "xerostomia", "oral-lesions", "hiv-adult", "hiv-child", "dm-adult", "chemo-symptoms", "breastfeeding", "necrotising-gingivitis-noma", "burning-mouth-syndrome"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Looks like</h4><p>Creamy white cottage-cheese plaques that wipe off (may bleed); or flat red sore patches, smooth tongue; red under dentures; cracked corners of mouth ${r(1)} ${r(2)} ${r(3)}.</p></div>
<div><h4>Why</h4><p>Antibiotics, corticosteroids (including inhaled), dentures, dry mouth, diabetes, HIV, cancer treatment, infancy ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>${dr("nystatin")} 100,000 IU/mL 6-hourly for 7–14 days. Severe or immunocompromised: ${dr("fluconazole")} 150 mg daily or itraconazole 100–200 mg daily for 7 days (STG) ${r(1)}.</p></div>
<div><h4>Think</h4><p>Thrush in an adult without an obvious cause → test for HIV and diabetes ${r(2)} ${P("hiv-adult", "HIV")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.4.1 regimen above; also: disinfect dentures, avoid unnecessary antibiotics, avoid sugary food, don't share utensils, eat probiotic foods such as yoghurt, follow up ${r(1)}. NEML 2025 lists nystatin, ${dr("clotrimazole")}, miconazole 2% cream and ${dr("fluconazole")} ${r(4)}. Merck gives clotrimazole troches (lozenges) 4–5 times daily for 14 days as an alternative where available ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Form", "Features"], [
["Pseudomembranous (classic thrush)", "White curd-like plaques; scrape off leaving raw or bleeding base " + r(1) + " " + r(2)],
["Erythematous (atrophic)", "Flat red patches, loss of tongue papillae, burning — common in dry mouth, steroid inhalers " + r(3) + " " + r(5)],
["Denture stomatitis", "Redness and soreness of mucosa under a denture; candida on denture surface " + r(3) + " " + r(1)],
["Angular cheilitis (perlèche)", "Cracks and fissures at mouth corners; lip licking, thumb sucking, ill-fitting dentures " + r(2)],
["Chronic mucocutaneous candidiasis", "Rare inherited immune defect (AIRE/APS1, IL-17); skin, nails and mouth; long-term fluconazole " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p><i>Candida</i> (C. albicans in 70–80% of infections) is a normal mouth commensal. It overgrows when local defences fall — loss of saliva, denture occlusion, disturbed bacterial flora after antibiotics, topical or inhaled steroids — or when systemic immunity falls: diabetes, pregnancy, endocrine disease, blood disorders, chemotherapy, advanced HIV and T-cell defects ${r(2)} ${r(3)}. Oropharyngeal candidiasis is therefore a common sign of local or systemic immunosuppression ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["First line", "STG: nystatin; Merck: clotrimazole troche, nystatin suspension or fluconazole " + r(1) + " " + r(2)],
["Duration", "STG nystatin 7–14 days; Merck clotrimazole 14 days " + r(1) + " " + r(2)],
["Culture", "Positive culture alone unhelpful (commensal); use for recurrent/resistant cases " + r(2)],
["Probiotics", "STG recommends probiotic foods; evidence not reviewed here " + r(1) + " " + LB.exp("PROBIOTIC THRUSH EVIDENCE")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>White patches on tongue, lips, cheeks, palate that can be wiped; slightly raised, cottage-cheese appearance ${r(1)}.</li>
<li>Redness, burning, soreness — may make eating or swallowing painful ${r(1)}.</li>
<li>Cracking and redness at the corners of the mouth ${r(1)} ${r(2)}.</li>
<li>Cottony feeling, loss of taste ${r(1)}.</li>
<li>Pain and redness under dentures ${r(1)}.</li>
<li>Infants: white plaques, trouble feeding; neonates in the first month ${r(1)}.</li>
<li>Pain on swallowing or retrosternal pain suggests oesophageal candidiasis — immunocompromise ${LB.exp("OESOPHAGEAL CANDIDA REFERRAL")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Milk residue (infant)", "Wipes off easily without red base " + LB.exp("MILK CURD VS THRUSH")],
["Leukoplakia", "White patch that does <b>not</b> wipe off; tobacco/betel " + r(1) + " " + P("oral-lesions", "Oral lesions")],
["Oral hairy leukoplakia", "Vertical white ridges lateral tongue; advanced HIV; does not wipe off " + r(3)],
["Lichen planus", "Lacy white striae, bilateral " + P("lichen-planus", "Lichen planus")],
["Geographic tongue", "Migrating red patches with white borders " + LB.exp("GEOGRAPHIC TONGUE")],
["Burning mouth syndrome", "Burning with normal mucosa " + P("burning-mouth-syndrome", "Burning mouth")],
["Angular cheilitis from iron/B deficiency", "Pallor, glossitis; blood tests " + LB.exp("ANGULAR CHEILITIS DEFICIENCY")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Usually clinical ${r(2)}.</li>
<li>KOH wet mount of scraping: yeast and pseudohyphae ${r(2)}.</li>
<li>Culture for species and sensitivity only if recurrent or not responding ${r(2)}.</li>
<li>Look for cause: blood glucose/HbA1c, HIV test when no clear local cause; review steroid inhaler technique and antibiotic use ${r(1)} ${r(2)}.</li>
<li>Long-term oral azoles (&gt; 1 month): monitor liver function and blood count ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Thrush treatment planner", html: `<div class="calc" data-calc="candplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>1. Remove the cause</h4>
<ul>
<li>Stop unnecessary antibiotics; rinse mouth and spit after inhaled steroids ${r(1)} ${LB.exp("RINSE AFTER INHALER")}.</li>
<li>Control diabetes; review immunosuppression ${r(1)} ${r(2)}.</li>
<li>Dentures: remove at night, clean and disinfect, check fit ${r(1)} ${r(3)}.</li>
<li>Treat dry mouth ${P("xerostomia", "Xerostomia")}.</li>
</ul>
<h4>2. Topical antifungal (mild to moderate)</h4>
<ul>
<li>${dr("nystatin")} suspension 100,000 IU/mL by mouth 6-hourly for 7–14 days (STG) ${r(1)}; hold in mouth before swallowing ${LB.exp("NYSTATIN VOLUME BY AGE")}.</li>
<li>Clotrimazole troche dissolved in mouth 4–5 times a day for 14 days (Merck) ${r(2)}.</li>
<li>Angular cheilitis: topical imidazole (e.g. miconazole 2% cream, NEML) ${r(4)} ${LB.exp("MICONAZOLE ANGULAR CHEILITIS")}.</li>
</ul>
<h4>3. Systemic antifungal (severe or immunocompromised)</h4>
<ul>
<li>${dr("fluconazole")} 150 mg by mouth daily for 7 days, or itraconazole 100–200 mg daily for 7 days (STG) ${r(1)}.</li>
<li>Oral azoles: hepatitis, neutropenia; many CYP450 interactions — some cause arrhythmia ${r(2)}.</li>
<li>Chronic mucocutaneous candidiasis: long-term fluconazole ${r(2)}.</li>
</ul>
<h4>4. Education (STG)</h4>
<ul><li>Good oral hygiene, healthy lifestyle, do not share utensils, avoid sugary and acidic food, avoid unnecessary antibiotics, disinfect dentures, regular dental checks ${r(1)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Regimen"], [
[dr("nystatin") + " 100,000 IU/mL", "6-hourly 7–14 days (STG) " + r(1)],
[dr("clotrimazole") + " troche", "4–5 times a day 14 days (Merck) " + r(2)],
[dr("fluconazole"), "150 mg daily 7 days, severe/immunocompromised (STG) " + r(1)],
["Itraconazole", "100–200 mg daily 7 days (STG) " + r(1)],
["Miconazole 2% cream (NEML)", "Angular cheilitis " + r(4)]
])}
<p>Child fluconazole: weight-based dose from a paediatric formulary ${LB.exp("FLUCONAZOLE CHILD DOSE")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Neonates and infants:</b> thrush common; treat with nystatin; check the breastfeeding mother's nipples for candida ${r(1)} ${LB.exp("NIPPLE CANDIDA")} ${P("breastfeeding", "Breastfeeding")}.</li>
<li><b>Older adults with dentures:</b> denture stomatitis and angular cheilitis ${r(1)} ${r(2)}.</li>
<li><b>Asthma/COPD on inhaled steroids:</b> spacer, rinse and spit ${LB.exp("SPACER THRUSH")}.</li>
<li><b>HIV:</b> oral candidiasis may be the first sign; oesophageal disease is AIDS-defining ${r(2)} ${LB.exp("OESOPHAGEAL CANDIDA AIDS")} ${P("hiv-adult", "HIV")}.</li>
<li><b>Pregnancy:</b> topical treatment preferred ${LB.exp("FLUCONAZOLE PREGNANCY")}.</li>
<li><b>Cancer treatment:</b> frequent; treat early ${r(1)} ${P("chemo-symptoms", "Chemo symptoms")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Healthy 30-year-old with florid thrush, no inhaler, no antibiotics", "Test for HIV and diabetes " + r(2)],
["Denture wearer with red palate and cracked corners", "Denture stomatitis + perlèche: denture out at night and disinfected; nystatin; imidazole cream to corners " + r(1) + " " + r(2)],
["Thrush recurring every month on fluconazole", "Culture and sensitivity; look for resistant species and persistent cause " + r(2)],
["Patient on warfarin or QT-prolonging drug needs fluconazole", "Check interactions — CYP450; prefer topical " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Painful eating, poor intake; infants feeding poorly ${r(1)}.</li>
<li>Oesophageal spread in immunosuppression ${LB.exp("OESOPHAGEAL SPREAD")}.</li>
<li>Invasive candidiasis in the severely immunosuppressed can be life threatening ${r(2)}.</li>
<li>Recurs while the cause persists ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review after the course; continue nystatin 48 h after clearing ${LB.exp("NYSTATIN CONTINUE AFTER CLEAR")}.</li>
<li>Recurrent: culture, HIV/diabetes testing, denture and inhaler review ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("White or red sore patches in mouth", [F.s("Wipes off? red base? dentures? inhaler? antibiotics?"), F.a, F.d("Candida likely?"), F.a, F.b([["Yes", F.s("Remove cause; nystatin 7–14 days")], ["No / does not wipe off", F.s("Leukoplakia, lichen planus — refer")]]), F.a, F.d("Severe or immunocompromised?"), F.a, F.b([["Yes", F.s("Fluconazole 150 mg or itraconazole 7 days")], ["No", F.s("Topical only")]]), F.a, F.e("No obvious cause or recurrent → HIV and glucose test, culture")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating thrush without asking why", "HIV, diabetes missed", "Look for cause " + r(2)],
["Ignoring the denture", "Reinfection", "Disinfect denture, out at night " + r(1)],
["Calling a non-wipeable white patch thrush", "Leukoplakia/cancer missed", "Refer " + r(1)],
["Fluconazole without checking interactions", "Arrhythmia, bleeding", "Check CYP450 list " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "STG nystatin regimen?", "100,000 IU/mL by mouth 6-hourly for 7–14 days.")}
${qa("Intern/MO", "Which white lesion wipes off?", "Pseudomembranous candidiasis — leukoplakia and hairy leukoplakia do not.")}
${qa("Registrar", "Severe thrush in immunocompromised — STG options?", "Fluconazole 150 mg daily or itraconazole 100–200 mg daily for 7 days.")}
${qa("Specialist", "Two genetic causes of chronic mucocutaneous candidiasis?", "AIRE mutation (APS1 with hypoparathyroidism and Addison) and IL-17 pathway defects.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.4.1 Oral candidiasis/thrush.</li>
<li id="ref-2">Merck Manual Professional. Mucocutaneous Candidiasis. Aaron DM. Oct 2025 (updated Jan 2026). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/fungal-skin-infections/candidiasis-mucocutaneous" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Stomatitis. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/stomatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-5">Merck Manual Professional. Xerostomia. Hennessy BJ. Oct 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/xerostomia" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 17.4.1", "<span class='pass'>Read</span>", "Nystatin, fluconazole, itraconazole doses"],
["Merck mucocutaneous candidiasis, stomatitis, xerostomia", "<span class='pass'>Read</span>", "2025–2026"],
["Nystatin volume by age, child fluconazole, pregnancy", "<span class='warn'>Open</span>", "Not stated in sources read"]
])}` }
]
});
})();
