/* Erythema nodosum. NEW disease (batch N-51, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (figure "Erythema nodosum" in chapter 16 — text not machine-readable in our copy); NEML 2025 (ibuprofen,
   prednisolone; no potassium iodide; no colchicine). Merck Manual Professional, Erythema Nodosum (Sept 2026: panniculitis with tender
   red-violet nodules mainly on the shins; mostly ages 20–39, women more often; streptococcal infection (especially children),
   sarcoidosis, IBD most common; also TB, Yersinia, Salmonella, mycoplasma, chlamydia, leprosy, fungi, EBV, hepatitis B, drugs
   (sulfonamides, iodides, bromides, oral contraceptives), cancers, pregnancy, Behçet; up to ~50% idiopathic; fever, malaise, arthralgia;
   clinical diagnosis; work-up TB test/IGRA, ANA, CBC, chest X-ray, serial ASO or throat culture; ESR often high; rest, elevation, cool
   compresses, NSAIDs; potassium iodide 300–900 mg/day in 3 divided doses; systemic steroids last resort (may worsen occult infection);
   resolves in about 3–6 weeks). DermNet, Erythema nodosum (Oct 2019: women 25–40, 3–6× more than men after puberty; unknown cause in up
   to 55%; drugs 3–10%; sarcoidosis 11–25% (Löfgren: hilar nodes); pregnancy 2–5%; nodules 3–20 cm; ankle swelling in 50%; resolves within
   8 weeks via bruise-like stage, no scarring; tests CBC, CRP, chest X-ray, throat swab/ASO, Mantoux/IGRA, stool culture if GI symptoms;
   colchicine 1–2 mg/day, NSAIDs, compression; potassium iodide 400–900 mg/day for a month; steroids 1 mg/kg only after excluding
   infection, sepsis, malignancy; relapse in about one-third). */
