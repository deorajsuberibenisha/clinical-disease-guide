/* Necrotising gingivitis (ANUG, trench mouth) and noma (cancrum oris) — children and adults.
   NEW page (batch N-68, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Acute Necrotizing Ulcerative Gingivitis (Ubertalli; Full Review Apr 2024):
   painful gum infection; smokers, debilitated, stressed; poor hygiene, nutritional deficiency, immunodeficiency (HIV/AIDS,
   immunosuppressants), sleep deprivation; some have candidiasis; Treponema, Selenomonas, Bacteroides melaninogenicus, Fusobacterium;
   abrupt onset ± malaise, fever; acutely painful bleeding gums, excess salivation, overwhelming fetor oris; pathognomonic punched-out
   ulcers of papillae and marginal gingiva with grey pseudomembrane; buccal/tonsil lesions rare; painful swallowing/talking; regional
   nodes; diagnosis clinical; if tonsils/pharynx involved and slow response — throat culture and CBC to exclude diphtheria and
   agranulocytosis; treatment gentle debridement (hand scaler/ultrasonic) over several days; soft brush or washcloth; rinses hourly
   warm saline or twice daily 1.5% hydrogen peroxide or 0.12% chlorhexidine first days; nutrition, fluids, rest, analgesics, avoid
   smoking and hot/spicy food; marked improvement 24–48 h then complete debridement; if debridement delayed — metronidazole 500 mg
   every 8 h or amoxicillin 500 mg every 8 h until 72 h after symptoms resolve; severe penicillin allergy — clindamycin 300 mg 6-hourly,
   erythromycin 250 mg 6-hourly or tetracycline 250 mg 6-hourly; inverted gingival contour (lost papilla tips) → later surgery to prevent
   periodontitis. Merck Stomatitis (Mar 2026): noma (gangrenous stomatitis) — full-thickness destruction sometimes of lips or cheek, in
   frail or undernourished; begins as gingival, buccal or palatal ulcer, becomes necrotic, spreads rapidly; sloughing.
   WHO Noma fact sheet (accessed 6 Dec 2026): severe gangrenous disease of mouth and face; non-specific polymicrobial; children 2–6 years
   in poverty, malnutrition, infectious diseases, poor oral health, weak immunity; also immunocompromised adults (HIV, leukaemia); Africa
   most affected, cases in Asia; 1998 estimate 140,000 cases/year, prevalence 770,000, case fatality 90% (now likely lower; early
   treatment greatly reduces); not contagious; starts as gum sore → acute necrotising gingivitis → soft tissue then bone and facial skin;
   WHO 5 clinical stages: 0 simple gingivitis, 1 acute necrotising gingivitis, 2 oedema, 3 gangrene, 4 scarring, 5 sequelae; no
   point-of-care test; early treatment — widely available antibiotics, oral hygiene support, disinfectant mouthwash (salt water or
   chlorhexidine), nutritional supplements → healing without sequelae; severe — surgery, dressings; survivors — disfigurement, problems
   breathing, swallowing, speaking, vision, stigma, need reconstruction; added to WHO NTD list Dec 2023.
   Bhutan STG 2024 ch 17: no ANUG/noma section; toothache amoxicillin 250–500 mg 8-hourly 5 days; candidiasis section. NEML 2025:
   metronidazole, amoxicillin, erythromycin, doxycycline, paracetamol listed; chlorhexidine, hydrogen peroxide mouthwash not confirmed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "necrotising-gingivitis-noma",
title: "Necrotising Gingivitis (ANUG) and Noma",
subtitle: "Punched-out, bleeding, painful gum papillae with a grey slough and foul breath — debride and rinse; in a malnourished child it can become noma within days, so treat with antibiotics and food at once",
age: "All ages", specs: ["dental", "paeds", "id", "medicine"],
keywords: ["ANUG", "acute necrotising ulcerative gingivitis", "necrotizing gingivitis", "NUG", "trench mouth", "Vincent infection", "Vincent angina", "noma", "cancrum oris", "gangrenous stomatitis", "punched-out papillae", "fetor oris", "fusospirochaetal", "neglected tropical disease noma", "facial gangrene child", "malnutrition mouth gangrene"],
related: ["gum-disease", "stomatitis", "oral-candidiasis", "hiv-adult", "hiv-child", "measles-child", "leukaemia-lymphoma", "halitosis", "toothache"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>ANUG</h4><p>Sudden painful, bleeding gums; punched-out ulcers of the papillae with grey pseudomembrane; overwhelming bad breath; drooling; nodes; sometimes fever ${r(1)}.</p></div>
<div><h4>Who</h4><p>Smokers, stressed, sleep-deprived, malnourished, HIV or immunosuppressed; noma — children 2–6 years in poverty with malnutrition or recent infection ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat ANUG</h4><p>Gentle debridement over days; warm saline hourly or chlorhexidine 0.12% / hydrogen peroxide 1.5% twice daily; food, fluids, rest; stop smoking. Antibiotic if debridement delayed ${r(1)}.</p></div>
<div><h4>Noma</h4><p>Swelling of cheek or lip, then black gangrene. Early: antibiotics, mouthwash, nutrition — heals without scarring. Late: surgery and reconstruction ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section on ANUG or noma ${r(4)}. Antibiotic options on NEML 2025: ${dr("metronidazole")}, ${dr("amoxicillin")}, erythromycin, ${dr("doxycycline")} ${r(5)}. Any child with SAM, recent measles or HIV and gum ulcers needs the mouth examined daily — gum necrosis in such a child is a medical emergency ${r(2)} ${P("measles-child", "Measles")} ${LB.loc()}. Salt-water rinses are cheap and recommended by WHO when chlorhexidine is unavailable ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["ANUG", "Acute anaerobic infection of the gum margin and papillae " + r(1)],
["Organisms", "Treponema, Selenomonas, Bacteroides (Prevotella) melaninogenicus, Fusobacterium " + r(1)],
["Noma", "Rapidly progressive gangrene of mouth and face from necrotising gingivitis; polymicrobial, not contagious " + r(2)],
["Burden", "WHO 1998 estimate 140,000 noma cases/year, 90% fatality — likely lower now, and greatly reduced by early treatment; mostly Africa, also Asia " + r(2)],
["Status", "WHO neglected tropical disease since December 2023 " + r(2)]
])}
${tbl(["WHO noma stage", "Description"], [
["0", "Simple gingivitis " + r(2)],
["1", "Acute necrotising gingivitis " + r(2)],
["2", "Oedema (facial swelling) " + r(2)],
["3", "Gangrene " + r(2)],
["4", "Scarring " + r(2)],
["5", "Sequelae " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Lowered host defence (malnutrition, recent infection such as measles, HIV, leukaemia, immunosuppressive drugs, stress, sleep loss, smoking) and poor oral hygiene allow a mixed anaerobic and spirochaetal flora to invade the gingival papillae, causing necrosis that starts at the papilla tips ${r(1)} ${r(2)}. In ANUG the destruction usually remains at the gum margin; if papilla tips are lost the gum contour inverts and predisposes to periodontitis ${r(1)}. In noma the necrosis spreads through soft tissue to bone and facial skin, producing a full-thickness defect ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotics in ANUG", "Merck: only if debridement delayed (metronidazole or amoxicillin until 72 h after resolution) " + r(1)],
["Antibiotics in noma", "WHO: early widely available antibiotics as part of first-line treatment — no specific regimen named " + r(2) + " " + LB.exp("NOMA ANTIBIOTIC REGIMEN")],
["Mouthwash", "Merck: saline, hydrogen peroxide 1.5% or chlorhexidine 0.12%; WHO: salt water or chlorhexidine " + r(1) + " " + r(2)],
["Case fatality", "Classic 90% (1998) vs newer evidence of lower fatality with treatment " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Abrupt onset, sometimes malaise and fever ${r(1)}.</li>
<li>Acutely painful, bleeding gums; excessive salivation; foul breath (fetor oris) ${r(1)}.</li>
<li><b>Pathognomonic:</b> punched-out ulcers of the interdental papillae and marginal gingiva covered by grey pseudomembrane ${r(1)}.</li>
<li>Painful swallowing and talking; regional lymphadenopathy ${r(1)}.</li>
<li>Rarely buccal mucosa and tonsils (Vincent angina) ${r(1)}.</li>
<li><b>Noma progression:</b> gum sore → necrotising gingivitis → facial oedema → black gangrene of cheek or lip → sloughing → scarring ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Primary herpetic gingivostomatitis", "Child, vesicles, gingiva swollen but papillae not punched out " + r(3) + " " + P("stomatitis", "Stomatitis")],
["Plaque gingivitis", "Painless, no necrosis " + P("gum-disease", "Gum disease")],
["Leukaemia / agranulocytosis", "Gum infiltration, bleeding, poor response; FBC " + r(1) + " " + P("leukaemia-lymphoma", "Leukaemia")],
["Diphtheria (pharyngeal involvement)", "Grey adherent membrane on tonsils/pharynx; throat culture " + r(1)],
["Desquamative gingivitis", "Peeling red gums, pemphigoid/lichen planus " + LB.exp("DESQUAMATIVE VS ANUG")],
["Mucormycosis (noma mimic)", "Diabetic, palatal black eschar " + r(3)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is clinical ${r(1)}; noma has no point-of-care test — staged clinically ${r(2)}.</li>
<li>Full blood count — especially if tonsils/pharynx involved or slow response (agranulocytosis, leukaemia) ${r(1)}.</li>
<li>Throat culture if pharynx involved (diphtheria) ${r(1)}.</li>
<li>HIV test; nutritional assessment (weight, MUAC in children) ${r(1)} ${r(2)} ${LB.exp("MUAC NOMA")}.</li>
<li>Check for candidiasis — some have both ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "ANUG / noma stage and treatment helper", html: `<div class="calc" data-calc="nomastage"></div>` },

{ id: "manage", title: "Management", html: `
<h4>ANUG</h4>
<ul>
<li><b>Gentle debridement</b> with hand scaler or ultrasonic device, over several days ${r(1)}.</li>
<li>Patient wipes teeth with a soft brush or washcloth ${r(1)}.</li>
<li>Rinses for the first few days: warm normal saline <b>hourly</b>, or 1.5% hydrogen peroxide or 0.12% chlorhexidine <b>twice daily</b> ${r(1)}.</li>
<li>Supportive: nutrition, high fluid intake, rest, analgesics (${dr("paracetamol")}), avoid smoking and hot/spicy foods ${r(1)}.</li>
<li>Marked improvement in 24–48 hours; then complete debridement ${r(1)}.</li>
<li><b>If debridement is delayed</b> (no dentist or instruments): ${dr("metronidazole")} 500 mg every 8 h or ${dr("amoxicillin")} 500 mg every 8 h until 72 h after symptoms resolve ${r(1)}.</li>
<li>Severe penicillin allergy: clindamycin 300 mg every 6 h, erythromycin 250 mg every 6 h or tetracycline 250 mg every 6 h ${r(1)}.</li>
<li>Treat coexisting candidiasis ${r(1)} ${P("oral-candidiasis", "Oral candidiasis")}.</li>
<li>Lost papilla tips (inverted contour): later periodontal surgery ${r(1)}.</li>
</ul>
<h4>Noma (stages 1–3)</h4>
<ul>
<li>Early detection is essential — treat at the necrotising gingivitis stage ${r(2)}.</li>
<li>Antibiotics, oral hygiene support, disinfectant mouthwash (salt water or chlorhexidine), nutritional supplements ${r(2)}.</li>
<li>Treat malnutrition and underlying infection (measles, HIV) ${r(2)} ${LB.exp("SAM PROTOCOL NOMA")}.</li>
<li>Severe: wound dressing, surgical debridement ${r(2)}.</li>
<li>Stages 4–5: reconstructive surgery, rehabilitation, mental health counselling, social reintegration ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Adult dose (Merck)"], [
[dr("metronidazole"), "500 mg every 8 h until 72 h after resolution " + r(1)],
[dr("amoxicillin"), "500 mg every 8 h until 72 h after resolution " + r(1)],
["Clindamycin", "300 mg every 6 h (penicillin allergy) " + r(1)],
["Erythromycin", "250 mg every 6 h (penicillin allergy) " + r(1)],
["Tetracycline", "250 mg every 6 h (penicillin allergy; not children/pregnancy) " + r(1)],
["Chlorhexidine 0.12% / hydrogen peroxide 1.5% / saline", "Rinses " + r(1)],
[dr("paracetamol"), "Analgesia " + r(1)]
])}
<p>Child doses: weight-based from a paediatric formulary ${LB.exp("CHILD DOSES ANUG NOMA")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children 2–6 years, malnourished or post-measles:</b> highest noma risk — examine the mouth ${r(2)}.</li>
<li><b>HIV / leukaemia / immunosuppressed adults:</b> ANUG and noma occur ${r(1)} ${r(2)} ${P("hiv-adult", "HIV")}.</li>
<li><b>Smokers, students under stress:</b> classic ANUG ${r(1)}.</li>
<li><b>Pregnancy:</b> avoid tetracycline ${LB.exp("TETRACYCLINE PREGNANCY")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Student, smoker, exam week: bleeding painful gums, grey slough, foul breath", "ANUG: debride, chlorhexidine, stop smoking, rest; antibiotic only if no dentist " + r(1)],
["Malnourished 3-year-old after measles with gum ulcer and cheek swelling", "Noma stage 2: antibiotics, mouthwash, nutrition rehabilitation, admit " + r(2)],
["ANUG not improving, tonsils covered with membrane", "FBC and throat culture: agranulocytosis, leukaemia, diphtheria " + r(1)],
["Healed noma with facial defect and trismus", "Reconstructive surgery, rehabilitation, psychosocial support " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>ANUG: loss of papillae, later periodontitis ${r(1)}.</li>
<li>Noma: death (historically up to 90%), facial disfigurement, trismus, problems breathing, swallowing, speaking and seeing; stigma ${r(2)}.</li>
<li>With early treatment noma can heal without lasting damage ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>ANUG: review at 24–48 h; complete debridement; hygiene coaching ${r(1)}.</li>
<li>Noma: daily wound and nutrition review; long-term surgical follow-up ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Painful necrotic gums", [F.s("Punched-out papillae, grey slough, foul breath"), F.a, F.d("Facial swelling, gangrene or malnourished child?"), F.a, F.b([["Yes", F.s("Noma: admit, antibiotics, mouthwash, nutrition")], ["No", F.s("ANUG: debridement + rinses + supportive")]]), F.a, F.d("Dentist/debridement available?"), F.a, F.b([["No", F.s("Metronidazole or amoxicillin until 72 h after resolution")], ["Yes", F.s("Debride over days")]]), F.a, F.e("No response → FBC, throat culture, HIV")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it 'gingivitis' and giving only toothpaste advice", "Noma can follow in a malnourished child", "Recognise punched-out papillae " + r(1) + " " + r(2)],
["Antibiotics without debridement when dentist available", "Source persists", "Debride " + r(1)],
["Ignoring nutrition", "Progression to gangrene", "Feed and supplement " + r(2)],
["No FBC when slow to respond", "Leukaemia or agranulocytosis missed", "FBC " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Pathognomonic sign of ANUG?", "Punched-out ulcers of the interdental papillae with grey pseudomembrane.")}
${qa("Intern/MO", "WHO noma stages?", "0 gingivitis, 1 necrotising gingivitis, 2 oedema, 3 gangrene, 4 scarring, 5 sequelae.")}
${qa("Registrar", "Antibiotic for ANUG when no dentist is available?", "Metronidazole 500 mg 8-hourly or amoxicillin 500 mg 8-hourly until 72 h after resolution.")}
${qa("Specialist", "Is noma contagious?", "No — opportunistic, polymicrobial, no person-to-person transmission documented.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Acute Necrotizing Ulcerative Gingivitis. Ubertalli JT. Apr 2024. <a href="https://www.merckmanuals.com/professional/dental-disorders/periodontal-disorders/acute-necrotizing-ulcerative-gingivitis-anug" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">World Health Organization. Noma — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/noma" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Merck Manual Professional. Stomatitis. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/stomatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, chapter 17 — no ANUG/noma section.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck ANUG; WHO noma; Merck stomatitis", "<span class='pass'>Read</span>", "2024–2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; antibiotics listed"],
["Noma antibiotic regimen, child doses", "<span class='warn'>Open</span>", "Not specified in sources read"]
])}` }
]
});
})();
