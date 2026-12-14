/* Chronic cough in children, including chronic wet cough and protracted bacterial bronchitis (PBB) — NEW (batch N-107, 14 Dec 2026).
   Related: asthma-child, pneumonia-child, tb-child, pertussis, cystic-fibrosis, bronchiectasis-adult, primary-immunodeficiency, ent-foreignbody,
   adenoid-snoring-child.
   Sources read: Bhutan STG 2024 — cough covered within ARI/pneumonia/asthma/TB sections; no chronic cough in children section
   (searched). Merck Manual Professional, Cough in children (acute < 4 weeks vs chronic > 4 weeks; most chronic cough needs chest
   radiograph; foreign body suspicion in young children with sudden cough — inspiratory/expiratory films or CT; TB risk → CXR + TST/IGRA;
   clubbing → cystic fibrosis; paroxysmal cough → pertussis). KAAACI 2018 chronic cough guideline (PMC6182199, Europe PMC), citing
   ACCP/CHEST 2017: PBB definition (chronic wet cough, response to amoxicillin-clavulanate within 2 weeks), 2 weeks of antibiotics for
   chronic wet cough without pointers, further 2 weeks if persists; against empirical antihistamines; time-limited ICS trial for dry
   cough. Marked: co-amoxiclav dose, referral after 4 weeks, smoke exposure, Bhutan context (expert/local). No image used. */
