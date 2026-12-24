/* Urethritis and urethral discharge in men — NEW (batch N-289, 22 Dec 2026). Related: sti-adult, epididymo-orchitis, dysuria-approach, reactive-arthritis, urethral-stricture, genital-ulcer-approach, hiv-pep-prep, proctitis, uti-adult, syphilis. Sources (search summary): WHO Guidelines for the management of symptomatic STIs (2021) — urethral discharge syndrome section; molecular-assay-based treatment where available, modified syndromic otherwise. Regimens, Gram-stain criteria, M. genitalium approach and partner notification windows recalled from WHO 2021 and BASHH NGU/gonorrhoea/M. genitalium guidelines (2019–2023), marked. Calculator: urethcalc. */
registerPage({
id: "urethritis-men",
title: "Urethritis and urethral discharge in men",
subtitle: "Inflammation of the urethra causing dysuria, urethral discharge and urethral itch; often asymptomatic. Causes: Gonococcal urethritis (Neisseria gonorrhoeae): profuse purulent discharge, short incubation (2–5 days); Non-gonococcal urethritis (NGU): Chlamydia trachomatis (most common), Mycoplasma genitalium, Trichomonas vaginalis, Ureaplasma, adenovirus, HSV; Non-infectious: trauma, irritants, reactive arthritis; WHO 2021 guidelines (via search summary): lab-based treatment with molecular assays where available, otherwise modified syndromic management. Assessment (recalled; WHO, BASHH): sexual history; examination (discharge, meatitis, epididymal tenderness); first-void urine NAAT for gonorrhoea and chlamydia (and M. genitalium if persistent); urethral smear Gram stain (5 or more PMNs per high-power field = urethritis; Gram-negative intracellular diplococci = gonorrhoea); culture with antimicrobial sensitivities if gonorrhoea is suspected (rising resistance); HIV and syphilis tests. Treatment (recalled regimens): Syndromic urethral discharge: ceftriaxone 1 g IM single dose (gonorrhoea; WHO allows 1 g) PLUS doxycycline 100 mg twice daily for 7 days (chlamydia/NGU), or azithromycin 1 g single dose if adherence is a concern or the patient is pregnant (partner); Confirmed NGU or chlamydia: doxycycline 100 mg twice daily for 7 days; M. genitalium: doxycycline 7 days, then moxifloxacin 400 mg daily for 7 days (or azithromycin if macrolide-sensitive), guided by resistance testing; Trichomonas: metronidazole 400–500 mg twice daily for 7 days; Persistent or recurrent symptoms: check adherence and re-exposure; test for M. genitalium and T. vaginalis; Abstain from sex until 7 days after treatment and partners are treated; notify partners (last 60 days for NGU, recalled); test of cure for gonorrhoea; retest at 3 months. Complications: epididymo-orchitis, reactive arthritis, disseminated gonococcal infection, urethral stricture, HIV transmission; infertility in female partners.",
age: "Adolescent and adult men", specs: ["uro","id"],
keywords: ["urethritis men","urethral discharge syndrome","gonococcal urethritis gonorrhoea","non-gonococcal urethritis chlamydia","Mycoplasma genitalium moxifloxacin","trichomonas men metronidazole","first-void urine NAAT","Gram stain intracellular diplococci","ceftriaxone plus doxycycline syndromic","gonorrhoea antimicrobial resistance culture","partner notification STI","persistent urethritis"],
related: ["sti-adult","epididymo-orchitis","dysuria-approach","reactive-arthritis","urethral-stricture","genital-ulcer-approach","hiv-pep-prep","proctitis","uti-adult","syphilis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dysuria with urethral discharge in a sexually active man is urethritis — gonorrhoea (purulent, quick onset) or non-gonococcal (chlamydia, M. genitalium, trichomonas); take first-void urine NAAT (± Gram stain and gonococcal culture), treat syndromically with ceftriaxone 1 g IM + doxycycline 7 days where tests are delayed, investigate persistent cases for M. genitalium and trichomonas, and notify and treat partners.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Test</h4><p>FVU NAAT.</p></div>
<div><h4>Gram stain</h4><p>GNID = GC.</p></div>
<div><h4>Syndromic</h4><p>CTX + doxy.</p></div>
<div><h4>Persistent</h4><p>MG, TV.</p></div>
<div><h4>Culture</h4><p>GC resistance.</p></div>
<div><h4>Partners</h4><p>Notify.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most Bhutanese facilities manage urethral discharge syndromically with ceftriaxone and doxycycline; send gonococcal cultures to the Royal Centre for Disease Control when possible to monitor resistance, and always offer HIV and syphilis testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common STI syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal infection of urethral epithelium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ceftriaxone dose (500 mg vs 1 g); azithromycin role.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Discharge, dysuria, itch; often asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>UTI, prostatitis, epididymo-orchitis, reactive arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FVU NAAT, Gram stain, culture, HIV/syphilis tests.</li></ul>
` },

{ id: "staging", title: "Urethritis treatment tool", html: `
<p>Tick findings: the tool suggests treatment.</p>
<div class="calc" data-calc="urethcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lab-based or syndromic; partner care.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")}; ${dr("doxycycline")}; ${dr("azithromycin")}; ${dr("moxifloxacin")}; ${dr("metronidazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>MSM: rectal/pharyngeal testing.</li><li>Adolescents: confidentiality, safeguarding.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Purulent discharge 3 days after exposure", "Ceftriaxone + doxycycline; culture"],["Symptoms persist after doxycycline", "Test M. genitalium/TV; moxifloxacin"],["Testicular pain + discharge", "Epididymo-orchitis regimen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Epididymitis, reactive arthritis, DGI, stricture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Test of cure for gonorrhoea; retest 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Urethral discharge", [F.s("NAAT ± Gram stain"), F.a, F.d("Results now?"), F.b([["Yes", F.e("Treat by organism")], ["No", F.e("Syndromic: ceftriaxone + doxycycline")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as UTI", "Missed STI", "NAAT"],["No partner notification", "Reinfection", "Notify"],["No culture for GC", "Resistance unmonitored", "Culture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest NGU cause?", "Chlamydia trachomatis.")}
${qa("Intern/MO", "Syndromic regimen?", "Ceftriaxone + doxycycline.")}
${qa("Specialist", "Persistent NGU organism?", "Mycoplasma genitalium.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Management of symptomatic STIs (2021) (via search summary). <a href="https://www.who.int/publications/i/item/9789240024168" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">BASHH. NGU guideline (recalled). <a href="https://www.bashh.org/" target="_blank" rel="noopener">BASHH</a></li>
<li id="ref-3">BASHH. Gonorrhoea guideline (recalled). <a href="https://www.bashh.org/" target="_blank" rel="noopener">BASHH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Syndromic approach", "<span class='warn'>Search summary</span>", "WHO 2021"],["Regimens, criteria", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "urethcalc"]], "qc")}
` }
]
});
