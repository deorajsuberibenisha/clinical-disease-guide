/* Tooth development — teething, eruption timetable, delayed or missing teeth, abnormal tooth shape, colour and spacing; normal mouth variants.
   NEW page (batch N-70, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Teething (Consolini; Full Review Jun 2026): first tooth 5–10 months
   (wide variation), 20 deciduous teeth by ~2½ years; fussiness, drooling, red tender gums, chewing; eruption table (deciduous — lower
   central incisors 5–10 mo, upper central 8–12, upper lateral 10–14, lower lateral 14–16, first molars 12–20, canines 16–24, second molars
   22–32 mo; permanent — first molars 5–7 y, incisors 5–11 y, premolars 8–12 y, canines 9–13 y, second molars 10–13 y, third molars
   17–25 y; varies greatly); teething may slightly raise temperature but does not cause fever ≥ 38 °C — evaluate febrile fussy children
   for infection; chewing hard/cold objects, gum massage, weight-based paracetamol or ibuprofen; avoid necklaces; teething gels not
   recommended (no better, benzocaine → methaemoglobinaemia). Merck — Dental Anatomy and Development (Sulyanto; Jun 2026): 20 deciduous
   teeth from ~6 months, all by 30 months; 32 permanent from ~6 years; mixed dentition 6–11 years; eruption timing indicates skeletal
   age, growth restriction; normal variants — linea alba, Fordyce granules, white sponge nevus, amalgam tattoo, Stensen duct opposite
   upper first molar, foliate papillae, foramen caecum, median rhomboid glossitis, lingual thyroid, lingual tonsils; bilateral apparent
   abnormality is almost always a normal variant; gingival recession exposes roots (root caries); ridge atrophy after extraction.
   MedlinePlus (reviewed Feb 2026): Tooth formation delayed or absent — first tooth usually 4–8 months; causes Apert, cleidocranial
   dysostosis, Down syndrome, ectodermal dysplasia, Ellis-van Creveld, hypothyroidism, hypoparathyroidism, incontinentia pigmenti,
   progeria; see provider if no teeth by 9 months; most delays normal; dental x-rays; missing teeth corrected by cosmetic/orthodontic
   dentistry. Tooth abnormal shape — congenital syphilis (Hutchinson incisors, mulberry molars), cerebral palsy, anhidrotic ectodermal
   dysplasia (conical/peg teeth), incontinentia pigmenti, cleidocranial dysostosis, Ehlers-Danlos, Ellis-van Creveld; braces, bonding,
   crowns, veneers, bridges. Tooth abnormal colours — tetracycline before age 8, tea/coffee/iron liquids, smoking and chewing tobacco,
   amelogenesis/dentinogenesis imperfecta, high fever during tooth formation, poor oral care, nerve damage, porphyria, severe neonatal
   jaundice, excess fluoride (water, swallowed toothpaste/rinses/supplements); hygiene or whitening for surface stain; fillings, veneers,
   crowns for severe. Widely spaced teeth — acromegaly, Ellis-van Creveld, injury, Morquio, Sanfilippo, normal growth, gum disease, tooth
   shifting, large frenum, missing teeth.
   Bhutan STG 2024 17.2 teething — 5–8 months; irritability, disturbed sleep, drooling rash, mild temperature rise, gnawing, diarrhoea;
   syrup paracetamol 125 mg/5 mL PRN; gum massage, teething rings/silicone teethers; avoid benzocaine/lidocaine gels; dental check-ups;
   seek care for fever, diarrhoea or atypical symptoms. 17.12 — toothpaste smear 0–3 years, pea-size after 3. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "tooth-development-anomalies",
title: "Teething and Tooth Development — Delayed, Missing, Misshapen or Discoloured Teeth",
subtitle: "First tooth usually at 5–10 months, all 20 by about 2½ years; teething does not cause real fever; no teeth by 9–13 months, peg or notched teeth, or stained enamel can point to syndromes, hypothyroidism, syphilis, fluoride or tetracycline",
age: "Infants, children and adolescents", specs: ["dental", "paeds"],
keywords: ["teething", "tooth eruption", "eruption chart", "delayed tooth eruption", "no teeth at 1 year", "hypodontia", "oligodontia", "anodontia", "missing teeth", "peg lateral", "conical teeth", "Hutchinson incisors", "mulberry molars", "tooth discoloration", "tetracycline staining", "dental fluorosis", "amelogenesis imperfecta", "dentinogenesis imperfecta", "widely spaced teeth", "diastema", "ectodermal dysplasia teeth", "cleidocranial dysplasia", "teething gel benzocaine", "Fordyce granules", "linea alba", "mixed dentition"],
related: ["oral-health", "fluoride-dental-child", "dental-caries", "malocclusion", "down-child", "thyroid-child", "rickets-child", "systemic-disease-mouth", "tongue-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Timetable</h4><p>First tooth 5–10 months; 20 milk teeth by ~2½ years; permanent from ~6 years; mixed dentition 6–11 years ${r(1)} ${r(2)}.</p></div>
<div><h4>Teething</h4><p>Drooling, fussiness, red gums, chewing; mild temperature rise but <b>not fever ≥ 38 °C</b> — look for infection ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Cold/hard teether, gum massage, paracetamol/ibuprofen by weight; no gels, no necklaces ${r(1)} ${r(4)}.</p></div>
<div><h4>Anomalies</h4><p>Absent/delayed teeth, odd shape, stain or spacing → think syndrome, hypothyroidism, congenital syphilis, fluoride, tetracycline ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.2: teething at 5–8 months; syrup ${dr("paracetamol")} 125 mg/5 mL as needed; gum massage and silicone teethers; <b>avoid benzocaine or lidocaine teething gels</b>; seek care for fever, diarrhoea or unusual symptoms ${r(4)}. Families often attribute fever and diarrhoea to teething — Merck states teething does not cause true fever, so examine the child ${r(1)}. Tetracycline syrups and high-fluoride spring water are local causes of stained teeth to ask about ${r(3)} ${LB.exp("BHUTAN WATER FLUORIDE")}.</p>`)}
` },

{ id: "overview", title: "Eruption timetable", html: `
${tbl(["Teeth", "Number", "Age at eruption"], [
["<b>Deciduous (20)</b>", "", ""],
["Lower central incisors", "2", "5–10 months"],
["Upper central incisors", "2", "8–12 months"],
["Upper lateral incisors", "2", "10–14 months"],
["Lower lateral incisors", "2", "14–16 months"],
["First molars", "4", "12–20 months"],
["Canines", "4", "16–24 months"],
["Second molars", "4", "22–32 months"],
["<b>Permanent (32)</b>", "", ""],
["First molars", "4", "5–7 years"],
["Incisors", "8", "5–11 years"],
["Premolars", "8", "8–12 years"],
["Canines", "4", "9–13 years"],
["Second molars", "4", "10–13 years"],
["Third molars", "4", "17–25 years"]
])}
<p>Times vary greatly ${r(1)}. Eruption timing also reflects skeletal age and growth ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Tooth germs form in utero and infancy; enamel and dentine are laid down over years, so anything acting during formation — high fever, severe neonatal jaundice, tetracycline, excess fluoride, inherited enamel/dentine defects — leaves permanent marks. Genes controlling ectodermal development (ectodermal dysplasia, incontinentia pigmenti) cause missing or conical teeth; bone disorders (cleidocranial dysostosis) and hormones (hypothyroidism, hypoparathyroidism) delay eruption ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Normal first tooth", "Merck 5–10 months; MedlinePlus 4–8 months; STG teething 5–8 months " + r(1) + " " + r(3) + " " + r(4)],
["When to worry about no teeth", "MedlinePlus: no teeth by 9 months → see provider; Merck upper range 10 months for first incisors " + r(3) + " " + r(1)],
["Teething and diarrhoea/fever", "STG lists mild temperature and diarrhoea as signs; Merck: no true fever — evaluate for infection " + r(4) + " " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Teething:</b> crying, fussiness, poor sleep and feeding, drooling (rash around mouth), red tender gums, chewing on objects ${r(1)} ${r(4)}.</li>
<li><b>Delayed/absent teeth:</b> no teeth by 9 months or gaps where teeth never came ${r(3)}.</li>
<li><b>Abnormal shape:</b> peg/conical teeth, notched (Hutchinson) incisors, mulberry molars, small or large teeth ${r(3)}.</li>
<li><b>Abnormal colour:</b> grey/brown bands (tetracycline), white flecks to brown mottling (fluorosis), yellow/brown soft enamel (amelogenesis imperfecta), opalescent (dentinogenesis imperfecta), single dark tooth (nerve damage), reddish (porphyria), green (neonatal jaundice) ${r(3)} ${LB.exp("STAIN COLOURS")}.</li>
<li><b>Normal variants</b> mistaken for disease: linea alba, Fordyce granules, white sponge nevus, amalgam tattoo, Stensen duct papilla, foliate papillae, lingual tonsils ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Causes to consider", html: `
${tbl(["Finding", "Causes"], [
["Delayed/absent teeth", "Normal variation (most); Down syndrome, hypothyroidism, hypoparathyroidism, cleidocranial dysostosis, ectodermal dysplasia, Apert, Ellis-van Creveld, incontinentia pigmenti, progeria " + r(3) + " " + P("down-child", "Down syndrome") + " " + P("thyroid-child", "Hypothyroidism")],
["Abnormal shape", "Congenital syphilis, ectodermal dysplasia, cerebral palsy, cleidocranial dysostosis, Ehlers-Danlos, Ellis-van Creveld " + r(3)],
["Discoloured teeth", "Tetracycline < 8 y, fluoride excess, fever in infancy, neonatal jaundice, porphyria, enamel/dentine genetic defects, tobacco, tea/iron syrups, poor hygiene " + r(3)],
["Widely spaced teeth", "Normal growth, missing teeth, gum disease, large frenum, acromegaly, Morquio, Sanfilippo, Ellis-van Creveld " + r(3)],
["Fever ≥ 38 °C in a teething baby", "Infection — not teething " + r(1)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Most delays need no tests ${r(3)}.</li>
<li>Dental radiographs to see unerupted or missing teeth ${r(3)}.</li>
<li>Targeted: thyroid function (hypothyroidism), calcium/PTH, syphilis serology, genetic review when other signs present ${r(3)} ${LB.exp("ANOMALY LAB PANEL")}.</li>
</ul>
` },

{ id: "staging", title: "Tooth eruption checker", html: `<div class="calc" data-calc="eruptcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Teething ${r(1)} ${r(4)}</h4>
<ul>
<li>Chewing on cold or firm objects (teething rings, silicone teethers); gum massage, with or without ice.</li>
<li>${dr("paracetamol")} or ${dr("ibuprofen")} by weight if needed.</li>
<li>Avoid teething gels (benzocaine → methaemoglobinaemia; no more effective) and amber/teething necklaces.</li>
<li>Fever, diarrhoea or unusual illness → examine for another cause.</li>
<li>Start brushing with a smear of fluoride toothpaste from the first tooth ${r(4)} ${P("fluoride-dental-child", "Fluoride")}.</li>
</ul>
<h4>Anomalies ${r(3)}</h4>
<ul>
<li>Treat underlying disease (e.g. thyroid replacement).</li>
<li>Missing teeth: orthodontics, bridges, implants when grown.</li>
<li>Abnormal shape: bonding, crowns, veneers, braces.</li>
<li>Stain: hygiene or whitening for surface stain; fillings, veneers or crowns for intrinsic stain.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use / caution"], [
[dr("paracetamol"), "Teething pain (STG 125 mg/5 mL syrup PRN; weight-based) " + r(4)],
[dr("ibuprofen"), "Weight-based alternative " + r(1)],
[dr("doxycycline") + " / tetracycline", "Avoid in children < 8 years and pregnancy where possible — permanent staining " + r(3) + " " + LB.exp("DOXYCYCLINE SHORT COURSE")],
["Benzocaine/lidocaine teething gels", "Avoid " + r(1) + " " + r(4)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Down syndrome:</b> delayed and missing teeth ${r(3)}.</li>
<li><b>Preterm/very sick neonates:</b> enamel defects; severe neonatal jaundice stains teeth ${r(3)}.</li>
<li><b>Children with cerebral palsy:</b> abnormal tooth shape ${r(3)}.</li>
<li><b>Adolescents:</b> wisdom teeth 17–25 years ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["9-month-old with 39 °C 'from teething'", "Teething does not cause fever — find the infection " + r(1)],
["13-month-old, no teeth, thriving", "Likely normal; check thyroid symptoms, family history; dental x-ray if no teeth by ~15 months " + r(3) + " " + LB.exp("NO TEETH CUT-OFF")],
["Few conical teeth, sparse hair, overheats", "Ectodermal dysplasia — paediatrics and dentist " + r(3)],
["Notched upper incisors in a schoolchild", "Congenital syphilis — serology " + r(3)],
["Brown mottled enamel in a village child", "Fluorosis — ask about water and swallowed toothpaste " + r(3)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Most delayed eruption is normal ${r(3)}.</li>
<li>Benzocaine teething gels can cause methaemoglobinaemia ${r(1)}.</li>
<li>Intrinsic stains are permanent; defective enamel is caries-prone ${r(3)} ${LB.exp("ENAMEL DEFECT CARIES")}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>First dental visit and 6-monthly checks (STG) ${r(4)}.</li>
<li>Recheck eruption at well-child visits ${r(2)} ${LB.exp("WELL CHILD DENTAL")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Teeth late, odd-shaped or stained", [F.s("Age, eruption order, family history, medicines, fluoride"), F.a, F.d("Other signs (growth, hair, skin, development, thyroid)?"), F.a, F.b([["Yes", F.s("Paediatric review: syndrome, thyroid, syphilis")], ["No", F.s("Likely normal variation")]]), F.a, F.d("No teeth by ~9–13 months or gaps at 6+ years?"), F.a, F.b([["Yes", F.s("Dental radiograph")], ["No", F.s("Reassure; review")]]), F.a, F.e("Dentist: restore shape/colour; orthodontics")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Blaming fever on teething", "Missed infection", "Teething ≠ fever ≥ 38 °C " + r(1)],
["Benzocaine gels", "Methaemoglobinaemia", "Teethers, massage, paracetamol " + r(1)],
["Biopsying a bilateral 'lesion'", "Usually a normal variant", "Know variants " + r(2)],
["Tetracycline in toddlers", "Permanent staining", "Choose another antibiotic " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which teeth erupt first?", "Lower central incisors, 5–10 months.")}
${qa("Intern/MO", "Does teething cause fever ≥ 38 °C?", "No — look for infection.")}
${qa("Registrar", "Name three causes of delayed tooth eruption.", "Hypothyroidism, Down syndrome, cleidocranial dysostosis (also hypoparathyroidism, ectodermal dysplasia).")}
${qa("Specialist", "Hutchinson incisors indicate?", "Congenital syphilis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Teething. Consolini DM. Jun 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/care-of-newborns-and-infants/teething" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Dental Anatomy and Development. Sulyanto R. Jun 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/approach-to-the-dental-patient/dental-anatomy-and-development" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">MedlinePlus Medical Encyclopedia. Tooth formation – delayed or absent; Tooth – abnormal shape; Tooth – abnormal colors; Widely spaced teeth. Reviewed Feb 2026. <a href="https://medlineplus.gov/ency/article/003061.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.2 Teething; 17.12 Oral hygiene.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck teething + anatomy", "<span class='pass'>Read</span>", "Jun 2026"],
["MedlinePlus 4 articles", "<span class='pass'>Read</span>", "Feb 2026"],
["Bhutan STG 17.2", "<span class='pass'>Read</span>", "Teething"],
["Stain colours, lab panel, cut-offs, water fluoride", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
