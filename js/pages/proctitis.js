/* Proctitis. NEW disease (batch N-62, 6 Dec 2026).
   Sources read: Merck Manual Professional, Proctitis (Parswa Ansari, full review Jan 2025: causes STI, enteric infection, IBD, radiation,
   C. difficile after antibiotics; mpox; HSV/CMV in immunocompromise; tenesmus, bleeding, mucus; intense pain with gonorrhoea/HSV/CMV/mpox;
   proctoscopy/sigmoidoscopy, swabs for gonorrhoea/chlamydia NAAT, enteric culture, viral tests, syphilis serology, C. difficile toxin;
   empiric ceftriaxone 250 mg IM once + doxycycline 100 mg twice daily 7 days for anal-receptive intercourse; C. difficile vancomycin or
   fidaxomicin 10 days; radiation proctitis: hydrocortisone foam/enema, sucralfate 2 g in 20 mL enema twice daily, formalin, hyperbaric O2,
   argon plasma coagulation). MedlinePlus Medical Encyclopedia 001139 Proctitis (causes incl. streptococcal proctitis in children, symptoms,
   tests, corticosteroid or mesalamine suppositories/enemas). Bhutan STG 2024 STI syndromic chapter (see sti-adult page); NEML 2025. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "proctitis",
title: "Proctitis",
subtitle: "Inflammation of the rectal lining causing tenesmus, bleeding and mucus. Find the cause — sexually transmitted infection, enteric infection, inflammatory bowel disease, radiation or C. difficile — and treat that.",
age: "Adults; occasionally children", specs: ["gi", "id", "medicine", "surg"],
keywords: ["proctitis", "rectal inflammation", "tenesmus", "rectal bleeding mucus", "gonococcal proctitis", "chlamydia proctitis", "LGV", "herpes proctitis", "radiation proctitis", "ulcerative proctitis", "C difficile proctitis", "mpox proctitis"],
related: ["sti-adult", "uc-adult", "crohns-adult", "haemorrhoids-adult", "anal-fissure", "lgib-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Proctitis is inflammation of the rectal mucosa; its symptoms are rectal discomfort, tenesmus, bleeding and mucus, and the treatment depends entirely on the cause ${r(1)}.</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Tenesmus, rectal bleeding, mucus or pus ${r(1, 2)}.</p></div>
<div><h4>Severe pain</h4><p>Think gonorrhoea, herpes, CMV or mpox ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Proctoscopy or sigmoidoscopy with swabs, stool tests and syphilis serology ${r(1)}.</p></div>
<div><h4>Empiric (anal sex)</h4><p>${D("ceftriaxone", "Ceftriaxone")} 250 mg IM once + ${D("doxycycline", "doxycycline")} 100 mg twice daily × 7 days ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ceftriaxone 250 mg and doxycycline 100 mg are on the NEML 2025 ${r(3)}. Treat sexual partners and offer HIV and syphilis testing as in the STI page. Radiation proctitis is seen after pelvic radiotherapy for cervical cancer — refer back to the treating oncology team.</p>${LB.bt()}`)}
` },
{ id: "overview", title: "Causes", html: `${tbl(["Group", "Examples"], [
["Sexually transmitted", "Gonorrhoea, chlamydia (including lymphogranuloma venereum), herpes simplex, syphilis, mpox — more common after receptive anal intercourse " + r(1, 2)],
["Enteric infection", "Campylobacter, Shigella, Salmonella " + r(1) + "; streptococcal proctitis in children " + r(2)],
["After antibiotics", "Clostridioides difficile " + r(1)],
["Inflammatory bowel disease", "Ulcerative proctitis, Crohn disease " + r(1, 2)],
["Radiation", "After pelvic radiotherapy (prostate, cervix) " + r(1, 2)],
["Immunocompromise", "Herpes simplex, cytomegalovirus " + r(1)]
])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Proctitis", [F.s("Infection, immune inflammation or radiation injury"), F.a, F.d("Inflamed, friable rectal mucosa"), F.a, F.e("Tenesmus, bleeding, mucus; pain if ulcerated")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Merck", "MedlinePlus / Bhutan", "This guide"], [
["Empiric treatment", "Ceftriaxone + doxycycline for people with anal-receptive intercourse and non-specific proctitis", "Antibiotics when infection is the cause; STG syndromic STI approach", "Swab first, then treat empirically if the history fits"],
["IBD proctitis", "Treat as IBD", "Corticosteroid or mesalamine suppositories/enemas", "See ulcerative colitis page for mesalazine dosing"],
["Radiation proctitis", "Topical steroid or sucralfate enemas; evidence weak", "—", "Topical first; refer if bleeding persists"]
])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [
["Tenesmus", "Strong urge to pass stool when none is present " + r(1)],
["Bleeding, mucus, pus", "Common " + r(1, 2)],
["Pain", "Intense anorectal pain with gonorrhoea, herpes, CMV or mpox " + r(1)],
["Herpes clue", "Small discrete ulcers and vesicles on proctoscopy " + r(1)],
["Others", "Constipation, rectal discharge " + r(2)]
])}
<h3>The typical patient</h3>
<p>A 28-year-old man has had rectal pain, mucus and blood with a constant urge to open his bowels for 5 days after receptive anal sex. Proctoscopy shows inflamed mucosa with pus. Swab for gonorrhoea and chlamydia, test for syphilis and HIV, then give ceftriaxone 250 mg IM and doxycycline 100 mg twice daily for 7 days, and arrange partner treatment ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [
["Haemorrhoids", "Bright blood on paper, no tenesmus or mucosal inflammation"],
["Anal fissure", "Sharp pain on defecation, posterior midline tear"],
["Rectal cancer", "Older age, change in bowel habit, mass on examination"],
["Solitary rectal ulcer syndrome", "Straining, anterior rectal wall lesion"],
["Ulcerative colitis beyond the rectum", "Diarrhoea, colonoscopy shows more extensive disease " + r(1)]
])}` },
{ id: "invest", title: "Investigations", html: `<ul>
<li>Proctoscopy or sigmoidoscopy ${r(1)}.</li>
<li>Rectal swabs: gonorrhoea and chlamydia (culture or NAAT/PCR), enteric culture, viral tests ${r(1)}.</li>
<li>Syphilis serology; HIV test; stool C. difficile toxin if recent antibiotics ${r(1)}.</li>
<li>Biopsy sometimes; colonoscopy to exclude IBD in selected patients ${r(1)}.</li>
</ul>` },
{ id: "staging", title: "Which cause? quick sorter", html: `<div class="calc" data-calc="proctitiscause"></div>` },
{ id: "manage", title: "Treatment", html: `${tbl(["Cause", "Treatment"], [
["Likely STI (anal-receptive intercourse)", D("ceftriaxone", "Ceftriaxone") + " 250 mg IM once + " + D("doxycycline", "doxycycline") + " 100 mg orally twice daily × 7 days; treat partners " + r(1)],
["Herpes", D("aciclovir", "Aciclovir") + " as for genital herpes (see STI page)"],
["C. difficile", D("vancomycin", "Vancomycin") + " (oral) or " + D("fidaxomicin", "fidaxomicin") + " for 10 days " + r(1)],
["Ulcerative proctitis", "Corticosteroid or mesalamine suppositories or enemas " + r(2) + " — see Ulcerative colitis"],
["Radiation proctitis (bleeding)", "Hydrocortisone foam or enema; sucralfate retention enema 2 g in 20 mL twice daily; refer for argon plasma coagulation or hyperbaric oxygen if persistent " + r(1)]
])}` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [
[D("ceftriaxone", "Ceftriaxone"), "250 mg and 1 g injection"],
[D("doxycycline", "Doxycycline"), "100 mg capsule"],
[D("aciclovir", "Aciclovir"), "400 mg tablet"],
[D("vancomycin", "Vancomycin"), "500 mg injection (can be given orally for C. difficile)"],
[D("hydrocortisone", "Hydrocortisone"), "Injection; 1% cream — no rectal foam listed"]
])}` },
{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [
["Men who have sex with men", "STI proctitis commoner; mpox can cause severe proctitis " + r(1)],
["Immunocompromised", "Herpes and CMV " + r(1)],
["Children", "Streptococcal proctitis; consider sexual abuse if an STI is found " + r(2)],
["Pregnancy", "Doxycycline is avoided — use the STI page alternatives"]
])}` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [
["Tenesmus and bloody mucus after a week of amoxicillin", "Stool C. difficile toxin; oral vancomycin if positive " + r(1)],
["Rectal bleeding 1 year after cervical cancer radiotherapy", "Radiation proctitis: topical steroid or sucralfate; refer if persistent " + r(1)],
["Painful vesicles at the anus with proctitis", "Herpes: aciclovir"]
])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Anaemia from bleeding; strictures and fistulas (LGV, Crohn disease); spread of STIs to partners.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review results; test of cure and partner notification for STIs; colonoscopy if symptoms persist or IBD is suspected ${r(1)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Proctitis", [F.s("Tenesmus, bleeding, mucus"), F.a, F.s("Proctoscopy + swabs + stool tests + serology"), F.a, F.b([["Anal sex", F.e("Ceftriaxone + doxycycline; partners")], ["Antibiotics", F.e("C. difficile treatment")], ["Radiation / IBD", F.ok("Topical therapy; specialist")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [
["Calling every rectal bleed 'piles'", "Look with a proctoscope"],
["Treating without swabs", "Swab first so partners can be treated correctly"],
["Missing HIV and syphilis", "Test for both"]
])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Empiric treatment of proctitis after anal-receptive intercourse?", "Ceftriaxone 250 mg IM once plus doxycycline 100 mg twice daily for 7 days.")}${qa("Specialist", "Two topical options for bleeding radiation proctitis?", "Hydrocortisone foam or enemas, and sucralfate retention enemas 2 g in 20 mL twice daily.")}` },
{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Ansari P. Proctitis. Merck Manual Professional Version, full review January 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/proctitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Medical Encyclopedia. Proctitis (article 001139). US National Library of Medicine. <a href="https://medlineplus.gov/ency/article/001139.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025; Standard Treatment Guidelines 2024 (STI chapter).</li>
</ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Causes, tests, treatment", "<span class='pass'>Merck + MedlinePlus</span>"], ["Doses", "<span class='pass'>Merck; NEML checked</span>"], ["Images", "None licensed found — section hidden"]], "qc")}` }
]
});
})();
