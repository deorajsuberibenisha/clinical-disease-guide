/* Myotonic dystrophy (DM1 Steinert, DM2) and myotonia congenita — grip myotonia, ptosis, distal weakness, cataract, cardiac conduction
   disease, respiratory weakness, anaesthetic risk; congenital DM1 floppy infant; surveillance ECG/FVC/eye/glucose/TSH; mexiletine
   (not with cardiac involvement).
   NEW page (batch N-78, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Myotonic Dystrophy (Rubin M; Jan 2024): AD, among commonest adult-onset dystrophies, ~10/100,000;
     DM1 CTG repeat DMPK chr 19, DM2 CCTG CNBP chr 3 (milder); DM1 also involuntary muscle (GI, uterus); onset adolescence/early adult —
     myotonia, distal limb + facial weakness (ptosis), footdrop, cardiomyopathy, intellectual disability, cataract, endocrine, small
     testes, frontal balding; dysphagia, constipation, labour problems; congenital DM1 from (mostly) mother — floppy, feeding/respiratory
     failure, up to 40% die, up to 60% of survivors intellectual disability; DNA diagnosis; mexiletine first-line for limiting
     myotonia (lamotrigine, carbamazepine, phenytoin alternatives), contraindicated with 2nd/3rd-degree AV block, cardiology before;
     weakness untreatable — AFO braces; death mostly respiratory/cardiac, mean age 55.
   - Merck Manual Professional — Myotonia Congenita (Rubin M; Jan 2024): CLCN1; Thomsen AD infancy–3 y, Becker AR 4–12 y more severe;
     stiffness after rest, muscle hypertrophy ("athletic"), Becker transient weakness; EMG, genetics; mexiletine most evidence.
   - Ashizawa T, Gagnon C, Groh WJ, Gutmann L, Johnson NE, Meola G, et al. Consensus-based care recommendations for adults with
     myotonic dystrophy type 1. Neurol Clin Pract 2018;8(6):507–520 (PMC6294540): anaesthesia/opioid adverse events even in mild
     DM1, most in post-anaesthesia period; FVC baseline and serially; refer pulmonology if peak cough flow ≤ 270 L/min, MIP < 60 cmH2O,
     FVC < 50% predicted, recurrent infections, snoring; oxygen only with NIV; ECG conduction signs — rate < 50, PR > 200 ms,
     QRS > 100 ms, fascicular block, Q waves, AF/flutter, ventricular arrhythmia; refer if symptoms, abnormal annual/biennial ECG, or
     > 40 y without cardiac evaluation; syncope/palpitations investigate; pregnancy — miscarriage, preterm, 3rd-trimester respiratory
     failure, failed labour; mexiletine contraindicated with cardiac involvement; cataract in most — annual slit lamp; Epworth for
     sleepiness, modafinil; HbA1c/fasting glucose annually; TSH baseline and ≥ every 3 years; LFT raised typically; cancer screening
     (breast, testis, cervix, colon; brain, uterus, ovary). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "myotonic-dystrophy",
title: "Myotonic dystrophy and myotonia congenita",
subtitle: "A handshake that will not let go, drooping eyelids, early cataract and a slow pulse — the heart and the anaesthetic are what kill, so check the ECG and warn the anaesthetist",
age: "Adolescents and adults; congenital form in newborns", specs: ["neuro", "medicine", "cardio", "paeds", "neo"],
keywords: ["myotonic dystrophy", "DM1", "DM2", "Steinert disease", "myotonia", "grip myotonia", "CTG repeat", "DMPK", "congenital myotonic dystrophy", "floppy infant myotonic", "myotonia congenita", "Thomsen disease", "Becker myotonia", "mexiletine", "heart block muscular dystrophy", "cataract young", "anaesthesia myotonic"],
related: ["neuromuscular-child", "periodic-paralysis", "arrhythmia-adult", "cardiomyopathy-adult", "cataract", "osa-adult", "dm-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jan 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Look</h4><p>Grip myotonia, ptosis, facial/distal weakness, frontal balding ${r(1)}.</p></div>
<div><h4>Heart</h4><p>ECG yearly; PR &gt; 200 ms, QRS &gt; 100 ms, rate &lt; 50 → cardiology ${r(3)}.</p></div>
<div><h4>Anaesthesia</h4><p>Sedatives/opioids dangerous even in mild cases ${r(3)}.</p></div>
<div><h4>Surveillance</h4><p>FVC, slit lamp, HbA1c, TSH ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Genetic confirmation requires sending DNA to India ${LB.loc()}. An ECG and FVC can be done in any hospital — make them annual ${r(3)}. Write "myotonic dystrophy — anaesthetic risk" on the patient's book ${r(3)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Gene", "Features"], [
["DM1 (Steinert)", "CTG repeat, DMPK", "Distal weakness, multisystem, congenital form " + r(1)],
["DM2", "CCTG repeat, CNBP", "Milder " + r(1)],
["Myotonia congenita", "CLCN1", "Stiffness, muscle hypertrophy, no multisystem " + r(2)]
])}
<p>Prevalence ~10 per 100,000 ${r(1)}.</p>` },

{ id: "patho", title: "Pathophysiology", html: `<p>Expanded repeats disturb RNA processing across muscle, heart, eye, brain and endocrine organs; DM1 also affects smooth muscle (gut, uterus) ${r(1)} ${LB.exp("RNA")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Mexiletine", "First-line for disabling myotonia; contraindicated with cardiac involvement " + r(1) + " " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Myotonia, footdrop, hand weakness, ptosis ${r(1)}.</li>
<li>Cataract (most), conduction block, sleepiness, dysphagia, constipation ${r(1)} ${r(3)}.</li>
<li>Congenital DM1: floppy, feeding and breathing failure ${r(1)}.</li>
<li>Myotonia congenita: stiff after rest, "athletic" muscles ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Duchenne/Becker", "Proximal, calf hypertrophy " + P("neuromuscular-child", "Neuromuscular")],
["Myasthenia", "Fatigable ptosis " + P("myasthenia-adult", "Myasthenia")],
["Periodic paralysis", "Episodic " + P("periodic-paralysis", "PP")],
["Hypothyroid myopathy", "TSH " + P("thyroid-adult", "Thyroid")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>DNA testing confirms ${r(1)}.</li>
<li>ECG annually/biennially; Holter if symptoms ${r(3)} ${LB.exp("HOLTER")}.</li>
<li>FVC (sitting/supine), cough flow, MIP ${r(3)}.</li>
<li>Slit lamp, HbA1c/glucose, TSH, LFT ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "DM1 annual review checker", html: `<div class="calc" data-calc="dm1review"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>AFO for footdrop; physio, OT ${r(1)}.</li>
<li>Mexiletine for disabling myotonia after cardiology check ${r(1)}; alternatives ${dr("carbamazepine")}, lamotrigine ${r(1)}.</li>
<li>Cardiology for conduction disease (pacemaker/ICD) ${r(3)} ${P("arrhythmia-adult", "Arrhythmia")}.</li>
<li>NIV for respiratory failure; oxygen only with NIV ${r(3)}.</li>
<li>Cataract surgery with anaesthetic planning ${r(3)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
["Mexiletine", "Myotonia; not with heart block " + r(1)],
[dr("carbamazepine"), "Alternative " + r(1)],
["Opioids / sedatives", "Caution — serious events " + r(3)],
["Modafinil", "Daytime sleepiness " + r(3)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> miscarriage, preterm birth, 3rd-trimester respiratory failure, failed labour; congenital DM1 in baby ${r(1)} ${r(3)}.</li>
<li><b>Newborn:</b> up to 40% die; survivors often intellectual disability ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["DM1 for cholecystectomy", "Anaesthetist warned, post-op monitoring " + r(3)],
["Syncope, PR 240 ms", "Urgent cardiology " + r(3)],
["Floppy newborn, mother has weak grip", "Congenital DM1 " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Sudden cardiac death, pneumonia, respiratory failure; mean death age 55 ${r(1)}.</li><li>Cancer — follow screening ${r(3)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Annual ECG, FVC, eye, glucose; TSH every 3 years ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("DM1 annual review", [F.s("ECG, FVC, slit lamp, HbA1c"), F.a, F.d("Abnormal?"), F.a, F.b([["ECG", F.s("Cardiology")], ["FVC", F.s("Respiratory")]]), F.a, F.e("Repeat yearly")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Routine sedation", "Post-op respiratory arrest", "Plan anaesthesia " + r(3)],
["Mexiletine without ECG", "Arrhythmia", "Cardiology first " + r(1)],
["Oxygen alone", "CO₂ retention", "With NIV " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Repeat in DM1?", "CTG in DMPK.")}
${qa("Intern/MO", "Eye finding?", "Cataract.")}
${qa("Registrar", "ECG referral triggers?", "PR > 200 ms, QRS > 100 ms, rate < 50, fascicular block, AF.")}
${qa("Specialist", "Thomsen vs Becker?", "AD early mild vs AR later, more severe.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Myotonic dystrophy. Rubin M. Jan 2024. <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-muscular-disorders/myotonic-dystrophy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Myotonia congenita. Rubin M. Jan 2024. <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-muscular-disorders/myotonia-congenita" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ashizawa T, Gagnon C, Groh WJ, Gutmann L, Johnson NE, Meola G, et al. Consensus-based care recommendations for adults with myotonic dystrophy type 1. Neurol Clin Pract 2018;8(6):507–520. <a href="https://europepmc.org/article/PMC/PMC6294540" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck DM + myotonia congenita", "<span class='pass'>Read</span>", "Jan 2024"],
["DM1 consensus 2018", "<span class='pass'>Read</span>", "Surveillance thresholds"],
["Holter, mechanism", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
