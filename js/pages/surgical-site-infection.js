/* Surgical site infection: prevention and treatment — NEW (batch N-117, 15 Dec 2026).
   Related: perioperative-care, wounds, ssti-adult, sepsis-adult, appendicitis-adult, perineal-tears.
   Sources read: NICE NG125 Surgical site infections: prevention and treatment (2019, updated 2020) recommendations 1.1–1.4 (information; shower
   with soap; consider nasal mupirocin + chlorhexidine body wash for S. aureus-risk procedures; no routine hair removal, clippers not razors;
   no routine mechanical bowel prep; prophylaxis for clean with implant, clean-contaminated, contaminated; not routinely clean non-prosthetic;
   single IV dose at induction, earlier if tourniquet, repeat when longer than half-life; treatment antibiotics for dirty/infected; antiseptic
   skin prep — alcoholic chlorhexidine first choice, aqueous near mucosa, povidone-iodine if chlorhexidine contraindicated; chlorhexidine
   caution in preterm babies; no wound irrigation or intracavity lavage; normothermia, oxygenation, perfusion; interactive dressing; aseptic
   non-touch technique; sterile saline 48 h; shower after 48 h; no topical antimicrobials for primary-intention wounds; no Eusol/gauze; SSI with
   cellulitis — antibiotic covering likely organisms; specialist wound care). Bhutan STG 2024: wound care in surgical chapter (antibiotic choices
   local). Marked: antibiotic choices and doses, Bhutan context. No image used. */
registerPage({
id: "surgical-site-infection",
title: "Surgical site infection (wound infection after surgery)",
subtitle: "Surgical site infections are among the commonest hospital infections and are largely preventable: the right antibiotic dose at the right time, no razor shaving, good skin preparation, and careful wound care. When a wound does become infected, open and drain any pus and give antibiotics that cover the likely organisms.",
age: "All ages", specs: ["surg", "obg", "id"],
keywords: ["surgical site infection", "SSI", "wound infection after surgery", "post-operative wound infection", "antibiotic prophylaxis surgery", "wound classification", "clean contaminated", "NICE NG125", "caesarean wound infection", "wound dehiscence"],
related: ["perioperative-care", "wounds", "ssti-adult", "sepsis-adult", "appendicitis-adult", "perineal-tears"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Prophylaxis</b> for clean surgery with implant, clean-contaminated and contaminated surgery — single IV dose at induction, repeat if long; not routinely for clean surgery (NICE).${r(1)} <b>No razors</b>; alcoholic chlorhexidine skin prep (NICE). SSI with cellulitis → antibiotic covering likely organisms (NICE).${r(1)}</p>
<div class="glance">
<div><h4>Timing</h4><p>At induction.</p></div>
<div><h4>Long op</h4><p>Repeat dose.</p></div>
<div><h4>Hair</h4><p>Clippers.</p></div>
<div><h4>Skin</h4><p>Chlorhexidine-alcohol.</p></div>
<div><h4>Pus</h4><p>Open, drain.</p></div>
<div><h4>Shower</h4><p>After 48 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("cefazolin")}, ${dr("ceftriaxone")}, ${dr("metronidazole")}, ${dr("cloxacillin")} and ${dr("coamoxiclav")} are on the NEML ${LB.loc()}. Prolonged post-operative antibiotic courses 'to prevent infection' are common and drive resistance — single-dose prophylaxis is enough for most operations (NICE) ${LB.loc()}. Caesarean wound infections are a major share of SSIs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Wound classes (NICE)", html: `
${tbl(["Class", "Example", "Prophylaxis"], [
["Clean", "Hernia, thyroid", "Not routinely (unless implant)"],
["Clean-contaminated", "Cholecystectomy, caesarean, TURP", "Yes"],
["Contaminated", "Open fracture, spillage", "Yes"],
["Dirty", "Perforation, abscess", "Treatment course"]])}
` },

{ id: "patho", title: "Why it happens", html: `<p>Skin and viscus organisms enter the wound; risk rises with diabetes, obesity, smoking, hypothermia, long operations ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Common local practice", "NICE", "This guide"], [
["Post-op antibiotics", "5–7 days", "Single dose", "Single dose unless infected"],
["Shaving", "Razor night before", "Clippers on the day", "NICE"]])}
` },

{ id: "presentation", title: "Signs of SSI", html: `<ul><li>Redness, swelling, pain, discharge, wound opening, fever — usually day 3–10 ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Do not miss", html: `${tbl(["Condition", "Clue"], [
["Necrotising fasciitis", "Severe pain, crepitus, necrosis"],
["Deep collection/anastomotic leak", "Fever, ileus, peritonitis"],
["Sepsis", "See sepsis-adult"]])}<p>${LB.exp()}</p>` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["Wound swab/pus culture", "Before antibiotics"],
["FBC, CRP, glucose", "Systemic"],
["Ultrasound/CT", "Deep collection"]])}<p>${LB.exp()}</p>` },

