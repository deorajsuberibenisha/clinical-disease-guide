/* Hirsutism (and hypertrichosis) — NEW (batch N-118, 16 Dec 2026).
   Related: pcos-adult, cushing-syndrome, hair-loss, acne-rosacea, adolescent-health.
   Sources read: Merck Manual Professional, Hirsutism and Hypertrichosis (Sept 2026): definition (male-pattern terminal hair in women; ethnic and
   cultural variation; familial in South Asian ancestry); androgen excess or end-organ sensitivity; SHBG falls with hyperinsulinaemia; severity
   does not track androgen level; commonest cause PMOS/PCOS; causes table (adrenal tumour, CAH, Cushing; androgenic drugs; ectopic; ovarian
   hyperthecosis/tumours; acromegaly, prolactinoma); hypertrichosis drugs (minoxidil, phenytoin, ciclosporin, glucocorticoids, prostaglandin
   drops); red flags — virilisation, abrupt rapid growth, pelvic/abdominal mass; tests — free/total testosterone, DHEAS, FSH/LH, prolactin if
   menstrual problems, 24-h urine cortisol if cortisol excess; imaging if testosterone > 3× upper limit or DHEAS > 600 mcg/dL or rapid progression;
   treatment — hair removal + antiandrogen for androgen-dependent; weight loss; eflornithine cream; COC first-line; spironolactone 25–100 mg twice
   daily; finasteride 1–5 mg daily; flutamide/bicalutamide hepatotoxic; antiandrogens need contraception; metformin modest. Endocrine Society
   2018 guideline cited by Merck (Martin KA et al., JCEM 2018). Bhutan NEML 2025: spironolactone 25 mg; COC; metformin. Marked: mFG scoring
   thresholds (Endocrine Society, via Merck citation — score ≥ 8 common cut-off, lower in Asian women), timing of review (6 months). */
