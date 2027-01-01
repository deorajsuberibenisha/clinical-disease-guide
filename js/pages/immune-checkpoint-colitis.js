/* Immune checkpoint inhibitor colitis — NEW (batch N-462, 22 Dec 2026). Related: immune-checkpoint-inhibitor-toxicity, clostridioides-difficile, crohns-adult, ibd-child, colorectal-cancer-adult, chemo-symptoms, sepsis-adult, palmar-plantar-erythrodysaesthesia, drug-induced-liver-injury, capecitabine-dpd-deficiency. Sources (search summaries): Springer Current Treatment Options in Gastroenterology 2019 review and PubMed 39816545 narrative review (4 to 6 weeks of steroids first line with selective immunosuppression for non-responders; comparable efficacy of infliximab and vedolizumab with onset delayed about 5 days for vedolizumab; no standardised guidelines); British Society of Gastroenterology guidance (early escalation to infliximab in mucosal ulceration or extensive colitis; vedolizumab, calcineurin inhibitors and mycophenolate mofetil after infliximab failure; insufficient evidence for a formal guideline); ASCO Daily News summary (steroids as mainstay then selective immunosuppression; ustekinumab, tofacitinib and faecal transplant considered after two doses of infliximab or vedolizumab fail). Grading thresholds and steroid doses from the oncology society guideline were not retrieved. The danger of antimotility drugs and the habit of asking about immunotherapy, the infective work-up before immunosuppression and the prognostic value of mucosal ulceration, the timing and agent-specific risk, the emphasis on speed with a 48 to 72 hour response check and a slow taper, and the preference for vedolizumab where rechallenge is planned recalled, marked. Calculator: icicolcalc. */
registerPage({
id: "immune-checkpoint-colitis",
title: "Immune checkpoint inhibitor colitis",
subtitle: "Reviews and society guidance (via search summary): corticosteroids remain the main treatment with selective immunosuppression reserved for refractory cases, one source describing a practice of 4 to 6 weeks of steroids as first-line therapy followed by selective immunosuppressive therapy with infliximab or vedolizumab in patients who do not respond, and an oncology society news summary describing the same pattern; British Society of Gastroenterology guidance allows earlier escalation, suggesting that early escalation to infliximab should be considered in patients with mucosal ulceration or extensive colitis, and for patients not responding to infliximab lists vedolizumab, calcineurin inhibitors and mycophenolate mofetil as options; the efficacy of infliximab and vedolizumab is described as comparable, with a slight delay of effect onset from vedolizumab by 5 days; for refractory disease, ustekinumab, tofacitinib and faecal transplant can be equally considered based on centre expertise after 2 doses of infliximab or vedolizumab fail; the British Society of Gastroenterology authors state that there is insufficient evidence for a formal guideline, and a 2019 review notes that no standardised guidelines exist in the management of these adverse events; the oncology society guideline's grading thresholds and exact steroid dosing were not retrieved. Recalled: the single most consequential difference between this and ordinary infective diarrhoea is that it is TREATED BY IMMUNOSUPPRESSION, so an antimotility agent given reflexively for \"traveller's diarrhoea\" in a patient on immunotherapy can precipitate toxic megacolon and perforation, and the habit that prevents this is to ask every patient with diarrhoea whether they are on immunotherapy and to treat any grade 2 or worse diarrhoea in such a patient as colitis until proved otherwise; the investigations that must happen before steroids are a stool test for Clostridioides difficile and other pathogens and a cytomegalovirus assessment, because immunosuppressing an infective colitis is the harm to avoid, and flexible sigmoidoscopy with biopsy is both diagnostic and prognostic since MUCOSAL ULCERATION predicts steroid failure and argues for early infliximab rather than a watchful taper; the timing to expect is 5 to 10 weeks after starting a cytotoxic T-lymphocyte antigen 4 inhibitor such as ipilimumab, which causes colitis far more often and more severely, and later and less often with programmed death 1 inhibitors, while combination therapy is the highest risk; the management principle that matters is SPEED — high-dose corticosteroid started promptly, with response judged at 48 to 72 hours rather than a week, escalating to infliximab if the patient has not improved, and a steroid taper over at least 4 to 6 weeks because rapid tapering is the commonest cause of relapse; and the decision about restarting immunotherapy belongs to the oncology team, but vedolizumab is often preferred as the escalation agent where rechallenge is planned because its action is gut-selective and may interfere less with the antitumour response.",
age: "Adults", specs: ["onc","gi"],
keywords: ["immune checkpoint inhibitor colitis","ask every diarrhoea about immunotherapy","never give antimotility drugs","exclude C difficile and cytomegalovirus first","mucosal ulceration predicts steroid failure","judge response at 48 to 72 hours","taper over 4 to 6 weeks","ipilimumab worst"],
related: ["immune-checkpoint-inhibitor-toxicity","clostridioides-difficile","crohns-adult","ibd-child","colorectal-cancer-adult","chemo-symptoms","sepsis-adult","palmar-plantar-erythrodysaesthesia","drug-induced-liver-injury","capecitabine-dpd-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask EVERY patient with diarrhoea whether they are on immunotherapy: this colitis is treated by immunosuppression, and an antimotility drug given for presumed infection can precipitate toxic megacolon. Exclude Clostridioides difficile and cytomegalovirus BEFORE steroids. Sigmoidoscopy is prognostic — MUCOSAL ULCERATION predicts steroid failure and argues for early infliximab.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Immunotherapy?</p></div>
<div><h4>Never</h4><p>Loperamide.</p></div>
<div><h4>First</h4><p>Stool, CMV.</p></div>
<div><h4>Scope</h4><p>Ulcers matter.</p></div>
<div><h4>Judge</h4><p>At 48-72 hours.</p></div>
<div><h4>Taper</h4><p>Slowly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a patient on immunotherapy with diarrhoea should never be given ${dr("loperamide")} as for traveller's diarrhoea. Send stool for Clostridioides difficile and pathogens, start high-dose ${dr("methylprednisolone")} or ${dr("prednisolone")} promptly once infection is being excluded, and judge the response at 48 to 72 hours rather than a week. Escalate to ${dr("infliximab")} if there is no improvement, and taper over at least 4 to 6 weeks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Immune-related colitis from checkpoint blockade ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of peripheral tolerance with T-cell-mediated mucosal inflammation; cytotoxic T-lymphocyte antigen 4 blockade causes it more often and more severely than programmed death 1 blockade.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No standardised guideline exists and the society authors judged the evidence insufficient for one.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Diarrhoea with urgency, blood or mucus, abdominal pain, typically 5 to 10 weeks after an ipilimumab-containing regimen and later with programmed death 1 inhibitors.</li><li>Endoscopic mucosal ulceration or extensive colitis, which predicts steroid failure.</li><li>Other immune-related events in the same patient; combination therapy carries the highest risk.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Clostridioides difficile infection", "Toxin or nucleic acid positive — exclude BEFORE steroids"],["Cytomegalovirus colitis", "Biopsy with immunohistochemistry or polymerase chain reaction"],["Infective gastroenteritis", "Travel, pathogens on stool testing"],["Inflammatory bowel disease", "Longer history, typical endoscopic pattern"],["Chemotherapy-related diarrhoea", "Regimen and timing; no ulceration"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stool for Clostridioides difficile and enteric pathogens, and cytomegalovirus assessment, BEFORE immunosuppression.</li><li>Flexible sigmoidoscopy with biopsy — diagnostic and prognostic; look for mucosal ulceration.</li><li>Inflammatory markers, faecal calprotectin, and imaging where perforation or megacolon is suspected.</li></ul>
` },

{ id: "staging", title: "Checkpoint colitis tool", html: `
<p>Enter stool frequency, weeks on treatment and findings: the tool grades and sets escalation.</p>
<div class="calc" data-calc="icicolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-dose corticosteroid promptly, with response judged at 48 to 72 hours rather than a week; taper over at least 4 to 6 weeks, since rapid tapering is the commonest cause of relapse.${r(1,2)}</li><li>${dr("infliximab")} if there is no improvement, or EARLY where there is mucosal ulceration or extensive colitis.</li><li>Vedolizumab as an alternative of comparable efficacy with onset about 5 days later; ${dr("ciclosporin")} or mycophenolate after infliximab failure; ustekinumab, tofacitinib or faecal transplant for refractory disease by centre expertise.</li><li>Do NOT give antimotility agents; hold the checkpoint inhibitor and involve the oncology team in rechallenge decisions.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vedolizumab is often preferred where rechallenge is planned, being gut-selective.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients on ipilimumab or combination therapy: highest risk and severity.</li><li>Patients with pre-existing inflammatory bowel disease: higher risk of severe disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diarrhoea assumed infective", "Ask about immunotherapy; avoid antimotility drugs"],["No response at 72 hours", "Escalate to infliximab"],["Relapse during taper", "Taper was too fast — extend it"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Toxic megacolon, perforation, severe dehydration, complications of immunosuppression, interruption of cancer treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor through the taper; plan rechallenge with the oncology team; document the event.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diarrhoea in a patient on immunotherapy", [F.s("Stool for Clostridioides difficile and pathogens, cytomegalovirus assessment, inflammatory markers; flexible sigmoidoscopy with biopsy; hold the checkpoint inhibitor"), F.a, F.d("Grade 2 or worse, or mucosal ulceration?"), F.b([["Yes", F.e("High-dose steroid now; infliximab early if ulcerated or no response at 48 to 72 hours; taper over 4 to 6 weeks")], ["No", F.e("Supportive care without antimotility drugs; review in 48 hours")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving loperamide", "Toxic megacolon and perforation", "Ask about immunotherapy first"],["Steroids before stool testing", "Immunosuppressing an infection", "Send tests as steroids start, and review results"],["Fast taper", "Relapse", "Taper over at least 4 to 6 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which drug class must be avoided?", "Antimotility agents such as loperamide.")}
${qa("Intern/MO", "When is the steroid response judged?", "At 48 to 72 hours.")}
${qa("Specialist", "Which endoscopic finding predicts steroid failure?", "Mucosal ulceration.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Treatment of immune checkpoint inhibitor-related colitis: narrative review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39816545/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Management of checkpoint inhibitor colitis (via search summary). <a href="https://dailynews.ascopubs.org/do/10.1200/ADN.22.201191/full/" target="_blank" rel="noopener">ASCO Daily News</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroids first line with 4 to 6 week course, selective immunosuppression for non-responders, early infliximab for ulceration or extensive colitis, comparable infliximab and vedolizumab efficacy with 5-day onset difference, refractory options, absence of standardised guidelines", "<span class='warn'>Search summary</span>", "Reviews/BSG/ASCO news"],["Danger of antimotility drugs and asking about immunotherapy, infective work-up before immunosuppression, prognostic value of ulceration, timing and agent-specific risk, 48 to 72 hour response check and slow taper, vedolizumab where rechallenge is planned", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "icicolcalc"]], "qc")}
` }
]
});
