/* Diverticulosis, diverticular disease and acute diverticulitis — adults. NEW page (batch N-30, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: NICE NG147 Diverticular disease (2019, antibiotic table updated with MHRA 2024 fluoroquinolone advice)
   Recommendations 1.1–1.4 (diverticulosis — no treatment, fibre, no need to avoid seeds/nuts, fluids, bulk laxatives, exercise/weight/smoking;
   diverticular disease — LLQ pain, tenderness, RLQ in Asian people, overlap with IBS/colitis/cancer; no antibiotics; avoid NSAIDs/opioids;
   paracetamol, antispasmodic; acute diverticulitis features; Table 1 complicated features → same-day hospital; FBC, U&E, CRP; contrast CT within
   24 h if raised markers; systemically well → consider no antibiotics; antibiotics if unwell, immunosuppressed or comorbid; Table 2 oral co-amoxiclav
   500/125 mg TDS 5 days, alternatives cefalexin + metronidazole, trimethoprim + metronidazole; IV co-amoxiclav 1.2 g TDS, cefuroxime + metronidazole,
   amoxicillin + gentamicin + metronidazole; review IV at 48 h; abscess up to 14 days; drain >3 cm; perforation → lavage or resection; primary
   anastomosis or Hartmann's; elective resection for stricture/fistula; no aminosalicylate/antibiotic prophylaxis). Merck Professional Colonic
   diverticulitis (Jun 2026, updated Oct 2026: right-sided disease commoner in Asian people; 1–5% of diverticulosis; recurrence 8% at 1 y, 22% at
   10 y; red meat, smoking, obesity, NSAIDs, aspirin, steroids, opioids raise risk; fibre and activity protect; ~12% complicated, 15% of those abscess;
   CT 95–99% sensitive, ~10% cannot exclude cancer; ultrasound alternative; CRP guides antibiotics; colonoscopy 6–8 weeks after complicated episode
   or with alarm features/not up to date with screening). Bhutan STG: no diverticular section. NEML 2025: amoxicillin + clavulanic acid, cefalexin
   250 mg listed. Hinchey classification not in sources read — not used. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "diverticular-disease",
title: "Diverticular Disease and Diverticulitis",
subtitle: "In South and East Asian patients the pain is often right-sided and mimics appendicitis; well patients may not need antibiotics — complicated disease needs CT and hospital",
age: "Adult", specs: ["gi", "surg"],
keywords: ["diverticulitis", "diverticular disease", "diverticulosis", "left iliac fossa pain", "right-sided diverticulitis", "diverticular abscess", "colovesical fistula", "pneumaturia", "Hartmann procedure", "diverticular bleed", "perforated diverticulitis", "CT abdomen", "co-amoxiclav diverticulitis", "high fibre diet"],
related: ["appendicitis-adult", "acute-abdomen-adult", "ibs-adult", "colorectal-cancer-adult", "lgib-adult", "constipation-adult", "sepsis-adult", "uc-adult", "crohns-adult", "ovarian-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Diverticulosis (pouches in the colon wall) is common and silent. Diverticular disease means symptoms from them; acute diverticulitis is inflammation or infection, complicated in about 12% by abscess, perforation, fistula or obstruction ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Constant lower abdominal pain (left; often <b>right</b> in Asian people), fever, tenderness, change in bowel habit ${r(1)} ${r(2)}.</p></div>
<div><h4>Danger</h4><p>Uncontrolled pain + mass, rigidity, sepsis signs, faecaluria/pneumaturia or obstruction → same-day hospital ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Well: paracetamol, may not need antibiotics. Unwell/comorbid: co-amoxiclav. Complicated: IV antibiotics, CT within 24 h ${r(1)}.</p></div>
<div><h4>After</h4><p>Colonoscopy 6–8 weeks after complicated episode — ~10% of CTs cannot exclude cancer ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no diverticular section. Amoxicillin + clavulanic acid and cefalexin 250 mg are on the NEML 2025 ${r(3)}. Because right-sided diverticulitis is commoner in Asian people, it is easily mistaken for appendicitis — ultrasound or CT before surgery where possible ${r(1)} ${r(2)} ${P("appendicitis-adult", "Appendicitis")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Spectrum and risk factors", html: `
${tbl(["Term", "Meaning"], [
["Diverticulosis", "Diverticula present, no symptoms — no treatment needed " + r(1)],
["Diverticular disease", "Intermittent pain (often after eating, relieved by stool/flatus), bowel change, occasional large bleeds " + r(1)],
["Acute uncomplicated diverticulitis", "Inflammation without abscess, perforation, fistula or obstruction (most cases) " + r(2)],
["Complicated diverticulitis", "Abscess, perforation/peritonitis, fistula (bladder, vagina), obstruction, sepsis (~12%) " + r(1) + " " + r(2)],
["Risk factors", "Red meat, smoking, obesity, inactivity, NSAIDs, aspirin, steroids, opioids; HIV, chemotherapy " + r(2)],
["Not risk factors", "Nuts, seeds, corn, popcorn " + r(1) + " " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Diverticulitis", [F.s("Mucosa herniates through weak points in colon muscle (pseudodiverticula)"), F.a, F.s("Micro-perforation and/or inflammation (CMV may trigger)"), F.a, F.s("Phlegmon → abscess"), F.a, F.e("Perforation, fistula, stricture/obstruction")])} <p>${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Antibiotics in well patients", "NICE: consider no antibiotics if systemically well " + r(1) + "; Merck: CRP guides antibiotic use " + r(2)],
["First imaging", "NICE: contrast CT within 24 h for suspected complicated disease " + r(1) + "; Merck: ultrasound acceptable first in selected low-risk patients " + r(2)],
["Perforation with generalised peritonitis", "Laparoscopic lavage or resection after shared decision; resection if faecal peritonitis " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Constant, usually severe lower abdominal pain (left; right in a minority and in Asian people) with fever, bowel change, rectal bleeding or mucus, tenderness, mass ${r(1)}.</li>
<li>Complicated (NICE Table 1): mass or peri-rectal fullness (abscess); rigidity/guarding (perforation); sepsis signs; faecaluria, pneumaturia or faeces per vagina (fistula); colicky pain, absolute constipation, vomiting, distension (obstruction) ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 58-year-old man has 2 days of constant right lower abdominal pain, temperature 37.9 °C, CRP 85, no peritonism. Ultrasound/CT: right-sided uncomplicated diverticulitis, appendix normal. → Systemically well: paracetamol, consider no antibiotics, safety-net; colonoscopy if alarm features or not screened ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Appendicitis", "Right-sided; younger; CT/US shows inflamed appendix " + P("appendicitis-adult", "Appendicitis")],
["Colorectal cancer", "Weight loss, anaemia, change in habit; CT may not distinguish " + r(2) + " " + P("colorectal-cancer-adult", "Colorectal cancer")],
["IBS", "Long history, no fever/CRP " + r(1) + " " + P("ibs-adult", "IBS")],
["IBD / colitis", "Bloody diarrhoea " + r(1) + " " + P("uc-adult", "UC")],
["Ovarian cyst/torsion, ectopic, PID", "Women — pregnancy test, pelvic US " + P("ovarian-adult", "Ovarian")],
["Ureteric colic, UTI", "Haematuria, loin pain " + P("stones-adult", "Stones")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>FBC, U&amp;E, CRP for suspected complicated disease; normal markers → think of other diagnoses ${r(1)}.</li>
<li>Contrast CT abdomen/pelvis within 24 h of admission if markers raised; non-contrast CT, MRI or ultrasound if contrast contraindicated ${r(1)}.</li>
<li>Pregnancy test in women; urinalysis ${LB.exp("STANDARD")}.</li>
<li>Colonoscopy 6–8 weeks after complicated diverticulitis, or after uncomplicated if alarm features or not up to date with screening ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Diverticulitis decision helper", html: `<div class="calc" data-calc="divert"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Diverticulosis / diverticular disease ${r(1)}</h3>
<ul>
<li>Healthy high-fibre diet for life (benefit takes weeks); fluids; bulk-forming laxative (${dr("ispaghula")}) if fibre not tolerated or constipation/diarrhoea; exercise, weight loss, stop smoking.</li>
<li>No antibiotics; avoid NSAIDs and opioids (perforation risk); ${dr("paracetamol")}; antispasmodic (e.g. ${dr("dicyclomine")}) for cramps.</li>
</ul>
<h3>Acute diverticulitis ${r(1)}</h3>
<ul>
<li>Systemically well: consider <b>no antibiotics</b>, paracetamol, re-present if worse.</li>
<li>Unwell (not complicated), immunosuppressed or significant comorbidity: oral ${dr("coamoxiclav")} 500/125 mg three times daily for 5 days; penicillin allergy — ${dr("cefalexin")} + ${dr("metronidazole")} (400 mg TDS) or trimethoprim + metronidazole.</li>
<li>Complicated (admitted): IV co-amoxiclav 1.2 g TDS, or ${dr("cefuroxime")} + metronidazole, or amoxicillin + ${dr("gentamicin")} + metronidazole; review at 48 h and step down to oral.</li>
<li>Abscess: IV antibiotics; drain percutaneously (or surgery) if &gt;3 cm; up to 14 days of antibiotics; oral if &lt;3 cm.</li>
<li>Perforation with peritonitis: laparoscopic lavage or resection (resection if faecal peritonitis); primary anastomosis ± stoma or Hartmann's ${P("sepsis-adult", "Sepsis")}.</li>
<li>Elective resection for continuing problems (stricture, fistula). No mesalazine or antibiotics to prevent recurrence.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use (NICE NG147 Table 2)", "NEML 2025"], [
[dr("coamoxiclav"), "Oral 500/125 mg TDS × 5 days; IV 1.2 g TDS " + r(1), "Listed (oral) " + r(3)],
[dr("cefalexin") + " + " + dr("metronidazole"), "Penicillin allergy (caution): cefalexin 500 mg BD–TDS + metronidazole 400 mg TDS × 5 days " + r(1), "Cefalexin 250 mg listed " + r(3)],
[dr("cefuroxime") + " + metronidazole", "IV: cefuroxime 750 mg TDS–QDS (1.5 g if severe) + metronidazole 500 mg TDS " + r(1), LB.exp("CHECK NEML ENTRY")],
[dr("gentamicin"), "With amoxicillin + metronidazole IV; 5–7 mg/kg once daily, level-guided " + r(1), LB.exp("CHECK NEML ENTRY")],
[dr("paracetamol"), "Pain " + r(1), "Listed"],
[dr("ispaghula"), "Bulk laxative " + r(1), LB.exp("CHECK NEML ENTRY")]
])}
<p>Ciprofloxacin + metronidazole only when other options are unsuitable (fluoroquinolone safety warnings) ${r(1)}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Asian patients:</b> right-sided disease commoner ${r(1)} ${r(2)}.</li>
<li><b>Immunosuppressed (HIV, chemotherapy, steroids):</b> higher risk; give antibiotics ${r(1)} ${r(2)}.</li>
<li><b>Young/pregnant:</b> MRI to avoid radiation ${r(2)}.</li>
<li><b>Women after hysterectomy:</b> colovesical fistulas commoner ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Air or faeces in urine after diverticulitis", "Colovesical fistula — CT, surgical referral " + r(1) + " " + r(2)],
["No improvement 48 h on IV antibiotics", "Re-image for abscess; drainage if &gt;3 cm " + r(1)],
["Massive painless rectal bleed in an older patient", "Diverticular bleed — resuscitate, see lower GI bleeding " + r(1) + " " + P("lgib-adult", "Lower GI bleed")],
["CT 'diverticulitis' but weight loss and anaemia", "Colonoscopy after recovery — exclude cancer " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Abscess, perforation and peritonitis, sepsis, fistula (bladder, vagina), stricture and obstruction, bleeding; recurrence 8% at 1 year, 22% at 10 years; chronic pain ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lifelong fibre, activity, weight and smoking advice ${r(1)}.</li><li>Colonoscopy after complicated episode (6–8 weeks) or with alarm features ${r(2)}.</li><li>Teach when to return: worsening pain, fever, bleeding, urinary symptoms ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected acute diverticulitis", [F.s("Pain site (left, or right in Asian people), fever, tenderness"), F.a, F.d("Complicated features or uncontrolled pain?"), F.a, F.b([["Yes", F.s("Same-day hospital: FBC, U&E, CRP, CT <24 h, IV antibiotics")], ["No", F.s("Well → paracetamol ± no antibiotics; unwell/comorbid → oral co-amoxiclav")]]), F.a, F.e("Abscess >3 cm drain; perforation → surgery; colonoscopy later")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Appendicectomy for right-sided diverticulitis", "Unnecessary surgery", "Image first in Asian adults " + r(1)],
["Antibiotics for every case", "Resistance, side effects", "Well patients may not need them " + r(1)],
["NSAIDs/opioids for pain", "Raise perforation risk", "Paracetamol " + r(1)],
["Advising to avoid seeds and nuts", "Not supported", "Normal healthy diet " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First-choice oral antibiotic for diverticulitis (NICE)?", "Co-amoxiclav 500/125 mg three times daily for 5 days.")}
${qa("Intern/MO", "Where is diverticulitis pain often felt in Asian patients?", "Right lower quadrant.")}
${qa("Registrar", "Abscess size for drainage?", "Greater than 3 cm.")}
${qa("Specialist", "Why colonoscopy after complicated diverticulitis?", "CT cannot exclude colon cancer in ~10%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Diverticular disease: diagnosis and management (NG147), Recommendations (antibiotic table with 2024 fluoroquinolone update). <a href="https://www.nice.org.uk/guidance/ng147/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional. Colonic diverticulitis. Full review Jun 2026, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/diverticular-disease/colonic-diverticulitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE NG147", "<span class='pass'>Read</span>", "Full recommendations + Table 2"], ["Merck diverticulitis", "<span class='pass'>Read</span>", "Jun 2026"], ["Hinchey classification", "<span class='unv'>Not used</span>", "Not in sources"], ["Bhutan STG", "<span class='unv'>No section</span>", "—"]], "qc")}` }
]
});
})();
