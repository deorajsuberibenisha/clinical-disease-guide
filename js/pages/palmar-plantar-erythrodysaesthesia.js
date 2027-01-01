/* Palmar-plantar erythrodysaesthesia — NEW (batch N-461, 22 Dec 2026). Related: hand-foot-dermatitis, chemo-symptoms, oral-mucositis, colorectal-cancer-adult, breast-cancer-adult, cancer-survivorship, psoriasis, bleomycin-lung-toxicity, cisplatin-nephrotoxicity, methotrexate-toxicity. Sources (search summaries): PMC7232019 and Oncology Reviews narrative review (World Health Organization and National Cancer Institute grading with a proposed scale for skin of colour; grading guiding dose delays and reductions; treatment modification as the only proven management, recommended in capecitabine; topical urea, pyridoxal and lactic acid used prophylactically; concomitant diclofenac described as an effective strategy); a patent-document case series on twice-daily urea moisturiser reducing desquamation and pain; a 2024 real-world study describing urea cream as standard preventive care at the start of capecitabine; SOLTI-0701/NU07B1 protocol dose-modification table whose detail was not retrieved. The framing as the commonest reason patients stop effective oral chemotherapy and the habit of asking at every review, the predictable clinical sequence to explain in advance, the mechanical prevention package, the distinction between fluoropyrimidine and multikinase inhibitor patterns, and the primacy of dose interruption and reduction over topical and systemic measures recalled, marked. Calculator: ppecalc. */
registerPage({
id: "palmar-plantar-erythrodysaesthesia",
title: "Palmar-plantar erythrodysaesthesia",
subtitle: "Reviews and real-world studies (via search summary): the World Health Organization and National Cancer Institute systems are the common grading scales, the latter also counting effects on daily activities, and a third scale has been proposed for patients with skin of colour, with accurate grading guiding decisions about dose delays, dose reductions and other treatment changes; one review states that treatment modification, meaning interruption or dose reduction, is the only proven way to manage the condition, and this is recommended for patients on capecitabine, while a trial protocol lays out dose modifications by grade whose detail was not retrieved; evidence for topical urea is limited, a case series reporting that patients applied a urea-containing moisturiser twice daily with reduced desquamation and pain allowing cycles to be completed on schedule, which is small and uncontrolled, while a 2024 real-world study describes urea cream as standard preventive care at the start of capecitabine treatment; a narrative review reports that concomitant diclofenac with capecitabine represents an effective clinical strategy for alleviating the condition, and another states that topical agents such as urea, pyridoxal and lactic acid can be used prophylactically; a full verified dose-modification table was not retrieved. Recalled: the reason this deserves a chapter of its own is that it is the commonest reason patients stop oral chemotherapy that is working, and it is almost always managed too late — the complaint of tingling and tenderness in the palms and soles is dismissed as minor while the patient quietly stops taking the tablets, so the habit that matters is to ASK about hands and feet at every review and to act on grade 1 rather than waiting for blistering; the clinical sequence is predictable and should be explained to the patient in advance: dysaesthesia and tingling first, then symmetrical erythema and swelling of the palms and soles confined to pressure areas, then desquamation, fissuring and blistering severe enough to prevent walking or holding objects, which is how the condition disables a patient who is otherwise well; the practical prevention that costs nothing is mechanical — avoid hot water, tight shoes, manual work, prolonged standing and friction for the first weeks of each cycle, keep the hands and feet cool and moisturised with a urea-containing cream from day one, and pare hyperkeratosis before treatment starts; the drug distinctions worth knowing are that capecitabine and liposomal doxorubicin cause the classic pressure-area picture while the multikinase inhibitors such as sorafenib and sunitinib cause a different, more localised hyperkeratotic reaction at pressure points that appears earlier and responds to callus paring; and the treatment that actually works is dose interruption until recovery followed by dose reduction, since topical measures, pyridoxine and systemic steroids have weak or absent evidence — so the conversation to have is about protecting the ability to continue treatment at a lower dose rather than persisting at full dose until the patient stops altogether.",
age: "Adults", specs: ["onc","derm"],
keywords: ["palmar-plantar erythrodysaesthesia","hand-foot syndrome","commonest reason patients stop oral chemotherapy","ask about hands and feet every review","act at grade 1","urea cream from day one","avoid heat and friction","dose interruption then reduction"],
related: ["hand-foot-dermatitis","chemo-symptoms","oral-mucositis","colorectal-cancer-adult","breast-cancer-adult","cancer-survivorship","psoriasis","bleomycin-lung-toxicity","cisplatin-nephrotoxicity","methotrexate-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The commonest reason patients stop oral chemotherapy that is working — usually because tingling palms are dismissed as minor while the patient quietly stops the tablets. ASK about hands and feet at every review and act at GRADE 1. The treatment that works is dose interruption then reduction; urea cream, heat and friction avoidance protect the ability to continue.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Every review.</p></div>
<div><h4>Act</h4><p>At grade 1.</p></div>
<div><h4>Where</h4><p>Pressure areas.</p></div>
<div><h4>Avoid</h4><p>Heat, friction.</p></div>
<div><h4>Cream</h4><p>Urea, day one.</p></div>
<div><h4>Works</h4><p>Dose change.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, explain the sequence before starting capecitabine: tingling, then redness and swelling of the palms and soles at pressure areas, then peeling and cracking. Advise cool water, loose footwear, no manual work or prolonged standing in the first weeks of each cycle, and urea-containing cream from day one. Ask about hands and feet at every visit and interrupt the dose at grade 2 rather than losing the treatment altogether ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A dose-limiting skin toxicity of several cytotoxic and targeted drugs ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Drug excreted in eccrine sweat accumulates in palmar and plantar skin, with pressure and heat increasing delivery, so lesions follow pressure areas.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Topical and systemic measures rest on weak evidence; a verified dose-modification table was not retrieved.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Dysaesthesia and tingling of palms and soles first, then symmetrical erythema and swelling confined to PRESSURE AREAS.</li><li>Desquamation, fissuring and blistering severe enough to prevent walking or holding objects.</li><li>Multikinase inhibitors give an earlier, more localised hyperkeratotic reaction at pressure points.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Hand eczema or contact dermatitis", "Exposure history, not confined to pressure areas"],["Palmoplantar psoriasis", "Well-demarcated scaly plaques, nail change"],["Tinea manuum or pedis", "Unilateral, scaling border, mycology positive"],["Erythromelalgia", "Episodic burning with heat, relieved by cooling"],["Graft-versus-host disease", "Transplant history, wider rash"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; grade at every review using a recognised scale, including effect on daily activities.</li><li>Photograph and record the grade to track response to dose change.</li><li>Swab or scrape only where infection or fungal disease is suspected.</li></ul>
` },

{ id: "staging", title: "Hand-foot syndrome tool", html: `
<p>Enter the grade, cycle number and drug and note the measures in place: the tool advises on dose and prevention.</p>
<div class="calc" data-calc="ppecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>DOSE INTERRUPTION until recovery, then dose reduction — the only proven management.${r(1,2)}</li><li>Urea-containing cream from day one; topical pyridoxal or lactic acid have been used prophylactically.</li><li>Mechanical protection: avoid hot water, tight shoes, manual work, prolonged standing and friction in the first weeks of each cycle; pare hyperkeratosis before starting.</li><li>Concomitant ${dr("diclofenac")} with capecitabine has been described as an effective strategy; ${dr("paracetamol")} for pain.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Systemic corticosteroids and ${dr("pyridoxine")} have weak or absent evidence; do not rely on them in place of dose change.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients on multikinase inhibitors: expect the earlier hyperkeratotic pattern, which responds to callus paring.</li><li>Patients with skin of colour: erythema is harder to see — a separate scale has been proposed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient stops tablets silently", "Ask about hands and feet at every review"],["Grade 1 dismissed", "Act now — prevention is easier than rescue"],["Cannot walk or grip", "Interrupt the dose and restart lower"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection of fissures, loss of function, treatment interruption or abandonment of effective therapy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess the grade at each cycle and document the dose plan; continue skin care between cycles.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tingling or sore palms and soles on chemotherapy", [F.s("Grade the reaction, including effect on daily activities; review the drug, cycle and skin care in place"), F.a, F.d("Grade 2 or worse, or interfering with daily activities?"), F.b([["Yes", F.e("Interrupt the dose until recovery, then reduce; intensify skin care and mechanical protection")], ["No", F.e("Grade 1: start urea cream and protection now, and review at the next visit")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing grade 1", "Patient stops effective treatment", "Act early and ask every review"],["Relying on creams alone", "Only dose change is proven", "Interrupt and reduce"],["Missing it in dark skin", "Erythema less visible", "Ask about symptoms and function"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where are the lesions found?", "Palms and soles, at pressure areas.")}
${qa("Intern/MO", "What is the proven management?", "Dose interruption then reduction.")}
${qa("Specialist", "How does the multikinase inhibitor pattern differ?", "Earlier and more localised hyperkeratosis at pressure points.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hand-foot syndrome: grading and management (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7232019" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Coming to grips with hand-foot syndrome (via search summary). <a href="https://www.cancernetwork.com/view/coming-grips-hand-foot-syndrome" target="_blank" rel="noopener">Cancer Network</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Grading scales including one for skin of colour, treatment modification as the only proven management, limited urea evidence and real-world use, diclofenac and prophylactic topical agents", "<span class='warn'>Search summary</span>", "Reviews/real-world studies"],["Framing as the commonest reason for stopping effective oral chemotherapy and asking at every review, the clinical sequence, mechanical prevention, fluoropyrimidine versus multikinase patterns, primacy of dose change", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppecalc"]], "qc")}
` }
]
});
