/* Recurrent abdominal pain in children / functional abdominal pain disorders — NEW disease (batch N-99, 14 Dec 2026).
   Related: constipation-child, ibs-adult, apd-adult, worms-child, giardiasis, coeliac-malabsorption, ibd-child, uti-child, acute-abdomen-child, cows-milk-allergy, adolescent-health, anxiety-adult, somatic-symptom-adult.
   Sources read: Bhutan STG 2024 — abdominal pain appears in many disease sections (31 hits) but no paediatric functional pain section.
   Merck Manual Professional, Chronic Abdominal Pain and Recurrent Abdominal Pain (2026: definitions; 11% of children report RAP in a
   cohort; Rome IV disorders of gut–brain interaction — IBS, functional dyspepsia, centrally mediated abdominal pain; red flags fever,
   anorexia/weight loss, pain waking patient, blood in vomit/stool/urine, severe or frequent vomiting, jaundice, oedema, mass/
   organomegaly; table of structural/inflammatory/metabolic causes and tests incl. lactose intolerance, H. pylori, coeliac; benefit of
   testing without red flags unclear; antispasmodics, peppermint oil, TCAs, CBT, relaxation, hypnosis; avoid opioids).
   Not read directly: Rome IV paediatric criteria text (Hyams 2016) — criteria quoted from standard knowledge marked LB.exp where exact;
   local stool-parasite testing (LB.loc). No image used. */