registerPage({
id: "chronic-wet-cough-child",
title: "Chronic cough in children (wet cough, protracted bacterial bronchitis)",
subtitle: "A cough lasting more than four weeks in a child needs a careful look. A wet, rattly cough in a well young child is often protracted bacterial bronchitis, which clears with two weeks of the right antibiotic. Red flags point to an inhaled foreign body, TB, bronchiectasis or asthma.",
age: "Children < 15 years (especially < 6)", specs: ["paeds", "resp"],
keywords: ["chronic cough child", "chronic wet cough", "protracted bacterial bronchitis", "PBB", "persistent cough child", "rattly chest", "productive cough child", "cough pointers", "bronchiectasis child", "co-amoxiclav chronic cough"],
related: ["asthma-child", "pneumonia-child", "tb-child", "pertussis", "cystic-fibrosis", "bronchiectasis-adult", "primary-immunodeficiency", "ent-foreignbody", "adenoid-snoring-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic cough = <b>more than 4 weeks</b> (Merck).${r(1)} Look for <b>pointers</b>: sudden onset with choking, TB contact or weight loss, clubbing, poor growth, cough with feeds, paroxysms — and get a chest X-ray (Merck).${r(1)} A chronic <b>wet</b> cough without pointers → ${dr("coamoxiclav")} for 2 weeks, a further 2 weeks if still wet, then refer (ACCP 2017 via KAAACI 2018).${r(2)}</p>
<div class="glance">
<div><h4>> 4 weeks</h4><p>Chronic.</p></div>
<div><h4>Pointers</h4><p>Choking, TB, clubbing.</p></div>
<div><h4>CXR</h4><p>Most children.</p></div>
<div><h4>Wet</h4><p>2 weeks co-amoxiclav.</p></div>
<div><h4>Still wet</h4><p>2 more, then refer.</p></div>
<div><h4>Dry</h4><p>Asthma? smoke?</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers chronic cough in children ${r(3)}. TB remains common — always ask about a TB contact and check growth ${LB.loc()}. Wood-fire smoke indoors and second-hand tobacco smoke are frequent contributors in rural homes ${LB.loc()}. ${dr("coamoxiclav")} and ${dr("amoxicillin")} are on the NEML ${r(3)}. Avoid cough syrups and antihistamines, which are widely sold ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Clue"], [
["Post-viral cough", "After URTI, improving, dry"],
["Protracted bacterial bronchitis", "Wet cough, well child, < 6 years, responds to antibiotics (KAAACI 2018)"],
["Asthma", "Dry, nocturnal, wheeze, atopy"],
["Inhaled foreign body", "Sudden choking episode, unilateral signs (Merck)"],
["TB", "Contact, weight loss, fever (Merck)"],
["Pertussis", "Paroxysms, whoop, vomiting (Merck)"],
["Bronchiectasis, cystic fibrosis, immunodeficiency", "Persistent wet cough despite 4 weeks antibiotics, clubbing, poor growth"],
["Aspiration/reflux", "Cough with feeds, neurodisability"],
["Smoke exposure", "Tobacco, wood fire " + LB.exp()]])}
` },

{ id: "patho", title: "PBB mechanism", html: `
${F.chart("Protracted bacterial bronchitis (expert)", [F.e("Viral infection damages airway clearance"), F.a, F.e("Bacterial biofilm (H. influenzae, pneumococcus, Moraxella)"), F.a, F.e("Persistent neutrophilic bronchitis → wet cough"), F.a, F.e("Untreated recurrent PBB may progress to bronchiectasis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Common practice", "ACCP 2017 / KAAACI 2018", "This guide"], [
["Chronic wet cough", "Cough syrup", "2 weeks antibiotics", "Co-amoxiclav 2 weeks"],
["Antihistamines", "Often", "Against empirical use", "Avoid"],
["PBB overdiagnosis", "—", "Criteria non-specific", "Look for pointers first"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Duration, wet or dry, onset (choking), night cough, exercise, feeds; TB contact; growth; smoke exposure (Merck) ${r(1)}.</li>
<li>Examine: growth, clubbing, chest shape, crackles, wheeze, unilateral signs, ears/nose, heart.</li>
</ul>
` },

{ id: "ddx", title: "Red flags (cough pointers)", html: `
${tbl(["Pointer", "Think of"], [
["Choking episode", "Foreign body"],
["Weight loss, fever, contact", "TB"],
["Clubbing, failure to thrive", "Bronchiectasis, CF, immunodeficiency"],
["Cough since birth/with feeds", "Aspiration, TOF"],
["Haemoptysis", "Bronchiectasis, TB, foreign body"],
["Abnormal chest X-ray", "Specific disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Chest X-ray", "Most chronic cough (Merck)"],
["Inspiratory/expiratory CXR, bronchoscopy", "Foreign body (Merck)"],
["TST/IGRA, GeneXpert", "TB risk (Merck)"],
["Spirometry/peak flow", "Age ≥ 5–6, suspected asthma"],
["CT chest, sweat test, immunoglobulins", "Wet cough after 4 weeks of antibiotics " + LB.exp()]])}
` },

{ id: "staging", title: "Chronic cough tool", html: `
<p>Enter duration, age, weight, cough type and pointers: the tool gives the next step and antibiotic dose (Merck; ACCP 2017 via KAAACI 2018).</p>
<div class="calc" data-calc="wetcough"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause identified by pointers.</li>
<li>Chronic wet cough, no pointers: ${dr("coamoxiclav")} 22.5 mg/kg twice daily × 2 weeks ${LB.exp("dose")}; if still wet, further 2 weeks; if persists → refer (KAAACI 2018) ${r(2)}.</li>
<li>Dry cough: avoid smoke; if asthma features, time-limited inhaled steroid trial and review — stop if no response (KAAACI 2018).</li>
<li>No cough syrups, antihistamines or codeine ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Use"], [
[dr("coamoxiclav"), "22.5 mg/kg (amoxicillin) twice daily × 2 weeks", "PBB " + LB.exp()],
[dr("amoxicillin"), "40–45 mg/kg twice daily", "If co-amoxiclav unavailable " + LB.exp()],
[dr("beclometasone") + " (inhaled, via spacer)", "100–200 µg twice daily, 2–4 weeks", "Dry cough trial " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 6 years", "PBB most common; antibiotics most useful (KAAACI 2018)"],
["Neurodisability", "Aspiration"],
["HIV", "TB, LIP, bronchiectasis " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2-year-old, wet cough 2 months, thriving", "Co-amoxiclav 2 weeks"],
["Sudden cough after eating peanuts", "Foreign body — X-ray, bronchoscopy"],
["Wet cough recurring 4 times a year with clubbing", "Bronchiectasis work-up"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Bronchiectasis (recurrent PBB)", LB.exp()],
["Missed TB or foreign body", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at end of each 2-week course ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cough > 4 weeks", [F.s("Pointers? CXR"), F.a, F.b([["Pointer", F.e("Investigate cause")], ["None — wet", F.e("Co-amoxiclav 2 wk → 2 more → refer")], ["None — dry", F.e("Remove smoke; asthma trial; watch")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Cough syrups", "No benefit, harm in young", "Treat cause"],
["Short 5-day antibiotics", "PBB relapses", "2 weeks"],
["Missing TB", "Progression", "Ask contacts, growth"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define chronic cough in children.", "More than 4 weeks (Merck).")}
${qa("Intern/MO", "Treatment of chronic wet cough without pointers?", "2 weeks of appropriate antibiotics (ACCP 2017).")}
${qa("Specialist", "When to investigate for bronchiectasis?", "Wet cough persisting after 4 weeks of antibiotics, or recurrent PBB " + LB.exp())}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Cough in children. <a href="https://www.merckmanuals.com/professional/pediatrics/symptoms-in-infants-and-children/cough-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Rhee CK et al. KAAACI evidence-based clinical practice guidelines for chronic cough in adults and children in Korea. Allergy Asthma Immunol Res 2018 (PMC6182199) — citing CHEST/ACCP 2017 guideline on chronic wet cough.</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No section"],
["Merck cough in children", "<span class='pass'>Read directly</span>", "Pointers, CXR"],
["KAAACI 2018 (ACCP 2017)", "<span class='pass'>Read directly</span>", "PBB, antibiotic duration"],
["Doses, referral, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "wetcough"]], "qc")}` }
]
});
