/* Genital herpes (anogenital HSV infection) — NEW (batch N-204, 22 Dec 2026). Related: sti-adult, syphilis, hiv-adult, hiv-pregnancy, balanitis, vulvovaginal-candidiasis, anogenital-warts, viral-encephalitis, neosepsis-child, bph-adult. Sources (search summaries): Clarke E, et al. 2024 joint BASHH/RCOG guideline on management of genital HSV in pregnancy and the neonate (bashh.org; Southampton eprints): replaces 2014; suppressive therapy from 32 weeks for all requiring it, from 22 weeks if high risk; valaciclovir added as alternative for treatment/suppression. Frimley ICB genital herpes in pregnancy (July 2024): aciclovir 400 mg TDS 5 days (10 days if HIV positive). West of Scotland/NHS D&amp;G pregnancy summaries: caesarean recommended for first-episode in third trimester, particularly within 6 weeks of delivery (older summaries; 36-week suppression superseded). 2024 European guideline for genital herpes (Tor Vergata repository); NHS Scotland 958 ano-genital herpes v4; PMC11934026; BASHH patient leaflet. HSV-1 rising, PCR diagnosis, episodic regimens (800 mg TDS 2 days), suppression 400 mg BD for ≥ 6 recurrences/year, retention, asymptomatic shedding, condoms, partner disclosure recalled, marked. Calculator: hsvcalc. */
registerPage({
id: "genital-herpes",
title: "Genital herpes (anogenital HSV infection)",
subtitle: "Genital herpes is caused by herpes simplex virus type 2 or, increasingly, type 1. It is one of the commonest sexually transmitted infections and is often transmitted by people without recognised symptoms. A first episode causes painful vesicles and ulcers, dysuria (sometimes retention), tender inguinal nodes and systemic symptoms. Recurrences are milder and commoner with HSV-2. Confirm by PCR of a lesion swab, and offer a full STI screen including HIV and syphilis. First episode: oral aciclovir 400 mg three times daily for 5 days (longer if new lesions, or in HIV), plus saline bathing, analgesia and topical lidocaine. Recurrences: episodic short courses (e.g. aciclovir 800 mg three times daily for 2 days) or, if frequent (≥ 6 per year) or distressing, daily suppressive therapy (aciclovir 400 mg twice daily) reviewed after a year. Pregnancy (BASHH/RCOG 2024): treat a first episode, and give suppressive aciclovir or valaciclovir from 32 weeks (22 weeks if high risk). Offer caesarean if a first episode occurs in the third trimester, especially within 6 weeks of delivery, because neonatal herpes is devastating.",
age: "Adolescents and adults; pregnancy", specs: ["id","derm","obg"],
keywords: ["genital herpes","herpes simplex virus genital","HSV-2","HSV-1 genital","genital ulcer","aciclovir","valaciclovir","suppressive therapy herpes","herpes in pregnancy","neonatal herpes","first episode genital herpes","recurrent genital herpes"],
related: ["sti-adult","hiv-adult","hiv-pregnancy","balanitis","vulvovaginal-candidiasis","anogenital-warts","viral-encephalitis","neosepsis-child","bph-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">First episode: aciclovir 400 mg TDS 5 days (10 days in HIV);${r(3)} pregnancy suppression now from 32 weeks (22 weeks if high risk), valaciclovir an alternative;${r(1)} first episode in third trimester → caesarean recommended.${r(4)}</p>
<div class="glance">
<div><h4>Virus</h4><p>HSV-2 / HSV-1.</p></div>
<div><h4>Test</h4><p>Swab PCR.</p></div>
<div><h4>First</h4><p>Aciclovir 5 d.</p></div>
<div><h4>Frequent</h4><p>Suppression.</p></div>
<div><h4>Pregnancy</h4><p>From 32 wk.</p></div>
<div><h4>Screen</h4><p>HIV, syphilis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Aciclovir is on the essential medicines list; genital ulcer disease is often treated syndromically — always test for syphilis and HIV, and treat for syphilis if testing is unavailable and ulcers are painless ${LB.loc()}. Pregnant women with genital lesions near term should be referred for delivery planning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>HSV-2 seroprevalence is high worldwide; most infected people are unaware ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal infection, latency in sacral dorsal root ganglia, reactivation with symptomatic or asymptomatic shedding.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of pregnancy suppression (32 vs 36 weeks);${r(1,4)} episodic regimens.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Prodrome (tingling), painful vesicles → ulcers, dysuria, inguinal lymphadenopathy, fever, headache (aseptic meningitis), urinary retention.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Syphilis, chancroid, LGV, Behçet, fixed drug eruption, trauma, candidal fissures.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HSV PCR (with typing) from lesion base.</li><li>STI screen: HIV, syphilis, chlamydia, gonorrhoea.</li><li>Type-specific serology in pregnancy (selected).</li></ul>
` },

{ id: "staging", title: "HSV tool", html: `
<p>Enter details: the tool suggests treatment.</p>
<div class="calc" data-calc="hsvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>First episode: aciclovir 400 mg TDS 5 days (extend if new lesions; 10 days in HIV).${r(3)}</li><li>Saline bathing, analgesia, topical lidocaine; catheter (suprapubic) for retention.</li><li>Recurrences: episodic (aciclovir 800 mg TDS 2 days) or suppressive (400 mg BD), review at 12 months.</li><li>Pregnancy: suppression from 32 weeks (22 if high risk);${r(1)} caesarean for third-trimester first episode.${r(4)}</li><li>Counselling: disclosure, condoms, abstain during lesions.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aciclovir")}; ${dr("paracetamol")}; ${dr("lignocaine_gel")}; valaciclovir (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: longer, higher-dose treatment; resistance possible.</li><li>Neonates: IV aciclovir for suspected neonatal HSV.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["First episode at 35 weeks", "Aciclovir, plan caesarean"],["8 recurrences/year", "Suppressive therapy"],["Painless ulcer", "Test/treat syphilis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Urinary retention, aseptic meningitis, proctitis, disseminated infection (immunosuppressed), neonatal herpes, psychological distress, increased HIV acquisition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review suppression yearly; partner notification is not mandatory but discuss.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Genital ulcers", [F.s("PCR swab, STI screen"), F.a, F.d("Episode type?"), F.b([["First", F.e("Aciclovir 5 days")], ["Recurrent", F.e("Episodic or suppressive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing syphilis", "Missed syphilis", "Full STI screen"],["Waiting for PCR before treatment", "Prolonged symptoms", "Treat empirically"],["Missing retention", "Bladder injury", "Ask, scan bladder"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic test?", "HSV PCR from lesion swab.")}
${qa("Intern/MO", "First-episode regimen?", "Aciclovir 400 mg TDS 5 days.")}
${qa("Specialist", "Pregnancy suppression start (2024)?", "32 weeks (22 if high risk).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BASHH/RCOG. Genital HSV in pregnancy and the neonate (2024) (via search summary). <a href="https://bashh.org/_userfiles/pages/files/clarkeetal2024jointbritishassociationforsexualhealthandhivandroyalcollegeofobstetriciansand.pdf" target="_blank" rel="noopener">BASHH</a></li>
<li id="ref-2">2024 European guideline for genital herpes (via search summary). <a href="https://art.torvergata.it/bitstream/2108/395987/2/2024%20European%20guidelines%20for%20the%20management%20of%20genital%20herpes.pdf" target="_blank" rel="noopener">IUSTI</a></li>
<li id="ref-3">Frimley ICB. Genital herpes in pregnancy (via search summary). <a href="https://fhac-archive.frimley.icb.nhs.uk/media/6104/genitalplusherpesplusinpluspregnancy.pdf" target="_blank" rel="noopener">Frimley</a></li>
<li id="ref-4">West of Scotland. Herpes simplex in pregnancy (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/shared-content/west-of-scotland-sexual-health-clinical-guidelines/pregnancy-related/pregnancy-stis-and-group-b-gbs-streptococcal-colonisation/herpes-simplex/" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pregnancy suppression, valaciclovir, first-episode dose, caesarean", "<span class='warn'>Search summary</span>", "BASHH/RCOG 2024"],["Episodic/suppressive doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hsvcalc"]], "qc")}
` }
]
});
