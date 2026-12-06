/* Toxocariasis (visceral and ocular larva migrans). NEW disease (batch N-52, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (no section; albendazole for worms); NEML 2025 (albendazole 400 mg; prednisolone; no mebendazole).
   Merck Manual Professional, Toxocariasis (review Jan 2025, updated Sept 2026: Toxocara canis (dogs) and T. cati (cats); eggs from
   soil contaminated by animal faeces or undercooked transport hosts; puppies infected before birth and through milk, not cleared by
   routine deworming; seroprevalence > 10% US, ~19% globally; VLM mostly in children 2–5 with geophagia — fever, anorexia,
   hepatosplenomegaly, rash, pneumonitis, asthma symptoms; self-limiting in 6–18 months if egg intake stops; deaths rare (brain, heart);
   marked eosinophilia, hypergammaglobulinaemia, leukocytosis; CT/MRI 1.0–1.5 cm oval liver lesions, subpleural nodules; OLM in older
   children and young adults, usually one eye, granuloma in posterior pole or periphery, may mimic retinoblastoma; EIA serology; stool
   exam worthless; asymptomatic/mild — no anthelmintic; moderate–severe albendazole or mebendazole; corticosteroids for severe symptoms;
   OLM local and oral steroids; albendazole with steroids may reduce recurrence; most OLM have visual impairment; prevention: deworm
   pets, cover sandboxes). CDC Toxocariasis clinical overview and clinical care (Feb 2024: fever, cough, wheeze, abdominal pain,
   hepatomegaly, eosinophilia; rarely eosinophilic meningoencephalitis; OT: leukocoria, reduced vision, retinal granuloma, uveitis;
   ELISA with excretory-secretory antigens; serum titres may be low in OT — test aqueous/vitreous; albendazole 400 mg twice daily for
   5 days (adults and children); mebendazole 100–200 mg twice daily for 5 days; optimal duration undefined; WHO allows albendazole in
   2nd/3rd trimester MDA; albendazole from age 1 in WHO MDA at reduced dose; mebendazole over age 2). */
