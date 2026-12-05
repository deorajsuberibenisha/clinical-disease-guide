/* Testicular cancer — adolescents and adults. NEW page (batch N-31, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Testicular cancer (Chandrasekar, Feb 2025: commonest solid cancer in males 15–35;
   cryptorchidism 2.5–20× risk, reduced if orchiopexy before 10 y; seminoma 40% / nonseminoma 60%; painless mass, sometimes dull ache, haemorrhage →
   acute pain; ultrasound; AFP, beta-hCG, LDH + chest X-ray; radical inguinal orchiectomy with early cord clamping; CT chest/abdomen/pelvis; AJCC
   TNM with S0–S3 marker bands; ~30% nonseminoma and ~15% seminoma recur from apparent stage I; surveillance strongly preferred for stage I; single-dose
   carboplatin for stage I seminoma; RT 20–40 Gy para-aortic for seminoma, no RT role in nonseminoma; RPLND (ejaculation loss, nerve sparing); nodes
   > 5 cm, supradiaphragmatic, visceral or rising markers → platinum combination (bleomycin, etoposide, cisplatin) then surgery for residual mass;
   sperm banking; 5-year survival > 95% localized, 48–>80% extensive). NICE NG12 (read on nice.org.uk 5 Dec 2026) 1.6.7 consider suspected-cancer
   referral for non-painful enlargement or change in shape/texture of testis; 1.6.8 consider urgent direct-access ultrasound for unexplained or
   persistent testicular symptoms. Bhutan STG and NEML: chemotherapy not on searched lists; no testicular cancer section. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "testicular-cancer",
title: "Testicular Cancer",
subtitle: "A painless lump in the testis of a young man is cancer until proven otherwise: scrotal ultrasound, AFP/hCG/LDH, inguinal orchiectomy — over 95% cured when localised",
age: "Adolescent · Adult", specs: ["onc", "uro", "surg"],
keywords: ["testicular cancer", "testis cancer", "testicular lump", "scrotal mass", "seminoma", "nonseminoma", "germ cell tumour", "teratoma", "choriocarcinoma", "AFP", "beta hCG", "orchiectomy", "orchidectomy", "BEP chemotherapy", "sperm banking", "gynaecomastia"],
related: ["undescended-testis-child", "cancer-warning-adult", "acute-abdomen-child", "chemo-symptoms", "infertility-adult", "lymphnode-adult", "palliative-care", "adolescent-health"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Testicular cancer is the most common solid cancer in males aged 15–35 and is usually curable. Most are germ-cell tumours: seminoma (40%) or nonseminoma (60%) ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Painless lump, swelling or change in texture of a testis; sometimes dull ache; often noticed after minor injury ${r(1)}.</p></div>
<div><h4>Refer</h4><p>Non-painful enlargement or change in shape/texture → suspected-cancer referral; persistent testicular symptoms → urgent ultrasound ${r(2)}.</p></div>
<div><h4>Test</h4><p>Scrotal ultrasound; AFP, beta-hCG, LDH; chest X-ray; CT chest/abdomen/pelvis after diagnosis ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Radical <b>inguinal</b> orchiectomy, then surveillance, carboplatin, radiotherapy, RPLND or cisplatin chemotherapy by stage ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Never biopsy or operate on a testicular mass through the scrotum — the inguinal approach is needed. Refer to the national referral hospital surgical/urology unit; chemotherapy and radiotherapy often require referral abroad ${LB.exp("LOCAL ONCOLOGY PATHWAY")}. Offer sperm banking before chemotherapy or radiotherapy if feasible ${r(1)} ${LB.exp("SPERM BANKING AVAILABILITY")}.</p>`)}
` },

{ id: "overview", title: "Who and why", html: `
<ul>
<li>Peak 15–35 years ${r(1)}.</li>
<li>Undescended testis raises risk 2.5–20 times; orchiopexy before age 10 reduces or removes the excess risk; the other (descended) testis is also at risk ${r(1)} ${P("undescended-testis-child", "Undescended testis")}.</li>
<li>Types: seminoma; nonseminoma (embryonal, yolk sac, choriocarcinoma, teratoma — often mixed); rare interstitial (Leydig) tumours &lt;5% ${r(1)}.</li>
<li>Extratesticular lumps (epididymis, cord) are usually benign ${r(1)}.</li>
</ul>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Germ cell tumour", [F.s("Primordial germ cells → germ cell neoplasia in situ"), F.a, F.b([["40%", F.s("Seminoma — radiosensitive, hCG may rise mildly")], ["60%", F.s("Nonseminoma — AFP (yolk sac), hCG (chorio)")]]), F.a, F.s("Lymphatic spread to retroperitoneal (para-aortic) nodes"), F.a, F.e("Then lung, liver, brain")])}<p>${r(1)} Risk of metastasis highest for choriocarcinoma, lowest for teratoma ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Stage I after orchiectomy", "Surveillance strongly preferred; high-risk may get adjuvant carboplatin (seminoma), 1–2 cycles chemo or RPLND (nonseminoma) " + r(1)],
["Radiotherapy for stage I seminoma", "Largely replaced by single-dose carboplatin (late heart disease, second cancers) " + r(1)],
["Primary care referral", "NG12 uses 'consider' for both referral and direct ultrasound " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Firm, painless testicular lump or swelling; heaviness or dull ache ${r(1)}.</li>
<li>Bleeding into the tumour can cause sudden pain — mimics torsion or orchitis ${r(1)}.</li>
<li>Metastatic: back or abdominal pain (nodes), breathlessness or chest pain (lung), confusion or headache (brain) ${r(1)}.</li>
<li>Gynaecomastia from hCG-secreting tumours ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 24-year-old notices a hard painless lump in his left testis after a football knock. Ultrasound shows an intratesticular solid mass; AFP 380 ng/mL, hCG normal, LDH normal; chest X-ray clear. → Likely nonseminoma (AFP raised): inguinal orchiectomy, CT staging, sperm banking discussion ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Epididymo-orchitis", "Tender epididymis, fever, urinary symptoms — but re-examine/ultrasound if a lump persists after treatment " + LB.exp("STANDARD")],
["Hydrocele", "Transilluminates; testis may be impalpable — ultrasound to see the testis " + LB.exp("STANDARD")],
["Varicocele, epididymal cyst", "Separate from testis; 'bag of worms' or cystic"],
["Torsion", "Sudden severe pain, high-riding testis — emergency " + P("acute-abdomen-child", "Acute scrotum")],
["Inguinal hernia", "Cannot get above it " + P("hernia-adult", "Hernia")],
["TB / lymphoma", "TB epididymitis (beaded cord); lymphoma in older men " + LB.exp("STANDARD")]
])}
<p>Most testicular masses are malignant; most extratesticular masses are not ${r(1)}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ol>
<li>Scrotal ultrasound — confirms the mass is within the testis ${r(1)}.</li>
<li>Tumour markers before orchiectomy: AFP, beta-hCG, LDH; chest X-ray ${r(1)}.</li>
<li>After diagnosis: CT chest, abdomen and pelvis for TNM staging; markers repeated after orchiectomy ${r(1)} ${LB.exp("POST-OP MARKER TIMING STANDARD")}.</li>
<li>Pathology: proportion of each type, vascular/lymphatic invasion (predicts occult spread) ${r(1)}.</li>
</ol>
${tbl(["Marker band", "LDH", "hCG (mIU/mL)", "AFP (ng/mL)"], [
["S1", "< 1.5 × ULN", "< 5000", "< 1000"],
["S2", "1.5–10 × ULN", "5000–50,000", "1000–10,000"],
["S3", "> 10 × ULN", "> 50,000", "> 10,000"]
])}<p>${r(1)} (S1 needs all three in range; S2/S3 any one.)</p>
` },

{ id: "staging", title: "Testicular cancer helper", html: `<div class="calc" data-calc="testca"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Surgery ${r(1)}</h3>
<ul><li>Radical inguinal orchiectomy: cord exposed and clamped before the testis is handled; prosthesis can be placed.</li><li>Sperm banking before radiotherapy or chemotherapy.</li></ul>
<h3>After orchiectomy by stage ${r(1)}</h3>
<ul>
<li><b>Stage I:</b> active surveillance (markers, chest X-ray, CT) preferred. High risk: seminoma — single-dose carboplatin; nonseminoma — RPLND or 1–2 cycles chemotherapy. Recurrence without treatment ~15% seminoma, ~30% nonseminoma.</li>
<li><b>Seminoma with small nodes:</b> radiotherapy 20–40 Gy to para-aortic nodes, or chemotherapy (systemic therapy remains standard); RPLND for nodes &lt; 3 cm in some centres.</li>
<li><b>Nonseminoma:</b> RPLND or chemotherapy; no role for radiotherapy.</li>
<li><b>Nodes &gt; 5 cm, nodes above the diaphragm, visceral spread or persistently raised markers:</b> platinum combination (bleomycin, etoposide, cisplatin), then surgery for residual masses once markers normal.</li>
<li>Recurrence: chemotherapy; delayed RPLND for some nodal relapses.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use " + r(1)], [
["Carboplatin", "Single dose — high-risk stage I seminoma"],
["Bleomycin + etoposide + cisplatin", "Advanced disease; specialist oncology only"],
[dr("ondansetron"), "Chemotherapy nausea " + P("chemo-symptoms", "Chemo symptoms")]
])}
<p>Bleomycin: lung toxicity — tell anaesthetists, avoid high oxygen where possible ${LB.exp("BLEOMYCIN OXYGEN STANDARD")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Boys with undescended testis:</b> orchiopexy before 10 years lowers cancer risk; teach self-examination ${r(1)}.</li>
<li><b>Young men:</b> monthly self-examination encouraged ${r(1)}.</li>
<li><b>Fertility:</b> often impaired after treatment; no proven fetal risk if pregnancy occurs ${r(1)}.</li>
<li><b>Older men (> 50) with a testicular mass:</b> lymphoma more likely ${LB.exp("STANDARD")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["'Orchitis' lump not settling after antibiotics", "Ultrasound now " + r(2)],
["Young man with back pain, weight loss, abdominal mass", "Examine testes; markers; CT — retroperitoneal nodes " + r(1)],
["Breathless young man with lung nodules and high hCG", "Choriocarcinoma pattern — urgent oncology; curable even when advanced " + r(1)],
["Patient refuses orchiectomy over fertility fears", "Explain one testis usually preserves fertility; sperm banking " + r(1) + " " + LB.exp("ONE-TESTIS FERTILITY STANDARD")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>RPLND: loss of ejaculation (nerve-sparing reduces this). Radiotherapy: late cardiovascular disease and second cancers. Chemotherapy: infertility, nausea, marrow suppression ${r(1)}. 5-year survival > 95% for localised or low-volume nodal disease; 48% to > 80% with extensive or visceral spread — still often curable ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Surveillance: regular markers, chest X-ray and CT, most intensive in the first years ${r(1)} ${LB.exp("EXACT SCHEDULE — ONCOLOGY PROTOCOL")}.</li><li>Examine the other testis; long-term cardiovascular risk checks after chemo/RT ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Testicular lump", [F.s("Examine: within testis?"), F.a, F.s("Ultrasound (urgent)"), F.a, F.d("Intratesticular solid mass?"), F.a, F.b([["No", F.s("Manage cause")], ["Yes", F.s("AFP, hCG, LDH, CXR → inguinal orchiectomy")]]), F.a, F.s("CT staging, pathology"), F.a, F.e("Surveillance / carboplatin / RT / RPLND / BEP")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Scrotal biopsy or scrotal orchiectomy", "Tumour seeding, changes lymph drainage", "Inguinal approach " + r(1)],
["Treating a painless lump as infection", "Delayed diagnosis", "Ultrasound " + r(2)],
["No markers before surgery", "Lost staging information", "AFP, hCG, LDH first " + r(1)],
["Forgetting sperm banking", "Infertility", "Offer before RT/chemo " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Three tumour markers?", "AFP, beta-hCG, LDH.")}
${qa("Intern/MO", "Surgical approach for orchiectomy?", "Inguinal, with early cord clamping.")}
${qa("Registrar", "Raised AFP excludes which pure histology?", "Pure seminoma (AFP is from nonseminomatous elements).")}
${qa("Specialist", "Preferred management of stage I disease?", "Active surveillance; adjuvant single-dose carboplatin (seminoma) or RPLND/1–2 cycles chemotherapy (high-risk nonseminoma).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Testicular cancer. Feb 2025. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/genitourinary-cancer/testicular-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE NG12. Suspected cancer: recognition and referral — 1.6.7, 1.6.8. <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read</span>", "Feb 2025"], ["NICE NG12", "<span class='pass'>Read</span>", "1.6.7–1.6.8"], ["EAU guideline", "<span class='unv'>Not read</span>", "—"], ["Local oncology pathway", "<span class='unv'>Unknown</span>", "Marked"]], "qc")}` }
]
});
})();
