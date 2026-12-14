/* Tobacco dependence and quitting (smoking and smokeless tobacco) — NEW (batch N-104, 14 Dec 2026).
   Related: copd-adult, oral-cancer, oral-submucous-fibrosis, lung-cancer-adult, acs-adult, substance-use-adult, alcohol-adult,
   antenatal-care, adolescent-health.
   Sources read: Bhutan STG 2024 — tobacco mentioned as risk factor (chronic smoking or chewing tobacco; avoid smoking and other forms of
   tobacco) in oral/ENT/respiratory sections; no cessation section. Bhutan NEML 2025 — no nicotine replacement, varenicline or bupropion.
   Merck Manual Professional, Smoking and other tobacco use (90% start before 18; ~10 years of life lost; smokeless tobacco not safe)
   and Smoking cessation (5 A's; clear personalised advice; quit date within 2 weeks; total abstinence better than reduction; follow-up
   within first week; NRT gum/lozenge/patch/spray; combination NRT ≈ varenicline; varenicline and bupropion — neuropsychiatric
   monitoring; alcohol linked to relapse). Marked: HSI scoring, NRT/varenicline/bupropion doses (standard labelling), pregnancy advice,
   Bhutan law and services (expert/local). No image used. */
registerPage({
id: "tobacco-dependence",
title: "Tobacco dependence and quitting",
subtitle: "Smoking and chewing tobacco (khaini, baba, gutkha) cause cancers of the mouth, throat and lung, heart attack, stroke, COPD and many other diseases. Nicotine is strongly addictive, but brief advice at every visit, a quit date, follow-up and nicotine replacement more than double the chance of quitting.",
age: "Adolescents and adults", specs: ["medicine", "resp", "ph", "dental"],
keywords: ["tobacco", "smoking", "smoking cessation", "quit smoking", "nicotine", "nicotine dependence", "nicotine replacement therapy", "NRT", "nicotine patch", "nicotine gum", "varenicline", "bupropion", "chewing tobacco", "smokeless tobacco", "khaini", "baba", "gutkha", "bidi", "5 A's", "Tobacco Control Act"],
related: ["copd-adult", "oral-cancer", "oral-submucous-fibrosis", "lung-cancer-adult", "acs-adult", "substance-use-adult", "alcohol-adult", "antenatal-care", "adolescent-health"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">At every visit: <b>Ask</b> about tobacco, <b>Advise</b> quitting clearly, <b>Assess</b> readiness, <b>Assist</b> with a quit date and medicines, <b>Arrange</b> follow-up in the first week (Merck 5 A's).${r(1)} <b>Combination nicotine replacement</b> (patch + gum/lozenge) is as effective as varenicline (Merck).${r(1)} Smokeless tobacco is not a safe alternative (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Every visit.</p></div>
<div><h4>Quit date</h4><p>Within 2 weeks.</p></div>
<div><h4>Medicines</h4><p>Combination NRT, varenicline.</p></div>
<div><h4>Follow-up</h4><p>First week.</p></div>
<div><h4>Relapse</h4><p>Alcohol is a trigger.</p></div>
<div><h4>Chewers</h4><p>Check the mouth.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 lists tobacco smoking and chewing as risk factors in several chapters but has no cessation section, and the NEML 2025 has no nicotine replacement, varenicline or bupropion ${r(3)}. Bhutan banned tobacco sales in 2004 and allowed regulated sale again in 2021 under the amended Tobacco Control Act ${LB.loc()}. Chewing tobacco ('baba', khaini) is common among young men, often with doma ${LB.loc()}. Counselling, behavioural support and follow-up are the main tools; health centres and the Ministry of Health tobacco cessation services can support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Products and harms", html: `
${tbl(["Product", "Main harms"], [
["Cigarettes, bidi", "Lung, mouth, throat, bladder cancers; COPD; heart disease; stroke; TB worsening " + LB.exp()],
["Chewing tobacco, khaini, gutkha", "Oral cancer, leukoplakia, gum disease, submucous fibrosis (with areca)"],
["Second-hand smoke", "Children's asthma, pneumonia, SIDS " + LB.exp()],
["E-cigarettes", "Nicotine addiction in youth; not approved quit aids " + LB.exp()]])}
<p>People who smoke lose about 10 years of life on average; 90% start before age 18 (Merck) ${r(2)}.</p>
` },

{ id: "patho", title: "Why it is hard to quit", html: `
${F.chart("Nicotine dependence (Merck)", [F.e("Nicotine reaches the brain in 8–10 s"), F.a, F.e("Dopamine reward; rapid tolerance"), F.a, F.e("Withdrawal: craving, irritability, poor concentration, appetite, insomnia (peak days 1–3)"), F.a, F.e("Cues (tea, alcohol, stress) trigger relapse")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Local reality", "This guide"], [
["Medicines", "Varenicline, combination NRT, bupropion", "Not on NEML; private supply variable", "Offer behavioural support always; medicines where available " + LB.loc()],
["Cutting down", "Total abstinence better", "Common as a step", "Quit date with abstinence; reduction only as a stepping stone " + LB.exp()],
["E-cigarettes", "Not approved", "Illegal import issues", "Not recommended " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Type, amount, years; time to first use after waking (strongest dependence marker) ${LB.exp()}.</li>
<li>Past quit attempts, what helped, withdrawal symptoms.</li>
<li>Readiness to quit; triggers (alcohol, doma, friends, stress).</li>
<li>Examine: mouth (leukoplakia, erythroplakia, submucous fibrosis), lungs, BP; peak flow/spirometry if cough.</li>
</ul>
` },

{ id: "ddx", title: "Linked problems to look for", html: `
${tbl(["Problem", "Link"], [
["Alcohol use", "Relapse trigger (Merck) — see alcohol-adult"],
["Depression/anxiety", "Common; quitting improves mood long-term"],
["Other substance use", "See substance-use-adult"],
["Oral lesions", "See oral-cancer, oral-submucous-fibrosis"]])}
` },

{ id: "invest", title: "Tests", html: `
<ul><li>No test needed to treat; exhaled CO monitor motivates where available ${LB.exp()}.</li><li>Screen for COPD, BP, diabetes, lipids as per NCD protocols.</li></ul>
` },

{ id: "staging", title: "Quit plan tool", html: `
<p>Enter product, amount and time to first use, and tick readiness and medical factors: the tool scores dependence and builds a quit plan (Merck). Doses are standard labelling ${LB.exp()}.</p>
<div class="calc" data-calc="tobquit"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Behavioural (Merck)</h4>
<ul>
<li>Clear, personal advice to quit; set a quit date within 2 weeks; tell family and friends; remove tobacco, lighters, spittoons ${r(1)}.</li>
<li>Plan for cravings: delay, drink water, deep breaths, chew sugar-free gum, avoid alcohol and doma triggers.</li>
<li>Follow-up within the first week and again later; relapse is common — encourage another attempt.</li>
</ul>
<h4>Medicines (where available)</h4>
<ul>
<li>Combination NRT: patch 21 mg/24 h (≥ 10 cigarettes/day) or 14 mg plus 2–4 mg gum/lozenge for cravings, 8–12 weeks then taper (Merck; doses standard).</li>
<li>Varenicline 1 mg twice daily (after a 1-week titration) for 12 weeks; monitor mood (Merck).</li>
<li>Bupropion SR 150 mg daily then twice daily; avoid with seizures or eating disorders.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Caution"], [
["Nicotine patch", "21 mg/24 h (14 mg if < 10/day), taper over 8–12 weeks", "Skin irritation; remove at night if vivid dreams"],
["Nicotine gum/lozenge", "2 mg (4 mg if first use within 30 min) as needed", "Chew-and-park technique"],
["Varenicline", "0.5 mg daily ×3 d, 0.5 mg twice daily ×4 d, then 1 mg twice daily", "Nausea; monitor mood; avoid with active suicidality (Merck)"],
["Bupropion SR", "150 mg daily ×3 d then 150 mg twice daily", "Seizure risk"]])}
<p>None are on the Bhutan NEML 2025 ${r(3)}.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Counselling first; NRT if needed is safer than smoking " + LB.exp()],
["Adolescents", "Prevention; counselling; NRT for dependent older teens " + LB.exp()],
["Heart disease", "NRT is safe (expert)"],
["Mental illness", "Higher smoking rates; quitting helps; monitor dose of clozapine/olanzapine (smoking induces metabolism) " + LB.exp()],
["TB patients", "Quitting improves outcomes " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young man chewing baba 20 times a day, not ready", "Brief advice; check mouth; offer help next visit"],
["Smoker after heart attack wants to quit", "Combination NRT; quit date now; cardiac rehab"],
["Relapsed after 2 weeks at a party", "Normalise; plan alcohol triggers; new quit date"],
["Pregnant smoker", "Counselling, home smoke-free; NRT if needed"]])}
` },

{ id: "complications", title: "Complications of tobacco", html: `${tbl(["Complication", "Source"], [
["Cancers (lung, oral, oesophagus, bladder)", "Merck"],
["COPD, heart attack, stroke", "Merck"],
["Pregnancy: low birth weight, stillbirth", "Merck"],
["Oral submucous fibrosis, leukoplakia", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Week 1, week 4, 3 months (Merck: first week essential).</li><li>Ask about tobacco again at every later visit.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tobacco user", [F.s("Ask and advise"), F.a, F.d("Ready to quit?"), F.a, F.b([["Yes", F.e("Quit date ≤ 2 weeks; support; NRT/varenicline if available; follow-up week 1")], ["No", F.e("Motivational talk; offer help next visit")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking", "Missed chance", "Ask every visit"],
["Advising 'cut down'", "Rarely leads to quitting", "Quit date, abstinence"],
["Single NRT at low dose", "Under-treatment", "Combination NRT"],
["Ignoring chewing tobacco", "Oral cancer missed", "Ask about all forms; examine mouth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "List the 5 A's.", "Ask, Advise, Assess, Assist, Arrange (Merck).")}
${qa("Student", "Is chewing tobacco safer than smoking?", "No — all tobacco products contain carcinogens (Merck).")}
${qa("Intern/MO", "Which NRT approach is most effective?", "Combination of patch with a short-acting form; comparable to varenicline (Merck).")}
${qa("Specialist", "Why might clozapine levels rise after quitting smoking?", "Smoking induces CYP1A2; stopping reduces clearance.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Smoking cessation. <a href="https://www.merckmanuals.com/professional/special-subjects/tobacco-use/smoking-cessation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Smoking and other tobacco use. <a href="https://www.merckmanuals.com/professional/special-subjects/tobacco-use/smoking-and-other-tobacco-use" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No cessation section; no cessation drugs on NEML"],
["Merck smoking and cessation", "<span class='pass'>Read directly</span>", "5 A's, NRT, varenicline"],
["Doses, HSI, pregnancy/adolescent advice, Bhutan law and services", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "tobquit"]], "qc")}` }
]
});
