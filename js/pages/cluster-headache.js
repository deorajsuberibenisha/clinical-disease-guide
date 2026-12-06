/* Cluster headache — excruciating unilateral orbitotemporal attacks 30–60 min, same time daily, often from sleep, with ipsilateral
   autonomic features and restlessness; men 20–40; episodic bouts 1–3 months; alcohol triggers in bout; abort with 100% oxygen,
   parenteral/nasal triptan, DHE; bridge with prednisone or greater occipital nerve block; prevent with verapamil, lithium,
   topiramate, valproate; galcanezumab works in episodic, failed in chronic.
   NEW page (batch N-82, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Cluster headache (Silberstein SD; Feb 2025, updated Apr 2025): mainly men, onset 20–40 y, prevalence
     0.1% (US); episodic — ≥ 1 attack/day for 1–3 months then remission months–years; some without remission; hypothalamic
     periodicity; alcohol triggers during bouts only; same time daily, wakes from sleep; always unilateral, same side, orbitotemporal,
     peaks in minutes, subsides 30–60 min; agitated, pacing (vs migraine lying still); ipsilateral congestion, rhinorrhoea,
     lacrimation, flushing, Horner; clinical diagnosis after excluding intracranial abnormality; TACs — SUNCT/SUNA 5–250 s up to
     200/day; chronic paroxysmal hemicrania > 5/day ~30 min; hemicrania continua; CPH and HC respond to indomethacin; acute —
     parenteral triptan, DHE, intranasal zolmitriptan, 100% oxygen by non-rebreather; nVNS for episodic; all need prevention;
     prednisone (eg 60 mg daily) or greater occipital nerve block for prompt temporary prevention while starting verapamil,
     lithium, topiramate, divalproex; galcanezumab when others fail (episodic); supraorbital stimulation, nVNS.
   - Dodick DW, Goadsby PJ, Lucas C, et al. Phase 3 randomized, placebo-controlled study of galcanezumab in patients with chronic
     cluster headache. Cephalalgia 2020;40(9):935–948 (PMC7787002): chronic CH = bouts ≥ 1 year without remission or remission < 3
     months, up to 20% of patients; galcanezumab 300 mg — primary and key secondary endpoints not met in chronic CH, in contrast to
     positive episodic CH trial; CGRP rises in attacks, normalises after oxygen/sumatriptan. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cluster-headache",
title: "Cluster headache",
subtitle: "A man woken at the same hour every night by stabbing pain behind one eye, with a red watering eye and blocked nostril, pacing the room for 45 minutes — give 100% oxygen or a triptan injection, and start prevention the same day",
age: "Men 20–40 y mostly", specs: ["neuro", "emerg", "medicine"],
keywords: ["cluster headache", "trigeminal autonomic cephalalgia", "TAC", "suicide headache", "alarm clock headache", "periorbital headache", "oxygen headache", "sumatriptan injection", "verapamil cluster", "greater occipital nerve block", "episodic cluster", "chronic cluster", "paroxysmal hemicrania", "SUNCT", "hemicrania continua"],
related: ["headache-adult", "trigeminal-neuralgia", "sah-adult", "rcvs", "idiopathic-intracranial-hypertension", "pmr-gca-adult", "glaucoma"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Apr 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Attack</h4><p>Unilateral orbitotemporal, 30–60 min, same time daily, restless ${r(1)}.</p></div>
<div><h4>Autonomic</h4><p>Same-side tearing, red eye, rhinorrhoea, ptosis ${r(1)}.</p></div>
<div><h4>Abort</h4><p>100% oxygen; injected/nasal triptan ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Prednisone/GON block bridge + verapamil ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Oxygen by non-rebreather mask is available in every hospital emergency room — it is cheap and safe first-line abortive treatment ${r(1)} ${LB.loc()}. Advise no alcohol during a bout ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Prevalence", "0.1%; mainly men 20–40 " + r(1)],
["Episodic", "Daily attacks 1–3 months, then remission " + r(1)],
["Chronic", "≥ 1 year without remission (or < 3 months); up to 20% " + r(2)],
["Trigger", "Alcohol during bouts only " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Hypothalamic clock dysfunction with trigeminal–autonomic reflex activation; CGRP rises during attacks and normalises after oxygen or sumatriptan ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Galcanezumab", "Effective episodic; failed in chronic RCT " + r(2)],
["Verapamil dose/ECG", LB.exp("VERA")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Excruciating, always same side, peaks in minutes ${r(1)}.</li>
<li>Often wakes from sleep at a fixed time ${r(1)}.</li>
<li>Agitation, pacing, head-banging ${r(1)}.</li>
<li>Ipsilateral tearing, congestion, flushing, Horner ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Paroxysmal hemicrania", "> 5/day, ~30 min; indomethacin-responsive " + r(1)],
["SUNCT/SUNA", "5–250 s, up to 200/day " + r(1)],
["Migraine", "Lies still, longer " + P("headache-adult", "Headache")],
["Trigeminal neuralgia", "Seconds, triggered " + P("trigeminal-neuralgia", "TN")],
["Acute angle-closure, GCA", "Eye pressure; age > 50 " + P("pmr-gca-adult", "GCA")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Clinical diagnosis ${r(1)}.</li>
<li>MRI brain to exclude intracranial lesion (pituitary, structural) ${r(1)} ${LB.exp("MRI")}.</li>
</ul>
` },

{ id: "staging", title: "Cluster headache check and plan", html: `<div class="calc" data-calc="clustplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Abort: 100% oxygen via non-rebreather ${r(1)} (12–15 L/min ${LB.exp("O2")}).</li>
<li>Abort: sumatriptan injection, intranasal zolmitriptan, DHE ${r(1)}.</li>
<li>Bridge: ${dr("prednisolone")} (prednisone ~60 mg daily) or greater occipital nerve block ${r(1)}.</li>
<li>Prevent: verapamil (first choice), lithium, topiramate, ${dr("valproate")} ${r(1)} ${LB.exp("VERA")}.</li>
<li>Refractory episodic: galcanezumab; nVNS ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Role"], [
["Oxygen 100%", "Abortive " + r(1)],
["Sumatriptan s/c", "Abortive " + r(1)],
[dr("prednisolone"), "Short bridge " + r(1)],
["Verapamil", "Prevention " + r(1)],
[dr("valproate"), "Prevention " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Chronic CH:</b> galcanezumab did not work ${r(2)}.</li>
<li><b>Women:</b> less common; often misdiagnosed ${LB.exp("SEX")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["ED at 2 am, pacing, eye watering", "Oxygen 100% " + r(1)],
["Bout started yesterday", "Prednisone bridge + verapamil " + r(1)],
["Many short attacks/day", "Paroxysmal hemicrania — indomethacin trial " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Severe disability during bouts; depression ${LB.exp("MOOD")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Taper prevention after bout ends ${LB.exp("TAPER")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unilateral orbital attacks + autonomic signs", [F.s("Exclude secondary cause"), F.a, F.d("Attack 15–180 min, restless?"), F.a, F.b([["Yes", F.s("Cluster: O₂/triptan")], ["Short/frequent", F.s("TAC — indomethacin")]]), F.a, F.e("Bridge + prevention")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Oral triptan for attack", "Too slow", "Injection/oxygen " + r(1)],
["No prevention", "Daily suffering", "Start same day " + r(1)],
["Alcohol in bout", "Triggers", "Advise " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Behaviour vs migraine?", "Restless/pacing.")}
${qa("Intern/MO", "Fastest safe abortive?", "100% oxygen by non-rebreather.")}
${qa("Registrar", "Preventive first line?", "Verapamil.")}
${qa("Specialist", "Indomethacin-responsive TACs?", "Paroxysmal hemicrania, hemicrania continua.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cluster headache. Silberstein SD. Feb 2025 (updated Apr 2025). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/headache/cluster-headache" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Dodick DW, Goadsby PJ, Lucas C, et al. Phase 3 randomized, placebo-controlled study of galcanezumab in patients with chronic cluster headache: results from 3-month double-blind treatment. Cephalalgia 2020;40(9):935–948. <a href="https://europepmc.org/article/PMC/PMC7787002" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck cluster", "<span class='pass'>Read</span>", "Apr 2025"],
["Dodick 2020", "<span class='pass'>Read</span>", "Chronic CH galcanezumab"],
["O₂ flow, verapamil dose/ECG, taper", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
