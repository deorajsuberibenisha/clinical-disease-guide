/* Oesophageal food bolus impaction — NEW (batch N-458, 22 Dec 2026). Related: swallowed-foreign-body, eosinophilic-oesophagitis, oesophageal-perforation, oesophageal-cancer-adult, achalasia-dysphagia, mallory-weiss-syndrome, gastroparesis, nausea-vomiting-adult, sepsis-adult, chronic-intestinal-pseudo-obstruction. Sources (search summaries): ESGE guideline on removal of foreign bodies, Endoscopy 2016, 10.1055/s-0042-100456 (medical treatment not to delay endoscopy, strong recommendation on low-quality evidence; gentle pushing of the bolus into the stomach with retrieval considered if unsuccessful; diagnostic work-up including histology alongside therapeutic endoscopy, strong recommendation on low-quality evidence); secondary summaries giving a 2 to 6 hour emergency window, preferably within 2 hours and at the latest within 6, with the original wording unconfirmed; Clin Exp Gastroenterol review (glucagon relatively safe and acceptable but not to delay removal); retrospective study of 213 episodes (glucagon effective in about a third overall but in none of 17 eosinophilic oesophagitis episodes versus 8 of 28 without); MSD Manual (biopsies to exclude eosinophilic oesophagitis where no organic cause is identified). The aspiration and pressure-necrosis rationale for early endoscopy, the saliva question as the key bedside discriminator, the harm of delay from ineffective drugs and the danger of blind bougie or emetics, the obligation to biopsy adults at the index endoscopy, and the age-related causes recalled, marked. Calculator: bolusacalc. */
registerPage({
id: "oesophageal-food-bolus",
title: "Oesophageal food bolus impaction",
subtitle: "ESGE guideline and studies (via search summary): the European Society of Gastrointestinal Endoscopy guideline on foreign body removal, published in Endoscopy in 2016, states that the effectiveness of medical treatment of oesophageal food bolus impaction is debated and therefore recommends that medical treatment should not delay endoscopy, a strong recommendation on low-quality evidence, while a review describes glucagon as relatively safe and thus an acceptable option whose use should not delay removal; a secondary summary of the guideline gives a 2 to 6 hour window for emergency intervention, covering sharp or battery foreign bodies and complete obstructions, with one source putting the target as emergent, preferably within 2 hours but at the latest within 6 hours, though the exact wording could not be confirmed in the original text; for the bolus itself the guideline suggests gently pushing the bolus into the stomach, and if this procedure is not successful retrieval should be considered; it also recommends a diagnostic work-up including histology alongside therapeutic endoscopy for food impaction, a strong recommendation on low-quality evidence, since for oesophageal lodgment of a food bolus with no identifiable organic cause biopsy specimens are collected to exclude eosinophilic oesophagitis; a retrospective study of 213 impaction episodes found glucagon worked in about a third of cases overall but in none of 17 episodes with eosinophilic oesophagitis compared with 8 of 28 without it, suggesting those patients are less likely to respond. Recalled: the message that changes practice most is that a food bolus is not a benign waiting game but a clock — complete obstruction means the patient cannot swallow their own saliva, so they are drooling and at risk of ASPIRATION, and the oesophageal mucosa is being pressure-necrosed, so an impaction left overnight risks perforation and the \"let us see if it passes by morning\" approach should be abandoned in favour of endoscopy within hours; the single most useful piece of information at the bedside is whether the patient can swallow their own secretions, because a patient spitting into a bowl needs endoscopy now while one who can drink water has a partial obstruction and a few hours of grace; the drugs commonly given — glucagon, fizzy drinks, buscopan, nifedipine — have weak evidence and the real harm they do is delay, while blind use of a bougie or an emetic is dangerous and contraindicated; the crucial follow-through is that in ADULTS, particularly men under 50, a food bolus is eosinophilic oesophagitis until proved otherwise, so biopsies must be taken from the proximal and distal oesophagus at the index endoscopy even when the mucosa looks normal, which is the step most often omitted and the reason these patients return with the same problem; and in older patients the cause is more often a peptic or malignant stricture, so every patient needs a plan for definitive assessment rather than discharge after disimpaction.",
age: "Adults, some children", specs: ["gi","emerg","ent"],
keywords: ["oesophageal food bolus","food impaction","cannot swallow saliva","drooling with chest discomfort","endoscopy within hours","push technique","biopsy for eosinophilic oesophagitis","do not wait overnight"],
related: ["swallowed-foreign-body","eosinophilic-oesophagitis","oesophageal-perforation","oesophageal-cancer-adult","achalasia-dysphagia","mallory-weiss-syndrome","gastroparesis","nausea-vomiting-adult","sepsis-adult","chronic-intestinal-pseudo-obstruction"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask one question: can the patient swallow their own saliva? A patient spitting into a bowl has complete obstruction, is at risk of aspiration and pressure necrosis, and needs endoscopy NOW — not in the morning. In adults, especially men under 50, take oesophageal biopsies at that endoscopy even if the mucosa looks normal: this is eosinophilic oesophagitis until proved otherwise.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Saliva?</p></div>
<div><h4>Drooling</h4><p>Scope now.</p></div>
<div><h4>Drugs</h4><p>Mostly delay.</p></div>
<div><h4>Push</h4><p>Gently, first.</p></div>
<div><h4>Biopsy</h4><p>Always, adults.</p></div>
<div><h4>Never</h4><p>Blind bougie.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, do not hold a drooling patient overnight hoping the bolus passes: arrange endoscopy within hours, since the mucosa is being pressure-necrosed and saliva is being aspirated. ${dr("glucagon")} and fizzy drinks may be tried but must not delay the scope, and a blind bougie or an emetic is dangerous. Take proximal and distal biopsies in every adult ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common emergency that is a clock, not a waiting game ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The bolus lodges at a stricture, ring or dysmotile segment; pressure causes mucosal ischaemia and, with time, necrosis and perforation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The exact emergency window wording could not be confirmed.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden dysphagia during a meal with retrosternal discomfort; inability to swallow saliva with drooling in complete obstruction.</li><li>Regurgitation of undigested food; risk of aspiration.</li><li>Features of the underlying cause: eosinophilic oesophagitis in younger adults, peptic or malignant stricture in older patients.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acute coronary syndrome", "Electrocardiogram and troponin; no meal relation"],["Oesophageal perforation", "Subcutaneous emphysema, sepsis, imaging"],["Achalasia", "Longstanding dysphagia to solids and liquids"],["Globus", "No true obstruction; can swallow"],["Sharp foreign body or battery", "History; needs emergency removal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Assess whether the patient can swallow saliva; oxygen saturation; look for surgical emphysema.</li><li>Endoscopy, which is both diagnostic and therapeutic; avoid barium before endoscopy.</li><li>Biopsies from proximal and distal oesophagus at the index endoscopy in adults; chest imaging if perforation is suspected.</li></ul>
` },

{ id: "staging", title: "Food bolus tool", html: `
<p>Enter the time impacted and note findings: the tool decides how urgently to scope.</p>
<div class="calc" data-calc="bolusacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Endoscopy within hours; within about 2 hours and at latest 6 where obstruction is complete or a sharp object or battery is suspected.${r(1,2)}</li><li>Gently push the bolus into the stomach; if that fails, retrieve it.</li><li>${dr("glucagon")} is acceptable but weakly effective and must not delay endoscopy; it rarely works in eosinophilic oesophagitis.</li><li>Take biopsies; arrange definitive assessment of the underlying cause before discharge.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug reliably clears a bolus; never give an emetic or pass a blind bougie.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Men under 50: eosinophilic oesophagitis is the likeliest cause.</li><li>Older patients: think peptic or malignant stricture and plan assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Patient drooling", "Endoscopy now; aspiration risk"],["Bolus in overnight", "Higher risk of necrosis and perforation — scope urgently"],["Normal-looking mucosa", "Still biopsy proximally and distally"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, mucosal necrosis, perforation and mediastinitis, stricture from repeated impaction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review histology and arrange treatment of the underlying cause; dietary advice and dilatation where needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden dysphagia during a meal", [F.s("Can the patient swallow saliva? Check saturation and for surgical emphysema; arrange endoscopy"), F.a, F.d("Complete obstruction with drooling?"), F.b([["Yes", F.e("Endoscopy now: push or retrieve, then biopsy")], ["No", F.e("Endoscopy within hours; still biopsy and plan definitive assessment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting until morning", "Necrosis, perforation, aspiration", "Scope within hours"],["Relying on drugs", "Delay is the real harm", "They must not postpone endoscopy"],["Not biopsying", "Eosinophilic oesophagitis missed; patient returns", "Biopsy every adult"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which bedside question matters most?", "Can the patient swallow their own saliva?")}
${qa("Intern/MO", "What is the first endoscopic manoeuvre?", "Gently push the bolus into the stomach.")}
${qa("Specialist", "Why biopsy a normal-looking oesophagus?", "To exclude eosinophilic oesophagitis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESGE guideline: removal of foreign bodies in the upper gastrointestinal tract (via search summary). <a href="https://www.thieme-connect.de/products/ejournals/html/10.1055/s-0042-100456?lang=en" target="_blank" rel="noopener">Endoscopy</a></li>
<li id="ref-2">Oesophageal foreign bodies (via search summary). <a href="https://www.msdmanuals.com/professional/gastrointestinal-disorders/bezoars-and-foreign-bodies/esophageal-foreign-bodies" target="_blank" rel="noopener">MSD Manual</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Advice that medical treatment must not delay endoscopy, push-then-retrieve approach, histology recommendation, glucagon response data, emergency window", "<span class='warn'>Search summary</span>", "ESGE 2016"],["Aspiration and pressure-necrosis rationale, the saliva question, harm of delay and danger of blind bougie or emetics, biopsy obligation, age-related causes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bolusacalc"]], "qc")}
` }
]
});
