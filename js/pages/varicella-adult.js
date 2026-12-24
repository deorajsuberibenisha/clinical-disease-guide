/* Chickenpox in adults — NEW (batch N-151, 22 Dec 2026, session fac334e4). Sources: Bhutan STG 2024 §16.1.3.2 Varicella READ (incubation 10–23 days; clinical diagnosis; children < 12 supportive with antihistamine and calamine; oral aciclovir if risk of complicated disease — dose line unreadable in our copy; pregnancy oral aciclovir and refer to gynaecologist; immunocompromised IV aciclovir and refer; daily bathing, short nails, rest at home 7 days). Search summaries: CDC clinical guidance (visceral dissemination — pneumonia, hepatitis, encephalitis, DIC; pregnant women risk pneumonia and death; VZIG prevents or lessens disease); NHS Scotland chickenpox in pregnancy 2025 (oral aciclovir 800 mg five times daily for 7 days within 24 h of rash; infectious 48 h before rash until crusted; severe → A&E); HSE Ireland 2023 (aciclovir within 24 h; IV aciclovir 10 mg/kg 8-hourly for severe disease at all gestations; oral antiviral PEP first line, VZIG alternative); RCH Melbourne (infectious 8–21 days post exposure, 8–28 if VZIG; neonates exposed and unwell → IV aciclovir; VZIG for baby whose mother develops rash 7 days before to 2 days after delivery); J Infect 2008 UK review (adults at higher risk). Marked: PEP timing/dosing (expert), NEML aciclovir 400 mg tablets. */
registerPage({
id: "varicella-adult",
title: "Chickenpox in Adults and Pregnancy",
subtitle: "Chickenpox is a mild childhood illness, but adults, smokers, pregnant women and immunosuppressed people can develop varicella pneumonia. Start aciclovir within 24 hours of the rash in adults, and assess every exposed pregnant woman the same day.",
age: "Adults, pregnancy, immunocompromised", specs: ["id","obg","derm"],
keywords: ["chickenpox adult","varicella adult","varicella pneumonia","chickenpox pregnancy","aciclovir chickenpox","VZIG","varicella exposure pregnancy","fetal varicella syndrome","neonatal varicella"],
related: ["chickenpox-child","viral-skin","pneumonia-adult","fever-pregnancy","isolation-precautions","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adults with chickenpox should receive <b>oral aciclovir 800 mg five times daily for 7 days, ideally within 24 hours of the rash</b>.${r(1,2)} Pregnant women: same oral regimen and gynaecology referral (STG); <b>IV aciclovir 10 mg/kg 8-hourly</b> for pneumonia, neurological signs, bleeding or immunosuppression.${r(3,2)} An exposed non-immune pregnant woman needs same-day assessment for post-exposure prophylaxis.${r(2)}</p>
<div class="glance">
<div><h4>Adult</h4><p>Aciclovir within 24 h.</p></div>
<div><h4>Red flags</h4><p>Cough, breathless, chest pain.</p></div>
<div><h4>Pregnant</h4><p>Aciclovir + refer.</p></div>
<div><h4>Severe</h4><p>IV aciclovir 10 mg/kg 8-hourly.</p></div>
<div><h4>Infectious</h4><p>48 h before rash → crusted.</p></div>
<div><h4>Isolate</h4><p>Airborne + contact.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG §16.1.3.2: oral aciclovir for those at risk of complicated disease, oral aciclovir and gynaecology referral in pregnancy, IV aciclovir and referral when immunocompromised; the adult dose line is unreadable in our copy.${r(3)} Aciclovir 400 mg tablets and 500 mg injection are on the NEML ${LB.loc()}. Varicella vaccine and VZIG availability should be checked locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who is at risk of severe chickenpox", html: `
<ul><li>Adults and adolescents; smokers ${LB.exp()}.</li><li>Pregnant women (pneumonia, especially later pregnancy).${r(4)}</li><li>Immunosuppressed (HIV, steroids, chemotherapy) — dissemination.${r(4)}</li><li>Newborns whose mothers develop rash around delivery.${r(5)}</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>VZV spreads by air and contact, causing viraemia and vesicles; in adults it more often infects the lungs, liver and brain.${r(4)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Post-exposure in pregnancy", "Oral aciclovir first (HSE, NHS Scotland 2025); VZIG alternative", "Oral antiviral from day 7–14 after exposure if non-immune " + LB.exp()],["Aciclovir after 24 h", "Case by case (HSE)", "Give if new lesions or risk factors"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever, malaise, itchy papules → vesicles ('dew drop on a rose petal') starting on the trunk, crops at different stages.${r(3)}</li><li>Pneumonia: cough, breathlessness, chest pain, haemoptysis 1–6 days after rash ${LB.exp()}.</li><li>Encephalitis/cerebellitis, hepatitis, haemorrhagic lesions, secondary bacterial infection.${r(4)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Disseminated zoster", "Dermatomal start"],["Hand, foot and mouth", "Hands, feet, mouth"],["Mpox", "Lesions same stage, nodes"],["Eczema herpeticum", "Pre-existing eczema"],["Drug eruption", "No vesicle crops"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [["None", "Typical, uncomplicated (STG)"],["SpO₂, chest X-ray", "Any respiratory symptom"],["LFT, CBC, clotting", "Severe/haemorrhagic"],["VZV PCR from vesicle", "Doubt, immunocompromised"],["VZV IgG", "Exposed pregnant woman with unknown immunity"]])}
` },

{ id: "staging", title: "Chickenpox decision tool", html: `
<p>Enter weight and timing and tick risk features: the tool advises oral or IV aciclovir, referral and isolation.</p>
<div class="calc" data-calc="vzvadult"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Adults (non-pregnant): ${dr("aciclovir")} 800 mg orally five times daily for 7 days within 24 h of rash.${r(1)}</li><li>Pregnancy: same oral course, refer to gynaecology; admit if severe.${r(2,3)}</li><li>Severe (pneumonia, neurological, haemorrhagic) or immunocompromised: IV aciclovir 10 mg/kg 8-hourly; admit.${r(2)}</li><li>Paracetamol (no NSAIDs — necrotising soft-tissue infection risk ${LB.exp()}), calamine, short nails, bathing.${r(3)}</li><li>Isolation: airborne + contact until all lesions crusted.${r(6)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Dose", "Note"], [[dr("aciclovir"), "800 mg five times daily × 7 d (oral); 10 mg/kg 8-hourly (IV)", "Hydrate; adjust in kidney disease"],[dr("paracetamol"), "1 g 6-hourly", "Fever"],[dr("calamine"), "Topical", "Itch"],[dr("cetirizine"), "10 mg", "Itch"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Key point"], [["Pregnancy < 20 weeks", "Small risk of fetal varicella syndrome — obstetric follow-up"],["Rash 7 days before to 2 days after delivery", "Baby needs VZIG; IV aciclovir if unwell"],["HIV/immunosuppressed", "IV aciclovir; exposure → VZIG/antiviral"]])}
<p>${r(5,4)} ${LB.exp()}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Teacher, 28, smoker, rash 12 h, mild cough", "Oral aciclovir now; SpO₂/CXR; return if breathless"],["Pregnant 30 weeks, rash 2 days, SpO₂ 92%", "Varicella pneumonia — admit, IV aciclovir, obstetric and medical team"],["Non-immune pregnant woman exposed 8 days ago", "Same-day review; oral antiviral PEP per local guidance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pneumonia, encephalitis, hepatitis, DIC, secondary streptococcal/staphylococcal infection, fetal varicella syndrome, neonatal varicella.${r(4,5)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review within 24–48 h for adults with risk factors; vaccinate susceptible contacts where vaccine available ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult with chickenpox", [F.s("Severe or immunocompromised?"), F.a, F.b([["Yes", F.e("Admit, IV aciclovir 10 mg/kg 8-hourly")], ["No", F.e("Oral aciclovir 800 mg ×5/day × 7 d")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating adult chickenpox as trivial", "Missed pneumonia", "Aciclovir + SpO₂"],["Ibuprofen for fever", "Skin infection risk", "Paracetamol"],["Pregnant contact told 'wait and see'", "Missed prophylaxis window", "Same-day assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Infectious period?", "48 h before the rash until all lesions crusted.")}
${qa("Intern/MO", "Adult oral aciclovir dose?", "800 mg five times daily for 7 days.")}
${qa("Specialist", "Severe disease in pregnancy?", "IV aciclovir 10 mg/kg 8-hourly.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS Scotland: Management of chickenpox in pregnancy (Jan 2025) — summary.</li>
<li id="ref-2">HSE Ireland: Varicella in pregnancy guideline 2023 — summary.</li>
<li id="ref-3">Royal Government of Bhutan, Standard Treatment Guidelines 2024, §16.1.3.2 Varicella.</li>
<li id="ref-4">CDC: Clinical guidance for people at risk for severe varicella — summary.</li>
<li id="ref-5">Royal Children's Hospital Melbourne: Chickenpox (varicella) — summary.</li>
<li id="ref-6">CDC transmission-based precautions (airborne list) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bhutan STG", "<span class='pass'>Read</span>", "Adult dose unreadable — flagged"],["International", "<span class='warn'>Search summaries</span>", "NHS, HSE, CDC"],["PEP timing, NSAID advice", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vzvadult"]], "qc")}
` }
]
});
