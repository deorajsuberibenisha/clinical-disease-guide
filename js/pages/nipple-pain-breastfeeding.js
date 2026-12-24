/* Nipple pain and damage in breastfeeding — NEW (batch N-288, 22 Dec 2026). Related: breastfeeding, ankyloglossia, mastitis-preg, breast-engorgement, breast-abscess, oral-candidiasis, raynaud-phenomenon, postnatal-care, eczema, nipple-discharge. Sources: no search run for this topic this batch — content recalled from Academy of Breastfeeding Medicine protocols (ABM #26 persistent pain with breastfeeding, 2016; ABM #36 mastitis spectrum, 2022), WHO/UNICEF Baby-Friendly breastfeeding counselling course, NICE CKS Breastfeeding problems, LactMed (fluconazole, nifedipine, flucloxacillin compatibility), marked. Calculator: nipplepaincalc. */
registerPage({
id: "nipple-pain-breastfeeding",
title: "Nipple pain and damage in breastfeeding",
subtitle: "Some tenderness in the first week is common. Pain that persists beyond this, or causes cracks or bleeding, needs assessment, because it is a leading reason for early weaning. Causes (recalled; ABM and WHO/UNICEF breastfeeding guidance): Poor positioning and attachment: the most common cause. The nipple looks compressed or wedge-shaped after feeds; Tongue-tie (ankyloglossia); Infant oral anatomy or suck problems; Nipple vasospasm (Raynaud's): blanching then colour change, throbbing pain after feeds or in the cold; Infection: Staphylococcus aureus in cracked nipples; candida (overdiagnosed; consider with shiny, flaky areola, infant oral thrush, or burning pain after antibiotics); Dermatitis (eczema, contact), psoriasis; Milk bleb (white spot); Pump trauma (wrong flange size or high suction); Rarely Paget's disease (a persistent unilateral eczematous nipple: biopsy); Management: Observe a full feed; correct positioning and attachment (deep latch, baby's chin to breast, nose free); break suction with a finger before removing; Continue breastfeeding or expressing to prevent engorgement and mastitis; start on the less painful side; Wound care: expressed breast milk or purified lanolin; moist wound healing (hydrogel pads); avoid soap and drying agents; Infected cracks (pus, spreading redness): oral flucloxacillin or cephalexin (topical mupirocin for mild cases); culture if recurrent; Candida (mother and baby): topical miconazole or clotrimazole for the nipple, oral nystatin or miconazole gel for the infant (age-appropriate); oral fluconazole for deep breast pain only if confirmed or persistent; Vasospasm: keep warm, avoid caffeine and nicotine; nifedipine if severe; Refer tongue-tie for frenotomy if it impairs feeding; Analgesia: paracetamol or ibuprofen (compatible with breastfeeding); Lactation consultant or peer support;",
age: "Breastfeeding mothers and infants", specs: ["obg","paeds","neo"],
keywords: ["nipple pain breastfeeding","cracked bleeding nipples","positioning and attachment latch","tongue-tie ankyloglossia nipple pain","nipple vasospasm Raynaud","nipple thrush candida breastfeeding","infected nipple Staphylococcus aureus","lanolin breast milk healing","milk bleb","breast pump trauma flange","Paget disease nipple","early weaning prevention"],
related: ["breastfeeding","ankyloglossia","mastitis-preg","breast-engorgement","breast-abscess","oral-candidiasis","raynaud-phenomenon","postnatal-care","eczema","nipple-discharge"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent nipple pain is usually poor attachment — watch a feed and fix the latch, check for tongue-tie, keep feeding or expressing, heal cracks with breast milk or lanolin, and treat specific causes: infected cracks (flucloxacillin), confirmed thrush in mother and baby (topical antifungals), vasospasm (warmth, nifedipine), dermatitis; biopsy a persistent one-sided eczematous nipple.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Latch.</p></div>
<div><h4>Check</h4><p>Tongue-tie.</p></div>
<div><h4>Keep</h4><p>Feeding.</p></div>
<div><h4>Infection</h4><p>Flucloxacillin.</p></div>
<div><h4>Blanching</h4><p>Vasospasm.</p></div>
<div><h4>One-sided rash</h4><p>Paget's?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's high breastfeeding rates depend on early support — health workers at MCH clinics and postnatal wards should observe a feed for every mother with sore nipples, correct attachment, and refer suspected tongue-tie to paediatric or ENT services ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable cause of weaning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shallow latch → friction and compression → fissures → infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnosis and treatment of ductal candida.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, cracks, bleeding, blanching, flaky areola.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Mastitis, engorgement, dermatitis, Paget's disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Feed observation; swab if infected/recurrent; biopsy if persistent unilateral lesion.</li></ul>
` },

{ id: "staging", title: "Nipple pain cause finder", html: `
<p>Tick findings: the tool suggests likely causes and treatment.</p>
<div class="calc" data-calc="nipplepaincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fix latch, wound care, cause-specific treatment.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("mupirocin")}; ${dr("clotrimazole")}; ${dr("nystatin")}; ${dr("fluconazole")}; ${dr("nifedipine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm infants: weak suck, expressing.</li><li>Pumping mothers: flange fit.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wedge-shaped nipple after feeds", "Correct attachment"],["Blanching + throbbing after feeds", "Vasospasm — warmth, nifedipine"],["Persistent unilateral nipple eczema", "Biopsy — Paget's"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Mastitis, abscess, early weaning, maternal distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review within 48–72 h.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful nipples", [F.s("Observe feed"), F.a, F.d("Attachment poor?"), F.b([["Yes", F.e("Correct latch, check tongue-tie")], ["No", F.e("Infection/thrush/vasospasm/dermatitis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Advising to stop breastfeeding", "Engorgement, weaning", "Continue/express"],["Treating everything as thrush", "Missed latch issue", "Observe feed"],["Soap/alcohol on nipples", "Dryness", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Poor attachment.")}
${qa("Intern/MO", "Blanching nipple pain?", "Vasospasm.")}
${qa("Specialist", "Persistent unilateral nipple eczema?", "Biopsy for Paget's disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ABM Protocol #26. Persistent pain with breastfeeding (recalled, not searched). <a href="https://www.bfmed.org/protocols" target="_blank" rel="noopener">ABM</a></li>
<li id="ref-2">WHO/UNICEF. Breastfeeding counselling course (recalled). <a href="https://www.who.int/" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">NICE CKS. Breastfeeding problems (recalled). <a href="https://cks.nice.org.uk/" target="_blank" rel="noopener">NICE CKS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "nipplepaincalc"]], "qc")}
` }
]
});
