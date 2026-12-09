/* Epidermolysis bullosa (inherited). NEW disease (batch N-94, 9 Dec 2026). Related: bullous-skin, wounds, sam-child, anaemia-child, dental-caries.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: white soft paraffin listed.
   Merck Manual Professional, Epidermolysis bullosa (Nov 2026, read directly 9 Dec 2026: group of 4 rare genetic diseases; epithelial
   fragility and blistering of skin and mucosa usually from birth or infancy; 20/million live births; no sex predilection; sometimes not
   recognised until adolescence; distinct from EB acquisita; types by cleavage level — simplex (intraepidermal; ~80%, mildest; KRT5/KRT14;
   mostly AD), junctional (lamina lucida; AR; LAMB3, COL17A1, LAMC2, LAMA3; severe forms fatal by age 2; laryngotracheal stenosis — hoarse
   cry, stridor, poor prognosis; enamel hypoplasia, nail changes, alopecia), dystrophic (sublamina densa; COL7A1; AD/AR; scarring, milia,
   pseudosyndactyly, wide skin loss at birth in severe), Kindler (FERMT1; AR; photosensitivity, poikiloderma, atrophy); pain; fluid and
   protein loss; infection may become systemic; mucosal involvement — malnutrition, failure to thrive, breathing, genitourinary problems;
   strictures, contractures; diagnosis — biopsy of freshly induced blister (not palms/soles) with immunofluorescence or TEM, gene panel;
   discuss prenatal testing; differential — friction blisters, EB acquisita; treatment — avoid friction and trauma, exquisite gentleness in
   neonates, soft clothing, padded furniture, cool environment; soft diet and stool softeners if GI affected; bullae incised and dressed as
   instructed by wound care specialist; minimally adherent dressings, petroleum jelly bandages; gastrostomy, oesophageal dilation, surgery for
   pseudosyndactyly/contractures; US: beremagene geperpavec (dystrophic, COL7A1, ≥ 6 months), birch triterpene gel (dystrophic or junctional,
   ≥ 6 months), prademagene zamikeracel (recessive dystrophic)).
   DermNet NZ, Epidermolysis bullosa (read directly: severe recessive dystrophic — contractures, nutritional complications, squamous cell
   carcinoma; other complications — oesophageal strictures, mitten deformity, dental problems, recurrent infections, scarring alopecia,
   osteoporosis; general measures — minimise friction, cool environment, adequate analgesia, non-adherent dressings, avoid adhesive tapes,
   foam padding/sheepskin; blisters lanced by trained professional; if silicone products unavailable, extra lubrication e.g. vaseline on
   traditional dressings). */