{ id: "staging", title: "SSI tool", html: `
<p>Choose wound class and tick findings: the tool advises prophylaxis, wound care and treatment (NICE NG125).</p>
<div class="calc" data-calc="ssicheck"></div>
` },

{ id: "manage", title: "Prevention bundle (NICE)", html: `
<ul>
<li>Shower with soap; no routine hair removal; clippers on the day.</li>
<li>Prophylaxis per class; ${dr("cefazolin")} 2 g IV at induction (choice local) ${LB.exp()}.</li>
<li>Alcoholic chlorhexidine skin prep; normothermia; oxygen; interactive dressing.</li>
<li>Aseptic dressing changes; saline 48 h; shower after 48 h.</li>
</ul>
` },

{ id: "drugs", title: "Treatment of SSI", html: `
${tbl(["Situation", "Antibiotic"], [
["Superficial, skin organisms", `${dr("cloxacillin")} or ${dr("cefalexin")}`],
["After bowel/gynae surgery", `${dr("coamoxiclav")} or ${dr("ceftriaxone")} + ${dr("metronidazole")}`],
["MRSA", "Vancomycin/doxycycline per sensitivity"]])}
<p>Choices ${LB.exp()} (NICE: cover likely organisms). Drain pus.</p>
` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [
["Preterm babies", "Chlorhexidine burns (NICE)"],
["Caesarean", "Sutures rather than staples (NICE)"],
["Diabetes", "Glucose control"]])}` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 5 caesarean wound red with pus", "Open, drain, swab, antibiotics"],
["Surgeon wants 7 days antibiotics after hernia", "Not indicated (NICE)"],
["4-hour laparotomy", "Repeat cefazolin dose"]])}
` },

{ id: "complications", title: "Complications", html: `<p>Dehiscence, incisional hernia, sepsis, prolonged stay ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Teach wound signs and who to contact (NICE).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Post-op wound", [F.s("Signs of infection?"), F.a, F.b([["Pus", F.e("Open, drain, culture")], ["Cellulitis", F.e("Antibiotics")], ["None", F.e("Routine care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prophylaxis after incision", "Too late", "At induction"],
["Long post-op antibiotics", "Resistance", "Single dose"],
["Antibiotics without drainage", "Failure", "Drain pus"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Best skin antiseptic?", "Chlorhexidine in alcohol (NICE).")}
${qa("Intern/MO", "When repeat prophylaxis?", "Operation longer than antibiotic half-life (NICE).")}
${qa("Specialist", "Prophylaxis for clean non-implant surgery?", "Not routinely (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Surgical site infections: prevention and treatment (NG125). <a href="https://www.nice.org.uk/guidance/ng125/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE NG125", "<span class='pass'>Read directly</span>", "Recommendations"],
["Antibiotic choices, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ssicheck"]], "qc")}` }
]
});
