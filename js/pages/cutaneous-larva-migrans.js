/* Cutaneous larva migrans, myiasis and tungiasis (skin parasites of the tropics). NEW disease (batch N-50, 6 Dec 2026).
   Sources read: Bhutan STG 2024 (maggots listed only as a cause of foul-smelling ear discharge); NEML 2025 (albendazole 400 mg;
   ivermectin NOT on NEML; cloxacillin; tetanus vaccines). Merck Manual Professional, Cutaneous Larva Migrans (Full review Nov 2025: dog/cat
   hookworm larvae Ancylostoma braziliense/caninum from warm moist soil or sand; feet, legs, buttocks, back; intensely itchy serpiginous
   reddish-brown track, moving up to a few centimetres daily; hookworm folliculitis; Löffler syndrome; clinical diagnosis; eosinophilia
   uncommon; self-limited over weeks but treat; oral ivermectin or albendazole preferred (no doses given); topical thiabendazole 10–15%
   for up to 1 week). Merck Manual Professional, Cutaneous Myiasis (Nov 2025: furuncular, wound, migratory; central punctum, sensation of
   movement; occlusion with petroleum jelly etc. then removal; single dose oral or topical ivermectin; wound myiasis — remove all larvae,
   debride, irrigate, antibiotics for secondary infection). CDC myiasis pages (2024: surgical removal, daily wound cleaning; permethrin
   0.5% for clothing). WHO fact sheet Tungiasis (28 Apr 2023: Tunga penetrans female sand flea; 99% of lesions on feet; whitish disc with
   dark central point; children 5–14 and elderly; extraction only by trained staff with sterile instruments; check tetanus status;
   dimeticone oils most effective but not available in endemic countries; complications septicaemia, tetanus, gangrene; coconut-oil
   repellent twice daily; sealed floors, foot washing). CDC DPDx Tungiasis (walking barefoot; tetanus and gangrene not uncommon). */
