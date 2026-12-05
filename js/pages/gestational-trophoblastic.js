/* Gestational trophoblastic disease: complete/partial hydatidiform mole and gestational trophoblastic neoplasia (invasive mole, choriocarcinoma,
   PSTT, ETT). NEW page (batch N-34, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Bhutan STG 2024 §1.4 Molar pregnancy (emergency/obstetric chapter: causes — chromosomal abnormality, maternal and
   paternal age, prior mole; amenorrhoea, hyperemesis, vaginal bleeding, fundus larger than dates; USG findings; Hb, UPT, ABO-Rh, serum beta-hCG,
   CBC, cross-match, USG, CXR, LFT, RFT; resuscitate if shocked; refer to higher centre for suction evacuation; weekly beta-hCG until 3 consecutive
   normal, then monthly for 3 months (complete) / 1 month (partial); some need chemotherapy; avoid pregnancy until follow-up complete; contraception
   education). Merck Manual Professional — Gestational trophoblastic disease (Sept 2023, updated Mar 2024: extremes of reproductive age, esp. > 45;
   moles commonest < 17 or > 35 and after prior GTD; US 1 in 1000–1200 pregnancies; complete mole diploid (46XX mostly), no fetus; partial triploid,
   non-viable fetus; > 80% benign; repeat mole 1–2%; early USS in next pregnancy and placental histology; NLRP7/KHDC3L testing after consecutive moles;
   choriocarcinoma 2–3% of moles; after complete mole 15–20% treated for GTN, invasive 15%, metastatic 5%; partial — local invasion 3–5%, metastasis
   rare; GTN ~1/40,000 pregnancies; postmolar GTN risk ↑ with age > 40, pre-evacuation hCG > 100,000, excessive uterine size, theca lutein cysts > 6 cm;
   uterus large for dates at 10–16 weeks, bleeding, hyperemesis, no fetal heart, grape-like tissue; haemorrhage, pre-eclampsia, theca lutein cysts,
   infection; hyperthyroidism; choriocarcinoma presents with lung/liver/brain metastases; fertility not impaired; beta-hCG, pelvic USS, histology;
   TFTs if hCG > 100,000; CT chest/abdo/pelvis in GTN; FIGO 2000 stages I–IV; modified WHO prognostic score ≤ 6 low risk, > 6 high risk (table);
   suction curettage or hysterectomy if family complete (esp. > 40); CXR; serial hCG with contraception; persistent if not normal within 10 weeks → CT
   brain/chest/abdo/pelvis; chemotherapy; success = 3 consecutive weekly normal hCG; avoid pregnancy 6 months — OCPs typical; low-risk single-agent
   methotrexate or actinomycin D (meta-analysis CR 80.2% vs 65.1%); NCCN multiday methotrexate; high-risk EMA-CO; cure low-risk 90–95%, high-risk 60–80%). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "gestational-trophoblastic",
title: "Molar Pregnancy and Gestational Trophoblastic Neoplasia",
subtitle: "Bleeding in early pregnancy with a uterus too big for dates, severe vomiting and very high hCG is a molar pregnancy — evacuate, then follow hCG to normal; rising hCG means GTN, which is almost always curable",
age: "Adult", specs: ["obg", "onc", "emerg"],
keywords: ["molar pregnancy", "hydatidiform mole", "complete mole", "partial mole", "gestational trophoblastic disease", "GTD", "gestational trophoblastic neoplasia", "GTN", "choriocarcinoma", "invasive mole", "placental site trophoblastic tumour", "beta hCG follow-up", "suction evacuation", "theca lutein cysts", "snowstorm ultrasound", "grape-like vesicles", "WHO prognostic score", "FIGO GTN"],
related: ["miscarriage-preg", "hyperemesis-preg", "ectopic-preg", "preeclampsia-preg", "aph-preg", "contraception-adult", "thyroid-adult", "aub-adult", "chemo-symptoms"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Amenorrhoea + bleeding, severe vomiting, uterus larger than dates, no fetal heart, passage of grape-like tissue, early pre-eclampsia ${r(1)} ${r(2)}.</p></div>
<div><h4>Confirm</h4><p>Serum beta-hCG (often very high), pelvic ultrasound; histology of evacuated tissue ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Resuscitate; suction evacuation at a higher centre (hysterectomy if family complete); CXR ${r(1)} ${r(2)}.</p></div>
<div><h4>Follow</h4><p>Weekly hCG until 3 consecutive normal, then monthly (3 months complete, 1 month partial). Reliable contraception throughout ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG §1.4: resuscitate if in shock and refer to a higher centre for suction evacuation; hCG follow-up weekly until 3 normal, then monthly ${r(1)}. Chemotherapy for GTN (methotrexate, actinomycin D) is given at the national referral hospital or abroad ${LB.exp("BHUTAN GTN CHEMOTHERAPY SITE")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Complete mole", "No fetus; diploid (mostly 46XX, paternal); highest malignant potential — 15–20% need treatment for GTN " + r(2)],
["Partial mole", "Abnormal fetus that cannot survive; triploid; invasion 3–5%, metastasis rare " + r(2)],
["Invasive mole", "Mole invading myometrium " + r(2)],
["Choriocarcinoma", "Malignant; after 2–3% of moles; also after miscarriage or term birth; lung, liver, brain metastases " + r(2)],
["PSTT / ETT", "Rare; low hCG; bleeding; treated surgically " + r(2)]
])}
<p>Risk: age < 17 or > 35 (especially > 45), previous mole (repeat risk 1–2%) ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Abnormal fertilisation → proliferating trophoblast that secretes hCG. Very high hCG stimulates the ovary (theca lutein cysts) and thyroid (hyperthyroidism) and causes severe vomiting ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Bhutan STG", "Merck"], [
["hCG follow-up after normalisation", "Monthly for 3 months (complete) / 1 month (partial) " + r(1), "Serial hCG until normal; persistent if not normal by 10 weeks " + r(2)],
["Low-risk GTN first agent", "Not specified", "Methotrexate (NCCN) or actinomycin D; actinomycin higher response, more side-effects " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Positive pregnancy test with vaginal bleeding, hyperemesis, uterus large for dates (10–16 weeks), absent fetal heart ${r(1)} ${r(2)}.</li>
<li>Complications: severe haemorrhage/shock, pre-eclampsia before 20 weeks, theca lutein cysts, hyperthyroidism (tachycardia, sweating, tremor), infection ${r(2)}.</li>
<li>GTN: persistent bleeding after any pregnancy; cough/haemoptysis (lung), headache/seizure (brain) ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 19-year-old at 12 weeks by dates has dark bleeding and constant vomiting; fundus at 18 weeks, BP 150/98, no fetal heart; ultrasound shows a cystic intrauterine mass and bilateral ovarian cysts; hCG very high. → Resuscitate, group and cross-match, CXR, TFT, refer for suction evacuation ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Miscarriage", "Uterus not large; hCG appropriate/falling " + P("miscarriage-preg", "Miscarriage")],
["Multiple pregnancy", "Large uterus, high hCG — ultrasound shows fetuses"],
["Hyperemesis gravidarum", "Normal ultrasound " + P("hyperemesis-preg", "Hyperemesis")],
["Ectopic pregnancy", "Empty uterus, adnexal mass " + P("ectopic-preg", "Ectopic")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Serum beta-hCG; pelvic ultrasound; histology of evacuated tissue ${r(1)} ${r(2)}.</li>
<li>Hb/CBC, ABO-Rh, cross-match, LFT, RFT, chest X-ray ${r(1)}.</li>
<li>Thyroid tests if hCG > 100,000 IU/L ${r(2)}.</li>
<li>GTN: CT chest, abdomen, pelvis (and brain if persistent); FIGO stage + WHO risk score ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "WHO prognostic score (GTN)", html: `${tbl(["FIGO stage", "Extent"], [["I", "Confined to uterus"], ["II", "Outside uterus, limited to genital structures"], ["III", "Lungs ± genital tract"], ["IV", "Other distant sites (brain, liver, kidney, GI)"]])}<div class="calc" data-calc="whogtn"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li>Resuscitate if shocked; IV access, cross-match ${r(1)}.</li>
<li>Suction curettage (evacuation) at a higher centre; hysterectomy if childbearing complete, especially > 40 ${r(1)} ${r(2)}.</li>
<li>Anti-D if Rh-negative ${LB.exp("ANTI-D AFTER MOLE — STANDARD")}.</li>
<li>Serial hCG: weekly until 3 consecutive normal, then monthly (3 months complete; 1 month partial) ${r(1)}. Not normal within 10 weeks, plateau or rise → persistent disease/GTN: CT staging and chemotherapy ${r(2)}.</li>
<li>Contraception throughout follow-up; avoid pregnancy for 6 months after GTN treatment (combined pill typical) ${r(1)} ${r(2)} ${P("contraception-adult", "Contraception")}.</li>
<li>Low-risk GTN (WHO ≤ 6): single-agent ${dr("methotrexate")} (with folinic acid in multiday regimens) or actinomycin D; consolidation cycles after normal hCG ${r(2)}.</li>
<li>High-risk GTN (WHO > 6): specialist; EMA-CO multi-agent chemotherapy ± surgery/radiotherapy ${r(2)}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("methotrexate"), "Low-risk GTN (specialist) " + r(2)],
["Actinomycin D", "Low-risk alternative; part of EMA-CO " + r(2)],
[dr("coc"), "Contraception during hCG follow-up " + r(2)],
[dr("oxytocin"), "Bleeding at evacuation " + LB.exp("UTEROTONIC USE IN MOLE")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Next pregnancy:</b> early ultrasound and send placenta for histology; fertility is not impaired ${r(2)}.</li>
<li><b>Two consecutive moles:</b> genetic testing (NLRP7, KHDC3L) ${r(2)}.</li>
<li><b>Woman of reproductive age with unexplained metastases:</b> check hCG — choriocarcinoma ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Heavy bleeding with grape-like tissue at a BHU", "Resuscitate, IV fluids, refer urgently with escort " + r(1) + " " + LB.loc()],
["Patient lives far away and misses hCG checks", "Arrange local hCG testing; explain risk of GTN " + LB.loc()],
["hCG rising at week 6 of follow-up", "GTN — CT staging, WHO score, chemotherapy referral " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Haemorrhage, pre-eclampsia, thyroid storm, infection, GTN, metastases. Cure: low-risk 90–95%, high-risk 60–80% ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>hCG schedule as above; contraception counselling; avoid pregnancy until follow-up complete ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected mole", [F.s("Resuscitate · hCG · USS · CXR · group"), F.a, F.s("Suction evacuation → histology"), F.a, F.d("hCG normal within 10 weeks?"), F.a, F.b([["Yes", F.s("Monthly hCG; contraception")], ["No / rising", F.s("GTN: CT, WHO score, chemo")]]), F.a, F.e("Pregnancy after follow-up complete")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No histology after 'miscarriage' evacuation", "Missed mole/GTN", "Send tissue " + r(2)],
["Stopping hCG checks early", "Missed GTN", "Complete schedule " + r(1)],
["Pregnancy during follow-up", "hCG uninterpretable", "Contraception " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Classic signs of a complete mole?", "Bleeding, hyperemesis, uterus large for dates, very high hCG, no fetal heart.")}
${qa("Intern/MO", "hCG follow-up per Bhutan STG?", "Weekly until 3 consecutive normal, then monthly for 3 months (complete) or 1 month (partial).")}
${qa("Registrar", "When is it persistent disease?", "hCG not normal within 10 weeks of evacuation.")}
${qa("Specialist", "WHO score cut-off for high risk?", "> 6 (≤ 6 low risk).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §1.4 Molar pregnancy.</li>
<li id="ref-2">Merck Manual Professional. Gestational trophoblastic disease. Sept 2023 (updated Mar 2024). <a href="https://www.merckmanuals.com/professional/oncology/gynecologic-tumors/gestational-trophoblastic-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Bhutan STG §1.4", "<span class='pass'>Read</span>", "2024"], ["Merck GTD", "<span class='pass'>Read</span>", "2024"], ["Anti-D, uterotonic use", "<span class='unv'>Unverified</span>", "Marked"]], "qc")}` }
]
});
})();
