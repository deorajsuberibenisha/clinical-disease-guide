/* Dental caries (tooth decay) — children and adults.
   NEW page (batch N-67, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Caries (Hennessy; Full Review Aug 2026): multifactorial, dynamic;
   plaque forms within ~24 h of cleaning, mineralises to calculus (commonly after 72 h); Streptococcus mutans ferments carbohydrate →
   acid → demineralisation below pH 5.5 (soft, sports and energy drinks commonly below 5.5); risk factors — poor plaque control, enamel
   pits/fissures, frequent carbohydrate/sugar and acidic drinks, low fluoride, low saliva flow/buffering (medicines, radiotherapy,
   salivary disease), genetics; bedtime bottle → severe early childhood caries — bedtime bottles water only; older adults — root caries
   from recession, dry-mouth medicines, poor dexterity; enamel caries painless, dentine caries → pain with hot, cold, sweet, then chewing;
   deep → pulpitis; diagnosis by inspection, explorer, radiographs (most important), transillumination, dyes; recall every 3–12 months
   by caries risk; incipient enamel lesions → remineralise (home care, cleaning, high-fluoride toothpaste, office fluoride), resin
   infiltration; silver diamine fluoride arrests caries but stains black — mainly deciduous teeth; dentine caries → remove and restore
   (composite, amalgam, glass ionomer); amalgam ~14 years average, often >40; amalgam blood mercury not related to filling number —
   replacing sound amalgam not recommended; glass ionomer releases fluoride, not for chewing surfaces; post/core, root canal, crown;
   endocarditis prophylaxis — prosthetic valve, prior IE, specific CHD, transplant valvulopathy; single oral amoxicillin 30–60 min before
   (alternatives cephalexin, azithromycin/clarithromycin, doxycycline; clindamycin no longer recommended); prosthetic joints — not
   routinely; prevention — brushing (electric 2 min / manual 3–4 min), flossing, gingival third, fluoride toothpaste all ages, oral
   fluoride supplements 6 months–16 years where water not fluoridated (dose by water fluoride, age, other sources), not in pregnancy;
   fluorosis risk; sealants for pits/fissures; high-risk — chlorhexidine 0.12% 60 s twice daily for 2 weeks (uncertain benefit),
   xylitol gum/candy 3 times a day (low-quality evidence), 5000 ppm toothpaste, custom fluoride trays; maternal measures in pregnancy.
   Bhutan STG 2024 chapter 17 (Dr Sonam Choeki): 17.1 toothache — dental caries first odontogenic cause; amoxicillin 250–500 mg 8-hourly
   5 days if infected, paracetamol 250–1000 mg PRN, refer to dentist/dental hygienist, warm salt water rinse, cold compress; 17.12 oral
   hygiene — wipe baby gums after feeds, no sleeping with feeding bottle, discourage sugary drinks, supervise brushing, smear of
   toothpaste 0–3 years, pea-sized over 3, soft brush changed every 3 months, brush twice daily 2–3 min including night, floss daily,
   limit sugar between meals, no tobacco, water, 6-monthly dental check. NEML 2025: amoxicillin, paracetamol, ibuprofen, lignocaine 2% +
   adrenaline 1:80,000 dental cartridge listed; fluoride products, chlorhexidine, SDF not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "dental-caries",
title: "Dental Caries (Tooth Decay)",
subtitle: "Sugar + plaque bacteria + time = acid below pH 5.5 — painless in enamel, painful in dentine; fluoride, brushing, sealants and diet prevent almost all of it",
age: "All ages", specs: ["dental", "paeds", "medicine"],
keywords: ["dental caries", "tooth decay", "cavity", "cavities", "early childhood caries", "baby bottle caries", "nursing bottle caries", "rampant caries", "root caries", "Streptococcus mutans", "plaque", "calculus", "tartar", "fluoride toothpaste", "fluoride varnish", "silver diamine fluoride", "SDF", "fissure sealant", "filling", "amalgam", "composite", "glass ionomer", "remineralisation", "xylitol", "meth mouth", "caries risk", "dental recall"],
related: ["toothache", "pulpitis-periapical", "fluoride-dental-child", "oral-health", "gum-disease", "xerostomia", "halitosis", "endocarditis-adult", "dental-trauma"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Aug 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Cause</h4><p>Plaque bacteria (<i>S. mutans</i>) ferment sugar → acid → enamel dissolves below pH 5.5. Frequent sugar, acidic drinks, low fluoride, dry mouth and deep fissures raise risk ${r(1)}.</p></div>
<div><h4>Symptoms</h4><p>None while in enamel. In dentine: pain with cold, hot or sweet, later with chewing. Spontaneous or lingering pain = pulp involved ${r(1)} ${P("pulpitis-periapical", "Pulpitis")}.</p></div>
<div><h4>Treat</h4><p>Enamel lesions: remineralise with fluoride and home care. Dentine lesions: remove decay and fill. Deep lesions: root canal + crown or extraction ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Fluoride toothpaste twice daily (smear under 3 years, pea-size over 3), floss, cut sugar between meals, water only in bedtime bottles, sealants, 6-monthly checks ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG lists dental caries as the first odontogenic cause of toothache. Infected tooth: ${dr("amoxicillin")} 250–500 mg 8-hourly for 5 days; ${dr("paracetamol")} 250–1000 mg as needed; refer to a dentist or dental hygienist; warm salt-water rinses and cold compress for swelling ${r(2)}. Antibiotics do not treat caries itself — only spreading infection ${r(1)}. NEML 2025 lists amoxicillin, paracetamol, ${dr("ibuprofen")} and lignocaine 2% + adrenaline 1:80,000 dental cartridges; fluoride varnish, high-fluoride toothpaste and chlorhexidine mouthwash were not found in the NEML ${r(3)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Definition", "Destruction of tooth hard tissue by acid from bacterial fermentation of dietary carbohydrate " + r(1)],
["Course", "Dynamic: demineralisation and remineralisation alternate; early enamel lesions can reverse " + r(1)],
["When", "Permanent-tooth cavities usually first form from the early teens to late 20s; severe early childhood caries in toddlers with bedtime bottles; root caries in older adults " + r(1)],
["Preventable", "For most people caries is preventable with fluoride, hygiene, sealants and diet " + r(1)],
["Untreated", "Tooth destruction, pulp infection, abscess, extraction; early loss of baby teeth lets neighbours drift and blocks eruption of the permanent tooth " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Plaque — a soft film of bacteria, mucin, dead cells and food debris — re-forms within about 24 hours of cleaning and, if left (commonly after 72 hours), mineralises into calculus (tartar) that a toothbrush cannot remove. Cariogenic bacteria, mainly <i>Streptococcus mutans</i> species, ferment sugars and produce lactic acid. When pH at the tooth falls below 5.5 the enamel demineralises. Soft drinks, sports drinks and energy drinks commonly have a pH below 5.5 themselves. Fluoride incorporated into enamel makes it more acid-resistant and helps it recalcify when pH rises. Saliva buffers acid and washes away sugar, so low flow (medicines, radiotherapy, salivary disease) sharply raises risk ${r(1)} ${P("xerostomia", "Dry mouth")}.</p>
<p>Narrow pits and fissures on chewing surfaces harbour bacteria but are too narrow to clean; fluoride protects them less than smooth surfaces, so sealants are used ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Amalgam vs composite", "Amalgam lasts longer and resists secondary caries better; composite is now used for most fillings (96% in the US in 2023) for appearance, bonding and environmental (mercury) reasons " + r(1)],
["Removing old amalgam", "Not recommended — blood mercury does not track filling number; removal damages tooth and increases mercury exposure " + r(1)],
["Chlorhexidine for caries", "0.12% rinse 2 weeks after restoration is used, but benefit for caries is uncertain " + r(1)],
["Xylitol", "Gum or candy 3 times a day may shift flora; evidence low quality " + r(1)],
["Fluoride supplements in pregnancy", "No longer recommended — no benefit to the child's teeth " + r(1)],
["Silver diamine fluoride", "Arrests caries but stains lesions permanently black — mostly used on baby teeth " + r(1)],
["Antibiotics for toothache", "Bhutan STG: amoxicillin 5 days if infected; Merck: antibiotics only for systemic infection not settled by local dental treatment " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Enamel caries:</b> no symptoms; chalky white spot, then brown/black discoloration or cavity ${r(1)} ${LB.exp("WHITE SPOT APPEARANCE")}.</li>
<li><b>Dentine caries:</b> pain when hot, cold or sweet food touches the tooth; later pain on chewing or tapping ${r(1)}.</li>
<li><b>Pulp involvement:</b> intense, persistent pain — see ${P("pulpitis-periapical", "pulpitis")} ${r(1)}.</li>
<li><b>Severe early childhood caries:</b> rapid decay of upper front baby teeth in a child who sleeps with milk, formula or juice bottle ${r(1)}.</li>
<li><b>Root caries:</b> older adult with gum recession, dry-mouth medicines, poor dexterity ${r(1)}.</li>
<li><b>Unusual sites</b> (gum line, incisal edges, cusp tips) suggest dry mouth or methamphetamine use ${r(1)}.</li>
<li>STG warning symptoms of spread: swelling, fever, headache, unable to chew, foul taste, facial swelling ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Dentine hypersensitivity / abrasion", "Exposed root or worn neck of tooth; brief sharp pain with cold; no cavity " + r(2) + " " + LB.exp("HYPERSENSITIVITY VS CARIES")],
["Cracked tooth", "Pain on biting and release; cavity absent " + r(2)],
["Periodontal pain / gum disease", "Bleeding gums, pockets, mobile tooth " + r(2) + " " + P("gum-disease", "Gum disease")],
["Erupting or impacted third molar", "Pericoronal swelling at back of mouth " + r(2) + " " + P("toothache", "Toothache")],
["Maxillary sinusitis", "Several upper back teeth ache, worse bending forward " + r(2) + " " + P("rhinosinusitis-adult", "Sinusitis")],
["Fluorosis / staining", "Symmetrical white or brown mottling, hard surface " + r(1)],
["Dental erosion (acid)", "Smooth loss of enamel from acid drinks or reflux " + LB.exp("EROSION VS CARIES") + " " + P("gerd-adult", "GERD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Visual inspection</b> with careful use of a dental explorer ${r(1)}.</li>
<li><b>Dental radiographs</b> — still the most important test: detect hidden lesions between teeth and under fillings and show depth ${r(1)}.</li>
<li>Adjuncts: transillumination, caries-detecting dyes, electrical conductance, laser or near-infrared devices; AI-assisted radiograph reading is evolving ${r(1)}.</li>
<li>Recall interval set by caries risk: every <b>3 to 12 months</b> ${r(1)}; STG advises 6-monthly checks for adults ${r(2)}.</li>
<li>No blood tests needed. Look for causes of dry mouth if decay is rampant ${r(1)} ${P("xerostomia", "Xerostomia")}.</li>
</ul>
` },

{ id: "staging", title: "Caries risk and fluoride plan", html: `<div class="calc" data-calc="cariesrisk"></div>` },

{ id: "manage", title: "Management", html: `
<h4>1. Enamel-only (incipient) lesions — remineralise</h4>
<ul>
<li>Better brushing and flossing, more frequent professional cleaning ${r(1)}.</li>
<li>High-fluoride toothpaste on prescription; repeated in-office fluoride applications ${r(1)}.</li>
<li>Resin infiltration of enamel lesions; silver diamine fluoride (stains black — baby teeth); calcium-phosphate products are less effective than fluoride ${r(1)}.</li>
</ul>
<h4>2. Dentine caries — restore</h4>
<ul>
<li>Remove decay mechanically and fill ${r(1)}.</li>
<li>Back teeth: composite resin, silver amalgam or reinforced glass ionomer. Front teeth: composite ${r(1)}.</li>
<li>Glass ionomer releases fluoride — useful in caries-prone patients; not for chewing surfaces (wears fast) ${r(1)}.</li>
<li>Large loss of tooth: core build-up, post (needs root canal) and crown ${r(1)}.</li>
</ul>
<h4>3. Pulp involved</h4>
<ul><li>Reversible pulpitis: filling. Irreversible pulpitis or necrosis: root canal treatment + crown, or extraction ${r(1)} ${P("pulpitis-periapical", "Pulpitis")}.</li></ul>
<h4>4. Pain and infection (primary care, Bhutan)</h4>
<ul>
<li>${dr("paracetamol")} 250–1000 mg as needed ${r(2)}; ${dr("ibuprofen")} if no contraindication ${LB.exp("IBUPROFEN DENTAL PAIN DOSE")}.</li>
<li>If infected: ${dr("amoxicillin")} 250–500 mg 8-hourly for 5 days ${r(2)} — and refer: the tooth still needs dental treatment ${r(1)}.</li>
<li>Warm salt-water rinses; cold compress for swelling ${r(2)}.</li>
</ul>
<h4>5. Endocarditis prophylaxis before gum-manipulating dental work</h4>
<ul>
<li>Only for: prosthetic valve or valve repair material, previous infective endocarditis, specific congenital heart disease (unrepaired cyanotic, or repaired with prosthetic material), valvulopathy after heart transplant ${r(1)} ${P("endocarditis-adult", "Endocarditis")}.</li>
<li>One oral dose of ${dr("amoxicillin")} 30–60 minutes before; alternatives ${dr("cefalexin")}, ${dr("azithromycin")}, clarithromycin or ${dr("doxycycline")}. <b>Clindamycin no longer recommended</b> ${r(1)}. Usual dose 2 g adult / 50 mg/kg child ${LB.exp("AHA AMOXICILLIN 2 G / 50 MG/KG")}.</li>
<li>Prosthetic joints: not routinely ${r(1)}.</li>
</ul>
<h4>6. Prevention for everyone</h4>
<ul>
<li>Remove plaque at least every 24 hours; clean the gum-line third of the tooth. Electric brush 2 minutes or soft manual brush 3–4 minutes; floss daily ${r(1)}. STG: soft brush changed every 3 months, brush twice daily 2–3 minutes including at night ${r(2)}.</li>
<li>Fluoride toothpaste at all ages: smear 0–3 years, pea-size over 3; children's low-fluoride paste reduces fluorosis from swallowing ${r(1)} ${r(2)}.</li>
<li>Limit sugar and acidic drinks, especially between meals; water only in bedtime bottles ${r(1)} ${r(2)}.</li>
<li>Sealants for deep pits and fissures ${r(1)}.</li>
</ul>
<h4>7. High-risk patients (still getting new cavities)</h4>
<ul>
<li>5000 ppm fluoride toothpaste; dentist-applied fluoride; night-time custom fluoride trays ${r(1)}.</li>
<li>Chlorhexidine 0.12% rinse 60 seconds twice daily for 2 weeks after restorations (uncertain benefit) ${r(1)}.</li>
<li>Xylitol gum (5 minutes) or candy 3 times a day (low-quality evidence) ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines and materials", html: `${tbl(["Item", "Use"], [
["Fluoride toothpaste (standard)", "Everyone; smear under 3 years, pea-size over 3 " + r(1) + " " + r(2)],
["High-fluoride toothpaste 5000 ppm", "High caries risk, root caries " + r(1)],
["Fluoride varnish / gel (dentist)", "Remineralising enamel lesions; dry mouth (5% sodium fluoride varnish 2–4 times a year) " + r(1)],
["Oral fluoride supplements", "Children 6 months–16 years where water fluoride is low; dose depends on water fluoride, age and toothpaste use " + r(1) + " " + P("fluoride-dental-child", "Fluoride dosing")],
["Silver diamine fluoride", "Arrests caries in baby teeth; stains black " + r(1)],
["Chlorhexidine 0.12% mouthwash", "Short course in high risk " + r(1)],
[dr("amoxicillin"), "Spreading infection (STG 250–500 mg 8-hourly 5 days); endocarditis prophylaxis single dose " + r(1) + " " + r(2)],
[dr("paracetamol") + " / " + dr("ibuprofen"), "Pain " + r(2)],
["Lignocaine 2% + adrenaline 1:80,000 dental cartridge (NEML)", "Local anaesthesia for restoration " + r(3)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants and toddlers:</b> wipe gums after feeds; no sleeping with a bottle of milk, formula or juice; supervise brushing; smear of fluoride toothpaste until 3 years ${r(1)} ${r(2)} ${P("fluoride-dental-child", "Fluoride for children")}.</li>
<li><b>Pregnancy:</b> mothers with severe caries can pass cariogenic bacteria to the baby — improve maternal oral health, limit sugar, brush twice daily with fluoride, floss; xylitol from birth until the mother stops tasting the child's food; prenatal fluoride supplements not recommended ${r(1)}. STG: dental checks every 3 months in pregnancy ${r(2)}.</li>
<li><b>Older adults:</b> root caries from recession, dry-mouth medicines, poor dexterity — water flossers and electric brushes help ${r(1)}.</li>
<li><b>Dry mouth, head-and-neck radiotherapy:</b> very high risk — fluoride trays, varnish ${r(1)} ${P("xerostomia", "Xerostomia")}.</li>
<li><b>Orthodontic appliances:</b> water flossers ${r(1)}.</li>
<li><b>Methamphetamine use:</b> rapid "meth mouth" decay ${r(1)} ${P("substance-use-adult", "Substance use")}.</li>
<li><b>Cardiac high-risk:</b> endocarditis prophylaxis as above ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2-year-old with brown, crumbling upper front teeth; sleeps with milk bottle", "Severe early childhood caries: water only at bedtime, smear fluoride toothpaste, dental referral (SDF may arrest lesions) " + r(1) + " " + r(2)],
["Patient asks to replace all amalgam fillings for 'mercury poisoning'", "Not recommended: no link between filling number and blood mercury; replacement harms teeth and raises exposure " + r(1)],
["Health assistant sees toothache with no swelling or fever, asks for antibiotics", "Antibiotics do not treat caries; analgesia and dental referral; antibiotic only if infected " + r(1) + " " + r(2)],
["Man with prosthetic valve needs extraction", "Single-dose amoxicillin 30–60 min before; not clindamycin " + r(1)],
["Head-and-neck cancer survivor with new cavities at the gum line every visit", "Radiation dry mouth: fluoride trays nightly, varnish 2–4 times a year, saliva measures " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Pulpitis → pulp necrosis → periapical abscess, cellulitis, rarely osteomyelitis, Ludwig angina, cavernous sinus thrombosis ${r(1)} ${P("deep-neck-infection", "Deep neck infection")}.</li>
<li>Tooth loss and need for prostheses ${r(1)}.</li>
<li>Early loss of baby teeth → drift of neighbours, blocked eruption, malocclusion ${r(1)}.</li>
<li>Excess fluoride ingestion in young children → dental fluorosis (mild to severe discoloration) ${r(1)}.</li>
<li>Well-placed amalgam lasts on average 14 years and often over 40 ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Recall every 3–12 months depending on caries risk ${r(1)}; adults 6-monthly per STG ${r(2)}.</li>
<li>Recheck remineralising enamel lesions for arrest ${r(1)} ${LB.exp("REVIEW INTERVAL INCIPIENT LESION")}.</li>
<li>Repeat bitewing radiographs at intervals set by risk ${r(1)}.</li>
<li>Reinforce diet and brushing at each visit; check toothpaste amount in young children ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected caries / toothache", [F.s("History: pain trigger and duration; swelling, fever; cardiac risk"), F.a, F.d("Facial swelling, fever, trismus or difficulty swallowing?"), F.a, F.b([["Yes", F.s("Spreading infection: amoxicillin + urgent dental / surgical care")], ["No", F.s("Inspect, explorer, radiograph")]]), F.a, F.d("Depth of lesion?"), F.a, F.b([["Enamel", F.s("Remineralise: fluoride, hygiene, diet")], ["Dentine", F.s("Remove decay and fill")], ["Pulp", F.s("Root canal + crown or extraction")]]), F.a, F.e("Set recall 3–12 months by risk; prevention plan")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotics alone for a carious toothache", "Decay continues; resistance", "Dental treatment; antibiotics only for spread " + r(1)],
["Milk or juice in the bedtime bottle", "Rampant early childhood caries", "Water only " + r(1)],
["Adult-size toothpaste blob for toddlers", "Fluorosis from swallowing", "Smear under 3, pea-size over 3 " + r(2)],
["Ignoring dry mouth in a patient with many new cavities", "Cause persists", "Review medicines, saliva, fluoride trays " + r(1)],
["Clindamycin for endocarditis prophylaxis", "No longer recommended", "Amoxicillin; alternatives cefalexin, azithromycin, doxycycline " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Below what pH does enamel start to demineralise?", "About 5.5 — many soft, sports and energy drinks are below this.")}
${qa("Intern/MO", "How much fluoride toothpaste for a 2-year-old and a 5-year-old?", "A smear under 3 years; pea-sized from 3 years.")}
${qa("Registrar", "Best test to detect caries between teeth?", "Dental radiographs (bitewings).")}
${qa("Registrar", "Name two ways to manage enamel-only caries without drilling.", "Fluoride (high-fluoride toothpaste, varnish), resin infiltration, SDF in baby teeth, better hygiene.")}
${qa("Specialist", "Which cardiac patients need antibiotic prophylaxis before dental extraction?", "Prosthetic valve/repair material, previous IE, specific CHD, transplant valvulopathy — single amoxicillin dose; not clindamycin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Caries. Hennessy BJ. Aug 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/common-dental-disorders/caries" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. Chapter 17 Dental: 17.1 Toothache; 17.11 Oral health during pregnancy; 17.12 Oral hygiene practices.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck caries", "<span class='pass'>Read</span>", "Aug 2026"],
["Bhutan STG chapter 17 / NEML", "<span class='pass'>Read</span>", "Toothache, oral hygiene; fluoride products not on NEML"],
["Fluoride supplement dose table, endocarditis dose, ibuprofen dose", "<span class='warn'>Open</span>", "Not stated in sources read; marked for review"]
])}` }
]
});
})();