registerPage({
id: "epidermolysis-bullosa",
title: "Epidermolysis Bullosa (EB)",
subtitle: "A group of rare inherited conditions in which the skin is so fragile that the slightest rubbing makes it blister — sometimes from the moment of birth. Mild forms affect only the hands and feet; severe forms blister the mouth, throat and gut, scar the hands, cause malnutrition and, in adults, skin cancer. There is no cure in most countries, but careful handling, the right dressings, pain relief and nutrition make a huge difference.",
age: "From birth or infancy; lifelong", specs: ["derm", "paeds", "neo"],
keywords: ["epidermolysis bullosa", "EB", "butterfly skin", "fragile skin blisters newborn", "EB simplex", "junctional EB", "dystrophic EB", "Kindler syndrome", "pseudosyndactyly", "mitten hands", "blistering baby"],
related: ["bullous-skin", "wounds", "sam-child", "anaemia-child", "dental-caries"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn or infant with blisters or raw skin after minimal friction = suspect inherited epidermolysis bullosa (Merck).${r(1)} Handle with exquisite gentleness, avoid adhesive tape, use non-adherent or petroleum-jelly dressings, give pain relief, and have blisters lanced and dressed by a trained person (Merck; DermNet).${r(2)} A hoarse cry or stridor means airway involvement and a poor prognosis. Adults with recessive dystrophic EB risk squamous cell carcinoma.</p>
<div class="glance">
<div><h4>Frequency</h4><p>20 per million births.</p></div>
<div><h4>Commonest</h4><p>Simplex ~80% (mildest).</p></div>
<div><h4>Severe</h4><p>Junctional, dystrophic.</p></div>
<div><h4>Care</h4><p>No friction; gentle.</p></div>
<div><h4>Dressings</h4><p>Non-adherent; no tape.</p></div>
<div><h4>Cancer</h4><p>SCC in recessive dystrophic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Silicone dressings may be hard to obtain; DermNet suggests adding extra lubrication such as petroleum jelly (white soft paraffin is on the NEML 2025) to ordinary dressings. Biopsy with immunofluorescence or electron microscopy and gene testing need referral. Teach parents gentle, friction-free handling (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type (Merck)", "Blister level", "Inheritance", "Key features"], [
["Simplex (~80%)", "Within basal keratinocytes", "Mostly dominant", "Hands and feet, or generalised; heals without scars; thick palms/soles later"],
["Junctional", "Lamina lucida", "Recessive", "Severe forms fatal by age 2; airway stenosis; enamel defects"],
["Dystrophic", "Below lamina densa", "Dominant or recessive (COL7A1)", "Scarring, milia, fused fingers (pseudosyndactyly), strictures"],
["Kindler", "Variable", "Recessive", "Photosensitivity, poikiloderma, skin thinning"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("EB", [F.s("Gene variant in a skin adhesion protein"), F.a, F.e("Skin layers separate with minor friction"), F.a, F.b([["Superficial (simplex)", F.ok("Heals without scars")], ["Deep (junctional, dystrophic)", F.e("Scars, strictures, contractures")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and DermNet agree on supportive care. Gene and topical therapies listed by Merck (beremagene geperpavec, birch triterpene gel, prademagene zamikeracel) are US approvals and are not widely available.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Blisters after minor trauma, from birth or infancy", "Merck"],
["Areas of absent skin at birth (severe dystrophic)", "Merck"],
["Mouth blisters, feeding difficulty, failure to thrive", "Merck"],
["Hoarse or weak cry, stridor", "Merck (junctional — poor prognosis)"],
["Nail loss or deformity; milia; scarring", "Merck"],
["Fused fingers (pseudosyndactyly, 'mitten hands')", "Merck; DermNet"],
["Pain", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Friction blisters", "Normal skin otherwise (Merck)"],
["Epidermolysis bullosa acquisita", "Acquired, adults (Merck) — see bullous-skin"],
["Other blistering diseases", "Biopsy with immunofluorescence separates them (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["Skin biopsy of a freshly induced blister (not palms/soles)", "Immunofluorescence or transmission electron microscopy: level of split"],
["Gene panel (blood)", "Type and inheritance"],
["Blood count, nutrition markers", "Anaemia, malnutrition (DermNet: nutritional complications)"],
["Assessment of any infected wound", "Infection can become systemic (Merck)"]])}
` },

{ id: "staging", title: "EB care checklist", html: `
<p>Choose the type and tick problems; the tool lists care steps (Merck; DermNet).</p>
<div class="calc" data-calc="ebcare"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Prevent blisters</b>: gentle handling, soft clothing, padding/sheepskin, cool environment (Merck; DermNet).${r(1)}${r(2)}</li>
<li><b>Blisters</b>: lanced and dressed by a trained professional (Merck; DermNet).</li>
<li><b>Dressings</b>: minimally adherent; petroleum-jelly bandages; no adhesive tape (Merck; DermNet).</li>
<li><b>Pain relief</b> — adequate analgesia (DermNet).</li>
<li><b>Nutrition</b>: soft diet, stool softeners; gastrostomy or oesophageal dilation for strictures (Merck).</li>
<li><b>Surgery</b> for pseudosyndactyly and contractures (Merck).</li>
<li>Specialised wound products where available (Merck); multidisciplinary care for severe forms.</li>
<li>Genetic counselling and prenatal testing discussion (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["White soft paraffin (petroleum jelly)", "Lubricate dressings", "Merck; DermNet; NEML"],
[dr("paracetamol"), "Pain relief", "DermNet (analgesia)"],
["Stool softeners", "Constipation when GI affected", "Merck"],
["Birch triterpene gel; beremagene geperpavec", "Wounds in dystrophic/junctional EB ≥ 6 months", "Merck (US)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns", "Exquisite gentleness (Merck)"],
["Children with mouth/gut disease", "Malnutrition, failure to thrive (Merck)"],
["Adults with recessive dystrophic EB", "Squamous cell carcinoma (DermNet)"],
["Families", "Genetic counselling; prenatal testing (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Newborn with raw skin on legs after delivery", "Suspect EB; no tape; non-adherent dressings; specialist"],
["Infant with EB, hoarse cry", "Airway involvement — urgent specialist (Merck)"],
["Young adult with dystrophic EB, non-healing ulcer", "Biopsy for squamous cell carcinoma (DermNet)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Wound infection, sepsis", "Merck"],
["Malnutrition, anaemia, growth failure", "Merck; DermNet"],
["Oesophageal strictures", "Merck; DermNet"],
["Pseudosyndactyly, contractures", "Merck"],
["Squamous cell carcinoma", "DermNet"],
["Dental problems", "DermNet"],
["Osteoporosis", "DermNet"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Severe types need a multidisciplinary team — skin, wound care, nutrition, dental, surgery (Merck; DermNet).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Epidermolysis bullosa of the legs", src: "images/eb-legs.jpg", mod: "Clinical photograph", ctx: "Boy with epidermolysis bullosa", loc: "Lower legs and feet", find: "Scarred, discoloured skin of the lower leg and foot; the other foot and ankle covered with a light net dressing", interp: "Repeated blistering with scarring — dressings protect fragile skin", by: "Master Sgt. Keith A. Milks, US Marine Corps (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Iraqi-boy-epidermolysis_bullosa-090216-M-8096M-00-legs.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blistering infant", [F.s("Gentle handling, no tape, non-adherent dressings"), F.a, F.s("Biopsy fresh blister + gene panel"), F.a, F.d("Severe type / airway / feeding?"), F.a, F.b([["Yes", F.e("Specialist multidisciplinary care")], ["No", F.ok("Teach family; regular review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Conventional adhesive tape", "Damages fragile skin", "Non-adherent dressings (DermNet)"],
["Biopsy of an old blister or palm/sole", "Unclear result", "Freshly induced blister elsewhere (Merck)"],
["Ignoring a chronic ulcer in an adult", "Missed SCC", "Biopsy (DermNet)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "EB simplex, ~80% (Merck).")}
${qa("Intern/MO", "Which sign suggests airway involvement?", "Hoarse or weak cry, stridor (Merck).")}
${qa("Specialist", "Which gene in dystrophic EB?", "COL7A1 (type VII collagen) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Epidermolysis bullosa (Nov 2026). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/bullous-diseases/epidermolysis-bullosa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">DermNet NZ. Epidermolysis bullosa. <a href="https://dermnetnz.org/topics/epidermolysis-bullosa" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; white soft paraffin on NEML"],
["Merck + DermNet", "<span class='pass'>Read directly</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "ebcare"]], "qc")}` }
]
});
