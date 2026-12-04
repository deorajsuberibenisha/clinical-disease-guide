/* Perianal (anorectal) abscess and fistula-in-ano — adults. NEW disease (batch N-9, 4 Dec 2026).
   Sources read directly: ASCRS 2022 clinical practice guideline for anorectal abscess, fistula-in-ano and rectovaginal fistula
   (Gaertner et al., Dis Colon Rectum 2022 — free full text, recommendations 1–16 with grades); Merck Manual Professional — Anorectal
   abscess (Ansari, reviewed Jan 2025: anatomy, organisms, imaging, I&D, antibiotics for fever, immunocompromise, diabetes or cellulitis —
   ciprofloxacin + metronidazole or ampicillin–sulbactam); Bhutan NEML 2025 (ciprofloxacin, metronidazole, amoxicillin–clavulanate).
   Bhutan STG 2024 has no section on anorectal abscess or fistula. */
registerPage({
id: "perianal-abscess",
title: "Perianal Abscess & Fistula-in-Ano",
subtitle: "A throbbing, tender lump beside the anus is an abscess until proven otherwise. Drain it promptly — antibiotics alone do not work — give antibiotics only for cellulitis, sepsis, diabetes or a weak immune system, and expect a fistula in some. Treat fistulas without damaging continence, and remember TB and Crohn's disease",
age: "Adults (notes for infants)", specs: ["surg", "gi"],
keywords: ["perianal abscess", "anorectal abscess", "ischiorectal abscess", "perirectal abscess", "supralevator abscess", "horseshoe abscess", "fistula in ano", "anal fistula", "fistula-in-ano", "Goodsall rule", "seton", "fistulotomy", "LIFT procedure", "advancement flap", "rectovaginal fistula", "tuberculous fistula", "Crohn perianal", "Fournier"],
related: ["haemorrhoids-adult", "crohns-adult", "ssti-adult", "dm-adult", "tb-adult", "hiv-adult", "constipation-adult", "lgib-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most anorectal abscesses start in a blocked anal gland at the dentate line. Pus tracks outwards to the skin (perianal), through the sphincters (ischiorectal) or upwards (supralevator). After drainage, some go on to form a fistula — a track from the anal canal to the skin (Merck).</p>
<div class="glance">
<div><h4>Abscess</h4><p>Severe constant perianal pain, a hot tender swelling; fever with deeper abscesses (Merck).</p></div>
<div><h4>Treat</h4><p><b>Incision and drainage promptly</b> — do not wait for it to "point" (ASCRS strong).</p></div>
<div><h4>Antibiotics</h4><p>Only with cellulitis, sepsis, diabetes or immunosuppression (ASCRS; Merck).</p></div>
<div><h4>Fistula</h4><p>Recurrent discharge from a skin opening near the anus; simple low fistula → <b>fistulotomy</b>; complex → seton, flap or LIFT (specialist).</p></div>
<div><h4>Think of</h4><p>Crohn's disease, <b>tuberculosis</b>, HIV, diabetes, cancer — send tissue for histology and TB testing if recurrent or unusual.</p></div>
<div><h4>Danger</h4><p>Spreading black or crackling skin, severe pain, shock → <b>Fournier gangrene</b> — emergency surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on anorectal abscess or fistula. Incision and drainage is done at district hospitals; examination under anaesthesia and fistula surgery by general surgeons at district and referral hospitals; MRI at JDWNRH. NEML 2025 has <b>ciprofloxacin, metronidazole and amoxicillin–clavulanate</b> for the patients who need antibiotics. In Bhutan, a recurrent or multiple fistula should be biopsied and tested for <b>tuberculosis</b> (Xpert on tissue) before complex surgery. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Where", "Clues"], [
["<b>Perianal</b> (commonest)", "Under the skin at the anal verge", "Visible red, tender, fluctuant lump"],
["<b>Ischiorectal</b>", "Through the external sphincter into the ischiorectal fossa", "Large, indurated buttock swelling, fever; can cross to the other side ('horseshoe')"],
["<b>Intersphincteric</b>", "Between internal and external sphincters", "Severe pain, little to see outside; tender bulge on rectal examination"],
["<b>Supralevator</b>", "Above the levator ani", "Fever, lower abdominal or rectal pain; from diverticulitis, PID or Crohn's (Merck) — needs CT"],
["<b>Fistula-in-ano</b>", "Track from anal crypt to perianal skin", "Recurrent discharge, intermittent swelling after a previous abscess"]])}
<p>Organisms are usually mixed: E. coli, Proteus, Bacteroides, streptococci, staphylococci (Merck).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cryptoglandular infection", [F.s("Anal gland at the dentate line blocks and becomes infected"), F.a, F.s("Pus collects and tracks along the easiest path"), F.a, F.e("Perianal / ischiorectal / intersphincteric / supralevator abscess"), F.a, F.e("Drainage relieves the abscess, but the gland opening may stay connected"), F.a, F.e("Persistent track = fistula-in-ano (recurrent discharge)")])}
<p><b>Goodsall's rule</b> (a guide, less reliable posteriorly — ASCRS): an external opening behind a line across the anus usually tracks curved to the posterior midline; one in front usually runs straight to the nearest crypt.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "ASCRS 2022", "Merck 2025", "This guide"], [
["Antibiotics after drainage", "Reserve for cellulitis, systemic infection or immunosuppression (weak, 2B)", "Give with fever, immunocompromise, diabetes, marked cellulitis; not for healthy patients with superficial abscess", "Same; diabetes included (common in Bhutan)"],
["Imaging", "Not routine; for occult, recurrent, complex, immunosuppressed or Crohn's (strong)", "CT for deep abscess or Crohn's; MRI or endoanal ultrasound alternatives", "Clinical; CT/MRI at referral hospitals when deep or recurrent"],
["Fistulotomy at the time of drainage", "May be done in selected simple fistulas (weak)", "—", "Experienced surgeon only; otherwise drain now, fistula later"],
["Fistula plug / fibrin glue", "Relatively ineffective (strong, 1B)", "—", "Not used"],
["Neutropenia", "—", "Absolute neutropenia: antibiotics alone", "Same — haematology advice"]])}
<p>ASCRS 2022;${r(1)} Merck.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Constant, throbbing perianal pain, worse sitting and on opening bowels; swelling.</li><li>Fever, malaise with deeper abscesses; urinary retention sometimes.</li><li>Fistula: recurrent discharge of pus or faeces, itching, a small skin opening with a palpable cord.</li></ul>
<h3>Ask about</h3>
<ul><li>Diabetes, HIV, steroids or chemotherapy; previous abscesses; diarrhoea, weight loss, mouth ulcers (Crohn's); cough, night sweats (TB); continence.</li></ul>
<h3>Examine</h3>
<ul><li>Inspect: swelling, redness, external opening, induration, any black skin or crepitus (Fournier).</li><li>Rectal examination if tolerated: tender bulge (intersphincteric/supralevator), internal opening, sphincter tone.</li></ul>
<h3>The typical patient</h3>
<p>Tashi, 42, a diabetic shopkeeper, has 3 days of throbbing pain beside the anus and cannot sit; temperature 38.4 °C. A 4 cm tender, fluctuant swelling lies at 5 o'clock with surrounding redness; glucose 16 mmol/L. <b>Perianal abscess in a person with diabetes</b>: incision and drainage under anaesthesia the same day, pus sent for culture, ciprofloxacin + metronidazole for cellulitis and diabetes, insulin to control glucose, sitz baths. Six weeks later a small opening at 5 o'clock still discharges — a simple low fistula is laid open.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Thrombosed external haemorrhoid", "Bluish tender lump at the anal margin, sudden onset; no fever"],
["Pilonidal abscess", "In the natal cleft, away from the anus"],
["Hidradenitis suppurativa", "Multiple sinuses in the groin and perineum, recurrent"],
["Infected sebaceous cyst / furuncle", "Superficial, hair-bearing skin"],
["Anal fissure", "Pain on defecation with bleeding, no swelling"],
["Fournier gangrene", "Rapidly spreading, severe pain, dark skin, crepitus, shock — emergency"],
["Anal cancer, TB, Crohn's", "Indurated, ulcerated, multiple or recurrent lesions — biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Blood glucose (HbA1c)", "All — diabetes is common and changes management"],
["FBC, CRP, creatinine", "Fever or sepsis"],
["Pus culture", "Recurrent, immunosuppressed, or not responding"],
["HIV test", "Recurrent or unusual abscesses"],
["CT pelvis / MRI / endoanal ultrasound", "Suspected deep, horseshoe or supralevator abscess; complex or recurrent fistula; Crohn's (ASCRS, Merck)"],
["Tissue histology and Xpert/TB culture", "Recurrent or multiple fistulas, unusual granulation tissue"],
["Colonoscopy", "Suspected Crohn's or cancer"]])}
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Tick the findings to get the treatment plan.</p>
<div class="calc" data-calc="perianalplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Abscess</h3>
<ul><li><b>Incision and drainage promptly</b> (ASCRS strong): cruciate or elliptical incision close to the anal verge (keeps any later fistula short), break loculations, no tight packing needed for small cavities.</li><li>Superficial perianal abscess: under local anaesthetic in the procedure room; deep or large: in theatre with examination under anaesthesia.</li><li>Fistula seen at drainage: an experienced surgeon may lay open a simple low fistula (weak); otherwise place a loose draining seton and plan definitive surgery later.</li><li>Antibiotics only for cellulitis, systemic infection, diabetes or immunosuppression: ${dr("ciprofloxacin")} 500 mg twice daily oral (or IV) + ${dr("metronidazole")} 400–500 mg 8-hourly, or ${dr("coamoxiclav")} — 5–7 days.</li><li>Analgesia, sitz baths, stool softener; review in 48 h.</li></ul>
<h3>2. Fistula-in-ano (specialist)</h3>
<ul><li><b>Simple</b> (low, little sphincter involved) with normal continence: <b>lay-open fistulotomy</b> (ASCRS strong).</li><li><b>Complex</b> (high transsphincteric, anterior in women, recurrent, Crohn's, poor continence): draining seton, then endorectal advancement flap or LIFT (strong); cutting seton only selectively (weak). Fistula plug and glue are relatively ineffective (strong).</li><li>Crohn's fistula: combined medical and surgical care (draining seton + medical therapy).</li><li>Tuberculous fistula: full anti-TB treatment; surgery for residual tracks.</li></ul>
<h3>3. Fournier gangrene</h3>
<ul><li>Resuscitation, broad IV antibiotics and immediate radical debridement — see skin and soft-tissue infections.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("ciprofloxacin"), "500 mg orally twice daily (400 mg IV 12-hourly)", "With metronidazole when antibiotics are needed (Merck uses 500 mg IV 12-hourly)"],
[dr("metronidazole"), "400–500 mg orally or 500 mg IV 8-hourly", "Anaerobic cover"],
[dr("coamoxiclav", "Amoxicillin–clavulanate"), "625 mg orally 8-hourly (1.2 g IV 8-hourly)", "Single-agent alternative"],
[dr("paracetamol"), "1 g 6-hourly (max 4 g)", "Analgesia"],
[dr("ibuprofen"), "400 mg 8-hourly with food", "If no contraindication"],
["Lactulose", "15 mL twice daily", "Soft stools after surgery"]])}
<p>Antibiotic regimen: Merck (ciprofloxacin + metronidazole or ampicillin–sulbactam);${r(2)} indications: ASCRS.${r(1)} Durations are standard practice.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Diabetes</b>", "Antibiotics with drainage; tight glucose control; watch for Fournier gangrene"],
["<b>HIV, chemotherapy, steroids</b>", "Antibiotics; atypical organisms; neutropenia — antibiotics alone (Merck)"],
["<b>Crohn's disease</b>", "Draining setons, medical therapy; avoid aggressive fistulotomy"],
["<b>Women with anterior fistulas</b>", "Thin sphincter — avoid fistulotomy; flap repair"],
["<b>Infants</b>", "Perianal abscess/fistula in boys under 1 year often settles with drainage or simple care — paediatric surgeon"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Severe anal pain, nothing visible", "Intersphincteric or supralevator abscess — examination under anaesthesia or CT"],
["Third recurrence of 'abscess'", "Look for a fistula, Crohn's, TB, HIV, diabetes; imaging and biopsy"],
["Only antibiotics given at a BHU", "Refer for drainage — antibiotics alone fail"],
["Black skin, crepitus, sepsis", "Fournier gangrene — resuscitate and transfer for emergency debridement"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Fistula-in-ano; recurrent abscess.</li><li>Faecal incontinence after fistula surgery.</li><li>Spreading sepsis; Fournier gangrene.</li><li>Rarely, cancer in long-standing fistulas.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Wound review at 48 h and weekly until healed.</li><li>Persisting discharge after 6–8 weeks → fistula assessment.</li><li>Ask about continence after any fistula surgery.</li></ul>
` },

{ id: "images", title: "Images", html: `
<div class="pair">
${fig({ title: "Types of anorectal abscess", src: "images/anorectal-abscess-diagram.svg", mod: "Diagram", ctx: "Anorectal anatomy", loc: "Anal canal and surrounding spaces", find: "Perianal, ischiorectal, intersphincteric and supralevator spaces", interp: "Site decides how and where the abscess is drained", by: "McortNGHH", page: "https://commons.wikimedia.org/wiki/File:Abscess_diag_02.svg", lic: "CC BY-SA 4.0" })}
${fig({ title: "Types of anal fistula", src: "images/anal-fistula-diagram.svg", mod: "Diagram", ctx: "Fistula classification", loc: "Anal sphincters", find: "Intersphincteric, transsphincteric, suprasphincteric and extrasphincteric tracks", interp: "The more sphincter the track crosses, the less safe a fistulotomy", by: "McortNGHH", page: "https://commons.wikimedia.org/wiki/File:Fistula_diag_01.svg", lic: "CC BY-SA 4.0" })}
</div>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful perianal swelling", [F.d("Black skin, crepitus, shock?"), F.a, F.b([["Yes", F.e("Fournier gangrene — resuscitate, IV antibiotics, emergency debridement")], ["No", F.e("Incision and drainage promptly; glucose")]]), F.a, F.d("Cellulitis, fever, diabetes, immunosuppression?"), F.a, F.b([["Yes", F.e("Add ciprofloxacin + metronidazole")], ["No", F.ok("No antibiotics")]]), F.a, F.d("Discharge persists 6–8 weeks?"), F.a, F.e("Fistula: simple → fistulotomy; complex/recurrent → imaging, biopsy (TB), seton/flap/LIFT")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics without drainage", "Abscess grows, spreads", "Drain promptly"],
["Waiting for fluctuance", "Deeper spread", "Drain on clinical diagnosis (ASCRS)"],
["Large incision far from the anus", "Long fistula later", "Incise close to the verge"],
["Aggressive fistulotomy in a complex or anterior fistula", "Incontinence", "Seton and specialist repair"],
["Not checking glucose", "Missed diabetes, Fournier risk", "Glucose in all"],
["Repeated drainage without biopsy", "Missed TB or Crohn's", "Histology and TB tests"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where do most anorectal abscesses start?", "In an infected anal gland (crypt) at the dentate line.")}
${qa("Intern/MO", "Main treatment of a perianal abscess?", "Prompt incision and drainage (ASCRS strong recommendation).")}
${qa("Intern/MO", "When are antibiotics added?", "Cellulitis, systemic signs of infection, diabetes or immunosuppression — e.g. ciprofloxacin + metronidazole.")}
${qa("Specialist", "Treatment of a simple low fistula with normal continence?", "Lay-open fistulotomy (ASCRS strong).")}
${qa("Specialist", "Which fistula treatments are relatively ineffective per ASCRS 2022?", "Anal fistula plug and fibrin glue (strong, 1B).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gaertner WB, Burgess PL, Davids JS, et al. The American Society of Colon and Rectal Surgeons clinical practice guidelines for the management of anorectal abscess, fistula-in-ano, and rectovaginal fistula. Dis Colon Rectum 2022;65(8):964–985. <a href="https://doi.org/10.1097/DCR.0000000000002473" target="_blank" rel="noopener">doi:10.1097/DCR.0000000000002473</a></li>
<li id="ref-2">Ansari P. Anorectal abscess. Merck Manual Professional Version. Reviewed January 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/anorectal-abscess" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["ASCRS 2022", "<span class='pass'>Read directly</span>", "Free full text: recommendations 1–16 with grades"],
["Merck 2025", "<span class='pass'>Read directly</span>", "Anatomy, organisms, antibiotics, neutropenia"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No section exists"],
["Antibiotic doses and duration", "<span class='pass'>Checked</span>", "Merck regimen + existing drug cards; duration 5–7 days is practice"],
["Infant fistula note", "<span class='unv'>Not read</span>", "Common paediatric surgical practice; no source read"],
["DOI", "<span class='pass'>Verified</span>", "ASCRS DOI from Europe PMC/journal page"],
["Calculator", "<span class='pass'>Tested</span>", "perianalplan"]], "qc")}` }
]
});
