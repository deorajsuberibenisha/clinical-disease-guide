/* Mesothelioma. NEW disease (batch N-50, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (asbestosis listed as a lung-cancer risk factor; no mesothelioma section); NEML 2025 (morphine,
   paracetamol, dexamethasone; no pemetrexed, no immunotherapy). Merck Manual Professional, Mesothelioma (Full review Oct 2023, last
   updated May 2026: almost always asbestos; latency 30–50 years; amphiboles more potent than serpentine; para-occupational, environmental
   (Cappadocia, Libby) and cosmetic talc exposure; risk independent of smoking; up to 90% pleural, most of the rest peritoneal, rarely
   pericardium or tunica vaginalis; epithelioid ≥ 60%, sarcomatoid worse; dyspnoea and non-pleuritic chest pain; effusion (usually
   unilateral, haemorrhagic) in up to 90%; CXR nodular pleural thickening, effusion, volume loss; CT, PET-CT, MRI; fluid cytology usually
   non-diagnostic — pleural biopsy with immunohistochemistry; no screening; mostly unresectable; surgery for early stage only; radiation for
   palliation; platinum + antifolate chemotherapy limited benefit; checkpoint inhibitors alone or with chemotherapy; thoracentesis,
   pleurodesis, pain control; median survival about 6–18 months; 5-year survival about 10%). NCI PDQ Malignant Mesothelioma Treatment
   (HP, updated 12 May 2025: asbestos exposure in about 70–80%; epithelioid ~60%; cytology or needle biopsy often unsuccessful —
   thoracoscopy valuable; median survival 16 months pleural, 5 months extensive; first-line options nivolumab + ipilimumab (CheckMate 743:
   median OS 18.1 vs 14.1 months, HR 0.74), cisplatin + pemetrexed ± bevacizumab (Vogelzang: pemetrexed 500 mg/m2 + cisplatin 75 mg/m2
   every 21 days, OS 12.1 vs 9.3 months, with folic acid and B12; MAPS: OS 18.8 vs 16.1 months with bevacizumab 15 mg/kg);
   pleurectomy/decortication mortality < 2%, extrapleural pneumonectomy 6–30%; drainage and pleurodesis for effusions; palliative RT
   gives short-lived pain relief). */
