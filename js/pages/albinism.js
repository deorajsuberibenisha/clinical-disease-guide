/* Albinism (oculocutaneous and ocular). NEW disease (batch N-92, 9 Dec 2026). Related: skin-cancer, refractive-error.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: no albinism-specific medicines; sunscreen availability to be confirmed locally.
   Merck Manual Professional, Albinism (read directly 9 Dec 2026: oculocutaneous albinism (OCA) = inherited defect in melanin formation —
   normal melanocyte number, absent or reduced melanin; diffuse hypopigmentation of skin, hair and eyes; ocular albinism mainly eyes;
   occurs in all races; OCA1A 40% of OCA (most severe visual loss), OCA2 50% and commonest in Africa; Hermansky-Pudlak syndrome — platelet
   defect, pulmonary fibrosis, granulomatous colitis; Chédiak-Higashi — silvery hair, bleeding, severe immunodeficiency; eye — photophobia,
   strabismus, nystagmus, reduced visual acuity, loss of stereopsis, foveal hypoplasia; diagnosis clinical with ocular evaluation; genetic
   testing helpful; treatment — strict sun protection (avoid direct sun, UV-filter sunglasses, UPF ≥ 50 clothing, broad-spectrum SPF
   sunscreen), regular skin examinations, surgery sometimes for strabismus; high risk of sunburn and skin cancer, especially SCC; melanoma
   often amelanotic, on back and legs).
   DermNet, Albinism (read 9 Dec 2026: about 1 in 70 carry an albinism gene; carrier couples 1 in 4 chance per child; easily sunburned;
   increased SCC and BCC; impaired vision not fully corrected by glasses, photophobia, nystagmus, strabismus; SPF 50+ broad-spectrum
   sunscreen on all exposed areas; frequent skin examinations by a trained person; skin cancers may look different). */