registerPage({
id: "hirsutism",
title: "Hirsutism (excess male-pattern hair in women)",
subtitle: "Thick dark hair on the face, chest, abdomen or back of a woman. Most is due to polycystic ovary syndrome or familial sensitivity — common in South Asian families — but sudden, rapidly progressive hair with a deepening voice or a mass means an androgen-secreting tumour until proven otherwise.",
age: "Adolescents and women", specs: ["endo", "derm", "obg"],
keywords: ["hirsutism", "excess hair", "facial hair women", "hypertrichosis", "virilisation", "virilization", "androgen excess", "hyperandrogenism", "modified Ferriman-Gallwey", "mFG score", "spironolactone hirsutism", "eflornithine", "laser hair removal"],
related: ["pcos-adult", "cushing-syndrome", "hair-loss", "acne-rosacea", "adolescent-health"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Hirsutism is excessive thick or dark hair in women in a male pattern; what counts as excessive varies with ethnicity and culture, and familial hirsutism is common in South Asian ancestry (Merck).${r(1)} The commonest cause is <b>PCOS</b> (Merck).${r(1)} Red flags: <b>virilisation, abrupt rapid growth, pelvic or abdominal mass</b> (Merck).${r(1)} Treat with hair removal plus a <b>combined oral contraceptive</b>, adding <b>${dr("spironolactone")}</b> if needed, with contraception (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>PCOS.</p></div>
<div><h4>Also</h4><p>Familial, drugs.</p></div>
<div><h4>Red flag</h4><p>Sudden + virilising.</p></div>
<div><h4>Tests</h4><p>Testosterone, DHEAS.</p></div>
<div><h4>First drug</h4><p>COC.</p></div>
<div><h4>Plus</h4><p>Hair removal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 has ${dr("spironolactone")} 25 mg, combined oral contraceptives (${dr("coc")}) and ${dr("metformin")} ${r(2)}. Laser and electrolysis are only private/urban; threading and waxing are widely used and safe ${LB.loc()}. Many women do not mention facial hair — ask about it in PCOS and irregular periods ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples (Merck)"], [
["Ovarian", "PCOS (commonest), ovarian hyperthecosis, androgen-secreting tumours"],
["Adrenal", "Non-classic congenital adrenal hyperplasia, Cushing syndrome, adrenal tumour"],
["Pituitary", "Prolactinoma (and drugs raising prolactin), acromegaly, Cushing disease"],
["Drugs", "Anabolic steroids, testosterone, high-progestogen contraceptives"],
["Familial / idiopathic", "Normal androgens, sensitive follicles — South Asian, Middle Eastern, Mediterranean"],
["Physiological", "Pregnancy, menopause"]])}
<p>Hypertrichosis (non-androgen, any site) is usually drug-induced — minoxidil, phenytoin, ciclosporin, glucocorticoids, prostaglandin eye drops — or due to anorexia, porphyria, cancer (Merck).${r(1)}</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Androgens convert fine vellus hair to coarse terminal hair in androgen-sensitive areas; testosterone is converted to DHT by 5α-reductase in the follicle (Merck).${r(1)} Insulin resistance lowers SHBG, raising free testosterone; severity does not correlate with androgen levels because follicle sensitivity differs (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Testing mild hirsutism with regular periods", "Testosterone for all", "No tests if mild, isolated", "Measure testosterone at least once " + LB.exp()],
["mFG cut-off", "≥ 8", "Lower (≥ 4–6) in East/South Asian women", "Use ethnicity-adjusted judgement " + LB.exp()],
["Metformin", "Helps in PCOS", "Weak effect on hair", "Not for hirsutism alone (Merck 'modest')"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Onset, speed, distribution: upper lip, chin, chest, lower abdomen, back, inner thighs (Merck).</li>
<li>Menses, fertility, acne, scalp hair loss, voice change, clitoromegaly, muscle bulk (virilisation) (Merck).</li>
<li>Cushingoid features, acanthosis nigricans, galactorrhoea, visual fields, abdominal/pelvic mass (Merck).</li>
<li>Drug history incl. anabolic steroids (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Think of (Merck)"], [
["Abrupt onset, mass", "Adrenal or ovarian tumour"],
["Acanthosis nigricans", "PCOS / insulin resistance"],
["Moon face, striae, hypertension", "Cushing syndrome"],
["Galactorrhoea, amenorrhoea", "Hyperprolactinaemia"],
["Irregular menses, acne, obesity from puberty", "PCOS"],
["Undernutrition", "Eating disorder (hypertrichosis)"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Interpretation (Merck)"], [
["Total and free testosterone", "High + normal DHEAS → ovarian source"],
["DHEAS", "Moderately high → adrenal; > 600 mcg/dL → image"],
["LH, FSH", "LH:FSH > 3 common in PCOS"],
["Prolactin", "If menstrual disturbance"],
["24-h urinary free cortisol", "If Cushingoid"],
["17-OH progesterone (early morning, follicular)", "Non-classic CAH " + LB.exp()],
["Pelvic/abdominal US, CT/MRI", "Mass, rapid progression, testosterone > 3× ULN"]])}` },

{ id: "staging", title: "Hirsutism assessment tool", html: `
<p>Enter the score and results and tick features: the tool flags red flags, likely cause and treatment (Merck; mFG thresholds expert).</p>
<div class="calc" data-calc="hirsutchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause; stop causative drugs (Merck).</li>
<li>Weight loss in obesity/PCOS lowers androgens (Merck).</li>
<li>Cosmetic: shaving (does not make hair grow thicker), creams, waxing, threading, bleaching; laser or electrolysis for longer-term removal (Merck; shaving myth expert).</li>
<li>Eflornithine 13.9% cream twice daily slows facial hair growth (Merck).</li>
<li>Hormonal: COC first-line; add spironolactone after 6 months if inadequate (Merck; timing expert).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("coc"), "Standard dose daily", "First-line for ovarian hyperandrogenism (Merck)"],
[dr("spironolactone"), "25–100 mg twice daily", "Needs contraception; check K⁺ (Merck; K⁺ expert)"],
[dr("finasteride"), "1–5 mg daily", "Contraception essential (Merck)"],
[dr("metformin"), "PCOS with insulin resistance", "Modest effect (Merck)"],
["Eflornithine cream", "Twice daily to face", "Merck"],
["Flutamide, bicalutamide", "—", "Avoid: hepatotoxicity (Merck)"]])}
<p>Results take about 6 months — the hair cycle is slow ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "PCOS diagnosis needs care in the first 2 years after menarche " + LB.exp()],
["Pregnancy", "Antiandrogens contraindicated — feminise male fetus (Merck)"],
["Postmenopausal new hirsutism", "Ovarian hyperthecosis or tumour — investigate " + LB.exp()],
["Men", "Testing unnecessary if otherwise well (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Beard growth over 4 months, deep voice", "Urgent testosterone/DHEAS and imaging — tumour"],
["South Asian woman, mild hair, regular cycles", "Likely familial; cosmetic + reassurance"],
["Wants pregnancy", "No antiandrogens; mechanical removal, eflornithine " + LB.exp()]])}
` },

{ id: "complications", title: "Complications and associations", html: `${tbl(["Issue", "Note"], [
["Psychological distress, low self-esteem", LB.exp()],
["Metabolic syndrome, diabetes (PCOS)", LB.exp()],
["Endometrial hyperplasia (anovulation)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review at 6 months on hormonal therapy; reassess score and side effects; continue long-term because the androgen source rarely disappears (Merck).${r(1)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Excess male-pattern hair", [F.s("History, mFG, virilisation"), F.a, F.d("Red flags?"), F.a, F.b([["Yes", F.e("Testosterone, DHEAS, imaging urgently")], ["No", F.e("Tests; COC + hair removal")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Spironolactone without contraception", "Fetal feminisation", "Always pair (Merck)"],
["Ignoring rapid onset", "Missed tumour", "Red flags (Merck)"],
["Expecting results in a month", "Stopping early", "Counsel 6 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of hirsutism?", "PCOS (Merck).")}
${qa("Intern/MO", "When image the adrenals/ovaries?", "Mass, rapid progression, testosterone > 3× ULN, DHEAS > 600 mcg/dL (Merck).")}
${qa("Specialist", "Why combine antiandrogen with COC?", "Antiandrogens may feminise a male fetus (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Hirsutism and hypertrichosis (Sept 2026), citing Martin KA et al. Endocrine Society guideline, J Clin Endocrinol Metab 2018;103:1233. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hair-disorders/hirsutism-and-hypertrichosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025 — spironolactone, combined oral contraceptives, metformin.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck hirsutism", "<span class='pass'>Read directly</span>", "Causes, tests, drugs"],
["Bhutan NEML 2025", "<span class='pass'>Read directly</span>", "Spironolactone, COC"],
["Calculator", "<span class='pass'>Tested</span>", "hirsutchk"]], "qc")}` }
]
});
