/* Recurrent aphthous stomatitis (canker sores, mouth ulcers) — children and adults.
   NEW page (batch N-67, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Recurrent Aphthous Stomatitis (Hennessy; Full Review Mar 2026): round
   or ovoid painful recurrent ulcers; ~20% of adults and more children at some time; runs in families; T-cell mediated; IL-2, IL-10,
   TNF-alpha; predisposing — oral trauma, stress; some with food allergy (chocolate, peanuts, eggs may exacerbate; no proof of causation);
   onset in childhood (most < 30 years), lessens with age; from 1 ulcer 2–4 times a year to almost continuous; prodrome of pain/burning
   1–2 days, no vesicles; severe pain out of proportion, 4–7 days; well-demarcated shallow ovoid/round, yellow-grey pseudomembrane, red
   halo, slightly raised margins; minor (85%) — floor of mouth, lateral/ventral tongue, buccal mucosa, pharynx, < 8 mm (typically 2–3 mm),
   heal in 10 days without scarring; major (Sutton, periadenitis mucosa necrotica recurrens; 10%) — after puberty, deeper, > 1 cm, weeks to
   months, lips, soft palate, throat, fever, dysphagia, malaise, scarring; herpetiform (~5%) — multiple (up to 100) small ulcers [text
   truncated by fetch]; diagnosis by appearance and exclusion — no histology or lab test; primary HSV — younger children, always gingiva,
   keratinised mucosa, systemic symptoms; recurrent herpes usually unilateral; recurrent ulcers with Behçet, IBD, coeliac, HIV, PFAPA,
   nutritional deficiency (zinc, iron, B vitamins) — usually systemic signs; drug reactions temporally related; food/dental product
   reactions — sequential elimination; treatment — topical glucocorticoids mainstay, start in prodrome: triamcinolone dental paste,
   hydrocortisone cream, fluocinonide cream several times a day ~2 weeks; watch for candidiasis; oral prednisone 40 mg daily ≤ 5 days if
   topical fails; chlorhexidine to reduce recurrence (not primary); topical anaesthetic (benzocaine — avoid toxicity), sucralfate for
   comfort; severe/continuous — oral medicine specialist: systemic glucocorticoids, azathioprine, other immunosuppressants,
   pentoxifylline, thalidomide; intralesional betamethasone, dexamethasone, triamcinolone; B1, B2, B6, B12, folate, iron help some.
   Bhutan STG 2024 17.5 Aphthous ulceration: small shallow painful lesions; causes trauma, stress/hormonal, viral, bacterial, dietary
   (acidic, spicy), unclear immunology; tingling 1–2 days before; round/oval, white or yellow centre, red border; pain, fever, bad
   breath, discomfort eating/talking, swollen nodes; management — [topical] agents; topical steroids CONTRAINDICATED for viral ulcers;
   vitamin B, C, zinc, folate or iron supplements; refer if non-healing > 2 weeks or swollen glands; good oral hygiene, mild alcohol-free
   mouthwash, avoid acidic/spicy food, stress management. STG 17.8: non-healing ulcer > 2 weeks is a sign of oral cancer.
   NEML 2025: triamcinolone acetonide 0.1% oral paste (5 g), prednisolone, vitamin B complex, folic acid, zinc, lignocaine 2% gel,
   azathioprine, colchicine listed; chlorhexidine, sucralfate, thalidomide, pentoxifylline not confirmed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "recurrent-aphthous-stomatitis",
title: "Recurrent Aphthous Stomatitis (Mouth Ulcers)",
subtitle: "Recurring round, painful ulcers with a yellow-grey base and red halo — minor heal in 10 days; topical steroid early; any ulcer not healing in 2 weeks needs referral",
age: "All ages", specs: ["dental", "medicine", "paeds", "ent"],
keywords: ["aphthous ulcer", "aphthous stomatitis", "recurrent aphthous stomatitis", "RAS", "canker sore", "mouth ulcer", "oral ulcer", "minor aphthae", "major aphthae", "Sutton disease", "periadenitis mucosa necrotica recurrens", "herpetiform ulcers", "triamcinolone oral paste", "kenacort orabase", "mouth sores recurrent", "PFAPA", "complex aphthosis"],
related: ["oral-lesions", "behcet-disease", "coeliac-malabsorption", "crohns-adult", "ibd-child", "hiv-adult", "anaemia-adult", "hfmd-child", "burning-mouth-syndrome", "sle-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Looks like</h4><p>Shallow round/oval ulcer, yellow-grey base, red halo; prodromal burning 1–2 days; no blisters first; pain out of proportion ${r(1)} ${r(2)}.</p></div>
<div><h4>Types</h4><p>Minor (85%): &lt; 8 mm, heal in 10 days. Major (10%): &gt; 1 cm, weeks–months, scar. Herpetiform (5%): many tiny ulcers ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Topical steroid (triamcinolone 0.1% oral paste) from the prodrome, several times daily up to 2 weeks; pain relief; short oral prednisolone if failing ${r(1)}.</p></div>
<div><h4>Refer</h4><p>Ulcer not healed in 2 weeks, swollen glands, genital/eye/gut symptoms, HIV risk, continuous or major ulcers ${r(2)} ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.5: avoid topical steroids for <b>viral</b> ulcers; give vitamin B, C, zinc, folate or iron supplements; mild alcohol-free mouthwash; avoid acidic and spicy food; manage stress; refer if non-healing over 2 weeks or with swollen glands ${r(2)}. A non-healing ulcer over 2 weeks is also the STG's first sign of oral cancer — especially in tobacco, betel or alcohol users ${r(2)} ${P("oral-lesions", "Oral lesions")}. NEML 2025 lists triamcinolone acetonide 0.1% oral paste (5 g), ${dr("prednisolone")}, lignocaine 2% gel, vitamin B complex, ${dr("folic_acid")} and ${dr("zinc")} ${r(3)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Frequency", "About 20% of adults, more children, at some time " + r(1)],
["Age", "Starts in childhood; most patients under 30; becomes milder with age " + r(1)],
["Pattern", "From 1 ulcer 2–4 times a year to near-continuous crops " + r(1)],
["Family", "Tends to run in families " + r(1)]
])}
${tbl(["Type", "Share", "Size", "Sites", "Healing"], [
["Minor (canker sore)", "85%", "< 8 mm (usually 2–3 mm)", "Floor of mouth, lateral/ventral tongue, buccal mucosa, pharynx", "~10 days, no scar " + r(1)],
["Major (Sutton disease)", "10%", "> 1 cm, deep", "Lips, soft palate, throat; after puberty", "Weeks–months; scarring; fever, dysphagia, malaise " + r(1)],
["Herpetiform", "~5%", "Multiple tiny (up to 100)", "Anywhere " + LB.exp("HERPETIFORM SITES/SIZE"), "Not caused by herpesvirus " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Cause unclear. Damage is predominantly T-cell mediated, with cytokines including IL-2, IL-10 and especially TNF-alpha. Local trauma (bites, brushing, dental work) and stress trigger episodes; some patients notice foods such as chocolate, peanuts or eggs worsen them, but food allergy has not been proven as a cause ${r(1)}. Similar ulcers occur as part of systemic disease (Behçet, IBD, coeliac, HIV, PFAPA) and with deficiencies of iron, zinc, folate or B vitamins ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Supplements", "STG: give vitamin B, C, zinc, folate or iron; Merck: B1, B2, B6, B12, folate or iron lessen RAS in some — best targeted to deficiency " + r(1) + " " + r(2)],
["Steroids and viral ulcers", "STG: topical steroids contraindicated for viral ulcers — distinguish herpes first " + r(2)],
["Chlorhexidine", "Used to reduce recurrences, not as primary treatment " + r(1)],
["Topical anaesthetic", "Benzocaine relieves pain but risks toxicity; not for children under 2 " + r(1) + " " + LB.exp("BENZOCAINE UNDER 2 METHAEMOGLOBIN")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Tingling or burning 1–2 days before the ulcer appears ${r(1)} ${r(2)}.</li>
<li>Round or oval ulcer with white/yellow-grey centre and red border, on non-keratinised mucosa (cheeks, lips, tongue sides and underside, floor of mouth) ${r(1)} ${r(2)}.</li>
<li>Pain severe for 4–7 days; discomfort eating and talking ${r(1)} ${r(2)}.</li>
<li>Major ulcers: fever, dysphagia, malaise, scarring ${r(1)}; STG also lists fever, bad breath and swollen nodes ${r(2)}.</li>
<li>No vesicles or blisters before ulcers ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Primary herpes gingivostomatitis", "Young child, fever, vesicles, <b>gingiva always involved</b>, keratinised mucosa (hard palate, dorsum of tongue) " + r(1)],
["Recurrent herpes labialis/intraoral", "Usually one side, vesicles first, keratinised mucosa " + r(1)],
["Behçet disease", "Genital ulcers, uveitis, skin lesions, pathergy " + r(1) + " " + P("behcet-disease", "Behçet")],
["IBD / coeliac disease", "Diarrhoea, weight loss, anaemia " + r(1) + " " + P("coeliac-malabsorption", "Coeliac") + " " + P("crohns-adult", "Crohn")],
["HIV", "Large or persistent ulcers, risk factors " + r(1) + " " + P("hiv-adult", "HIV")],
["PFAPA (child)", "Clockwork fevers with aphthae, pharyngitis, adenitis " + r(1)],
["Nutritional deficiency", "Iron, zinc, B vitamins, folate " + r(1) + " " + P("anaemia-adult", "Anaemia")],
["Drug reaction", "Temporal link to a new drug " + r(1)],
["Oral cancer", "Single non-healing ulcer > 2 weeks, indurated, tobacco/betel use " + r(2)],
["Hand, foot and mouth disease", "Child, vesicles on hands and feet " + P("hfmd-child", "HFMD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is clinical — no specific histology or lab test ${r(1)}.</li>
<li>Recurrent, severe or atypical: full blood count, iron studies, B12, folate, zinc; coeliac serology; HIV test ${r(1)} ${LB.exp("RAS SCREENING PANEL")}.</li>
<li>Viral swab/culture if herpes suspected ${r(1)}.</li>
<li>Sequential elimination of suspect foods or dental products ${r(1)}.</li>
<li>Biopsy any ulcer not healing in 2 weeks ${r(2)} ${LB.exp("BIOPSY NON-HEALING ULCER")}.</li>
</ul>
` },

{ id: "staging", title: "Mouth ulcer type and treatment helper", html: `<div class="calc" data-calc="rasplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>1. Topical glucocorticoid — mainstay</h4>
<ul>
<li>Start during the prodrome if possible ${r(1)}.</li>
<li>Triamcinolone 0.1% dental/oral paste (NEML), hydrocortisone cream or fluocinonide cream applied several times a day for about 2 weeks ${r(1)} ${r(3)}.</li>
<li>Watch for oral candidiasis ${r(1)}. Not for viral ulcers ${r(2)}.</li>
</ul>
<h4>2. Symptom relief</h4>
<ul>
<li>Topical anaesthetic (lignocaine 2% gel on NEML; benzocaine — avoid toxicity) and protectants such as sucralfate — comfort only ${r(1)} ${r(3)}.</li>
<li>Alcohol-free mouthwash; good oral hygiene; avoid acidic and spicy foods ${r(2)}.</li>
</ul>
<h4>3. If topical treatment fails</h4>
<ul><li>Oral prednisone 40 mg once daily for up to 5 days (${dr("prednisolone")} equivalent) ${r(1)}.</li></ul>
<h4>4. Reduce recurrences</h4>
<ul>
<li>Chlorhexidine mouthwash (adjunct) ${r(1)}.</li>
<li>Correct deficiencies — B vitamins, folate, iron, zinc ${r(1)} ${r(2)}.</li>
<li>Stress management; avoid trauma (sharp teeth, hard brushing) ${r(2)}.</li>
</ul>
<h4>5. Severe or continuous RAS — oral medicine specialist</h4>
<ul><li>Prolonged systemic glucocorticoids, ${dr("azathioprine")} or other immunosuppressants, pentoxifylline, thalidomide; intralesional betamethasone, ${dr("dexamethasone")} or triamcinolone ${r(1)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Triamcinolone acetonide 0.1% oral paste (NEML)", "First-line topical steroid " + r(1) + " " + r(3)],
["Hydrocortisone / fluocinonide cream", "Topical steroid alternatives " + r(1)],
[dr("prednisolone"), "40 mg daily ≤ 5 days if topical fails " + r(1)],
["Lignocaine 2% gel (NEML); benzocaine", "Pain relief " + r(1) + " " + r(3)],
["Sucralfate", "Protective coating " + r(1)],
["Chlorhexidine mouthwash", "Fewer recurrences (adjunct) " + r(1)],
["Vitamin B complex, " + dr("folic_acid") + ", iron, " + dr("zinc") + ", vitamin C", "STG supplements; target deficiency " + r(1) + " " + r(2)],
[dr("azathioprine") + ", thalidomide, pentoxifylline", "Specialist — severe disease " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> RAS common; distinguish primary herpes (gums, fever, vesicles) ${r(1)}; recurrent fevers with ulcers → PFAPA ${r(1)}; no benzocaine under 2 years ${LB.exp("BENZOCAINE CHILD")}.</li>
<li><b>Adolescents and adults with major aphthae:</b> specialist care; check HIV, Behçet ${r(1)}.</li>
<li><b>Pregnancy:</b> topical steroid paste is local; avoid thalidomide absolutely ${LB.exp("THALIDOMIDE TERATOGEN")}.</li>
<li><b>Older adults with a new single ulcer:</b> think cancer, not RAS — RAS starts young ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Student with 2–3 mm ulcers every exam season", "Minor RAS: triamcinolone paste at prodrome; stress management " + r(1) + " " + r(2)],
["3-year-old with fever, swollen bleeding gums and many ulcers", "Primary herpes, not RAS — no steroid; fluids, analgesia, aciclovir per herpes guidance " + r(1) + " " + r(2)],
["Man, 55, smoker and betel chewer, ulcer on tongue for 4 weeks", "Not RAS — refer for biopsy (oral cancer) " + r(2)],
["Recurrent oral and genital ulcers with red eye", "Behçet disease — eye review urgently " + r(1) + " " + P("behcet-disease", "Behçet")],
["Continuous large ulcers with weight loss", "HIV test; specialist; systemic therapy " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Pain, poor eating, weight loss in severe disease; scarring with major aphthae ${r(1)}.</li>
<li>Oral candidiasis from prolonged topical steroid ${r(1)}.</li>
<li>Frequency and severity usually decline with age ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review any ulcer at 2 weeks; refer if not healed ${r(2)}.</li>
<li>Keep an ulcer diary to link triggers ${LB.exp("ULCER DIARY")}.</li>
<li>Recheck deficiency after replacement ${LB.exp("RECHECK DEFICIENCY")}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Mouth ulcer", [F.s("Duration, number, size, gums involved?, systemic symptoms"), F.a, F.d("Single ulcer > 2 weeks, or tobacco/betel user with indurated ulcer?"), F.a, F.b([["Yes", F.s("Refer for biopsy — exclude cancer")], ["No", F.s("Vesicles, gingiva involved, fever?")]]), F.a, F.d("Viral pattern?"), F.a, F.b([["Yes", F.s("Herpes: no steroid; supportive")], ["No", F.s("RAS: topical steroid paste")]]), F.a, F.e("Severe/continuous or systemic signs → bloods, HIV, Behçet/IBD check, specialist")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroid paste on herpes", "Viral spread", "Check gums, vesicles, keratinised sites " + r(1) + " " + r(2)],
["Calling a 4-week single ulcer 'aphthous'", "Cancer missed", "Refer at 2 weeks " + r(2)],
["Starting steroid late", "Less effective", "Use in prodrome " + r(1)],
["Never asking about genital ulcers or eyes", "Behçet missed", "Systemic review " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Size and healing time of minor aphthae?", "< 8 mm (usually 2–3 mm); heal in about 10 days without scarring.")}
${qa("Intern/MO", "How does primary herpes differ from RAS?", "Younger child, systemic illness, vesicles, gingiva always involved, keratinised mucosa.")}
${qa("Registrar", "First-line drug in Bhutan NEML for RAS?", "Triamcinolone acetonide 0.1% oral paste.")}
${qa("Specialist", "Options for severe continuous RAS?", "Systemic steroids, azathioprine, pentoxifylline, thalidomide; intralesional steroid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Recurrent Aphthous Stomatitis. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/recurrent-aphthous-stomatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.5 Aphthous ulceration; 17.8 Oral cancer.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck RAS", "<span class='pass'>Read</span>", "Mar 2026; herpetiform detail truncated in fetch"],
["Bhutan STG 17.5 / NEML", "<span class='pass'>Read</span>", "Triamcinolone oral paste listed"],
["Screening panel, herpetiform size, child topical safety", "<span class='warn'>Open</span>", "Marked for review"]
])}` }
]
});
})();
