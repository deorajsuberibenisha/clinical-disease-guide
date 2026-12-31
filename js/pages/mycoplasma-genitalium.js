/* Mycoplasma genitalium infection — NEW (batch N-382, 22 Dec 2026). Related: urethritis-men, sti-adult, pid-adult, epididymo-orchitis, infertility-adult, amr-stewardship, male-infertility, genital-ulcer-approach, vaginal-discharge-approach, hiv-adult. Sources (search summaries): BASHH UK national guideline for M. genitalium 2025 (sequential resistance-guided therapy, moxifloxacin 400 mg 7 days, test of cure change); UKHSA MARS report 2025 (resistance 65.5% macrolide, 20.2% fluoroquinolone); NHS Scotland Right Decisions 2026 (moxifloxacin caution); 2021 European guideline (PubMed 35182080); CDC STI treatment guideline. Clinical syndromes, testing indications, no asymptomatic screening, azithromycin regimen, PID duration, partner management recalled, marked. Calculator: mgcalc. */
registerPage({
id: "mycoplasma-genitalium",
title: "Mycoplasma genitalium infection",
subtitle: "BASHH 2025 guideline and UKHSA MARS 2025 (via search summary): resistance-guided sequential treatment — doxycycline first, then azithromycin if macrolide-susceptible, or moxifloxacin 400 mg daily for 7 days where macrolide resistance is confirmed or azithromycin has failed; macrolide-resistance assays not everywhere, so empirical therapy often needed; routine test of cure dropped when symptoms resolve; England 2025 macrolide resistance about 65.5% and fluoroquinolone about 20.2% and rising; NHS Scotland 2026 cautions over moxifloxacin (MHRA fluoroquinolone warnings); European 2021 guideline. Recalled: sexually transmitted; causes non-gonococcal urethritis in men (persistent/recurrent NGU), cervicitis, PID, possibly infertility; often asymptomatic — do not screen asymptomatic people (resistance); test by NAAT (first-void urine men, vaginal swab women) in NGU, cervicitis, PID, and contacts of positives; doxycycline 100 mg twice daily 7 days pre-treatment reduces load; azithromycin 1 g then 500 mg daily for 2 days (susceptible); PID with M. genitalium — moxifloxacin 14 days; partner notification and abstinence until treatment done; pristinamycin/minocycline for resistant cases (specialist);",
age: "Sexually active adolescents and adults", specs: ["id","derm","obg"],
keywords: ["Mycoplasma genitalium","M genitalium","MG infection","persistent urethritis","non-gonococcal urethritis","macrolide resistant STI","moxifloxacin STI","cervicitis mycoplasma","PID mycoplasma","resistance guided therapy"],
related: ["urethritis-men","sti-adult","pid-adult","epididymo-orchitis","infertility-adult","amr-stewardship","male-infertility","genital-ulcer-approach","vaginal-discharge-approach","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mycoplasma genitalium is a sexually transmitted bacterium that causes urethritis that keeps coming back after standard treatment, cervicitis and pelvic infection; test only people with these syndromes (and their partners), not those without symptoms, because resistance is high — treat with doxycycline first, then azithromycin if the strain is macrolide-sensitive or moxifloxacin if resistant (with care over fluoroquinolone side effects), and treat partners.${r(1,2)}</p>
<div class="glance">
<div><h4>Causes</h4><p>NGU, cervicitis, PID.</p></div>
<div><h4>Test</h4><p>NAAT if symptoms.</p></div>
<div><h4>Don't</h4><p>Screen asymptomatic.</p></div>
<div><h4>First</h4><p>Doxycycline.</p></div>
<div><h4>Then</h4><p>Azithro or moxi.</p></div>
<div><h4>Partners</h4><p>Test and treat.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, M. genitalium testing is usually unavailable; syndromic management of urethritis/cervicitis follows national STI guidelines — consider it when urethritis persists after treating gonorrhoea and chlamydia, and discuss with the STI/microbiology team ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in 10–35% of non-chlamydial NGU (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Slow-growing cell-wall-less bacterium; adheres to epithelium; rapid acquisition of macrolide (23S rRNA) and quinolone (parC) resistance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of moxifloxacin given safety warnings; test of cure.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Men: dysuria, urethral discharge, persistent NGU, epididymitis.</li><li>Women: cervicitis, postcoital bleeding, pelvic pain (PID).</li><li>Often asymptomatic.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chlamydia, gonorrhoea, trichomonas, HSV, non-infective urethritis, UTI.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NAAT on first-void urine (men) or vaginal swab (women).</li><li>Macrolide resistance testing where available.</li><li>Full STI screen including HIV and syphilis.</li></ul>
` },

{ id: "staging", title: "MG tool", html: `
<p>Enter details: the tool suggests treatment.</p>
<div class="calc" data-calc="mgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Doxycycline 100 mg twice daily 7 days.${r(1,2)}</li><li>Then azithromycin 1 g then 500 mg daily × 2 days (macrolide-susceptible/unknown).</li><li>Macrolide resistance or failure: moxifloxacin 400 mg daily 7 days (14 days in PID).</li><li>Abstain until partners treated; partner notification.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")}; ${dr("azithromycin")}; ${dr("moxifloxacin")} (tendon, QT, aortic warnings).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid doxycycline/moxifloxacin — azithromycin; specialist advice.</li><li>HIV: same treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Urethritis persists after doxycycline", "Test for MG, treat per resistance"],["Asymptomatic partner of positive", "Test and treat with same regimen"],["Failed moxifloxacin", "Specialist — pristinamycin/minocycline"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PID, possibly infertility, epididymitis, resistance spread.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Test of cure only if symptoms persist or resistance-unguided treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent urethritis/cervicitis", [F.s("MG NAAT"), F.a, F.d("Positive?"), F.b([["Yes", F.e("Doxy then azithro/moxi")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening asymptomatic people", "Overtreatment, resistance", "Test syndromes only"],["Single 1 g azithromycin", "Selects resistance", "Extended regimen after doxy"],["Ignoring partners", "Reinfection", "Partner notification"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main male syndrome?", "Persistent non-gonococcal urethritis.")}
${qa("Intern/MO", "Treatment if macrolide resistant?", "Moxifloxacin after doxycycline.")}
${qa("Specialist", "Why avoid asymptomatic screening?", "High resistance, little benefit.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BASHH UK guideline for Mycoplasma genitalium 2025 (via search summary). <a href="https://www.bashh.org/_userfiles/pages/files/bashh_mgen_2025.pdf" target="_blank" rel="noopener">BASHH</a></li>
<li id="ref-2">MARS report 2025, UKHSA (via search summary). <a href="https://www.gov.uk/government/publications/mycoplasma-genitalium-antimicrobial-resistance-surveillance-mars/mars-report-2025" target="_blank" rel="noopener">UKHSA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sequential therapy, moxifloxacin, resistance", "<span class='warn'>Search summary</span>", "BASHH, UKHSA"],["Azithromycin regimen, testing indications", "<span class='warn'>Recalled</span>", "Check BASHH text"],["Calculator", "<span class='pass'>Tested</span>", "mgcalc"]], "qc")}
` }
]
});