registerPage({
id: "toxocariasis",
title: "Toxocariasis (Visceral and Ocular Larva Migrans)",
subtitle: "Dog and cat roundworm eggs in soil are swallowed by young children who play in dirt. The larvae cannot grow up in humans, so they wander through the liver, lungs, brain or eye. Most children have no symptoms; some get fever, wheeze, a big liver and very high eosinophils, and older children can lose sight in one eye from a retinal granuloma that can look like retinoblastoma.",
age: "Children 2–5 (visceral); older children and young adults (eye)", specs: ["paeds", "medicine", "rheum"],
keywords: ["toxocariasis", "Toxocara canis", "Toxocara cati", "visceral larva migrans", "ocular larva migrans", "dog roundworm", "eosinophilia child", "geophagia", "pica worms", "retinal granuloma", "leukocoria", "white pupil child", "retinoblastoma mimic", "puppy worms"],
related: ["worms-child", "cutaneous-larva-migrans", "strongyloidiasis", "uveitis", "asthma-child", "childhood-solid-tumours"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Toxocariasis is infection with larvae of the dog roundworm <i>Toxocara canis</i> or cat roundworm <i>T. cati</i>; humans are accidental hosts (Merck; CDC).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>How</h4><p>Swallowing eggs from soil with dog or cat faeces; undercooked meat or offal.</p></div>
<div><h4>Body (VLM)</h4><p>Children 2–5 who eat soil: fever, wheeze, big liver, marked eosinophilia (Merck).</p></div>
<div><h4>Eye (OLM)</h4><p>One eye: reduced vision, white pupil, retinal granuloma — exclude retinoblastoma.</p></div>
<div><h4>Test</h4><p>Toxocara ELISA serology; eosinophil count; eye exam. Stool tests are useless.</p></div>
<div><h4>Treat</h4><p>Albendazole 400 mg twice daily for 5 days, adults and children (CDC).</p></div>
<div><h4>Prevent</h4><p>Deworm puppies and cats regularly; hand hygiene after soil and pets.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. <b>Albendazole 400 mg</b> is on the NEML (the same tablet used for other worms); mebendazole is not. <b>Prednisolone</b> is on the NEML for severe or eye disease. Any child with a white pupil (leukocoria) must be referred urgently to ophthalmology at JDWNRH — retinoblastoma must be excluded before calling it toxocariasis.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Eggs mature in soil and hatch in the small bowel after swallowing; larvae cross the gut wall and migrate to liver, lungs, brain and eyes, surviving months without maturing (Merck). Puppies are infected before birth and through milk, so routine deworming does not clear them (Merck). About 19% of people worldwide have antibodies (Merck).</p>
${tbl(["Form", "Who (Merck)"], [
["Visceral larva migrans (VLM)", "Children 2–5 with geophagia; adults who eat clay"],
["Ocular larva migrans (OLM)", "Older children, less often young adults; usually one eye"],
["Asymptomatic", "Many infections (CDC)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Toxocara", [F.s("Eggs in soil from dog/cat faeces"), F.a, F.e("Swallowed → larvae hatch in gut"), F.a, F.e("Migrate: liver, lungs, brain, eye"), F.a, F.e("Eosinophilic granulomas"), F.a, F.d("Where?"), F.a, F.b([["Viscera", F.ok("Usually settles in 6–18 months")], ["Eye", F.e("Granuloma, scarring, vision loss")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "This guide"], [
["Mild VLM", "No anthelmintic needed", "Not specified", "Observe; treat if moderate–severe"],
["Doses", "Not given", "Albendazole 400 mg 2×/day × 5 days; mebendazole 100–200 mg 2×/day × 5 days", "CDC doses"],
["OLM", "Local + oral steroids; albendazole may reduce recurrence", "Antiparasitic may help active disease; steroids", "Ophthalmologist leads"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["VLM", "Fever, poor appetite, cough, wheeze, abdominal pain, hepatosplenomegaly, rash (Merck; CDC)"],
["Rare severe VLM", "Eosinophilic meningoencephalitis, myocarditis (CDC; Merck)"],
["OLM", "Reduced vision, leukocoria, red painful eye if endophthalmitis; white oval granuloma in posterior pole or periphery, uveitis, vitreous bands (Merck; CDC)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Retinoblastoma", "Leukocoria in a young child — urgent ophthalmology; serology helps (Merck)"],
["Asthma", "Eosinophilia plus hepatomegaly suggests VLM"],
["Strongyloidiasis, Paragonimus, other larvae", "Exposure history, stool (CDC)"],
["Eosinophilic leukaemia, drug reaction", "Blood film, history"],
["Other uveitis", "Bilateral; systemic disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck; CDC)"], [
["FBC", "Marked eosinophilia, leukocytosis in VLM"],
["Toxocara ELISA (excretory-secretory antigen)", "Recommended test; positive may reflect past infection"],
["Aqueous/vitreous antibody", "Serum may be low or negative in eye disease"],
["Ultrasound/CT liver", "Multiple 1.0–1.5 cm oval lesions"],
["Chest X-ray/CT", "Subpleural nodules, infiltrates"],
["Fundoscopy by ophthalmologist", "Granuloma; exclude retinoblastoma"],
["Stool microscopy", "Not useful (Merck)"]])}
` },

{ id: "staging", title: "Toxocariasis dose and referral tool", html: `
<p>Choose the form, enter age and weight; the tool gives the CDC dose and red flags.</p>
<div class="calc" data-calc="toxocaraplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Asymptomatic or mild VLM</b>: no anthelmintic needed; antihistamine for itch (Merck).${r(2)}</li>
<li><b>Moderate–severe VLM</b>: ${dr("albendazole")} 400 mg twice daily for 5 days (adults and children), or mebendazole 100–200 mg twice daily for 5 days (CDC).${r(3)}</li>
<li>Severe inflammation: corticosteroids such as ${dr("prednisolone")} (Merck) — dose not given in sources read.</li>
<li><b>OLM</b>: ophthalmologist; local and oral steroids; antiparasitic for active disease; laser, cryotherapy or vitrectomy in selected cases (Merck; CDC).</li>
<li>Stop further egg intake: deworm pets, stop soil eating, hand washing.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (CDC)", "Notes"], [
[dr("albendazole"), "400 mg twice daily × 5 days, adults and children", "NEML; long courses can cause pancytopenia if liver disease — FBC"],
["Mebendazole", "100–200 mg twice daily × 5 days", "Not on NEML; WHO allows over age 2"],
[dr("prednisolone"), "Severe or eye inflammation", "NEML; dose per specialist"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point (CDC)"], [
["Pregnancy", "WHO allows albendazole in 2nd and 3rd trimesters in mass treatment; weigh risks"],
["Breastfeeding", "Albendazole and mebendazole minimally excreted — compatible"],
["Under 6 years", "Albendazole safety less certain; WHO uses it from age 1 in mass treatment"],
["Children with geophagia", "Highest VLM risk (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["3-year-old with puppy, fever, wheeze, liver 4 cm, eosinophils very high", "VLM — serology; albendazole 5 days"],
["8-year-old, white pupil, one eye", "Urgent ophthalmology — exclude retinoblastoma first"],
["Healthy adult with positive serology only", "May be past infection — no treatment if well"],
["Repeated wheeze with eosinophilia in a soil-eating child", "Consider VLM before labelling asthma"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent vision loss", "Almost all OLM have some visual impairment (Merck)"],
["Unnecessary eye removal", "If mistaken for retinoblastoma (Merck)"],
["Brain or heart invasion", "Rare deaths (Merck)"],
["Pancytopenia", "Prolonged albendazole with liver disease (CDC)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat FBC to see eosinophils fall; VLM usually settles over 6–18 months if egg intake stops (Merck). Eye disease needs regular ophthalmology review.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Ocular toxocariasis", src: "images/toxocara-eye.png", mod: "Fundus photographs (6 panels)", ctx: "Patients with ocular toxocariasis", loc: "Retina", find: "Whitish granulomas in the posterior pole and periphery, with traction bands and a fold running from the lesion in some panels", interp: "Retinal granulomas with vitreoretinal traction typical of ocular larva migrans (Merck; CDC)", by: "Seong Joon Ahn, Se Joon Woo, et al.", page: "https://commons.wikimedia.org/wiki/File:Ocular_toxocariasis.png", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with eosinophilia ± liver enlargement or eye change", [F.d("Leukocoria or vision loss?"), F.a, F.b([["Yes", F.e("Urgent ophthalmology — exclude retinoblastoma")], ["No", F.e("Toxocara serology, liver US, chest X-ray")]]), F.a, F.d("Moderate–severe?"), F.a, F.b([["Yes", F.e("Albendazole 400 mg 2×/day × 5 days ± steroids")], ["No", F.ok("Observe; stop exposure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Relying on stool tests", "Always negative", "Serology"],
["Calling leukocoria toxocariasis without eye specialist", "Retinoblastoma missed", "Urgent referral"],
["Treating positive serology alone", "May be old infection", "Treat symptoms + serology"],
["Single-dose albendazole", "Too short for VLM", "5 days (CDC)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why do larvae wander in humans?", "Humans are accidental hosts; larvae cannot mature.")}
${qa("Intern/MO", "Dose of albendazole for toxocariasis?", "400 mg twice daily for 5 days, adults and children (CDC).")}
${qa("Specialist", "Key differential of ocular toxocariasis in a young child?", "Retinoblastoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Toxocariasis. Reviewed Jan 2025, updated Sept 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/nematodes-roundworms/toxocariasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">CDC. Toxocariasis: clinical overview and clinical care. Feb 2024. <a href="https://www.cdc.gov/toxocariasis/hcp/clinical-care/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; albendazole on NEML"],
["Merck", "<span class='pass'>Read directly</span>", "Sept 2026"],
["CDC overview + care", "<span class='pass'>Read directly</span>", "Feb 2024"],
["Anthelmintic doses", "<span class='unv'>1 source</span>", "CDC; Merck names drugs without doses"],
["Steroid doses", "<span class='unv'>Not read</span>", "No source gave doses"],
["Calculator", "<span class='pass'>Tested</span>", "toxocaraplan"]], "qc")}` }
]
});
