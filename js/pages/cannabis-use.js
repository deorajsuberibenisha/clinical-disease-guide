/* Cannabis use, intoxication, hyperemesis and use disorder — NEW (batch N-105, 14 Dec 2026).
   Related: substance-use-adult, psychosis-adult, adolescent-health, alcohol-adult, poisoning-child, hyperemesis-preg, depression-adult,
   suicide-self-harm.
   Sources read: Bhutan STG 2024 1.4.15 Cannabis (euphoria, paranoia, anxiety, lightheadedness, disorientation, dry mouth, increased
   appetite, confusion, conjunctival congestion, hypertension; supportive care). Merck Manual Professional, Marijuana (cannabis): acute
   effects mild (tachycardia, conjunctival injection, impaired cognition; myocardial injury reported); impairment up to 24 h (driving);
   chronic use: cannabinoid hyperemesis syndrome (IV fluids, antiemetics, haloperidol, topical capsaicin), infertility, psychosis,
   cognitive impairment especially with adolescent onset; adolescent use linked to depression, anxiety, suicidality; avoid in pregnancy
   and breastfeeding; mild withdrawal starting ~12 h; toxicity: observation, charcoal within 2 h of ingestion, ECG/troponin for chest
   pain. Marked: paediatric ingestion features, agitation drug choices, use-disorder treatment details, Bhutan law/BNCA (expert/local).
   No image used. */