registerPage({
id: "functional-abdominal-pain-child",
title: "Recurrent abdominal pain in children (functional abdominal pain)",
subtitle: "Abdominal pain that keeps coming back for at least 2 months in a school-age child is common, and in most children no disease is found — it is a disorder of gut–brain interaction (functional abdominal pain, irritable bowel syndrome or functional dyspepsia). The clinician's job is to look for red flags, treat constipation and common local causes such as worms and giardia, and then explain the diagnosis positively and keep the child in school.",
age: "Children 4–18 years", specs: ["paeds", "gi"],
keywords: ["recurrent abdominal pain", "RAP", "functional abdominal pain", "chronic abdominal pain child", "abdominal migraine", "irritable bowel syndrome child", "functional dyspepsia child", "Rome IV", "disorders of gut-brain interaction", "DGBI", "periumbilical pain", "school refusal tummy ache", "red flags abdominal pain child"],
related: ["constipation-child", "ibs-adult", "apd-adult", "worms-child", "giardiasis", "coeliac-malabsorption", "ibd-child", "uti-child", "acute-abdomen-child", "cows-milk-allergy", "adolescent-health", "somatic-symptom-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask about <b>red flags</b>: weight loss or poor growth, fever, pain waking the child, blood in stool/vomit/urine, persistent vomiting, jaundice, oedema, mass or organomegaly (Merck).${r(1)} Without them, a functional disorder is likely and extensive testing rarely helps; treat constipation, explain, and avoid opioids (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>About 1 in 10 children report it.</p></div>
<div><h4>Commonest cause</h4><p>Functional (gut–brain) and constipation.</p></div>
<div><h4>Red flags</h4><p>Growth, fever, night pain, blood, vomiting.</p></div>
<div><h4>Local causes</h4><p>Worms, giardia, H. pylori, UTI.</p></div>
<div><h4>Treatment</h4><p>Explanation, routine, school, CBT.</p></div>
<div><h4>Avoid</h4><p>Repeated tests, opioids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no paediatric chronic abdominal pain section ${r(3)}. Intestinal worms and giardia remain common in rural children — a stool examination and deworming (albendazole is given in school programmes) are reasonable before labelling pain functional ${LB.loc()}. Stress from examinations and boarding school is a common trigger; involve school counsellors ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Rome IV paediatric disorder", "Main features (≥ 2 months)"], [
["Functional abdominal pain – NOS", "Pain ≥ 4 times/month, not only with meals or periods; not IBS/dyspepsia " + LB.exp("criteria wording")],
["Irritable bowel syndrome", "Pain linked to defecation or a change in stool frequency/form (Merck)"],
["Functional dyspepsia", "Postprandial fullness, early satiety, epigastric pain not relieved by defecation"],
["Abdominal migraine", "Paroxysms of severe periumbilical pain ≥ 1 h with pallor, nausea, headache; well between attacks " + LB.exp()],
["Functional constipation", "Often the cause — hard, infrequent stools (see constipation-child)"]])}
<p>In one cohort, 11% of children reported recurrent abdominal pain (Merck) ${r(1)}.</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Gut–brain axis", [F.s("Trigger: infection, stress, constipation, dietary change"), F.a, F.e("Visceral hypersensitivity + altered motility"), F.a, F.e("Brain amplifies pain signals (anxiety, attention)"), F.a, F.e("Real pain without structural disease")])}
<p>Cognitive methods work by modulating pain perception, visceral hypersensitivity and motility through the brain–gut axis (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Local practice", "This guide"], [
["Tests without red flags", "Benefit unclear", "Stool for parasites commonly done", "Urine, stool ova/parasites, FBC; then stop " + LB.loc()],
["Medicines", "Antispasmodics, peppermint oil, TCAs can help", "Many children get repeated antacids/antibiotics", "Peppermint oil older children; avoid empirical antibiotics"],
["Empirical deworming", "Not addressed", "Common", "Reasonable in endemic areas " + LB.loc()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Pain usually around the umbilicus, variable, often in the morning or on school days; normal growth (Merck) ${r(1)}.</li>
<li>Ask: relation to meals, bowel opening, stool pattern (Bristol), periods, stressors (school, home, bullying), sleep, other symptoms (headache, limb pain, anxiety).</li>
<li>Examine: growth chart, pallor, jaundice, mouth ulcers, abdomen (mass, organomegaly, faecal loading), perianal area (fissure, tags — Crohn's), spine, puberty.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Cause", "Clue (Merck)"], [
["Constipation", "Hard stools, palpable faeces"],
["Worms, giardiasis", "Rural, diarrhoea, bloating; stool exam (see worms-child, giardiasis)"],
["Peptic ulcer / H. pylori", "Epigastric, night pain, family history; stool antigen"],
["Coeliac disease", "Poor growth, anaemia, diarrhoea; tTG-IgA"],
["IBD", "Blood, weight loss, perianal disease, raised calprotectin (see ibd-child)"],
["Lactose intolerance", "Bloating/cramps after milk; trial of elimination"],
["UTI, hydronephrosis, stones", "Urinary symptoms, flank pain"],
["Abdominal TB", "Weight loss, fever, ascites, contacts"],
["Gallstones, pancreatitis", "Haemolytic disease, RUQ pain"],
["Ovarian cyst, dysmenorrhoea", "Girls, cyclical"],
["Abdominal epilepsy/migraine, lead poisoning, porphyria (rare)", "Episodic, associated signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Situation", "Tests", "Source"], [
["No red flags", "Urine dipstick/microscopy, stool ova/parasites, FBC — then stop", "Merck; " + LB.loc()],
["Red flags or abnormal screen", "ESR/CRP, LFT, albumin, tTG-IgA, H. pylori stool antigen, faecal calprotectin, ultrasound abdomen", "Merck"],
["Persistent upper symptoms / bleeding", "Upper endoscopy", "Merck"],
["Lactose intolerance suspected", "Hydrogen breath test or 2-week elimination trial", "Merck"]])}
` },

{ id: "staging", title: "Red-flag and Rome IV tool", html: `
<p>Enter age and duration and tick symptoms: the tool flags organic disease or gives the Rome IV functional diagnosis and first steps (Merck).</p>
<div class="calc" data-calc="fapcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Explain:</b> the pain is real, comes from a sensitive gut–brain connection, and is not dangerous; acknowledge the family's worry (Merck) ${r(1)}.</li>
<li><b>Function first:</b> keep the child at school, normal activities and sleep; agree a school plan for attacks ${LB.exp()}.</li>
<li><b>Treat constipation</b> if present (${dr("lactulose")} or PEG) and give regular meals, fibre and water.</li>
<li><b>Psychological treatments:</b> CBT, relaxation, guided imagery, hypnotherapy — best evidence (Merck).</li>
<li><b>Medicines</b> (selected cases): peppermint oil capsules (older children, IBS), antispasmodics; low-dose amitriptyline by specialists for severe disabling pain (Merck) ${LB.exp("child use")}.</li>
<li><b>Avoid</b> opioids (narcotic bowel syndrome) and repeated empirical antibiotics/antacids (Merck).</li>
<li>Low-FODMAP or lactose-free trials only with dietitian support in IBS ${LB.exp()}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Note"], [
[dr("lactulose"), "Constipation", "See constipation-child"],
["Peppermint oil (enteric-coated)", "IBS-type pain, older children", "Merck " + LB.exp("paediatric dose")],
["Hyoscine butylbromide", "Cramping pain", "Antispasmodic (Merck); short courses " + LB.exp()],
[dr("albendazole"), "400 mg single dose (≥ 2 years)", "Endemic worms " + LB.loc()],
["Amitriptyline", "Severe functional pain, specialist", "Low dose at night " + LB.exp()]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 4 years", "Functional pain is less likely — look harder for organic disease " + LB.exp()],
["Adolescent girls", "Dysmenorrhoea, ovarian cysts, pregnancy, PID"],
["Anxiety/depression", "Screen; treat (see adolescent-health)"],
["Boarding-school students", "Stress, hostel diet, poor fluid intake " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["8-year-old, periumbilical pain on school mornings, normal growth", "Functional: explain, school attendance, stool/urine screen"],
["11-year-old with pain waking at night and weight loss", "Red flags: CRP/ESR, calprotectin, tTG, ultrasound; refer"],
["Pain relieved by passing stool, alternating stools", "IBS: explanation, diet, peppermint oil"],
["Parents demand CT scan", "Explain radiation and low yield; agree review plan and red flags"],
["Child missing weeks of school", "Psychology/CBT, school liaison"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["School absence, social withdrawal", LB.exp()],
["Anxiety, depression", "Merck"],
["Harm from repeated tests and medicines (opioids)", "Merck"],
["Persistence into adult IBS", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Review in 4–8 weeks: pain diary, school attendance, red flags ${LB.exp()}.</li>
<li>Re-examine and re-check growth if new features appear (Merck) ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent abdominal pain ≥ 2 months", [F.d("Red flags?"), F.a, F.b([["Yes", F.e("Investigate organic cause; refer")], ["No", F.e("Urine, stool O&P, FBC; treat worms/constipation")]]), F.a, F.e("Positive diagnosis (Rome IV) + explanation"), F.a, F.e("School, CBT, peppermint oil; review 4–8 weeks")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Saying 'nothing is wrong'", "Family feels dismissed", "Explain gut–brain pain positively"],
["Missing constipation", "Commonest treatable cause", "Ask stool form; examine"],
["Repeated scans and endoscopies", "Harm, anxiety", "Red-flag-guided testing"],
["Letting the child stay home", "Disability grows", "Return to school plan"],
["Missing growth faltering", "IBD/coeliac missed", "Plot growth every visit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name 4 red flags in a child with chronic abdominal pain.", "Weight loss/poor growth, fever, pain waking from sleep, blood in stool/vomit/urine, persistent vomiting, jaundice, mass (Merck).")}
${qa("Student", "What proportion of children report recurrent abdominal pain?", "About 11% in one cohort (Merck).")}
${qa("Intern/MO", "Best-evidence treatment for functional abdominal pain?", "Psychological therapies (CBT, hypnotherapy) with explanation (Merck).")}
${qa("Intern/MO", "Why avoid opioids?", "Dependence and narcotic bowel syndrome (Merck).")}
${qa("Specialist", "Which non-invasive test helps separate IBD from functional pain?", "Faecal calprotectin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Chronic abdominal pain and recurrent abdominal pain. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/chronic-abdominal-pain-and-recurrent-abdominal-pain" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Hyams JS, et al. Functional disorders: children and adolescents (Rome IV). Gastroenterology 2016;150:1456–68 (criteria; not read directly).</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No paediatric section"],
["Merck chronic/recurrent abdominal pain", "<span class='pass'>Read directly</span>", "Red flags, tests, treatments"],
["Rome IV paediatric wording, paediatric doses, local tests", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "fapcheck"]], "qc")}` }
]
});