registerPage({
id: "mesothelioma",
title: "Mesothelioma",
subtitle: "A cancer of the lining of the lung (pleura), and less often the abdomen, caused almost always by asbestos breathed in 30–50 years earlier. It presents with breathlessness, chest pain and a one-sided pleural effusion. Diagnosis needs a pleural biopsy. Most cases cannot be cured; immunotherapy or chemotherapy, fluid control and good palliative care help.",
age: "Older adults with past asbestos exposure", specs: ["medicine", "surg"],
keywords: ["mesothelioma", "pleural mesothelioma", "peritoneal mesothelioma", "asbestos", "asbestos cancer", "pleural thickening", "unilateral pleural effusion", "bloody pleural effusion", "thoracoscopy", "pleurodesis", "pemetrexed", "nivolumab ipilimumab", "occupational lung cancer"],
related: ["pleural-effusion-adult", "lung-cancer-adult", "occupational-health", "palliative-care", "copd-adult", "tb-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Mesothelioma is a malignant tumour of the mesothelium, almost always caused by asbestos (Merck; NCI).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Asbestos; latency 30–50 years; smoking does not add to the risk (Merck).</p></div>
<div><h4>Site</h4><p>Pleura in up to 90%; most of the rest peritoneum (Merck).</p></div>
<div><h4>Presents</h4><p>Breathlessness, dull chest pain, one-sided bloody effusion (Merck).</p></div>
<div><h4>Diagnose</h4><p>Pleural biopsy (thoracoscopic); fluid cytology often non-diagnostic (Merck; NCI).</p></div>
<div><h4>Treat</h4><p>Nivolumab + ipilimumab or cisplatin + pemetrexed; drain and pleurodese effusions.</p></div>
<div><h4>Outlook</h4><p>Median survival about 6–18 months; 5-year about 10% (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG has no mesothelioma section; it lists asbestosis as a lung-cancer risk factor. Ask every patient with a one-sided effusion or pleural thickening about past work with asbestos — construction, roofing sheets, insulation, brake linings, or work abroad. Pleural aspiration and drainage are available at regional hospitals; thoracoscopic biopsy, chemotherapy and immunotherapy need JDWNRH oncology or referral abroad. <b>Morphine</b>, <b>paracetamol</b> and <b>dexamethasone</b> are on the NEML for symptom control.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Asbestos", "Exposure found in about 70–80% (NCI); amphibole fibres more dangerous than serpentine (chrysotile) (Merck)"],
["Other exposures", "Household (washing work clothes), environmental (Cappadocia, Turkey; Libby, USA), cosmetic talc, chest radiation (Merck)"],
["Latency", "30–50 years (Merck)"],
["Histology", "Epithelioid about 60% (better outlook); sarcomatoid; mixed (Merck; NCI)"],
["Sites", "Pleura up to 90%; peritoneum; rarely pericardium, tunica vaginalis (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Mesothelioma", [F.s("Asbestos fibres inhaled"), F.a, F.e("Fibres reach the pleura; chronic injury"), F.a, F.d("30–50 years later"), F.a, F.e("Malignant mesothelial cells"), F.a, F.b([["Pleura", F.e("Effusion, thickening, encasement of lung")], ["Chest wall", F.e("Severe pain, nerve invasion")], ["Peritoneum", F.e("Ascites")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NCI PDQ", "This guide"], [
["Median survival", "About 6–18 months", "16 months pleural; 5 months extensive", "Roughly 1 year, varies by stage and type"],
["First-line systemic", "Platinum + antifolate (limited benefit); checkpoint inhibitors slow progression", "Nivolumab + ipilimumab or cisplatin + pemetrexed ± bevacizumab", "Oncologist choice"],
["Surgery", "Early stage only", "EPP may improve recurrence-free survival; OS effect unknown", "Selected early cases in specialist centres"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail (Merck)"], [
["Breathlessness", "From effusion and lung encasement"],
["Chest pain", "Dull, non-pleuritic; severe when the chest wall is invaded"],
["Pleural effusion", "Up to 90%; usually one-sided, often blood-stained"],
["Local spread", "Hoarseness, swallowing difficulty, brachial plexus pain"],
["Peritoneal", "Abdominal swelling (ascites), pain"],
["Constitutional", "Weight loss and fever are uncommon early"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Lung cancer with pleural spread", "Lung mass, smoking; biopsy"],
["Tuberculous pleurisy", "Younger, fever, lymphocytic exudate, high ADA — common in Bhutan"],
["Benign asbestos pleural effusion / plaques", "Calcified plaques, no nodular mass (Merck)"],
["Metastatic adenocarcinoma", "Immunohistochemistry distinguishes"],
["Empyema", "Fever, pus"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes"], [
["Chest X-ray", "Nodular pleural thickening, effusion, volume loss (Merck)"],
["CT chest, PET-CT, MRI", "Extent and staging (Merck)"],
["Pleural fluid cytology", "Usually non-diagnostic (Merck)"],
["Thoracoscopic pleural biopsy", "Usually needed; histology and immunohistochemistry (Merck; NCI)"],
["Fluid tests for TB (ADA, AFB, culture)", "Exclude TB in Bhutan"],
["Occupational history", "Asbestos exposure, compensation"]])}
` },

{ id: "staging", title: "Pleural effusion / mesothelioma checker", html: `
<p>Tick features; the tool says how strongly to consider mesothelioma and lists next steps.</p>
<div class="calc" data-calc="mesocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Systemic treatment (oncologist)</h4>
<ul><li>Nivolumab + ipilimumab: median overall survival 18.1 vs 14.1 months with chemotherapy (CheckMate 743; NCI).${r(3)}</li>
<li>Cisplatin 75 mg/m² + pemetrexed 500 mg/m² every 21 days with folic acid and vitamin B12 supplements: survival 12.1 vs 9.3 months (NCI). Adding bevacizumab: 18.8 vs 16.1 months (MAPS).</li></ul>
<h4>Surgery and radiotherapy</h4>
<ul><li>Surgery only for selected early-stage disease (Merck). Radiotherapy for palliation; pain relief is often short-lived (NCI).</li></ul>
<h4>Effusion control</h4>
<ul><li>Therapeutic aspiration, chest drain, and pleurodesis (chest tube or thoracoscopic) (Merck; NCI). See pleural effusion page.</li></ul>
<h4>Palliative care</h4>
<ul><li>Pain: ${dr("paracetamol")}, ${dr("morphine")}; breathlessness management; early referral to palliative care (see palliative care page).</li>
<li>Discuss prognosis honestly with the patient and family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Nivolumab + ipilimumab", "First line", "Not on NEML; abroad"],
["Cisplatin + pemetrexed (± bevacizumab)", "First line", "Not on NEML"],
["Folic acid + vitamin B12", "With pemetrexed", "Reduces toxicity (NCI)"],
[dr("morphine"), "Pain, breathlessness", "NEML"],
[dr("paracetamol"), "Pain", "NEML"],
[dr("dexamethasone"), "Pemetrexed premedication; symptoms", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Former construction, insulation, shipyard, brake workers", "High risk decades later"],
["Family members of asbestos workers", "Household exposure from clothes (Merck)"],
["Women", "Proportion rising (Merck); talc exposure"],
["Elderly, frail", "Symptom-focused care may be best"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man, 68, retired roofer, breathless, large one-sided bloody effusion", "Drain; send cytology and TB tests; CT; thoracoscopic biopsy"],
["Cytology negative but CT shows nodular pleural rind", "Negative cytology does not exclude — biopsy"],
["Effusion keeps returning", "Pleurodesis or long-term drainage"],
["Severe chest wall pain", "Opioids; palliative radiotherapy"],
["Patient asks about compensation", "Document exposure history; inform about occupational health"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Recurrent effusion", "Breathlessness"],
["Lung encasement (trapped lung)", "Effusion that will not drain fully"],
["Chest wall invasion", "Severe pain"],
["Serious treatment side effects", "Grade 3–4 events in about 30% with nivolumab + ipilimumab and 32% with chemotherapy (CheckMate 743; NCI)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Oncology and palliative care follow-up. Review breathlessness and pain regularly; re-drain recurrent effusions.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Pleural mesothelioma on CT", src: "images/mesothelioma-ct.jpg", mod: "CT chest, coronal, with contrast", ctx: "Adult with pleural mesothelioma", loc: "Chest", find: "Thick pleural tissue surrounding one lung with loss of lung volume on that side", interp: "Circumferential pleural thickening with volume loss — typical imaging pattern of pleural mesothelioma (Merck: nodular pleural thickening, effusion, volume loss)", by: "Frank Gaillard", page: "https://commons.wikimedia.org/wiki/File:MesotheliomaCT.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("One-sided effusion or pleural thickening", [F.e("Aspirate: cytology, TB tests; CT chest"), F.a, F.d("Diagnosis made?"), F.a, F.b([["TB / other", F.ok("Treat cause")], ["No / nodular pleura", F.s("Thoracoscopic biopsy")]]), F.a, F.d("Mesothelioma?"), F.a, F.e("Oncology: immunotherapy or chemotherapy; pleurodesis; palliative care")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not taking an occupational history", "Diagnosis and compensation missed", "Ask about asbestos — decades back"],
["Trusting negative cytology", "Usually non-diagnostic (Merck)", "Biopsy"],
["Repeated taps without a plan", "Discomfort, infection", "Pleurodesis or long-term drain"],
["Treating all exudates as TB", "Cancer missed", "Biopsy if not settling"],
["Late palliative referral", "Uncontrolled symptoms", "Refer early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause of mesothelioma?", "Asbestos exposure.")}
${qa("Intern/MO", "Latency after asbestos exposure?", "30–50 years (Merck).")}
${qa("Intern/MO", "Best diagnostic test?", "Pleural biopsy, usually thoracoscopic, with immunohistochemistry.")}
${qa("Specialist", "CheckMate 743 result?", "Nivolumab + ipilimumab: median OS 18.1 vs 14.1 months vs chemotherapy.")}
${qa("Specialist", "Which histological type has the best outlook?", "Epithelioid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (lung cancer risk factors). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Mesothelioma. Full review Oct 2023, updated May 2026. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/environmental-and-occupational-pulmonary-diseases/mesothelioma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">National Cancer Institute. Malignant Mesothelioma Treatment (PDQ®) — Health Professional Version. Updated 12 May 2025. <a href="https://www.cancer.gov/types/mesothelioma/hp/mesothelioma-treatment-pdq" target="_blank" rel="noopener">cancer.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "Asbestosis as risk factor only"],
["Merck mesothelioma", "<span class='pass'>Read directly</span>", "Updated May 2026"],
["NCI PDQ", "<span class='pass'>Read directly</span>", "May 2025"],
["Biopsy over cytology", "<span class='pass'>2 sources</span>", "Merck + NCI"],
["Chemotherapy doses", "<span class='unv'>1 source</span>", "NCI (trial doses); oncologist to confirm"],
["ESMO 2022 guideline", "<span class='unv'>Not read</span>", "Publisher blocked access"],
["Calculator", "<span class='pass'>Tested</span>", "mesocheck"]], "qc")}` }
]
});