registerPage({
id: "erythema-nodosum",
title: "Erythema Nodosum",
subtitle: "Tender red lumps on the shins caused by inflammation of the fat under the skin. It is a reaction pattern, not a disease in itself — triggered by a sore throat, TB, sarcoidosis, inflammatory bowel disease, some medicines or pregnancy, and often no cause is found. It settles over 3–8 weeks with rest and NSAIDs while the cause is looked for.",
age: "Young adults, mostly women aged 20–40; children after strep throat", specs: ["derm", "medicine", "rheum"],
keywords: ["erythema nodosum", "tender red lumps on shins", "painful nodules legs", "panniculitis", "Löfgren syndrome", "sarcoidosis skin", "strep throat rash", "TB erythema nodosum", "IBD skin", "bruise-like nodules", "potassium iodide"],
related: ["sarcoidosis", "tb-adult", "crohns-adult", "uc-adult", "leprosy", "behcet-disease"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Erythema nodosum (EN) is an inflammation of the fat under the skin (panniculitis) that produces tender red nodules on the shins. It often accompanies another disease (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Tender, warm, red-violet lumps on both shins; later bruise-like.</p></div>
<div><h4>Common causes</h4><p>Strep throat (children), sarcoidosis, IBD, TB, drugs, pregnancy (Merck; DermNet).</p></div>
<div><h4>No cause found</h4><p>In up to about half (Merck; DermNet up to 55%).</p></div>
<div><h4>Tests</h4><p>CBC, ESR/CRP, ASO/throat swab, chest X-ray, TB test.</p></div>
<div><h4>Treat</h4><p>Rest, leg elevation, NSAID; treat the cause.</p></div>
<div><h4>Course</h4><p>3–6 weeks (Merck); within 8 weeks, no scar (DermNet).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG chapter 16 shows erythema nodosum as a figure. In Bhutan, always think of <b>tuberculosis</b> and of <b>leprosy reactions</b> (erythema nodosum leprosum — see the leprosy page) as well as strep throat. <b>Ibuprofen</b> and <b>prednisolone</b> are on the NEML; potassium iodide and colchicine are not. Do a chest X-ray and TB test before giving steroids.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>EN probably reflects a delayed (type IV) hypersensitivity reaction (Merck). It is 3–6 times more common in women than men after puberty (DermNet).${r(3)}</p>
${tbl(["Cause group", "Examples (Merck; DermNet)"], [
["Infection", "Streptococcal throat (commonest in children); TB; Yersinia, Salmonella, Campylobacter; mycoplasma, chlamydia; leprosy; EBV, hepatitis B, HIV; fungi"],
["Inflammatory", "Sarcoidosis (11–25%; Löfgren syndrome with hilar nodes), IBD, Behçet"],
["Drugs (3–10%)", "Sulfonamides, oral contraceptives, amoxicillin, NSAIDs, iodides, bromides"],
["Pregnancy (2–5%)", "Usually second trimester"],
["Cancer", "Lymphoma, leukaemia"],
["Unknown", "Up to 50–55%"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Erythema nodosum", [F.s("Trigger: infection, sarcoid, IBD, drug, pregnancy"), F.a, F.e("Immune reaction in the fat septa"), F.a, F.d("Septal panniculitis"), F.a, F.e("Tender red nodules → bruise-like → heal without scar")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "DermNet", "This guide"], [
["Duration", "About 3–6 weeks", "Within 8 weeks; may persist or relapse (one-third)", "Expect 3–8 weeks"],
["Potassium iodide", "300–900 mg/day in 3 doses", "400–900 mg/day for 1 month", "Option if available (not on NEML)"],
["Steroids", "Last resort — may worsen occult infection", "1 mg/kg until resolution after excluding infection and cancer", "Only after TB and infection excluded"],
["Colchicine", "Not mentioned", "1–2 mg/day", "Option (not on NEML)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Nodules", "Tender, warm, red to purple, 3–20 cm, both shins; less often thighs, arms (DermNet)"],
["Evolution", "Over 1–2 weeks become bruise-like (yellow-green); no ulceration or scarring (DermNet)"],
["Systemic", "Fever, malaise, joint pains often before or with the nodules (Merck)"],
["Ankles", "Swollen and painful in about 50% (DermNet)"],
["Clues to cause", "Sore throat 2–3 weeks earlier; cough, weight loss (TB); diarrhoea (IBD, Yersinia); new drug; pregnancy"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Erythema induratum (nodular vasculitis)", "Calves, ulcerates; linked to TB (Merck)"],
["Cellulitis", "One leg, spreading, fever"],
["Erythema nodosum leprosum", "Known leprosy on treatment; widespread nodules"],
["Superficial thrombophlebitis", "Cord along a vein"],
["Other panniculitis, vasculitis", "Ulcerating, off the shins, lasting > 8 weeks — biopsy (DermNet)"],
["Insect bites, bruises", "History; no fever"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Looks for (Merck; DermNet)"], [
["FBC, ESR/CRP", "Inflammation; ESR often high"],
["Throat swab, ASO (repeat)", "Streptococcal infection"],
["Chest X-ray", "TB, sarcoidosis (bilateral hilar nodes)"],
["Mantoux or IGRA", "TB"],
["Stool culture", "If diarrhoea (Yersinia, Salmonella, IBD)"],
["Pregnancy test", "Women of child-bearing age"],
["Deep incisional biopsy", "Atypical cases only"]])}
` },

{ id: "staging", title: "EN cause finder", html: `
<p>Tick the clues; the tool suggests the likely trigger and the tests to order.</p>
<div class="calc" data-calc="encause"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Treat the cause</b>: antibiotics for strep throat; TB treatment; stop a suspected drug; manage IBD or sarcoidosis (Merck).${r(2)}</li>
<li>Rest, leg elevation, cool compresses, compression (Merck; DermNet).</li>
<li>NSAID such as ${dr("ibuprofen")} for pain.</li>
<li>Persistent cases: potassium iodide 300–900 mg/day (Merck) or colchicine (DermNet) — neither on NEML.</li>
<li>${dr("prednisolone")} only after infection (especially TB), sepsis and cancer are excluded (DermNet); Merck calls steroids a last resort.${r(3)}</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Pain, inflammation", "NEML; avoid in late pregnancy"],
["Potassium iodide", "Persistent EN", "300–900 mg/day (Merck); not on NEML; not in pregnancy"],
["Colchicine", "Persistent EN", "1–2 mg/day (DermNet); not on NEML"],
[dr("prednisolone"), "Severe, after infection excluded", "NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Streptococcal infection most common (Merck); throat swab and ASO"],
["Pregnancy", "2–5% of EN (DermNet); avoid NSAIDs late in pregnancy and iodides; rest and paracetamol"],
["Young adult with hilar nodes, fever, ankle arthritis", "Löfgren syndrome (sarcoidosis) — good prognosis"],
["Leprosy patients", "ENL is a separate reaction — see leprosy page"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 28, tender shin lumps, swollen ankles, hilar nodes on X-ray", "Löfgren syndrome — NSAIDs; sarcoid work-up"],
["Child, painful shin lumps 2 weeks after sore throat", "ASO, throat swab; treat strep; NSAID"],
["Cough, night sweats, EN", "TB work-up before any steroid"],
["EN on the combined pill", "Stop the pill; switch contraception"],
["Nodules ulcerating or lasting 3 months", "Not typical EN — biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Relapse", "About one-third (DermNet)"],
["Chronic EN", "May persist 6 months or longer (DermNet)"],
["Missed underlying disease", "TB, IBD, lymphoma"],
["Steroid-worsened infection", "Merck caution"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 2–4 weeks with test results. Nodules should fade within about 3–8 weeks. Persistent, ulcerating or recurrent nodules need re-evaluation and biopsy.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Erythema nodosum on the shins", src: "images/en-shins.jpg", mod: "Clinical photograph", ctx: "Adult with tender leg lumps", loc: "Both shins", find: "Several ill-defined red to violet patches and nodules over the front of both lower legs", interp: "Typical distribution of erythema nodosum — tender pretibial nodules (Merck)", by: "Mohammad2018", page: "https://commons.wikimedia.org/wiki/File:Erythema_nodosum_new_image.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tender red shin nodules", [F.e("History: throat, cough, diarrhoea, drugs, pregnancy"), F.a, F.e("FBC, ESR, ASO/throat swab, chest X-ray, TB test"), F.a, F.d("Cause found?"), F.a, F.b([["Yes", F.ok("Treat cause + NSAID + rest")], ["No", F.ok("Idiopathic — NSAID, rest; review")]]), F.a, F.d("Ulcerates or > 8 weeks?"), F.a, F.e("Biopsy; reconsider diagnosis")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroids before excluding TB", "TB worsens", "Chest X-ray, TB test first"],
["Treating as cellulitis", "Needless antibiotics", "Both legs, tender nodules, no spreading edge"],
["No search for cause", "Sarcoid, IBD, TB missed", "Basic work-up for every case"],
["Missing pregnancy", "Drug choice changes", "Pregnancy test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is erythema nodosum histologically?", "A septal panniculitis.")}
${qa("Intern/MO", "Commonest cause in children?", "Streptococcal throat infection.")}
${qa("Intern/MO", "Which X-ray finding suggests Löfgren syndrome?", "Bilateral hilar lymphadenopathy.")}
${qa("Specialist", "Why avoid steroids early?", "They can worsen an occult infection such as TB (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, chapter 16 (dermatology figures). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Erythema Nodosum. Sept 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/erythema-nodosum" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">DermNet. Erythema nodosum. Updated Oct 2019. <a href="https://dermnetnz.org/topics/erythema-nodosum" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='unv'>Figure only</span>", "Text not machine-readable"],
["Merck EN", "<span class='pass'>Read directly</span>", "Sept 2026"],
["DermNet EN", "<span class='pass'>Read directly</span>", "Oct 2019"],
["Causes and course", "<span class='pass'>2 sources</span>", "Merck + DermNet"],
["Potassium iodide dose", "<span class='pass'>2 sources</span>", "Slightly different ranges shown"],
["Calculator", "<span class='pass'>Tested</span>", "encause"]], "qc")}` }
]
});