registerPage({
id: "cutaneous-larva-migrans",
title: "Cutaneous Larva Migrans, Myiasis & Tungiasis",
subtitle: "Three tropical skin parasites. Larva migrans is a very itchy, wandering red line from dog or cat hookworm larvae picked up from soil or sand. Myiasis is fly maggots in a boil-like lump or a wound. Tungiasis is a sand flea burrowed into the foot. All are treatable: an anthelmintic for larva migrans, careful removal for the others, plus tetanus protection.",
age: "Any age; barefoot children and workers most at risk", specs: ["derm", "medicine", "paeds"],
keywords: ["cutaneous larva migrans", "creeping eruption", "hookworm larva", "serpiginous rash", "itchy moving rash", "myiasis", "maggots", "maggots in wound", "botfly", "furuncular myiasis", "tungiasis", "jigger", "sand flea", "chigoe", "Tunga penetrans", "ivermectin", "albendazole"],
related: ["scabies-adult", "fungal-skin", "wounds", "tetanus-adult", "rash-approach", "insect-stings"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">These are parasitic skin infestations acquired from contaminated soil, sand or flies, mostly in warm countries (Merck; WHO).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Larva migrans</h4><p>Itchy, winding red track moving up to a few cm a day, usually on the feet (Merck).</p></div>
<div><h4>Myiasis</h4><p>Boil with a central hole and a feeling of movement, or maggots in a wound (Merck).</p></div>
<div><h4>Tungiasis</h4><p>White pea-like lump with a black dot, almost always on the feet (WHO).</p></div>
<div><h4>Treat CLM</h4><p>Oral ${dr("albendazole")} or ${dr("ivermectin")}; topical thiabendazole (Merck).</p></div>
<div><h4>Treat myiasis / tungiasis</h4><p>Clean removal of every larva or flea; antibiotics if infected.</p></div>
<div><h4>Always</h4><p>Check tetanus vaccination (WHO).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG mentions maggots only as a cause of foul-smelling ear discharge. <b>Albendazole 400 mg</b> is on the NEML; ivermectin is not. Wound myiasis is seen in neglected wounds, especially in people without shelter or with poor hygiene (Merck) — clean, remove larvae, and give tetanus protection. Footwear and clean floors prevent all three.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Larva migrans (Merck)", "Myiasis (Merck; CDC)", "Tungiasis (WHO; CDC)"], [
["Cause", "Dog/cat hookworm larvae (Ancylostoma)", "Fly larvae (maggots)", "Female sand flea Tunga penetrans"],
["How acquired", "Skin contact with soil or sand contaminated by animal faeces", "Eggs on skin, clothing or wounds", "Walking barefoot; earthen floors"],
["Site", "Feet, legs, buttocks, back", "Furuncle on any skin; open wounds; ear, nose", "Feet (99%), toes, soles, heels"],
["Lesion", "Serpiginous itchy track", "Furuncle with central punctum; or visible maggots", "Whitish disc with a dark central point"],
["Course", "Self-limited over weeks", "Larvae grow and damage tissue", "Flea lives 4–6 weeks"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Skin parasites", [F.s("Barefoot / exposed skin / open wound"), F.a, F.d("Which parasite?"), F.a, F.b([["Hookworm larva", F.e("Wanders in the epidermis — track")], ["Fly larva", F.e("Feeds in skin or wound")], ["Sand flea", F.e("Burrows and swells with eggs")]]), F.a, F.e("Itch, pain, secondary bacterial infection, tetanus")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["CLM first choice", "Merck: oral ivermectin or albendazole preferred", "DermNet: topical thiabendazole for early localised lesions", "Oral albendazole (on NEML); topical if available"],
["Furuncular myiasis", "Merck: occlusion or ivermectin, then removal", "CDC: surgical removal", "Occlude, then remove; incise if needed"],
["Tungiasis removal", "WHO: only sterile instruments by trained staff", "Common practice: pins/thorns at home", "Sterile removal at a health facility"]])}
<p>Neither Merck nor the other sources read give oral ivermectin or albendazole <b>doses</b> for CLM — use the local formulary dose and record it.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["CLM track", "Raised, reddish-brown, winding line that moves; intense itch (Merck)"],
["Hookworm folliculitis", "Itchy papules and pustules on the buttocks (Merck)"],
["Löffler syndrome", "Cough, wheeze, lung infiltrates with eosinophilia — rare (Merck)"],
["Furuncular myiasis", "Boil-like lump with a central hole, serous discharge, sensation of movement, sharp pain (Merck)"],
["Wound myiasis", "Painful, foul-smelling wound with visible maggots; can destroy tissue quickly (Merck)"],
["Migratory myiasis", "Slower, larger track than CLM (Merck)"],
["Tungiasis", "Itchy, painful white lump with black centre; difficulty walking (WHO)"],
["Infection", "Pus, abscess, cellulitis, lymphangitis"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Scabies", "Burrows in finger webs, family itch"],
["Tinea", "Annular scaly edge, not a moving line"],
["Contact dermatitis", "Shape follows the contact; no movement"],
["Bacterial furuncle", "No central punctum or movement"],
["Strongyloides (larva currens)", "Fast-moving track around buttocks — Strongyloides; stool tests"],
["Wart or foreign body", "No black dot that grows; no pain pattern"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>All three are clinical diagnoses (Merck; WHO).${r(2)}</p>
${tbl(["Test", "When"], [
["None", "Typical CLM; tungiasis on inspection"],
["Identify extracted larva", "Wound or furuncular myiasis — morphology (Merck; CDC)"],
["Swab and culture", "Secondary infection"],
["Eosinophil count, chest X-ray", "Cough or wheeze with CLM (Löffler)"],
["Blood glucose", "Recurrent infected wounds"]])}
` },

{ id: "staging", title: "Skin-parasite treatment helper", html: `
<p>Choose the type and tick features; the tool lists the sourced steps.</p>
<div class="calc" data-calc="skinparasite"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Cutaneous larva migrans (Merck)</h4>
<ul><li>Treat even though it is self-limited — itch and infection risk.</li>
<li>Oral ${dr("albendazole")} or ${dr("ivermectin")} (both effective, likely better than mebendazole); doses not given in the sources read — use the local formulary.${r(2)}</li>
<li>Alternative: topical thiabendazole 10–15% for up to 1 week.</li>
<li>Itch: antihistamine such as ${dr("cetirizine")}. Antibiotic if infected.</li></ul>
<h4>Furuncular myiasis (Merck)</h4>
<ul><li>Cover the opening with petroleum jelly or adhesive film so the larva comes up for air, then remove it with forceps; small incision under local anaesthetic if needed.</li>
<li>A single dose of oral or topical ivermectin may kill or move the larva.</li>
<li>Do not just wait — inflammation and infection follow.</li></ul>
<h4>Wound myiasis (Merck; CDC)</h4>
<ul><li>Remove all visible larvae; debride and irrigate; daily wound cleaning; antibiotic (e.g. ${dr("cloxacillin")}) for secondary infection.</li>
<li>Look for the reason the wound was neglected.</li></ul>
<h4>Tungiasis (WHO)</h4>
<ul><li>Extract the flea whole with sterile instruments by trained staff; dress the wound.</li>
<li>Never share pins or needles — risk of hepatitis B, C and HIV.</li>
<li>Dimeticone oils are the most effective topical treatment but are not available in most endemic countries.</li></ul>
<h4>All</h4>
<ul><li><b>Check tetanus vaccination</b> and give a booster if indicated (WHO; see tetanus pages).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("albendazole"), "CLM", "NEML 400 mg; dose per formulary"],
[dr("ivermectin"), "CLM; myiasis", "Not on NEML"],
["Thiabendazole 10–15% topical", "CLM", "Compounded; up to 1 week (Merck)"],
[dr("cetirizine"), "Itch", "Symptomatic"],
[dr("cloxacillin"), "Secondary infection", "NEML"],
["Tetanus vaccine / immunoglobulin", "Wounds", "Per tetanus guidance"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children 5–14", "Highest tungiasis risk (WHO); play barefoot in sand and soil"],
["Elderly, disabled, homeless, alcohol use", "Wound myiasis (Merck); tungiasis in elderly (WHO)"],
["Travellers to beaches", "CLM — wear footwear; avoid lying directly on sand"],
["People with disabilities", "Highly vulnerable to tungiasis (WHO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child with an intensely itchy wandering line on the sole", "CLM — albendazole; footwear"],
["Elderly bedridden man, maggots in a sacral ulcer", "Remove all larvae, debride, antibiotics, tetanus, nursing care"],
["Foul ear discharge with maggots (STG)", "ENT removal; clean ear"],
["Several painful white lumps on a child's toes", "Tungiasis — sterile extraction, tetanus check, family and floor treatment"],
["Boil on scalp that 'moves' after travel", "Furuncular myiasis — occlude then extract"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Secondary bacterial infection, abscess", "All three"],
["Tetanus", "Tungiasis, myiasis (WHO; CDC)"],
["Gangrene, septicaemia", "Tungiasis (WHO)"],
["Tissue destruction", "Wound myiasis (Merck)"],
["Nail loss, deformity, walking difficulty", "Chronic tungiasis (WHO)"],
["Löffler syndrome", "CLM (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review if itch or the track persists after treatment, or if the wound does not heal. Check the family and household for tungiasis.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cutaneous larva migrans", src: "images/clm-track.jpg", mod: "Clinical photograph", ctx: "Patient with hookworm larvae in the skin", loc: "Skin of the trunk/limb", find: "Several raised, red, winding (serpiginous) tracks", interp: "Typical creeping eruption of cutaneous larva migrans (Merck)", by: "WeisSagung", page: "https://commons.wikimedia.org/wiki/File:Larva_Migrans_Cutanea.jpg", lic: "Public domain" })}
${fig({ title: "Tungiasis", src: "images/tungiasis-flea.jpg", mod: "Clinical photograph", ctx: "Sand flea embedded in the skin of the foot", loc: "Sole of the foot", find: "A round, whitish swelling with a dark centre", interp: "Gravid female Tunga penetrans — the whitish disc with a dark central point described by WHO", by: "Philipp Weigell", page: "https://commons.wikimedia.org/wiki/File:Tunga_penetrans_(1).JPG", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy or painful skin lesion after soil/sand exposure", [F.d("Moving winding line?"), F.a, F.b([["Yes", F.ok("CLM — albendazole / ivermectin")], ["No", F.d("Punctum or maggots?")]]), F.a, F.b([["Yes", F.e("Myiasis — occlude / remove; debride wound")], ["White lump with black dot on foot", F.e("Tungiasis — sterile extraction")]]), F.a, F.ok("Tetanus check; treat infection")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Leaving some maggots behind", "Ongoing tissue damage", "Inspect and irrigate thoroughly"],
["Removing jiggers with shared pins", "HBV, HCV, HIV spread", "Sterile instruments (WHO)"],
["Forgetting tetanus", "Tetanus", "Check and boost"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cause of cutaneous larva migrans?", "Dog or cat hookworm larvae (Ancylostoma).")}
${qa("Intern/MO", "How is furuncular myiasis treated?", "Occlude the punctum, then remove the larva; incise if needed.")}
${qa("Intern/MO", "Where are 99% of tungiasis lesions?", "On the feet (WHO).")}
${qa("Specialist", "Rare lung complication of CLM?", "Löffler syndrome — infiltrates with eosinophilia.")}
${qa("Specialist", "Why must jigger extraction be sterile?", "Shared instruments spread HBV, HCV and HIV; infection and tetanus risk (WHO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (ear discharge). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Cutaneous Larva Migrans; Cutaneous Myiasis. Full review Nov 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/parasitic-skin-infections/cutaneous-larva-migrans" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">World Health Organization. Tungiasis — fact sheet. 28 Apr 2023. <a href="https://www.who.int/news-room/fact-sheets/detail/tungiasis" target="_blank" rel="noopener">who.int</a>. CDC DPDx Tungiasis; CDC About Myiasis (2024). <a href="https://www.cdc.gov/myiasis/about/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "Maggots in ear only; albendazole on NEML"],
["Merck CLM + myiasis", "<span class='pass'>Read directly</span>", "Nov 2025"],
["WHO tungiasis + CDC", "<span class='pass'>Read directly</span>", "2023; 2024"],
["Albendazole / ivermectin doses for CLM", "<span class='unv'>Not read</span>", "No source read gives doses"],
["Thiabendazole 10–15% up to 1 week", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "skinparasite"]], "qc")}` }
]
});
