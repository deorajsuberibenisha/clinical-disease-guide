/* Lice (pediculosis): head, body and pubic lice — all ages. NEW page (batch N-11, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Lice (Dinulos, full review Nov 2025); CDC Clinical Care of Head Lice (reviewed Jan 2025);
   CDC STI Treatment Guidelines 2021 (MMWR, PMC8344968) — Pediculosis pubis; Bhutan NEML 2025 §13.5 (permethrin 5% cream is the only
   pediculicide/scabicide listed; no oral ivermectin). Bhutan STG 2024 has no lice section. */
registerPage({
id: "pediculosis",
title: "Lice (Pediculosis)",
subtitle: "Head lice are common in school children and are spread by head-to-head contact, not dirt. Confirm a live louse by wet combing, treat with a pediculicide twice 9 days apart, check the family, and do not keep the child out of school",
age: "All ages", specs: ["derm", "paeds", "ph"],
keywords: ["lice", "head lice", "pediculosis", "pediculosis capitis", "nits", "louse", "body lice", "pediculosis corporis", "pubic lice", "crabs", "pediculosis pubis", "phthiriasis", "eyelash lice", "permethrin", "ivermectin", "wet combing", "itchy scalp", "school child itching", "epidemic typhus", "relapsing fever"],
related: ["scabies-adult","ssti-child","sti-adult","eczema"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Lice are small wingless insects that suck blood. Three kinds infest people: <b>head lice</b> (scalp, mostly children 5–11 years), <b>body lice</b> (live in clothing seams; crowding, poor access to washing) and <b>pubic lice</b> (sexually spread) (Merck).</p>
<div class="glance">
<div><h4>Diagnose</h4><p>Find a <b>live louse</b> by combing wet hair with a fine-tooth comb. Nits alone (especially more than 6 mm from the scalp) do not prove active infestation (Merck).</p></div>
<div><h4>Treat head lice</h4><p>Pediculicide on the hair, <b>repeat on day 9</b> because most products do not kill eggs (CDC).</p></div>
<div><h4>Family</h4><p>Check all household contacts; treat only those with live lice.</p></div>
<div><h4>School</h4><p>No need to send the child home early; return after treatment starts (CDC, quoted by Merck).</p></div>
<div><h4>Body lice</h4><p>Wash clothes and bedding hot (or replace); the person needs a bath, not a drug (Merck).</p></div>
<div><h4>Pubic lice</h4><p>Treat partners from the last month; test for HIV, syphilis, chlamydia and gonorrhoea (CDC 2021).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no lice section. NEML 2025 lists only <b>permethrin 5% cream (60 g)</b> as scabicide/pediculicide; the 1% lotion used for lice in CDC guidance and oral ivermectin are not listed. Head lice are common in boarding schools and monastic schools. Many families use kerosene or insecticides on the scalp — this is dangerous and must be discouraged. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "The three lice compared", html: `
${tbl(["", "Head louse", "Body louse", "Pubic louse"], [
["Lives", "On scalp hair", "In clothing seams; visits skin to feed", "Pubic, perianal hair; also beard, armpit, eyelashes"],
["Spread", "Head-to-head contact (shared combs/hats possible)", "Shared clothing and bedding, crowding", "Sexual contact; occasionally towels, bedding"],
["Main sign", "Itchy scalp, nits near scalp, neck nodes", "Itchy bites, scratch lines on shoulders, waist, buttocks", "Itch; blue-grey spots (maculae ceruleae); dark specks in underwear"],
["Danger", "Secondary impetigo", "Carries epidemic typhus, trench fever, relapsing fever", "Marker of other STIs"],
["Treatment", "Pediculicide × 2 (day 0 and 9) + combing", "Hot wash/replace clothes; bathe", "Pediculicide; treat partners; STI tests"]])}
<p>Comparison from Merck${r(1)} and CDC.${r(2)}${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Life cycle of the head louse", [F.s("Adult female lays 3–5 eggs a day, glued to the hair shaft near the scalp"), F.a, F.s("Eggs hatch in about 7–10 days (empty nit cases stay on the hair)"), F.a, F.s("Nymphs feed on blood and mature in about 9–12 days"), F.a, F.e("Saliva and faeces cause an allergic itch → scratching → impetigo"), F.a, F.ok("Adult lives about 30 days on the head; dies within 1–2 days off the head")])}
<p>Because most products kill lice but not eggs, the <b>second treatment on day 9</b> kills lice that hatched after the first one, before they are old enough to lay eggs (CDC).${r(2)} Egg-to-adult timings are standard entomology (CDC lice biology pages) ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "CDC / Merck", "Bhutan reality", "This guide"], [
["First-line head lice drug", "Permethrin 1% lotion or pyrethrins; alternatives spinosad, ivermectin lotion, malathion, benzyl alcohol", "Only permethrin 5% cream on NEML", "Permethrin 5% cream applied to scalp and hair as local adaptation (stronger than needed; safe as used for scabies). Marked expert opinion"],
["Oral ivermectin", "200 or 400 µg/kg, repeat in 9–10 days for head lice (CDC); 250 µg/kg repeat 7–14 days for pubic lice (CDC STI 2021)", "Not on NEML", "For proven treatment failure only, if obtainable; not under 15 kg or in pregnancy"],
["School exclusion", "Not needed; send home at end of day, return once treatment started", "Schools often exclude", "Do not exclude; treat and return"],
["Cleaning household items", "No conclusive evidence; optional hot wash or bag for 2 weeks", "—", "Wash pillow cases, combs, hats; no fumigation"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li><b>Head lice:</b> itchy scalp, worse at night; scratch marks behind the ears and on the nape; tender nodes at the back of the neck. Usually fewer than 20 live lice (Merck). Many children have no itch for the first weeks.</li><li><b>Nits:</b> grey-white oval eggs firmly stuck to the hair shaft (unlike dandruff, they do not brush off).</li><li><b>Body lice:</b> itchy red bite marks and scratch lines on shoulders, trunk and buttocks; long-standing infestation causes thick dark skin ("vagabond's skin"); lice and eggs in clothing seams.</li><li><b>Pubic lice:</b> itch in the groin; lice look like tiny crabs at the hair base; blue-grey spots on trunk and thighs; red itchy eyelid margins if eyelashes are involved (Merck).</li></ul>
<h3>The typical patient</h3>
<p>Pema, 8, a boarding-school girl, has been scratching her head for 3 weeks; several classmates have the same. Behind her ears are scratch marks and two crusted sores. Wet combing with conditioner and a fine-tooth comb brings out three live lice. <b>Head lice with mild secondary impetigo</b>. She is treated with permethrin to the scalp, repeated on day 9, with wet combing every 3–4 days; the impetigo is treated (see skin infection page); her dormitory mates are checked and the school is told she can stay in class.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Dandruff / seborrhoeic dermatitis", "Flakes brush off easily; greasy scale; no live lice"],
["Hair casts, hair spray, lint", "Slide along the hair; nits are glued and do not slide"],
["Scabies", "Burrows in finger webs, wrists, genitals; family itch — see Scabies page"],
["Tinea capitis", "Scaly patches with broken hairs, hair loss"],
["Impetigo of the scalp", "Honey crusts — often secondary to lice; treat both"],
["Body lice with fever, rash", "Think louse-borne typhus or relapsing fever (Merck) — urgent medical care"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li><b>Wet combing</b> is the test: wet hair, add conditioner, comb from the scalp outwards in sections with a fine-tooth comb (teeth about 0.2 mm apart), wipe the comb on white paper after each stroke. Look especially behind the ears and at the nape (Merck).</li><li>A live louse confirms active infestation. Nits within about 6 mm (¼ inch) of the scalp suggest it; nits further out are usually old (Merck).</li><li>Body lice: look in clothing seams, not on the skin.</li><li>Pubic lice: magnifying glass; then offer HIV, syphilis, chlamydia and gonorrhoea tests (CDC 2021).</li><li>No blood tests needed.</li></ul>
` },

{ id: "staging", title: "Lice treatment planner", html: `
<p>Choose the type, age and weight; the planner gives the product, how to apply it and when to repeat (CDC, CDC STI 2021, NEML 2025).</p>
<div class="calc" data-calc="licecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Head lice</h3>
<ol><li>Confirm a live louse. Treat only people with live lice; check all household and close contacts on the same day.</li><li><b>Pediculicide:</b> NEML permethrin 5% cream — apply to dry hair and scalp from roots to ends, leave 10 minutes (lotion) or as the product leaflet says, then rinse over a sink with warm (not hot) water (CDC/AAP rinse advice). Permethrin 1% lotion (if bought privately) is the CDC product; approved from 2 months of age.</li><li><b>Repeat on day 9</b> (CDC).</li><li><b>Wet combing</b> every 3–4 days for 2 weeks after treatment removes hatching lice and checks for cure.</li><li>Do not use more than 2–3 courses of the same drug if it fails; switch product (CDC).</li></ol>
<h3>2. Treatment failure</h3>
<p>Usually wrong use, missed second dose or reinfestation from an untreated contact; resistance to permethrin is common (Merck, CDC). Recheck technique and contacts. Alternatives: spinosad 0.9%, ivermectin 0.5% lotion, malathion 0.5% (CDC) — not on NEML; or <b>oral ivermectin 200 µg/kg, repeated after 9–10 days</b> (CDC; not under 15 kg, not in pregnancy).</p>
<h3>3. Body lice</h3>
<ul><li>Bathe; wash clothing and bedding in hot water and dry hot (Merck: about 65 °C), or seal in a bag, or replace. A pediculicide is usually not needed.</li><li>Look for fever: louse-borne diseases need medical care.</li></ul>
<h3>4. Pubic lice (CDC STI 2021)</h3>
<ul><li>Permethrin 1% cream rinse, wash off after 10 minutes (NEML permethrin 5% cream is the local substitute); alternative oral ivermectin 250 µg/kg with food, repeat in 7–14 days.</li><li>Eyelashes: <b>petroleum jelly (or occlusive eye ointment) to the lid margins twice daily for 10 days</b>; never put pediculicide in the eyes.</li><li>Wash bedding and clothes hot, or keep away from the body for 72 hours.</li><li>Treat sex partners from the last month; no sex until both are treated and rechecked; review after 1 week.</li><li>Pubic lice in a child: consider sexual abuse (see Child abuse page), though close family contact is another route (Merck).</li></ul>
<h3>5. Never</h3>
<p>Kerosene, petrol, insecticide sprays, or lindane (no longer recommended — neurotoxic) (CDC, Merck).</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose and use", "NEML 2025"], [
[dr("permethrin"), "Head/pubic lice: apply to affected hair and skin, rinse after 10 min (1% lotion per CDC); repeat on day 9. Scabies dosing is different (see Scabies page)", "5% cream 60 g (only pediculicide listed)"],
[dr("ivermectin"), "Oral: head lice 200 µg/kg (or 400 µg/kg) once, repeat in 9–10 days (CDC); pubic lice 250 µg/kg, repeat in 7–14 days, with food (CDC STI 2021). Not under 15 kg or in pregnancy", "Not listed"],
["Petroleum jelly", "Eyelash lice: lid margins twice daily for 10 days (CDC STI 2021)", "—"],
[dr("cetirizine"), "Itch: 10 mg once daily (adult); children 2–6 years 2.5 mg twice daily, 6–12 years 5 mg twice daily", "By local list"]])}
<p>Doses checked against CDC head lice guidance and CDC STI 2021.${r(2)}${r(3)} Itch usually settles 1–2 weeks after cure. Secondary impetigo: see Skin infection page. NEML 2025.${r(4)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Infants under 2 months</b>", "No pediculicide; wet combing only every 3–4 days for 2 weeks (CDC approval of permethrin is from 2 months)"],
["<b>Children under 15 kg</b>", "No oral ivermectin (CDC)"],
["<b>Pregnancy and breastfeeding</b>", "Permethrin (or pyrethrins) are the drugs to use (CDC STI 2021); no oral ivermectin for head lice (CDC)"],
["<b>Boarding and monastic schools</b>", "Check the whole dormitory on the same day; treat together; no exclusion"],
["<b>Homeless, prisoners, disaster shelters</b>", "Body lice; laundry access; watch for typhus and relapsing fever"],
["<b>Long hair</b>", "Use enough product to cover all hair; wet combing in sections"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Lice keep coming back in a hostel", "Simultaneous check and treatment of all residents on one day, repeat day 9; teach wet combing to the matron"],
["Parent used kerosene on the child's hair", "Wash off with soap; look for burns and dermatitis; explain the fire and poisoning risk"],
["Only nits, no live lice", "Old nits do not need treatment; recheck by wet combing in 1 week"],
["Pubic lice in a 9-year-old", "Assess safeguarding gently (see Child abuse page); document; treat with permethrin"],
["Fever and rash in a person with body lice", "Think epidemic typhus or relapsing fever — admit, blood film, doxycycline per Rickettsial / fever pages"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Impetigo and infected scratch marks; enlarged neck nodes.</li><li>Sleep loss and poor school concentration; stigma and bullying.</li><li>Body lice: epidemic typhus, trench fever, louse-borne relapsing fever (Merck).</li><li>Treatment toxicity from misuse (kerosene, insecticides, lindane).</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Head lice: wet comb on day 9 (second treatment) and again around day 15–17; no live lice = cure.</li><li>Pubic lice: review after 1 week if still itchy; retreat if lice or eggs at the skin–hair junction; switch drug if no response (CDC STI 2021).</li><li>Teach families to check children's hair weekly during school outbreaks.</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image available yet; describe findings from the sections above.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itchy scalp in a child", [F.d("Live louse on wet combing?"), F.a, F.b([["No", F.ok("Nits only or none: no treatment; recheck in 1 week; consider other causes")], ["Yes", F.s("Treat: pediculicide day 0 + day 9; wet comb every 3–4 days")]]), F.a, F.s("Check all household and dorm contacts the same day"), F.a, F.d("Live lice after 2 courses?"), F.a, F.b([["Yes", F.e("Check technique and contacts → different product or oral ivermectin (≥15 kg, not pregnant)")], ["No", F.ok("Cured; weekly checks during outbreaks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating nits alone", "Unneeded insecticide", "Treat only live lice"],
["Forgetting the day-9 repeat", "Eggs hatch and reinfest", "Write the date on the bottle"],
["Treating one child only", "Ping-pong reinfestation", "Check all contacts on one day"],
["Excluding from school", "Lost learning; no benefit", "Return once treatment started (CDC)"],
["Kerosene or insecticide", "Burns, poisoning", "Ask about home remedies"],
["Missing STIs with pubic lice", "Untreated HIV/syphilis", "Offer STI tests (CDC)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How do you confirm head lice?", "Finding a live louse, best by wet combing with a fine-tooth comb.")}
${qa("Student", "Why repeat permethrin on day 9?", "It kills lice but not eggs; the repeat kills newly hatched lice before they can lay eggs.")}
${qa("Intern/MO", "Which louse carries typhus and relapsing fever?", "The body louse (lives in clothing).")}
${qa("Intern/MO", "Treatment of eyelash lice?", "Petroleum jelly or occlusive eye ointment to the lid margins twice daily for 10 days.")}
${qa("Specialist", "Oral ivermectin dose for head lice and its limits?", "200 µg/kg (or 400 µg/kg) once, repeated in 9–10 days; not under 15 kg or in pregnancy (CDC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dinulos JGH. Lice (Pediculosis). Merck Manual Professional Version. Full review November 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/parasitic-skin-infections/lice" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Centers for Disease Control and Prevention. Clinical Care of Head Lice (for health care providers). Reviewed January 2025. <a href="https://www.cdc.gov/lice/hcp/clinical-care/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-3">Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021 — Pediculosis pubis. MMWR Recomm Rep 2021;70(4):1–187. doi:<a href="https://doi.org/10.15585/mmwr.rr7004a1" target="_blank" rel="noopener">10.15585/mmwr.rr7004a1</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025 (§13.5 Scabicides and pediculicides).</li>
<li id="ref-5">Nolt D, Moore S, Yan AC, et al. Head lice. Pediatrics 2022;150(4):e2022059282. doi:<a href="https://doi.org/10.1542/peds.2022-059282" target="_blank" rel="noopener">10.1542/peds.2022-059282</a> (cited via Merck; not read directly)</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Types, diagnosis, nits, body/pubic lice, school"],
["CDC head lice 2025", "<span class='pass'>Read directly</span>", "Products, ages, repeat timing, oral ivermectin dose and limits"],
["CDC STI 2021 pediculosis pubis", "<span class='pass'>Read directly</span>", "Regimens, eyelashes, partners, follow-up"],
["Ivermectin dose (two sources)", "<span class='pass'>Checked</span>", "CDC head lice 200/400 µg/kg; CDC STI 250 µg/kg"],
["Permethrin 5% cream for head lice", "<span class='unv'>Expert opinion</span>", "Local adaptation because only 5% is on NEML"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No lice section exists"],
["AAP 2022", "<span class='unv'>Not read</span>", "Cited via Merck; DOI verified on Crossref"],
["Image", "<span class='pass'>Checked</span>", "CC BY 4.0"],
["Calculator", "<span class='pass'>Tested</span>", "liceplan"]], "qc")}` }
]
});