registerPage({
id: "cannabis-use",
title: "Cannabis (marijuana) use",
subtitle: "Cannabis grows wild across Bhutan and is used by some young people. Intoxication is usually mild, but regular use brings cannabinoid hyperemesis, psychosis, depression and lasting memory problems, especially when started in adolescence. Children who eat cannabis can become very drowsy.",
age: "Adolescents and adults; children (accidental)", specs: ["psych", "emerg", "medicine", "paeds"],
keywords: ["cannabis", "marijuana", "ganja", "hashish", "weed", "THC", "cannabis intoxication", "cannabinoid hyperemesis syndrome", "cannabis use disorder", "cannabis psychosis", "cannabis withdrawal", "edibles", "wild cannabis Bhutan"],
related: ["substance-use-adult", "psychosis-adult", "adolescent-health", "alcohol-adult", "poisoning-child", "depression-adult", "suicide-self-harm"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Intoxication: euphoria, anxiety, paranoia, red eyes, dry mouth, hunger, fast pulse — <b>supportive care</b> (Bhutan STG).${r(1)} Regular users with cyclical vomiting relieved by hot showers have <b>cannabinoid hyperemesis syndrome</b> — fluids, antiemetics, ${dr("haloperidol")}, capsaicin, and stopping cannabis (Merck).${r(2)} Adolescent use raises the risk of psychosis, depression and cognitive harm (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Acute</h4><p>Supportive.</p></div>
<div><h4>Vomiting</h4><p>Think CHS.</p></div>
<div><h4>Psychosis</h4><p>Ask about cannabis.</p></div>
<div><h4>Youth</h4><p>Lasting harm.</p></div>
<div><h4>Driving</h4><p>Impaired 24 h.</p></div>
<div><h4>Pregnancy</h4><p>Avoid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 (1.4.15) lists cannabis signs and advises supportive care ${r(1)}. Cannabis grows wild in many dzongkhags and was traditionally fed to pigs ${LB.loc()}. Use and possession are offences under the Narcotic Drugs, Psychotropic Substances and Substance Abuse Act; the Bhutan Narcotics Control Authority (BNCA) runs treatment and rehabilitation services and drop-in centres ${LB.loc()}. Treat health problems confidentially and offer referral.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Effects", html: `
${tbl(["Phase", "Effects (Bhutan STG; Merck)"], [
["Acute", "Euphoria, relaxation, anxiety/panic, paranoia, red eyes, dry mouth, hunger, tachycardia, hypertension, impaired coordination"],
["Children (ingestion)", "Drowsiness, ataxia, coma, seizures " + LB.exp()],
["Chronic", "Hyperemesis, psychosis, depression, cognitive impairment, infertility, chronic bronchitis (smoked)"],
["Withdrawal", "Irritability, insomnia, low appetite, craving — mild, from ~12 h"]])}
` },

{ id: "patho", title: "How it works", html: `
${F.chart("THC (expert)", [F.e("THC binds CB1 receptors (brain, gut)"), F.a, F.b([["Brain", F.e("Euphoria, perception change, memory impairment; dopamine → psychosis risk")], ["Gut (chronic)", F.e("Paradoxical vomiting — hyperemesis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Popular view", "Merck", "This guide"], [
["'Cannabis is harmless'", "Natural, safe", "Psychosis, CHS, cognitive harm", "Inform honestly"],
["Medical cannabis", "Cure-all", "Limited indications (chemotherapy nausea)", "Not available in Bhutan " + LB.loc()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Acute: as in the overview; panic attacks are a common reason to attend ${r(1)}.</li>
<li>CHS: regular heavy use, recurrent bouts of nausea, vomiting, abdominal pain, compulsive hot showers (Merck) ${r(2)}.</li>
<li>Psychosis: hallucinations, paranoia; may persist after use stops.</li>
<li>Use disorder: craving, loss of control, failed attempts to cut down, problems at work/school.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Other drug intoxication", "Urine screen if available"],
["Cyclic vomiting syndrome", "No cannabis; migraine history"],
["Diabetic ketoacidosis, surgical abdomen", "Glucose, ketones, examination"],
["Primary psychosis", "Persists after abstinence (see psychosis-adult)"],
["Pregnancy hyperemesis", "Pregnancy test (see hyperemesis-preg)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Urine drug screen", "If available and changes management " + LB.exp()],
["Electrolytes, creatinine", "CHS (dehydration, hypokalaemia) " + LB.exp()],
["ECG, troponin", "Chest pain (Merck)"],
["Glucose", "Children, altered consciousness"]])}
` },

{ id: "staging", title: "Cannabis tool", html: `
<p>Choose the situation and tick features: the tool gives management for intoxication, hyperemesis and use disorder (Bhutan STG; Merck).</p>
<div class="calc" data-calc="cannabisuse"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Acute (Bhutan STG; Merck)</h4>
<ul><li>Calm environment, reassurance; observation ${r(1)}.</li><li>Severe anxiety/agitation: ${dr("diazepam")} ${LB.exp()}; psychosis: ${dr("haloperidol")} ${LB.exp()}.</li><li>Child ingestion: observe in hospital; airway; ${dr("activated_charcoal")} within 2 h if airway safe (Merck).</li></ul>
<h4>Cannabinoid hyperemesis (Merck)</h4>
<ul><li>IV fluids, ${dr("ondansetron")}, ${dr("haloperidol")}; topical capsaicin cream on abdomen; correct potassium; advise stopping — the only cure ${r(2)}.</li></ul>
<h4>Use disorder</h4>
<ul><li>Brief intervention, motivational interviewing, CBT, family involvement; treat co-existing depression/anxiety; refer to BNCA/treatment centres ${LB.loc()}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("diazepam"), "Panic, agitation", LB.exp()],
[dr("haloperidol"), "Psychosis; CHS vomiting", "Merck (CHS)"],
[dr("ondansetron"), "Vomiting", ""],
["Capsaicin 0.075% cream", "CHS", "Merck; availability limited"],
[dr("activated_charcoal"), "Ingestion < 2 h", "Merck"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Higher risk of psychosis, depression, suicidality; cognitive harm (Merck)"],
["Pregnancy/breastfeeding", "Avoid (Merck)"],
["Psychosis history", "Strongly advise abstinence"],
["Drivers", "Impaired up to 24 h (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["18-year-old with paranoia after smoking", "Calm, observe; diazepam; follow up for psychosis"],
["Young man with 5th admission for vomiting, loves hot showers", "CHS — explain, capsaicin, stop cannabis"],
["Toddler drowsy after eating cookies", "Cannabis edible; observe; airway; child safety review"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Psychosis, schizophrenia risk", "Merck"],
["Cannabinoid hyperemesis, AKI from dehydration", "Merck"],
["Cognitive impairment (adolescent onset)", "Merck"],
["Road traffic injuries", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review use at each visit; screen for depression and psychosis ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cannabis-related presentation", [F.s("Assess ABC, mental state"), F.a, F.d("Presentation?"), F.a, F.b([["Intoxication", F.e("Supportive")], ["Vomiting (chronic user)", F.e("CHS treatment; stop cannabis")], ["Psychosis", F.e("Antipsychotic; psychiatry")], ["Dependence", F.e("Brief intervention; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated scans for unexplained vomiting", "Missed CHS", "Ask about cannabis and hot showers"],
["Judgemental approach", "Patient hides use", "Confidential, respectful"],
["Ignoring cannabis in first-episode psychosis", "Relapse", "Ask and advise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "List signs of cannabis intoxication.", "Euphoria, anxiety, paranoia, conjunctival congestion, dry mouth, hunger, tachycardia (Bhutan STG).")}
${qa("Intern/MO", "Clue to cannabinoid hyperemesis syndrome?", "Heavy chronic use, cyclical vomiting relieved by hot showers (Merck).")}
${qa("Specialist", "Treatment of CHS?", "Fluids, antiemetics, haloperidol, topical capsaicin, abstinence (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 1.4.15 Cannabis.</li>
<li id="ref-2">Merck Manual Professional Version. Marijuana (cannabis). <a href="https://www.merckmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/marijuana-cannabis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 1.4.15", "<span class='pass'>Read</span>", "Signs, supportive care"],
["Merck marijuana", "<span class='pass'>Read directly</span>", "CHS, psychosis, youth, pregnancy"],
["Agitation drugs, child ingestion features, Bhutan law/BNCA", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cannabisuse"]], "qc")}` }
]
});