registerPage({
id: "albinism",
title: "Albinism",
subtitle: "An inherited condition in which the body makes little or no melanin, the pigment that colours skin, hair and eyes. People with albinism have very pale skin and hair, sensitive eyes and reduced vision that glasses cannot fully correct. Their skin burns easily and skin cancer is common without protection. With daily sun protection, regular skin and eye checks and school support, they can live full, healthy lives.",
age: "From birth; lifelong", specs: ["derm", "eye", "paeds"],
keywords: ["albinism", "oculocutaneous albinism", "OCA", "ocular albinism", "albino", "pale skin white hair", "nystagmus photophobia", "Hermansky-Pudlak", "Chediak-Higashi", "skin cancer albinism"],
related: ["skin-cancer", "refractive-error", "sudden-vision-loss"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Very pale skin and hair from birth, with nystagmus, light sensitivity and reduced vision = oculocutaneous albinism (Merck).${r(1)} Lifelong strict sun protection and regular skin checks prevent and catch skin cancer early (Merck; DermNet).${r(2)} About 1 in 70 people carry an albinism gene; two carriers have a 1 in 4 chance of an affected child (DermNet).</p>
<div class="glance">
<div><h4>Cause</h4><p>No/low melanin; melanocytes normal.</p></div>
<div><h4>Eyes</h4><p>Nystagmus, low acuity, photophobia.</p></div>
<div><h4>Skin</h4><p>Burns easily; SCC risk.</p></div>
<div><h4>Inheritance</h4><p>Carriers 1 in 70 (DermNet).</p></div>
<div><h4>Bleeding?</h4><p>Think Hermansky-Pudlak.</p></div>
<div><h4>Care</h4><p>SPF 50+, hats, sunglasses, checks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Start sun protection early — sunscreen, broad-brimmed hats, long sleeves and UV-filter sunglasses (Merck). Families may face stigma; explain that albinism is inherited (DermNet), not caused by anything the parents did. Arrange early eye review and inform the school.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Feature (Merck)"], [
["OCA1A", "No melanin; white hair, blue-grey eyes; most severe visual loss; 40% of OCA"],
["OCA1B", "Some pigment develops"],
["OCA2", "50% of OCA; commonest form in Africa; some pigment, freckles and lentigines in sun"],
["Ocular albinism", "Mainly eyes; usually males (DermNet)"],
["Hermansky-Pudlak syndrome", "Albinism + bleeding (platelet defect), lung fibrosis, colitis"],
["Chédiak-Higashi syndrome", "Silvery hair, bleeding, severe immunodeficiency"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Albinism", [F.s("Inherited gene defect (both copies)"), F.a, F.e("Melanocytes make little/no melanin"), F.a, F.b([["Skin", F.e("No UV protection → sunburn, skin cancer")], ["Eye", F.e("Foveal hypoplasia, misrouted optic nerves → low vision, nystagmus")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "DermNet", "This guide"], [
["Main skin cancer", "SCC especially; melanoma often amelanotic", "SCC and BCC", "SCC most important; any new spot checked"],
["Sun protection", "Avoid direct sun; UPF 50 clothing; broad-spectrum sunscreen", "SPF 50+ on all exposed areas", "Both"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["White or very pale skin and hair", "Merck"],
["Light-coloured eyes", "Merck"],
["Nystagmus (wobbly eyes), squint", "Merck; DermNet"],
["Sensitivity to light and glare", "Merck; DermNet"],
["Reduced vision not fully corrected by glasses", "DermNet"],
["Sunburn, freckles, rough sun-damaged spots", "Merck; DermNet"],
["Bruising, nosebleeds (HPS)", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Vitiligo", "Patches of white skin appearing later; eyes normal"],
["Piebaldism", "Fixed white patches and white forelock from birth"],
["Waardenburg syndrome", "White forelock, deafness"],
["Phenylketonuria", "Fair skin with developmental delay (untreated)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Clinical diagnosis", "Skin, hair and eye examination (Merck)"],
["Eye examination", "Acuity, nystagmus, strabismus, foveal hypoplasia (Merck)"],
["Genetic testing", "Subtype, counselling (Merck)"],
["Platelet function / bleeding tests", "If bruising or bleeding (HPS) (Merck)"],
["Skin biopsy of suspicious lesions", "Skin cancer (Merck)"]])}
` },

{ id: "staging", title: "Albinism care checklist", html: `
<p>Tick the care already in place; the tool lists what is missing (Merck; DermNet).</p>
<div class="calc" data-calc="albcare"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Sun protection every day</b>: avoid direct sunlight, UV-filter sunglasses, clothing with UPF 50 or higher, broad-spectrum SPF 50+ sunscreen on all exposed skin (Merck; DermNet).${r(1)}${r(2)}</li>
<li><b>Regular skin examinations</b> by someone trained to recognise skin cancer; skin cancers may look different (non-pigmented) (Merck; DermNet).</li>
<li><b>Eye care</b>: glasses, low-vision aids; strabismus surgery sometimes (Merck).</li>
<li>Genetic counselling for families (DermNet: 1 in 4 risk when both parents carry the gene).</li>
<li>Bleeding history: test for Hermansky-Pudlak and Chédiak-Higashi syndromes (Merck).</li>
<li>Support against stigma; normal school with vision support.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Item", "Use", "Source"], [
["Broad-spectrum sunscreen SPF 50+", "Daily, all exposed areas", "DermNet; Merck"],
["UV-filter sunglasses", "Daily outdoors", "Merck"],
["No medicine restores pigment", "Merck: no treatment for skin other than sun protection", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants and children", "Sun protection from infancy; early eye review"],
["Outdoor workers, farmers", "Highest skin cancer risk — shade, clothing, regular checks"],
["People with bleeding", "Hermansky-Pudlak syndrome (Merck)"],
["Carrier parents", "1 in 4 risk each pregnancy (DermNet)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Newborn with white hair and pink skin; parents distressed", "Explain inheritance; eye referral; sun plan"],
["Farmer, 35, non-healing sore on the ear", "Biopsy — SCC likely (Merck)"],
["Child with albinism and frequent nosebleeds", "Platelet tests — Hermansky-Pudlak (Merck)"],
["Child struggling to read the blackboard", "Low-vision assessment; tell the school"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Sunburn, sun damage", "Merck; DermNet"],
["Squamous and basal cell carcinoma", "Merck; DermNet"],
["Amelanotic melanoma (back, legs)", "Merck"],
["Low vision, nystagmus, strabismus", "Merck"],
["Lung fibrosis, colitis (HPS)", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular skin examinations and eye reviews (Merck; DermNet). Reinforce sun protection at every visit.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "A young person with oculocutaneous albinism", src: "images/albinism-portrait.jpg", mod: "Clinical photograph", ctx: "Oculocutaneous albinism", loc: "Head and face", find: "Very pale skin and white-blond hair in a young African person, eyes narrowed in bright sunlight", interp: "Diffuse lack of pigment of skin and hair; squinting reflects light sensitivity", by: "Muntuwandi at English Wikipedia, from Flickr (enduroafrica) (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Albinisitic_man_portrait.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pale skin and hair from birth", [F.s("Eye exam: nystagmus, acuity"), F.a, F.d("Bleeding or recurrent infections?"), F.a, F.b([["Yes", F.e("HPS / Chédiak-Higashi work-up")], ["No", F.ok("OCA: sun plan, eye care, skin checks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for a dark mole", "Melanoma often non-pigmented (Merck)", "Check any new or changing spot"],
["Assuming glasses fix vision", "Not fully correctable (DermNet)", "Low-vision support"],
["Ignoring bruising", "Missed HPS", "Ask about bleeding (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Are melanocytes absent in albinism?", "No — normal number, but melanin is absent or reduced (Merck).")}
${qa("Intern/MO", "Commonest skin cancer?", "Squamous cell carcinoma (Merck).")}
${qa("Specialist", "Albinism with bleeding and lung fibrosis?", "Hermansky-Pudlak syndrome (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Albinism. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/pigmentation-disorders/albinism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">DermNet. Albinism. <a href="https://dermnetnz.org/topics/albinism" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, DermNet", "<span class='pass'>Read directly</span>", ""],
["Sun protection advice", "<span class='pass'>2 sources</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "albcare"]], "qc")}` }
]
});
