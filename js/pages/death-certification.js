/* Death certification (medical certificate of cause of death) — NEW (batch N-116, 15 Dec 2026).
   Related: assault-medicolegal, palliative-care, medical-certification, sepsis-adult, stroke-adult, tb-adult.
   Sources read: WHO, Cause of death standards page (underlying cause definition — the disease or injury which initiated the train of morbid
   events leading directly to death, or the circumstances of the accident or violence; certifier indicates the conditions leading directly
   to death and antecedent conditions; ICD-11 coding; verbal autopsy for deaths without a doctor). Search summaries: UNESCAP Handbook for doctors
   on cause-of-death certification, CDC handbook (Part 1 from direct cause on line a back to the underlying cause on the lowest line; use
   consecutive lines; one cause only → line a; modes of dying such as cardiac arrest are not causes; Part 2 contributing conditions, never the
   start of the sequence; interval from onset to death). Bhutan: civil registration and medico-legal rules not read — marked local. No image used. */
registerPage({
id: "death-certification",
title: "Death certification (cause of death)",
subtitle: "The death certificate is the source of a country's cause-of-death statistics. Write the chain from the final disease back to the condition that started it, one condition per line, with the underlying cause on the lowest line — and never write 'cardiac arrest' or 'old age' as the cause.",
age: "All ages", specs: ["medicine"],
keywords: ["death certificate", "medical certificate of cause of death", "MCCD", "cause of death", "underlying cause of death", "certifying death", "ICD-11 mortality", "verbal autopsy", "unnatural death", "brought dead"],
related: ["assault-medicolegal", "palliative-care", "medical-certification", "sepsis-adult", "stroke-adult", "tb-adult"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The <b>underlying cause</b> is the disease or injury that started the chain leading to death (WHO).${r(1)} Part 1: direct cause on line (a), then 'due to' back to the underlying cause on the lowest line; Part 2: other contributing conditions (WHO handbook).${r(2)} <b>Modes of dying</b> (cardiac arrest, respiratory arrest) are not causes (handbook).${r(2)}</p>
<div class="glance">
<div><h4>Line (a)</h4><p>Direct cause.</p></div>
<div><h4>Lowest line</h4><p>Underlying.</p></div>
<div><h4>One</h4><p>Per line.</p></div>
<div><h4>Part 2</h4><p>Contributing.</p></div>
<div><h4>Never</h4><p>Cardiac arrest.</p></div>
<div><h4>Unnatural</h4><p>Police.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Deaths are registered through the civil registration system; hospitals complete the medical certificate ${LB.loc()}. Unnatural, sudden unexplained and in-custody deaths go to police and medico-legal examination before certification ${LB.loc()}. Good certificates improve Bhutan's mortality statistics used for health planning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The WHO form", html: `
${tbl(["Part", "Content"], [
["1 (a)", "Disease directly leading to death"],
["1 (b)(c)(d)", "Antecedent causes, 'due to'"],
["Lowest line used", "Underlying cause"],
["2", "Other significant conditions contributing"],
["Interval column", "Onset to death"]])}
<p>(WHO handbook via summary)</p>
` },

{ id: "patho", title: "Why it matters", html: `<p>Mortality statistics use the single underlying cause (WHO) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Uncertain cause", "Write 'unknown'", "Best clinical judgement ('probable')", "Best judgement; state 'probable' " + LB.exp()]])}
` },

{ id: "presentation", title: "Examples", html: `
${tbl(["Line", "Example 1", "Example 2"], [
["(a)", "Aspiration pneumonia", "Hepatic failure"],
["(b)", "Intracerebral haemorrhage", "Alcoholic cirrhosis"],
["(c)", "Hypertension", "—"],
["Part 2", "Type 2 diabetes", "—"]])}
<p>${LB.exp()}</p>
` },

{ id: "ddx", title: "Common errors (handbook)", html: `
${tbl(["Error", "Fix"], [
["Mode of dying (cardiac arrest)", "Write the disease"],
["Blank lines in sequence", "Consecutive lines"],
["Two conditions on one line", "Separate"],
["Underlying cause in Part 2", "Move to Part 1"],
["Abbreviations", "Write in full " + LB.exp()]])}
` },

{ id: "invest", title: "Before certifying", html: `<ul><li>Confirm death; identity; review notes; examine body for injuries ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Death certificate checker", html: `
<p>Type the lines of Part 1 and Part 2: the tool flags modes of dying, gaps and multiple conditions, and names the underlying cause (WHO).</p>
<div class="calc" data-calc="mccdcheck"></div>
` },

{ id: "manage", title: "When not to certify", html: `
<ul>
<li>Injury, poisoning, violence, suicide, unknown cause, in custody, after procedure — inform police/medico-legal ${LB.exp()}.</li>
<li>See assault-medicolegal.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Drug-related deaths (overdose, ADR) are unnatural — report ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Maternal deaths", "Notify; maternal death review " + LB.loc()],
["Neonatal/perinatal", "Perinatal certificate " + LB.exp()],
["Community deaths", "Verbal autopsy (WHO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Elderly found dead at home, known heart failure", "Certify if natural and consistent; else police"],
["'Cardiac arrest' on draft", "Replace with disease"],
["Death after a fall", "Unnatural — report"]])}
` },

{ id: "complications", title: "Consequences of poor certificates", html: `<p>Wrong statistics, missed unnatural deaths ${LB.exp()}.</p>` },

{ id: "followup", title: "Audit", html: `<p>Periodic audit of certificates ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Certifying a death", [F.s("Natural, known cause?"), F.a, F.b([["No", F.e("Police / medico-legal")], ["Yes", F.e("Part 1 chain + Part 2")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["'Cardiorespiratory arrest'", "Useless statistics", "Disease"],
["Certifying unnatural death", "Missed crime", "Report"],
["No intervals", "Incomplete", "Fill"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define underlying cause.", "Disease or injury initiating the chain leading to death (WHO).")}
${qa("Intern/MO", "Where does it go?", "Lowest used line of Part 1.")}
${qa("Specialist", "Diabetes not in chain?", "Part 2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Cause of death: standards and tools (ICD-11 mortality). <a href="https://www.who.int/standards/classifications/classification-of-diseases/cause-of-death" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">UNESCAP. Handbook for doctors on cause-of-death certification; CDC Physicians' handbook on medical certification of death (via search summaries).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WHO cause-of-death page", "<span class='pass'>Read directly</span>", "Definition"],
["UNESCAP/CDC handbooks", "<span class='warn'>Search summaries</span>", "Form rules"],
["Bhutan CRVS, medico-legal", "<span class='warn'>Local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "mccdcheck"]], "qc")}` }
]
});
