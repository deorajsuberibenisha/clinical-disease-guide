/* Elder abuse and neglect — NEW (batch N-105, 14 Dec 2026).
   Related: older-people-health, dementia-adult, intimate-partner-violence, assault-medicolegal, pressure-ulcer, depression-adult,
   nutrition-adult.
   Sources read: Bhutan STG 2024 — no elder abuse section (searched). Merck Manual Professional, Elder abuse (types: physical, sexual,
   psychological, financial exploitation, neglect; ~12% experience multiple types; risk factors: cognitive impairment (financial abuse
   and neglect), shared living, perpetrator dependence on the older adult, caregiver strain; suggestive situations: delay seeking care,
   discrepant accounts, injury incompatible with explanation; interview alone; document in patient's own words; assess caregiver
   capacity; consequences include injury, hospitalisation, premature death). Marked: screening question, capacity, Bhutan agencies
   and legal framework (expert/local). No image used. */
registerPage({
id: "elder-abuse",
title: "Elder abuse and neglect",
subtitle: "Older people can be hurt, neglected, threatened or have their money and land taken — usually by family or carers they depend on. It is hidden, under-reported and linked to injury and early death. Health workers are often the only outsiders who see the person; asking privately and documenting carefully can change everything.",
age: "Older adults (≥ 60)", specs: ["medicine", "ph", "psych"],
keywords: ["elder abuse", "elder mistreatment", "neglect of older person", "financial exploitation", "caregiver neglect", "self-neglect", "abuse of older adults", "older person safety", "carer stress"],
related: ["older-people-health", "dementia-adult", "intimate-partner-violence", "assault-medicolegal", "pressure-ulcer", "depression-adult", "nutrition-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect abuse when there is <b>delay in seeking care</b>, <b>stories that differ</b> or do not fit the injury, unexplained bruises, malnutrition, pressure sores or missing money (Merck).${r(1)} <b>Interview the older person alone</b>, examine fully and document in their own words (Merck).${r(1)} Cognitive impairment raises the risk of neglect and financial abuse.</p>
<div class="glance">
<div><h4>Types</h4><p>Physical, emotional, sexual, financial, neglect.</p></div>
<div><h4>Clue</h4><p>Story does not fit.</p></div>
<div><h4>Interview</h4><p>Alone.</p></div>
<div><h4>Record</h4><p>Own words, body map.</p></div>
<div><h4>Capacity</h4><p>Respect choices.</p></div>
<div><h4>Carer</h4><p>Support and respite.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers elder abuse ${r(2)}. Most older Bhutanese live with family; land transfer and pension money can be sources of exploitation, and older people in remote villages may be left alone when the young migrate ${LB.loc()}. Help: hospital medical social workers, the police Women and Child Protection Unit, gewog administration, and the National Commission for Women and Children for domestic violence cases under the Domestic Violence Prevention Act 2013 ${LB.loc()}. The Royal Society for Senior Citizens supports older people ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Examples (Merck)"], [
["Physical", "Hitting, pushing, restraint, over-sedation"],
["Psychological", "Threats, humiliation, isolation"],
["Sexual", "Any sexual contact without consent"],
["Financial", "Taking pension, land, forcing signatures"],
["Neglect", "Not giving food, water, medicines, hygiene, care"],
["Self-neglect", "Older person unable to care for self, living alone " + LB.exp()]])}
<p>About 12% of victims experience more than one type (Merck) ${r(1)}.</p>
` },

{ id: "patho", title: "Why it happens", html: `
${F.chart("Risk (Merck)", [F.b([["Older person", F.e("Dementia, dependence, isolation")], ["Carer", F.e("Strain, alcohol, mental illness, financial dependence on the older person")], ["Setting", F.e("Shared living, poverty, family conflict")]]), F.a, F.e("Abuse or neglect")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Approach", "This guide"], [
["Routine screening", "Evidence limited", "Ask frail/dependent older people privately " + LB.exp()],
["Mandatory reporting", "Varies by country", "Follow Bhutanese law; respect a competent person's wishes " + LB.loc()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Injuries: bruises of different ages, grip marks on arms, burns, fractures, injuries to face, neck, back (Merck) ${r(1)}.</li>
<li>Neglect: dehydration, weight loss, pressure sores, poor hygiene, untreated conditions, missed medicines.</li>
<li>Behaviour: fear, withdrawal, carer answers for the patient or refuses to leave.</li>
<li>Financial: unpaid bills, sudden transfer of land or money, unexplained poverty.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Falls", "Consistent story, fall pattern (see older-people-health)"],
["Bruising from anticoagulants, steroids, thin skin", "Forearm senile purpura"],
["Dementia-related weight loss", "Gradual, with cognitive decline"],
["Self-neglect from depression", "Living alone, no carer"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Full skin exam with body map/photos", "Documentation (Merck)"],
["Weight, albumin, electrolytes, urea", "Neglect, dehydration"],
["X-rays", "Suspected fractures"],
["Drug levels", "Over-sedation " + LB.exp()],
["Cognitive screen", "Capacity, dementia"]])}
` },

{ id: "staging", title: "Elder abuse tool", html: `
<p>Tick warning signs and risk factors: the tool rates suspicion and lists next steps (Merck; local agencies).</p>
<div class="calc" data-calc="elderabuse"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Safety: treat injuries; admit if unsafe at home ${LB.exp()}.</li>
<li>Interview alone, ask directly, document (Merck) ${r(1)}.</li>
<li>Assess capacity: a competent person may decline help — respect, offer follow-up and a safety plan.</li>
<li>Involve social worker, trusted family, police/authorities when needed ${LB.loc()}.</li>
<li>Support carers: respite, home help, treat carer depression/alcohol use (Merck).</li>
<li>Financial abuse: help protect assets via trusted family, gewog officials ${LB.loc()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No specific medicines. Review sedative prescribing; avoid unnecessary benzodiazepines and antipsychotics in dementia ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Dementia", "Highest risk of neglect and financial abuse (Merck)"],
["Bedbound", "Pressure sores; neglect"],
["Living alone in villages", "Self-neglect " + LB.loc()],
["Care institutions", "Over-sedation, restraint " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Grandmother with grip-mark bruises; son answers all questions", "See her alone; document; social worker"],
["Bedbound man with stage 4 pressure sore, daughter exhausted", "Neglect from carer strain — admit, support carer"],
["Old man's land transferred while he has dementia", "Capacity assessment; involve authorities"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Injury, hospitalisation, premature death", "Merck"],
["Depression, anxiety", "Merck"],
["Financial ruin", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Planned visits (home visits by health workers) to check safety ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected elder abuse", [F.s("See alone; examine; document"), F.a, F.d("Immediate danger?"), F.a, F.b([["Yes", F.e("Admit/safe place; police; social worker")], ["No", F.e("Capacity; safety plan; carer support; follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Interviewing with the carer present", "Silence", "See alone"],
["Calling all bruises 'falls'", "Missed abuse", "Check pattern and story"],
["Ignoring carer strain", "Neglect continues", "Support carers"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name five types of elder abuse.", "Physical, psychological, sexual, financial, neglect (Merck).")}
${qa("Intern/MO", "Key interview step?", "Interview the older person alone (Merck).")}
${qa("Specialist", "Risk factor for financial abuse?", "Cognitive impairment (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Elder abuse. <a href="https://www.merckmanuals.com/professional/geriatrics/elder-abuse/elder-abuse" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["Merck elder abuse", "<span class='pass'>Read directly</span>", "Types, risk, signs, documentation"],
["Screening, capacity, Bhutan agencies and law", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "elderabuse"]], "qc")}` }
]
});
