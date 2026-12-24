/* Acute alcohol intoxication — NEW (batch N-133, 16 Dec 2026). Related: alcohol-adult, headinjury-adult, hypothermia-frostbite, poisoning-adult, hypo-adult, adolescent-health. Sources read: Merck Manual Professional, Alcohol toxicity and withdrawal (BAC stages — 20–50, 50–100, 100–200, 200–500, > 500 mg/dL; tolerance alters correlation; large amounts → respiratory depression, coma, death even in tolerant drinkers; hypotension, hypoglycaemia; emesis and aspiration; do not attribute obtundation after trauma to alcohol; low BAC with altered mental status → search for other causes; lateral position, intubation for apnoea; IV fluids and prompt thiamine; disposition by clinical response, not BAC). Marked: thiamine dose, child risks, Bhutan ara context (expert/local). No image used. */
registerPage({
id: "alcohol-intoxication",
title: "Acute alcohol intoxication",
subtitle: "Drunk patients die from inhaled vomit, low blood sugar, cold and missed head injuries. Put them on their side, check glucose, give thiamine to heavy drinkers, warm them, and never assume a drowsy person who has fallen is 'just drunk'.",
age: "Adolescents and adults", specs: ["emerg","medicine"],
keywords: ["alcohol intoxication","acute alcohol poisoning","drunk patient","blood alcohol","ethanol overdose","ara intoxication","alcohol coma"],
related: ["alcohol-adult","headinjury-adult","hypothermia-frostbite","poisoning-adult","hypo-adult","adolescent-health"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Large amounts cause <b>respiratory depression, coma, hypotension, hypoglycaemia</b> and death, even in tolerant drinkers (Merck).${r(1)} Recovery position, glucose, IV fluids and <b>prompt thiamine</b>; do not attribute reduced consciousness after trauma to alcohol (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Position</h4><p>On side.</p></div>
<div><h4>Check</h4><p>Glucose.</p></div>
<div><h4>Give</h4><p>Thiamine.</p></div>
<div><h4>Warm</h4><p>Hypothermia.</p></div>
<div><h4>Head</h4><p>CT if doubt.</p></div>
<div><h4>Discharge</h4><p>Clinical.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Home-brewed ara and bangchang are part of social life; intoxicated patients often arrive in winter cold after falls on roads ${LB.loc()}. Unknown 'spirit' with visual loss or deep breathing suggests methanol (see poisoning-adult) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Stages by BAC (Merck)", html: `
${tbl(["BAC (mg/dL)", "Effects"], [["20–50", "Mild sedation"],["50–100", "Disinhibition, impaired judgement"],["100–200", "Ataxia, slurred speech"],["200–500", "Amnesia, hypothermia, vomiting, respiratory depression, coma"],["> 500", "Death"]])}
` },

{ id: "patho", title: "Tolerance", html: `
<p>Chronic drinkers show less impairment at a given level (Merck).</p>
` },

{ id: "conflicts", title: "Blood levels", html: `
<p>Disposition depends on clinical response, not BAC (Merck).</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>ABC, GCS, glucose, temperature, injuries, other drugs ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Mimics", html: `
${tbl(["Condition", "Clue"], [["Head injury", "Falls, focal signs (Merck)"],["Hypoglycaemia", "Glucose"],["Methanol", "Visual loss, acidosis"],["Wernicke", "Confusion, ataxia, eye signs"],["Sepsis, hepatic encephalopathy", "Fever, liver disease"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations (Merck)", html: `
<p>Fingerstick glucose; alcohol level sometimes; CT head if trauma or not improving.</p>
` },

{ id: "staging", title: "Intoxication tool", html: `
<p>Enter observations and tick features: the tool flags dangers and observation needs (Merck).</p>
<div class="calc" data-calc="etohtox"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>Lateral position; airway; intubate for apnoea.</li><li>${dr("dextrose")} for hypoglycaemia; ${dr("thiamine")} promptly.</li><li>IV fluids; warming.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("thiamine"), "Before/with glucose in heavy drinkers"],[dr("naloxone"), "If opioids suspected " + LB.exp()]])}
` },

{ id: "populations", title: "Children and adolescents", html: `
<p>Hypoglycaemia and hypothermia risk; safeguarding ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Found in snow, GCS 9, smells of alcohol", "Warm, glucose, CT head"],
["Teen at festival, vomiting, drowsy", "Recovery position, glucose"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, hypothermia, injury, hypoglycaemia, withdrawal later (Merck).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Brief intervention before discharge (see alcohol-adult).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Intoxicated patient", [F.s("Airway, glucose, temp"), F.a, F.d("Head injury or not improving?"), F.a, F.b([["Yes", F.e("CT head")], ["No", F.e("Observe until safe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["'Just drunk'", "Missed head injury", "Examine"],
["Glucose without thiamine in malnourished", "Wernicke", "Thiamine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lethal BAC?", "> 500 mg/dL (Merck).")}
${qa("Intern/MO", "Two metabolic dangers?", "Hypoglycaemia, hypothermia.")}
${qa("Specialist", "Discharge criterion?", "Clinical response (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Alcohol toxicity and withdrawal. <a href="https://www.merckmanuals.com/professional/psychiatric-disorders/alcohol-use-disorder/alcohol-toxicity-and-withdrawal" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Doses, Bhutan", "<span class='warn'>Expert/local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "etohtox"]], "qc")}
` }
]
});
