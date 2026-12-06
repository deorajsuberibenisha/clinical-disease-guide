/* Tongue disorders — discoloration, surface changes, tongue pain and tongue injury; children and adults.
   NEW page (batch N-69, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Tongue Discoloration and Other Changes (Hennessy; Apr 2026): dorsum
   stained by smoking/chewing tobacco, foods, vitamins, pigmented bacteria; black — oral bismuth (brush/scrape); blue-black focal ventral
   — amalgam tattoo; pale smooth — atrophic glossitis (iron or B12 deficiency); magenta — B12 deficiency; strawberry — scarlet fever,
   Kawasaki, MIS-C, streptococcal/staphylococcal toxin disease; smooth red painful — glossitis or niacin deficiency; benign — geographic
   tongue (red smooth areas with raised yellow-white border, migrate over weeks–years; painless; more in women, less in smokers; low-dose
   topical steroid if symptomatic), fissured tongue (3–30%; with geographic tongue, Down syndrome, Melkersson-Rosenthal — facial palsy and
   granulomatous cheilitis), hairy tongue (keratin on filiform papillae — poor hygiene, after fever, antibiotics, peroxide mouthwash,
   heavy smoking; not hairy leukoplakia, which is EBV in immunodeficiency/HIV, lateral tongue); tongue ulcers — herpetiform aphthae
   (ventral), trauma from biting or broken tooth; whitish patches — fever, dehydration, mouth breathing, secondary syphilis, candida,
   lichen planus, leukoplakia; red patches — erythroplakia, pernicious anaemia glossitis, median rhomboid glossitis (erythematous
   candidiasis), traumatic ulcer; leukoplakia and erythroplakia may be SCC — biopsy both.
   Merck — Tongue Discomfort (Apr 2026): pain/burning usually irritation — acidic foods (pineapple), toothpaste sodium lauryl sulfate,
   mouthwash, candy, gum; drugs causing dry mouth (antihistamines, antipsychotics, tricyclics; less ACE inhibitors, NSAIDs, methotrexate,
   bleomycin, 5-FU); trauma from chewing, nocturnal bruxism, broken restorations, sharp teeth; others — aphthae, atrophic glossitis, BMS,
   candida, Ludwig angina (tongue elevated — exclude first, airway), coeliac disease (tongue commonest oral site, burning); eliminate
   cause (SLS-free toothpaste), avoid irritating foods, repair sharp tooth, warm salt-water rinses, treat underlying condition.
   Merck — Tongue Trauma (Apr 2026, updated Sept 2026): bites (chewing, seizures, blows), sharp fillings/teeth, blunt, penetrating
   (airway risk, heavy bleeding); rich blood supply — heals quickly, rarely infected, but hard haemostasis in major injury; major trauma —
   airway, haemorrhage, vascular injury first; treatment — smooth sharp teeth, secondary intention, sometimes suture; gauze compression;
   major bleeding — operating room; repair if avulsion/partial amputation, persistent bleeding, bisecting/gaping/U-shaped/large flap,
   > 2 cm (smaller if split tip); tooth guards help linear lacerations; assistant holds tongue with gauze; children need sedation/
   anaesthesia; lidocaine 1–2% with epinephrine infiltration or nerve block for anterior two-thirds; antiseptic rinse optional; irrigate
   < 100 mL saline avoiding aspiration; excise devitalised tissue; 3-0 or 4-0 absorbable sutures; soft diet, rinse after meals; recheck
   ~48 h; antibiotics only if contaminated or immunocompromised (penicillin, amoxicillin, azithromycin, 3rd/4th-gen cephalosporin).
   Bhutan STG 2024 ch 17: candidiasis (nystatin), aphthous ulcers, premalignant lesions (leukoplakia, erythroplakia, refer), oral cancer
   (non-healing ulcer > 2 weeks), trauma (suture soft tissue, refer). NEML 2025: nystatin, fluconazole, vitamin B12, ferrous salts,
   folic acid, lignocaine with adrenaline listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "tongue-disorders",
title: "Tongue Disorders — Colour Changes, Sore Tongue and Tongue Injury",
subtitle: "Geographic, fissured and hairy tongue are harmless; a smooth pale or magenta tongue points to iron or B12 deficiency; red or white patches that persist need biopsy; a raised, swollen floor of mouth is Ludwig angina",
age: "All ages", specs: ["dental", "medicine", "paeds", "ent", "emerg"],
keywords: ["tongue disorders", "geographic tongue", "benign migratory glossitis", "erythema migrans tongue", "fissured tongue", "hairy tongue", "black hairy tongue", "strawberry tongue", "glossitis", "atrophic glossitis", "smooth tongue", "magenta tongue", "sore tongue", "glossodynia", "tongue pain", "median rhomboid glossitis", "tongue laceration", "tongue bite", "tongue injury repair", "amalgam tattoo", "Melkersson-Rosenthal", "sodium lauryl sulfate"],
related: ["oral-candidiasis", "burning-mouth-syndrome", "recurrent-aphthous-stomatitis", "anaemia-adult", "kawasaki-child", "oral-lesions", "deep-neck-infection", "coeliac-malabsorption", "stomatitis", "bruxism", "lip-disorders"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Sep 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Harmless</h4><p>Geographic tongue (migrating red patches, white borders), fissured tongue, hairy tongue (keratin; poor hygiene, antibiotics, smoking) ${r(1)}.</p></div>
<div><h4>Clues to disease</h4><p>Pale smooth — iron/B12 deficiency; magenta — B12; strawberry — scarlet fever, Kawasaki; smooth red painful — glossitis, niacin deficiency ${r(1)}.</p></div>
<div><h4>Must biopsy</h4><p>Persistent white (leukoplakia) or red (erythroplakia) patch; ulcer not healing in 2 weeks ${r(1)} ${r(4)}.</p></div>
<div><h4>Emergency</h4><p>Tongue pushed up with floor-of-mouth swelling = Ludwig angina; major tongue wounds threaten the airway ${r(2)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG chapter 17 treats candidiasis with ${dr("nystatin")}, and asks that leukoplakia and erythroplakia be referred to a dentist — common in tobacco and betel chewers ${r(4)} ${P("oral-lesions", "Oral lesions")}. A smooth, pale tongue is a cheap screen for iron deficiency anaemia — check haemoglobin ${r(1)} ${P("anaemia-adult", "Anaemia")}. Tongue lacerations from seizures or falls: most heal without stitches; NEML lignocaine with adrenaline for repair when needed ${r(3)} ${r(5)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Group", "Examples"], [
["Colour change", "Tobacco/food/bismuth staining, amalgam tattoo, pale (deficiency), magenta (B12), strawberry (scarlet fever, Kawasaki, MIS-C) " + r(1)],
["Benign surface change", "Geographic, fissured (3–30% of people), hairy tongue " + r(1)],
["Patches", "White: candida, lichen planus, leukoplakia, syphilis, dehydration, fever, mouth breathing. Red: erythroplakia, atrophic glossitis, median rhomboid glossitis, trauma " + r(1)],
["Pain/burning", "Irritants (acidic foods, SLS toothpaste), drugs, trauma, aphthae, glossitis, BMS, candida, coeliac, Ludwig angina " + r(2)],
["Injury", "Bites (seizures, falls), sharp teeth, blunt and penetrating trauma " + r(3)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The dorsum is covered by filiform papillae (keratinised, give texture) and fungiform papillae (red dots, taste buds). Loss of filiform papillae gives a smooth red surface (geographic tongue patches, glossitis, deficiency of iron, B12, niacin); their elongation with retained keratin and debris gives hairy tongue; sloughing of filiform papillae with prominent fungiform papillae produces the strawberry tongue of toxin-mediated and inflammatory disease ${r(1)}. The tongue's rich blood supply makes injuries heal quickly and rarely become infected but bleed briskly ${r(3)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Suturing tongue lacerations", "Many heal by secondary intention; repair only specific wounds (Merck criteria) " + r(3)],
["Antibiotics after tongue injury", "Usually unnecessary; only contaminated wounds or immunocompromised " + r(3)],
["Geographic tongue treatment", "None needed; low-dose topical steroid if symptomatic " + r(1)],
["Supplements for oral lesions", "STG gives vitamins/iron for premalignant lesions; Merck targets proven deficiency " + r(4) + " " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Geographic tongue:</b> red, smooth areas with raised yellow-white border, shifting over weeks to years; usually painless; may coexist with fissures or psoriasis ${r(1)}.</li>
<li><b>Fissured tongue:</b> deep grooves midline or across dorsum; with Down syndrome or Melkersson-Rosenthal (facial palsy, lip swelling) ${r(1)}.</li>
<li><b>Hairy tongue:</b> brown/black furry dorsum ${r(1)}.</li>
<li><b>Hairy leukoplakia:</b> white vertical ridges on lateral tongue — HIV/immunodeficiency (EBV) ${r(1)}.</li>
<li><b>Sore tongue:</b> burning with acidic foods, toothpaste, new drug; sharp tooth edge; ulcer ${r(2)}.</li>
<li><b>Tongue injury:</b> bite marks after seizure; laceration with bleeding ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis by finding", html: `
${tbl(["Finding", "Think of"], [
["Pale, smooth", "Iron or B12 deficiency (atrophic glossitis) " + r(1) + " " + P("anaemia-adult", "Anaemia")],
["Magenta", "B12 deficiency " + r(1)],
["Strawberry, fever, child", "Scarlet fever; Kawasaki; MIS-C " + r(1) + " " + P("kawasaki-child", "Kawasaki")],
["Smooth red, painful, dermatitis/diarrhoea", "Niacin deficiency (pellagra) " + r(1)],
["Black", "Bismuth, hairy tongue, tobacco " + r(1)],
["Focal blue-black, unchanging", "Amalgam tattoo " + r(1)],
["Red rhomboid patch mid-dorsum", "Median rhomboid glossitis (candida) " + r(1) + " " + P("oral-candidiasis", "Candidiasis")],
["White patch not wiping off", "Leukoplakia, lichen planus — biopsy " + r(1)],
["Red velvety patch", "Erythroplakia — biopsy (SCC) " + r(1)],
["Burning, normal look", "Burning mouth syndrome " + r(2) + " " + P("burning-mouth-syndrome", "BMS")],
["Raised tongue, floor-of-mouth swelling", "Ludwig angina " + r(2) + " " + P("deep-neck-infection", "Deep neck infection")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Full blood count, ferritin, B12 (and folate) for smooth/pale/magenta tongue or glossitis ${r(1)} ${LB.exp("FOLATE GLOSSITIS")}.</li>
<li>Coeliac serology if burning tongue with other features ${r(2)}.</li>
<li>Swab/KOH for candida ${r(1)}.</li>
<li>HIV test if hairy leukoplakia ${r(1)}.</li>
<li><b>Biopsy</b> leukoplakia, erythroplakia, ulcers > 2 weeks ${r(1)} ${r(4)}.</li>
<li>Trauma: airway and bleeding first; look for jaw and tooth injury ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Tongue finding and laceration helper", html: `<div class="calc" data-calc="tonguedx"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Benign surface changes</h4>
<ul>
<li>Geographic/fissured: reassurance; low-dose topical steroid if symptomatic; clean fissures ${r(1)}.</li>
<li>Hairy tongue / staining: brush or scrape tongue; stop peroxide mouthwash; reduce smoking ${r(1)}.</li>
</ul>
<h4>Sore tongue</h4>
<ul>
<li>Exclude Ludwig angina first ${r(2)}.</li>
<li>Remove irritants: SLS-free toothpaste, avoid acidic/spicy foods, review dry-mouth drugs; smooth sharp teeth; warm salt-water rinses ${r(2)}.</li>
<li>Treat cause: iron, ${dr("vitamin_b12")}, candida (${dr("nystatin")}), coeliac disease ${r(2)} ${r(4)}.</li>
</ul>
<h4>Patches</h4>
<ul><li>Leukoplakia/erythroplakia: refer for biopsy; stop tobacco/betel ${r(1)} ${r(4)}.</li></ul>
<h4>Tongue injury</h4>
<ul>
<li>Compress bleeding with gauze; major bleeding or airway risk → operating room ${r(3)}.</li>
<li>Most heal by secondary intention; smooth sharp teeth; tooth guard for linear laceration ${r(3)}.</li>
<li><b>Repair if:</b> avulsion/partial amputation, persistent bleeding, bisecting/gaping/U-shaped/large flap, &gt; 2 cm (smaller if the tip is split) ${r(3)}.</li>
<li>Technique: assistant holds tongue with gauze; lidocaine 1–2% with epinephrine infiltration or nerve block; irrigate &lt; 100 mL saline avoiding aspiration; excise devitalised tissue; 3-0/4-0 absorbable sutures; children usually need sedation ${r(3)}.</li>
<li>Soft diet, rinse after meals, review at ~48 h; antibiotics only if contaminated or immunocompromised (penicillin, ${dr("amoxicillin")}, ${dr("azithromycin")}) ${r(3)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Topical steroid (low dose)", "Symptomatic geographic tongue " + r(1)],
[dr("nystatin") + ", " + dr("fluconazole"), "Candida, median rhomboid glossitis " + r(4)],
[dr("vitamin_b12") + ", iron, " + dr("folic_acid"), "Proven deficiency " + r(1)],
["Lignocaine 2% + adrenaline", "Laceration repair " + r(3) + " " + r(5)],
[dr("amoxicillin") + " / " + dr("azithromycin"), "Contaminated wound / immunocompromised " + r(3)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> strawberry tongue — scarlet fever, Kawasaki, MIS-C; tongue lacerations usually need sedation for repair ${r(1)} ${r(3)}.</li>
<li><b>Epilepsy:</b> lateral tongue bites suggest seizure ${r(3)} ${LB.exp("TONGUE BITE SEIZURE")}.</li>
<li><b>Down syndrome:</b> fissured tongue ${r(1)}.</li>
<li><b>HIV:</b> hairy leukoplakia, candida ${r(1)}.</li>
<li><b>Tobacco/betel users:</b> high-risk patches — biopsy ${r(4)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child, 3, fever 6 days, red cracked lips, strawberry tongue", "Kawasaki — urgent paediatric care " + r(1)],
["Woman with smooth pale tongue and fatigue", "FBC, ferritin, B12 " + r(1)],
["Smoker with black furry tongue after antibiotics", "Hairy tongue — brush/scrape; reassure " + r(1)],
["Toddler bit through tongue tip in a fall; split tip, bleeding stopped", "Split tip may need repair under sedation " + r(3)],
["Painful raised tongue, drooling, bilateral submandibular swelling", "Ludwig angina — airway " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Benign changes persist or migrate without harm ${r(1)}.</li>
<li>Missed erythroplakia/leukoplakia → oral cancer ${r(1)}.</li>
<li>Major tongue trauma → airway obstruction, haemorrhage ${r(3)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Recheck repaired tongue at ~48 h ${r(3)}.</li>
<li>Review any patch or ulcer at 2 weeks ${r(4)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Tongue problem", [F.s("Injury, pain, colour or patch?"), F.a, F.d("Airway risk (raised tongue, major wound)?"), F.a, F.b([["Yes", F.s("Airway + haemorrhage control; theatre / Ludwig care")], ["No", F.s("Inspect: benign pattern vs patch vs deficiency sign")]]), F.a, F.d("Persistent white/red patch or ulcer > 2 weeks?"), F.a, F.b([["Yes", F.s("Biopsy")], ["No", F.s("Treat cause; reassure if benign")]]), F.a, F.e("Laceration: repair only if criteria met; review 48 h")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating geographic tongue as candida repeatedly", "Needless antifungals", "Recognise migrating pattern " + r(1)],
["Confusing hairy tongue with hairy leukoplakia", "HIV missed", "Lateral white ridges → HIV test " + r(1)],
["Suturing every tongue cut", "Needless sedation", "Use repair criteria " + r(3)],
["Not checking blood in a smooth tongue", "Anaemia missed", "FBC, ferritin, B12 " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Tongue colour suggesting B12 deficiency?", "Magenta (or pale smooth atrophic glossitis).")}
${qa("Intern/MO", "Hairy tongue vs hairy leukoplakia?", "Hairy tongue: dorsum keratin, benign. Hairy leukoplakia: lateral white ridges, EBV, HIV.")}
${qa("Registrar", "Which tongue lacerations need repair?", "Avulsion/partial amputation, persistent bleeding, bisecting/gaping/U-shaped/large flaps, > 2 cm or split tip.")}
${qa("Specialist", "Triad of Melkersson-Rosenthal syndrome?", "Fissured tongue, facial palsy, granulomatous cheilitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Tongue Discoloration and Other Changes. Hennessy BJ. Apr 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/lip-and-tongue-disorders/tongue-discoloration-and-other-changes" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Tongue Discomfort. Hennessy BJ. Apr 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/lip-and-tongue-disorders/tongue-discomfort" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Tongue Trauma. Hennessy BJ. Sep 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/lip-and-tongue-disorders/tongue-trauma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. Chapter 17: 17.4.1, 17.5, 17.6, 17.8, 17.9.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck tongue discoloration, discomfort, trauma", "<span class='pass'>Read</span>", "Apr–Sep 2026"],
["Bhutan STG ch 17 / NEML", "<span class='pass'>Read</span>", "Candida, premalignant, trauma"],
["Folate in glossitis, seizure-bite pattern", "<span class='warn'>Open</span>", "Not stated in sources read"]
])}` }
]
});
})();
