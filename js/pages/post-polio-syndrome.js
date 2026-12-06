/* Post-polio syndrome (PPS) — new progressive weakness, fatigability, atrophy, pain ≥ 15 years after paralytic poliomyelitis with
   recovery and stability; March of Dimes criteria; generalised fatigue (sleep disorders, RLS, OSA, weight, respiratory); bulbar/
   respiratory involvement; multidisciplinary rehabilitation, paced interval training, orthoses; no drug clearly effective (prednisone,
   amantadine, modafinil negative; pyridostigmine conflicting; lamotrigine small RCT; IVIg variable); anaesthetic risk.
   NEW page (batch N-81, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Li Hi Shing S, Chipika RH, Finegan E, Murray D, Hardiman O, Bede P. Post-polio syndrome: more than just a lower motor neuron
     disease. Front Neurol 2019;10:773 (PMC6646725): new deficits after stability, typically ≥ 15 years; 20–85% of polio survivors
     depending on criteria; new weakness, atrophy, fatigability, myalgia, arthralgia, dysphagia, generalised fatigue, cold
     intolerance, dysarthria, respiratory compromise, fasciculations; March of Dimes criteria — prior paralytic polio with motor
     neuron loss, partial/complete recovery then ≥ 15 y stability, gradual new weakness/fatigability ± fatigue/atrophy/pain (may
     follow trauma, surgery, inactivity), ≥ 1 year, alternatives excluded; clinical diagnosis with EMG support, exclude mimics;
     fatigue multifactorial — motor unit, weight gain, respiratory, polypharmacy, poor sleep; RLS, sleep-disordered breathing, OSA,
     daytime somnolence, PLMS; polysomnography, PFTs, MIP/MEP, SNIP, ABG; multidisciplinary team (physio, OT, SLT, respiratory,
     podiatry, psychology, dietitian, pain, orthotist); interval training alternating activity and rest; water exercise for
     arthralgia; RCTs — high-dose prednisone, amantadine, modafinil not better than placebo; pyridostigmine conflicting; lamotrigine
     small RCT benefit; IVIg variable, possible responders < 65 y, severe pain, fatigue, leg paresis; anaesthetic sensitivity —
     prolonged weakness, somnolence, respiratory arrest reported; inform anaesthetist.
   - Merck Manual Professional — Poliomyelitis (Messacar K; Sep 2024, updated Apr 2025): postpoliomyelitis syndrome years or decades
     after paralytic polio — muscle fatigue, decreased endurance, often weakness, fasciculations, atrophy. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "post-polio-syndrome",
title: "Post-polio syndrome",
subtitle: "A middle-aged polio survivor, stable for decades, now tiring fast with new weakness, pain and poor sleep — it is post-polio syndrome until proved otherwise; pace activity, treat sleep and breathing, and warn the anaesthetist",
age: "Adults ≥ 15 years after paralytic polio", specs: ["neuro", "rehab", "medicine"],
keywords: ["post-polio syndrome", "postpolio syndrome", "PPS", "postpoliomyelitis syndrome", "late effects of polio", "polio survivor weakness", "new weakness after polio", "March of Dimes criteria", "Halstead criteria", "polio fatigue"],
related: ["polio-afp", "mnd-adult", "osa-adult", "restless-legs", "osteoporosis-adult", "me-cfs", "neuropathy-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>When</h4><p>New weakness/fatigability ≥ 15 years after polio recovery ${r(1)}.</p></div>
<div><h4>How many</h4><p>20–85% of survivors, by criteria ${r(1)}.</p></div>
<div><h4>Check</h4><p>Sleep (OSA, RLS), breathing, swallow ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Rehab with paced intervals; no drug clearly works ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older Bhutanese adults may have had polio before eradication — ask about childhood paralysis or a thin limb ${P("polio-afp", "Polio")} ${LB.exp("LOCAL")} ${LB.loc()}. Physiotherapy and orthoses are the mainstays and available at JDWNRH and regional hospitals ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["March of Dimes criterion", "Detail"], [
["1", "Prior paralytic polio with motor neuron loss " + r(1)],
["2", "Recovery then ≥ 15 years stability " + r(1)],
["3", "Gradual new weakness/fatigability ± fatigue, atrophy, pain " + r(1)],
["4", "Persisting ≥ 1 year " + r(1)],
["5", "Other causes excluded " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Enlarged surviving motor units fail over time; muscle fibre adaptation; possible inflammation; central involvement may explain fatigue ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["IVIg", "Variable; possible responders < 65 y, severe pain, leg paresis " + r(1)],
["Pyridostigmine", "Conflicting evidence " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>New weakness, atrophy, fasciculations, fatigability ${r(1)} ${r(2)}.</li>
<li>Muscle and joint pain; cold intolerance ${r(1)}.</li>
<li>Dysphagia, dysarthria, respiratory weakness ${r(1)}.</li>
<li>Generalised fatigue, poor sleep ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["MND/ALS", "UMN signs, rapid " + P("mnd-adult", "MND")],
["Radiculopathy/entrapment", "Dermatomal, nerve territory " + r(1)],
["OSA/RLS", P("osa-adult", "OSA") + " " + P("restless-legs", "RLS")],
["Thyroid, anaemia, depression", "Labs " + LB.exp("LABS")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>EMG to support; exclude mimics ${r(1)}.</li>
<li>Polysomnography, PFTs, MIP/MEP, SNIP, ABG ${r(1)}.</li>
<li>Swallow assessment if dysphagia ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "PPS criteria and care check", html: `<div class="calc" data-calc="ppscheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Multidisciplinary rehab: physio, OT, SLT, orthotics, psychology, dietitian ${r(1)}.</li>
<li>Interval training alternating activity and rest; water exercise for joint pain ${r(1)}.</li>
<li>Treat OSA, RLS, weight, respiratory failure ${r(1)}.</li>
<li>Drugs: prednisone, amantadine, modafinil ineffective; lamotrigine small RCT benefit ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Evidence"], [
[dr("ivig"), "Variable " + r(1)],
["Lamotrigine", "Small RCT — pain/fatigue " + r(1)],
["Modafinil, amantadine, prednisone", "Not better than placebo " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Surgery:</b> anaesthetic sensitivity — prolonged weakness, respiratory arrest reported ${r(1)}.</li>
<li><b>Bulbar survivors:</b> swallow and breathing review ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Polio survivor, more falls", "PPS vs mimics; orthoses " + r(1)],
["Booked for surgery", "Tell anaesthetist; expect slow recovery " + r(1)],
["Morning headache, sleepy", "Sleep study, PFT " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Respiratory failure, aspiration, falls ${r(1)} ${LB.exp("FALL")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Periodic strength, fatigue, respiratory review ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Polio survivor with new weakness/fatigue", [F.s("Check criteria"), F.a, F.d("Mimics excluded?"), F.a, F.b([["Yes", F.s("PPS: MDT rehab")], ["No", F.s("Investigate")]]), F.a, F.e("Sleep, breathing, swallow")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Overtraining", "Worse fatigue", "Paced intervals " + r(1)],
["Ignoring sleep", "Fatigue persists", "PSG " + r(1)],
["Routine anaesthesia", "Respiratory arrest", "Warn anaesthetist " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Minimum stable interval?", "Usually ≥ 15 years.")}
${qa("Intern/MO", "Symptom duration?", "≥ 1 year.")}
${qa("Registrar", "Ineffective drugs?", "Prednisone, amantadine, modafinil.")}
${qa("Specialist", "Peri-operative risk?", "Prolonged weakness, respiratory arrest.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Li Hi Shing S, Chipika RH, Finegan E, Murray D, Hardiman O, Bede P. Post-polio syndrome: more than just a lower motor neuron disease. Front Neurol 2019;10:773. <a href="https://europepmc.org/article/PMC/PMC6646725" target="_blank" rel="noopener">Europe PMC</a></li>
<li id="ref-2">Merck Manual Professional. Poliomyelitis. Messacar K. Sep 2024 (updated Apr 2025). <a href="https://www.merckmanuals.com/professional/infectious-diseases/enteroviruses/poliomyelitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Li Hi Shing 2019", "<span class='pass'>Read</span>", "Criteria, management, trials"],
["Merck polio", "<span class='pass'>Read</span>", "PPS paragraph"],
["Local history, labs, falls", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
