/* Vaccine hesitancy: understanding and addressing it — NEW (batch N-223, 22 Dec 2026). Related: immunisation-schedule, adult-immunisation, measles-child, polio-afp, hpv-vaccination, outbreak-notifiable, adolescent-health, pertussis, covid-19, breaking-bad-news. Sources (search summaries): MacDonald NE &amp; SAGE Working Group. Vaccine hesitancy: definition, scope and determinants (Vaccine 2015; PubMed 25896383); WHO SAGE April 2013 session on vaccine acceptance; Local Government Association; PMC8209756 five Cs (COVID-19); PMC9046074 table; PMC8360613 influenza 3Cs South America; PMC5355208; arXiv 2208.01094: definition — delay in acceptance or refusal despite availability of services; 3Cs confidence (trust in effectiveness, safety, system), complacency (low perceived risk), convenience (availability, affordability, accessibility, literacy, appeal); context-, time- and vaccine-specific; determinants matrix (contextual, individual/group, vaccine-specific); later 4th/5th C extensions. WHO top-10 threats, presumptive communication, MI, system strategies recalled, marked. Calculator: vhcalc. */
registerPage({
id: "vaccine-hesitancy",
title: "Vaccine hesitancy: understanding and addressing it",
subtitle: "Vaccine hesitancy is a delay in acceptance or refusal of vaccines despite availability of vaccination services (WHO SAGE 2014). It is complex and context-specific, varying across time, place and vaccine. WHO listed it among the top 10 threats to global health (2019). Drivers, the SAGE \"3Cs\": Confidence: trust in the vaccine's safety and effectiveness, in the health system and in policymakers; Complacency: low perceived risk of disease; Convenience: availability, affordability, access, health literacy, appeal of services; Extended models add calculation and collective responsibility (5C). Misinformation spreads quickly on social media. Consequences: outbreaks of measles, pertussis and polio, and reduced herd immunity. Strategies at the individual level: A strong, presumptive recommendation from the clinician (\"Today your child is due for…\") is associated with higher uptake than participatory questions; Listen with empathy; motivational interviewing (open questions, affirmations, reflections, elicit-provide-elicit); Acknowledge concerns, correct myths with simple facts and stories, and avoid repeating the myth prominently; Keep the door open, never dismissing families, and document; System level: reminders and recall, reduced barriers (clinic hours, outreach, school programmes), community leaders and religious figures, consistent public communication, monitoring of misinformation, and transparent adverse event surveillance (AEFI) with compensation. Clinicians themselves are the most trusted source and should be vaccinated and well informed.",
age: "All ages (parents and adults)", specs: ["ph","paeds"],
keywords: ["vaccine hesitancy","vaccine refusal","anti-vaccine","3Cs confidence complacency convenience","SAGE vaccine hesitancy","presumptive communication","motivational interviewing vaccines","vaccine misinformation","immunisation uptake","AEFI","measles outbreak","herd immunity"],
related: ["immunisation-schedule","adult-immunisation","measles-child","polio-afp","hpv-vaccination","outbreak-notifiable","adolescent-health","pertussis","covid-19"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SAGE: hesitancy is delay or refusal despite available services, driven by confidence, complacency and convenience (3Cs); a strong presumptive recommendation plus empathic listening works best.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Confidence</h4><p>Trust.</p></div>
<div><h4>Complacency</h4><p>Low risk perceived.</p></div>
<div><h4>Convenience</h4><p>Access.</p></div>
<div><h4>Say</h4><p>"Today she's due…"</p></div>
<div><h4>Listen</h4><p>MI techniques.</p></div>
<div><h4>Never</h4><p>Dismiss families.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has very high childhood vaccine coverage built on trust in health workers — protect it by answering questions respectfully, countering social-media rumours, and reporting AEFIs transparently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hesitancy threatens hard-won immunisation gains ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Behavioural: risk perception, trust, social norms, access.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>3C vs 5C models.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Delay, selective refusal, requests for alternative schedules.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Access barriers vs attitudinal hesitancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Vaccination record review.</li><li>Ask about specific concerns.</li></ul>
` },

{ id: "staging", title: "Hesitancy tool", html: `
<p>Tick concerns: the tool suggests communication approaches.</p>
<div class="calc" data-calc="vhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Presumptive recommendation, MI.</li><li>Address specific C.${r(1)}</li><li>System-level reminders and access.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vaccines per national schedule (e.g. ${dr("mmr_vaccine")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnant women: flu, Tdap, RSV vaccines.</li><li>Health workers: role models.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parent refuses MMR citing autism", "Empathy, facts, keep door open"],["Family can't reach clinic", "Outreach — convenience"],["Community rumour after AEFI", "Transparent investigation and communication"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Outbreaks, preventable deaths.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Revisit at every contact; recall systems.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hesitant parent", [F.s("Presumptive recommendation"), F.a, F.d("Concerns raised?"), F.b([["Yes", F.e("Listen, MI, tailored facts")], ["No", F.e("Vaccinate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Lecturing", "Entrenches views", "Listen"],["Dismissing from practice", "Loses trust", "Keep engaged"],["Repeating myths prominently", "Reinforces them", "Lead with facts"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "3Cs?", "Confidence, complacency, convenience.")}
${qa("Intern/MO", "Most effective opening?", "Presumptive recommendation.")}
${qa("Specialist", "System-level fix for convenience?", "Outreach, flexible hours, reminders.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MacDonald NE. Vaccine hesitancy: definition, scope and determinants (PubMed 25896383) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25896383/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">COVID-19 vaccine hesitancy: the five Cs (PMC8209756) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8209756/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">WHO SAGE. Vaccine acceptance session (2013) (via search summary). <a href="https://terrance.who.int/mediacentre/data/sage/SAGE_Docs_Ppt_Apr2013/7_session_vaccine_hesitancy/Apr2013_session7_vaccine_acceptance.pdf" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, 3Cs, determinants", "<span class='warn'>Search summary</span>", "SAGE"],["Communication strategies, system measures", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vhcalc"]], "qc")}
` }
]
});
