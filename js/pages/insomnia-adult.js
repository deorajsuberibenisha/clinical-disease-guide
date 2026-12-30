/* Insomnia — adults. NEW page (batch N-15, 4 Dec 2026, session f75a768b).
   Sources read directly (abstracts with full recommendation lists, Europe PMC 4 Dec 2026): Edinger JD, et al. Behavioral and psychological
   treatments for chronic insomnia disorder in adults: an AASM clinical practice guideline. J Clin Sleep Med 2021;17(2):255–62, PMC7853203
   (1 multicomponent CBT-I — STRONG; 2 multicomponent brief therapies; 3 stimulus control; 4 sleep restriction; 5 relaxation — conditional;
   6 NOT sleep hygiene alone); Sateia MJ, et al. Clinical practice guideline for the pharmacologic treatment of chronic insomnia in adults: an AASM
   guideline. J Clin Sleep Med 2017;13(2):307–49, PMC5263087 (WEAK for suvorexant, eszopiclone, zaleplon, zolpidem, triazolam, temazepam,
   ramelteon, doxepin; WEAK AGAINST trazodone, tiagabine, diphenhydramine, melatonin, tryptophan, valerian). NEML 2025: diazepam, lorazepam,
   clonazepam, promethazine, mirtazapine, amitriptyline; no Z-drugs, no low-dose doxepin found. DSM-5 criteria (≥3 nights/week, ≥3 months),
   comorbidity screening and benzodiazepine risks are standard — marked. Covers remaining-list item 'Insomnia'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "insomnia-adult",
title: "Insomnia — Adults",
subtitle: "Trouble falling or staying asleep with daytime impairment: look for depression, anxiety, pain, alcohol, sleep apnoea and drugs; treat with CBT for insomnia (stimulus control, sleep restriction, relaxation) — sleep-hygiene advice alone is not enough — and keep hypnotics short",
age: "Adult", specs: ["psych", "medicine"],
keywords: ["insomnia", "sleeplessness", "chronic insomnia disorder", "CBT-I", "cognitive behavioural therapy for insomnia", "sleep restriction", "stimulus control", "sleep hygiene", "hypnotics", "benzodiazepine insomnia", "zolpidem", "melatonin", "sleep apnoea", "early morning waking", "can't sleep", "no sleep"],
related: ["depression-adult", "anxiety-adult", "alcohol-adult", "substance-use-adult", "bipolar-adult", "dementia-adult", "menopause-adult", "copd-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic insomnia = difficulty starting or maintaining sleep (or early waking) on ≥3 nights a week for ≥3 months, with daytime impairment, despite enough opportunity to sleep ${LB.exp("DSM-5 — STANDARD")}. First-line treatment is <b>CBT for insomnia</b>, not pills ${r(1)}.</p>
<div class="glance">
<div><h4>Look for causes</h4><p>Depression, anxiety, pain, alcohol/caffeine/doma, drugs, sleep apnoea (snoring, apnoeas), restless legs, shift work ${LB.exp("STANDARD")}.</p></div>
<div><h4>Treat</h4><p>Multicomponent CBT-I (strong); stimulus control, sleep restriction, relaxation (conditional) ${r(1)}.</p></div>
<div><h4>Not alone</h4><p>Sleep-hygiene advice by itself is not recommended as treatment ${r(1)}.</p></div>
<div><h4>Drugs</h4><p>Only short-term, lowest dose; avoid trazodone, antihistamines, melatonin for chronic insomnia (AASM) ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Z-drugs and low-dose doxepin are not on the NEML; benzodiazepines (diazepam, lorazepam, clonazepam), promethazine, mirtazapine and amitriptyline are — all with dependence or sedation risks ${r(3)}. Ask about ara, alcohol and doma (areca) and night-shift work ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Short-term insomnia", "Days–weeks after stress, illness, travel " + LB.exp("STANDARD")],
["Chronic insomnia disorder", "≥3 nights/week, ≥3 months, daytime impairment " + LB.exp("STANDARD")],
["Comorbid insomnia", "With depression, anxiety, pain, COPD, heart failure, menopause — treat both " + LB.exp("STANDARD")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Chronic insomnia", [F.s("Trigger (stress, illness)"), F.a, F.s("Hyperarousal + bad sleep habits (long time in bed, napping, worry in bed)"), F.a, F.e("Conditioned wakefulness — persists after trigger")])} <p>CBT-I targets the perpetuating habits ${r(1)} ${LB.exp("MODEL STANDARD")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "AASM", "Local reality", "This guide"], [
["Hypnotic choice", "Z-drugs, temazepam, doxepin, orexin antagonists (weak)", "Only older benzodiazepines, sedating antidepressants", "Short course; prefer non-drug therapy " + r(2) + " " + r(3)],
["CBT-I access", "Trained therapist / digital", "Few therapists", "Brief CBT-I by doctor/nurse (stimulus control + sleep restriction) " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Long sleep onset, waking at night, early waking; daytime tiredness, poor concentration, irritability ${LB.exp("STANDARD")}.</li>
<li>Clues to other causes: loud snoring/apnoeas (OSA), leg urges at night (restless legs), low mood and early waking (depression), breathlessness or nocturia ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 42-year-old teacher from Thimphu has slept badly for 8 months since a family bereavement: lies awake 2 hours, naps after work, uses her phone in bed. No snoring, mood screen negative. <b>Chronic insomnia disorder</b>: stimulus control (bed only for sleep, get up if awake &gt;20 min), fixed wake time, sleep restriction, no naps, relaxation — review in 2 weeks ${r(1)} ${LB.exp("DETAILS STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Depression / anxiety", "Low mood, worry, early waking " + P("depression-adult", "Depression")],
["Obstructive sleep apnoea", "Snoring, witnessed apnoeas, sleepiness " + LB.exp("STANDARD")],
["Alcohol / substance use", "Evening drinking, withdrawal " + P("alcohol-adult", "Alcohol")],
["Bipolar disorder", "Reduced need for sleep with high energy " + P("bipolar-adult", "Bipolar")],
["Circadian rhythm disorder / shift work", "Normal sleep at the wrong time " + LB.exp("STANDARD")],
["Medical: pain, nocturia, thyroid, menopause", P("menopause-adult", "Menopause") + " " + P("thyroid-adult", "Thyroid")]
])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Two-week sleep diary (bedtime, sleep onset, wakings, rise time, naps) ${LB.exp("STANDARD")}.</li>
<li>Screen mood (PHQ-2/9), anxiety, alcohol, drugs, caffeine ${LB.exp("STANDARD")}.</li>
<li>Snoring/apnoea history (partner); refer for sleep study if suspected ${LB.exp("STANDARD")}.</li>
<li>Bloods only if indicated (TSH, ferritin for restless legs) ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Insomnia helper", html: `<div class="calc" data-calc="insomniacheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>CBT-I components ${r(1)}</h3>
<ul>
<li><b>Stimulus control</b>: bed only for sleep (and sex); go to bed only when sleepy; if awake ~20 minutes, get up and return when sleepy; fixed wake time; no daytime naps ${LB.exp("INSTRUCTIONS STANDARD")}.</li>
<li><b>Sleep restriction</b>: limit time in bed to actual sleep time (not &lt;5 h), then extend as sleep efficiency improves ${LB.exp("STANDARD")}.</li>
<li><b>Relaxation</b>: breathing, progressive muscle relaxation.</li>
<li>Cognitive therapy for worry about sleep; sleep-hygiene advice as part of a package, not alone.</li>
</ul>
<h3>Medicines ${r(2)} ${r(3)}</h3>
<ul>
<li>Use only when needed, short-term (days–few weeks), lowest dose, with CBT-I.</li>
<li>Available: ${dr("diazepam")}/${dr("lorazepam")} (dependence, falls, avoid in elderly, OSA, alcohol use); sedating <a href="#/fdb/mirtazapine">mirtazapine</a> or ${dr("amitriptyline")} when depression/pain coexist ${LB.exp("STANDARD")}.</li>
<li>AASM suggests <b>not</b> using trazodone, diphenhydramine/antihistamines, melatonin, valerian or tryptophan for chronic insomnia.</li>
</ul>
<h3>Treat comorbidity</h3>
<ul><li>Depression, anxiety, pain, alcohol, OSA ${P("depression-adult", "Depression")} ${P("anxiety-adult", "Anxiety")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Note", "NEML 2025"], [
[dr("diazepam"), "Short-term only; dependence " + LB.exp("STANDARD"), "5 mg"],
[dr("lorazepam"), "Short-term only " + LB.exp("STANDARD"), "1 mg"],
[`<a href="#/fdb/mirtazapine">Mirtazapine</a>`, "If depression coexists " + LB.exp("STANDARD"), "15 mg"],
[dr("amitriptyline"), "If pain/depression coexists " + LB.exp("STANDARD"), "25 mg"],
["Zolpidem, doxepin (low dose), suvorexant", "AASM weak for " + r(2), "Not on NEML"],
["Trazodone, antihistamines, melatonin", "AASM weak against " + r(2), "—"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Older adults:</b> avoid benzodiazepines (falls, confusion); CBT-I works at all ages ${LB.exp("STANDARD")}.</li><li><b>Pregnancy:</b> non-drug treatment first ${LB.exp("STANDARD")}.</li><li><b>Dementia:</b> daytime activity, light, routine ${P("dementia-adult", "Dementia")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient on diazepam nightly for years", "Gradual taper with CBT-I; do not stop abruptly " + LB.exp("STANDARD")],
["Loud snoring + insomnia + sleepiness", "Suspect OSA — no sedatives; refer " + LB.exp("STANDARD")],
["Insomnia with suicidal thoughts", "Urgent mental health assessment " + P("depression-adult", "Depression")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Depression, accidents, poor work performance; hypnotic dependence, falls, cognitive impairment ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review sleep diary every 1–2 weeks while adjusting sleep restriction ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Poor sleep", [F.s("Sleep diary; screen mood, alcohol, OSA, pain, drugs"), F.a, F.d("Chronic (≥3 nights/week, ≥3 months)?"), F.a, F.b([["Yes", F.e("CBT-I (stimulus control, sleep restriction, relaxation); treat comorbidity")], ["No", F.s("Treat trigger; short-term measures")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Sleep hygiene leaflet only", "Ineffective alone", "CBT-I components " + r(1)],
["Long-term benzodiazepines", "Dependence, falls", "Short courses only"],
["Sedatives in OSA", "Breathing worse", "Ask about snoring"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First-line treatment for chronic insomnia?", "Multicomponent cognitive behavioural therapy for insomnia (CBT-I).")}
${qa("Intern/MO", "Is sleep hygiene alone recommended?", "No (AASM 2021).")}
${qa("Registrar", "Two core behavioural techniques?", "Stimulus control and sleep restriction.")}
${qa("Specialist", "Agents AASM suggests against?", "Trazodone, diphenhydramine, melatonin, valerian, tryptophan, tiagabine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Edinger JD, et al. Behavioral and psychological treatments for chronic insomnia disorder in adults: an AASM clinical practice guideline. J Clin Sleep Med 2021;17(2):255–62. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7853203/" target="_blank" rel="noopener">PMC7853203</a></li>
<li id="ref-2">Sateia MJ, et al. Clinical practice guideline for the pharmacologic treatment of chronic insomnia in adults: an AASM clinical practice guideline. J Clin Sleep Med 2017;13(2):307–49. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5263087/" target="_blank" rel="noopener">PMC5263087</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["AASM 2021 behavioural", "<span class='pass'>Recommendations read</span>", "Abstract"], ["AASM 2017 pharmacologic", "<span class='pass'>Recommendations read</span>", "Abstract"], ["DSM-5 criteria, CBT-I instructions", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
