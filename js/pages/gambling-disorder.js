/* Gambling disorder. NEW disease (batch N-87, 9 Dec 2026). Related: substance-use-adult, depression-adult.
   Sources read: Bhutan STG 2024 (no section). Prezzavento et al. Am J Addict 2026 (PMC13712548; DSM-5 gambling disorder — persistent
   problematic gambling with ≥ 4 of 9 criteria in 12 months; the only non-substance addictive disorder in DSM-5). Bissig & Mutschler,
   Front Pharmacol 2026 (PMC13176223; prevalence 0.42–1.3% in US/Europe; about one-third have suicidal thoughts, 13.2% attempted
   suicide; CBT important and effective; no approved medicine; opioid antagonists (naltrexone, nalmefene), fluvoxamine and others
   studied). NHS, Help for problems with gambling (2023: 9-question Problem Gambling Severity Index — score 8 or more suggests
   gambling causing harm; Gamblers Anonymous, NHS gambling clinics, self-exclusion, blocking software). Ballerio et al. 2026
   (PMC13510928; more somatic comorbidity — cardiovascular disease 18% vs 12%, obesity, diabetes). Dopamine agonists: see Parkinson page. */
registerPage({
id: "gambling-disorder",
title: "Gambling Disorder",
subtitle: "Gambling that a person cannot control, which keeps going despite losing money, relationships and work. It behaves like an addiction — chasing losses, lying, needing bigger bets — and carries a high risk of debt, depression and suicide. It can be screened with nine simple questions, and talking therapy (CBT), self-exclusion, money controls and peer support groups help most people.",
age: "Adolescents and adults", specs: ["psych"],
keywords: ["gambling disorder", "problem gambling", "pathological gambling", "compulsive gambling", "gambling addiction", "betting addiction", "online gambling", "lottery addiction", "PGSI", "Problem Gambling Severity Index", "behavioural addiction", "Gamblers Anonymous"],
related: ["substance-use-adult", "alcohol-adult", "depression-adult", "parkinsons-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Gambling disorder = ≥ 4 of the 9 DSM-5 criteria within 12 months; it is the only non-substance addiction in DSM-5 (Prezzavento 2026).${r(1)} About one in three have suicidal thoughts — always ask (Bissig 2026).${r(2)} CBT is the main effective treatment; no medicine is approved (Bissig 2026).</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 4 of 9 criteria in 12 months.</p></div>
<div><h4>Screen</h4><p>PGSI — score ≥ 8 = harm (NHS).</p></div>
<div><h4>Suicide</h4><p>⅓ ideation; 13% attempts (Bissig).</p></div>
<div><h4>Treat</h4><p>CBT (Bissig 2026).</p></div>
<div><h4>Support</h4><p>Gamblers Anonymous, self-exclusion (NHS).</p></div>
<div><h4>Drugs</h4><p>None approved; naltrexone studied.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Gambling (including online betting and lotteries) may present as debt, family conflict, depression or a suicide attempt. Counsellors and psychiatrists at referral hospitals can provide CBT-style support; Ask about suicide and refer urgently if there is risk.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Definition", "≥ 4 of 9 DSM-5 criteria in 12 months (Prezzavento 2026)"],
["Prevalence", "0.42–1.3% in US/Europe (Bissig 2026)"],
["Suicidality", "~⅓ ideation; 13.2% attempts (Bissig 2026)"],
["Physical health", "More cardiovascular disease, obesity, diabetes (Ballerio 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Gambling disorder", [F.s("Reward from betting"), F.a, F.e("Tolerance, chasing losses"), F.a, F.e("Debt, lies, conflict"), F.a, F.e("Depression, suicide risk")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source", "This guide"], [
["Medicines", "None approved; opioid antagonists studied (Bissig 2026)", "Specialist only"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Typical DSM-5 behaviours (summarised)", "Note"], [
["Needs bigger bets for the same excitement", "Tolerance"],
["Restless when cutting down; repeated failed attempts", "Loss of control"],
["Preoccupied; gambles when distressed", ""],
["Chases losses; lies to hide gambling", ""],
["Risks relationships/job; relies on others for money", "Harm"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bipolar mania", "Gambling only during manic episodes"],
["Dopamine agonist side effect", "Parkinson disease treatment (see Parkinson page)"],
["Social gambling", "Controlled, no harm"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Assessment", "Note"], [
["Problem Gambling Severity Index (9 questions)", "Score ≥ 8 = harm (NHS)"],
["Suicide risk assessment", "Always (Bissig 2026)"],
["Screen for depression, alcohol/drug use", "Comorbidity"],
["Medication review", "Dopamine agonists"]])}
` },

{ id: "staging", title: "PGSI screen", html: `
<p>Score the 9 PGSI questions for the past 12 months (never 0, sometimes 1, most of the time 2, almost always 3); the tool gives the band (NHS).</p>
<div class="calc" data-calc="gamblescreen"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>CBT</b> — important and effective (Bissig 2026).${r(2)}</li>
<li>Practical: self-exclusion, blocking software, hand money control to a trusted person, debt advice (NHS).${r(3)}</li>
<li>Peer support: Gamblers Anonymous; family support (NHS).</li>
<li>Treat depression, alcohol use; manage suicide risk.</li>
<li>Medicines: none approved; naltrexone, nalmefene, fluvoxamine studied — specialist only (Bissig 2026).</li>
<li>Parkinson patients: review dopamine agonists.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Naltrexone, nalmefene", "Studied (Bissig 2026)", "Not approved; specialist"],
["Antidepressants", "Comorbid depression", "Per depression guidance"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Online betting, gaming-linked gambling"],
["Parkinson disease on dopamine agonists", "Review medicines (see Parkinson page)"],
["Families", "Financial and emotional harm; offer support"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man with large debts after online betting, says 'no point living'", "Suicide risk assessment, urgent psychiatric referral"],
["Parkinson patient suddenly betting heavily", "Review dopamine agonist"],
["Wife asks for help for husband's gambling", "Family support, encourage him to attend"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Suicide attempts (13.2%)", "Bissig 2026"],
["Debt, family breakdown, crime", "—"],
["Cardiovascular disease, obesity, diabetes", "Ballerio 2026"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular review; repeat PGSI; relapse is common — plan for lapses.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Electronic gaming machines", src: "images/slot-machines.jpg", mod: "Photograph", ctx: "Gambling environment", loc: "Casino floor", find: "Brightly lit slot machines with seats in front of them", interp: "Fast, repeated-bet machines (and their online equivalents) are designed for continuous play; self-exclusion and blocking tools reduce access (NHS)", by: "Lchung9779", page: "https://commons.wikimedia.org/wiki/File:Slot_Machines_at_the_Rio_Casino_in_Las_Vegas_1.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Concern about gambling", [F.e("PGSI + suicide question"), F.a, F.d("Suicide risk?"), F.a, F.b([["Yes", F.e("Urgent psychiatric care")], ["No", F.e("CBT, self-exclusion, money control, support group")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking about suicide", "High risk group", "Always ask"],
["Treating it as a moral failing", "Shame, drop-out", "Treat as addiction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "DSM-5 threshold?", "≥ 4 of 9 criteria in 12 months (Prezzavento 2026).")}
${qa("Intern/MO", "PGSI score suggesting harm?", "8 or more (NHS).")}
${qa("Specialist", "Approved drug?", "None; naltrexone and others studied (Bissig 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Prezzavento C, et al. Gambling disorder. Am J Addict 2026. PMC13712548. <a href="https://europepmc.org/article/PMC/PMC13712548" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-2">Bissig M, Mutschler J. Pharmacological and psychological treatment of gambling disorder. Front Pharmacol 2026. PMC13176223. <a href="https://europepmc.org/article/PMC/PMC13176223" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">NHS. Help for problems with gambling. 2023. <a href="https://www.nhs.uk/live-well/addiction-support/gambling-addiction/" target="_blank" rel="noopener">nhs.uk</a></li>
<li id="ref-4">Ballerio M, et al. Somatic comorbidity in gambling disorder. 2026. PMC13510928. <a href="https://europepmc.org/article/PMC/PMC13510928" target="_blank" rel="noopener">europepmc.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Europe PMC reviews, NHS", "<span class='pass'>Read directly</span>", "2023–26"],
["DSM-5 criteria", "<span class='pass'>Summarised</span>", "Not reproduced verbatim"],
["Calculator", "<span class='pass'>Tested</span>", "gamblescreen"]], "qc")}` }
]
});
