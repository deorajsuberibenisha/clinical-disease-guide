/* Erythroderma (generalised exfoliative dermatitis). NEW disease (batch N-59, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no erythroderma section (psoriasis, eczema, SJS/TEN sections); NEML 2025 (white soft paraffin,
   betamethasone dipropionate 0.05%, clobetasol 0.05%, hydrocortisone injection, prednisolone 20 mg, cetirizine, cloxacillin,
   methotrexate). Merck Manual Professional, Erythroderma (Apr 2025: erythema > 70% BSA; causes dermatitis types, psoriasis,
   pityriasis rubra pilaris, medication reactions, lichen planus, CTCL/Sézary, ichthyosis; malaise, chills, heat loss, desquamation,
   pruritus; blood tests non-diagnostic; T-cell receptor studies; biopsy often non-specific, repeat; treat cause, rehydration,
   electrolytes, nutrition, wound care, emollients, oatmeal baths, weak topical steroids 1–2.5% hydrocortisone ointment, systemic
   steroids for severe disease with caution; stop suspect medicines; may be life-threatening; hospitalisation). DermNet,
   Erythroderma (Oakley, Feb 2016: ≥ 90% skin; males 3 ×; ~30% idiopathic; drug eruption, atopic dermatitis, psoriasis esp. after
   stopping systemic steroids, PRP; lymphoma, leukaemia, malignancy, GVHD, HIV; scaling 2–6 days after erythema; keratoderma, nail
   change, lymphadenopathy; hypothermia, fluid/electrolyte loss, high-output heart failure, infection, pneumonia, hypoalbuminaemia;
   eosinophilia; > 20% Sézary cells; raised IgE in idiopathic; wet wraps, emollients, mild steroids; acitretin/methotrexate for
   psoriasis; prognosis good if cause removable). */
registerPage({
id: "erythroderma",
title: "Erythroderma (Red Man Syndrome of the Skin)",
subtitle: "Red, inflamed, scaling skin over almost the whole body — the end-stage of many skin diseases (eczema, psoriasis, drug reactions) and occasionally a sign of lymphoma. The skin loses heat, fluid and protein, so patients can become cold, dehydrated, infected or develop heart failure. Admit, stop suspect drugs, keep warm and hydrated, use emollients and mild steroids, and find the cause.",
age: "Adults, especially older men; any age", specs: ["derm", "medicine", "emerg"],
keywords: ["erythroderma", "exfoliative dermatitis", "red skin all over", "generalised scaling rash", "red man", "Sézary syndrome", "psoriatic erythroderma", "drug eruption whole body", "skin failure", "pityriasis rubra pilaris"],
related: ["psoriasis", "eczema", "sjs-adult", "rash-approach", "leukaemia-lymphoma", "hiv-adult", "lichen-planus"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Erythroderma is erythema covering more than 70% (Merck) or 90% (DermNet) of the body surface; it is the maximum severity of many skin disorders and may be life-threatening.${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Causes</h4><p>Eczema, psoriasis, drug eruption, pityriasis rubra pilaris, lymphoma; ~30% idiopathic.</p></div>
<div><h4>Dangers</h4><p>Hypothermia, dehydration, low albumin, infection, high-output heart failure.</p></div>
<div><h4>First actions</h4><p>Admit; stop suspect drugs; warmth; fluids; emollient; wet wraps.</p></div>
<div><h4>Skin care</h4><p>White soft paraffin; mild steroid (1–2.5% hydrocortisone ointment).</p></div>
<div><h4>Find cause</h4><p>History, CBC/eosinophils, film for Sézary cells, biopsy (repeat if needed).</p></div>
<div><h4>Careful</h4><p>Systemic steroids can worsen psoriatic or infective causes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML: white soft paraffin, betamethasone and clobetasol creams (RRH), ${dr("prednisolone")}, ${dr("cetirizine")}, ${dr("cloxacillin")}, methotrexate. Common local triggers: drugs (antiepileptics, allopurinol, antibiotics, traditional medicines), psoriasis after stopping oral steroids, and severe eczema. Refer to the dermatologist at the national referral hospital.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Cause group", "Examples (Merck; DermNet)"], [
["Dermatitis", "Atopic, allergic contact, seborrhoeic"],
["Psoriasis", "Especially after stopping systemic steroids"],
["Drug reactions", "Any drug; check DRESS"],
["Other skin disease", "Pityriasis rubra pilaris, lichen planus, ichthyosis"],
["Malignancy", "Cutaneous T-cell lymphoma / Sézary, leukaemia, internal cancer"],
["Systemic", "HIV, graft-versus-host disease"],
["Idiopathic", "About 30% (DermNet)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Erythroderma", [F.s("Underlying skin or systemic disease"), F.a, F.e("Whole-skin inflammation; vasodilation"), F.a, F.b([["Heat loss", F.e("Chills, hypothermia")], ["Fluid / protein loss", F.e("Dehydration, low albumin, oedema")], ["High blood flow", F.e("High-output heart failure")], ["Barrier loss", F.e("Infection, sepsis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Definition", "> 70% BSA (Merck)", "≥ 90% (DermNet)", "> 70% triggers erythroderma care"],
["Systemic steroids", "Often used for severe disease (Merck)", "Avoid in psoriatic erythroderma (DermNet)", "Only once psoriasis, infection and drug cause considered"],
["Antihistamines", "Help itch", "'May or may not help' (DermNet)", "Trial for sleep"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Skin", "Diffuse redness, scaling 2–6 days later, itch (DermNet; Merck)"],
["Systemic", "Malaise, chills, fever or hypothermia, tachycardia"],
["Hands/feet, nails", "Palmoplantar keratoderma, nail changes (DermNet)"],
["Nodes", "Generalised lymphadenopathy (reactive or lymphoma)"],
["Clues to cause", "Psoriatic nails/plaques; atopic history; new drug; islands of sparing + orange palms (PRP)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["SJS / TEN", "Mucosal erosions, skin detachment, Nikolsky — see SJS page"],
["DRESS", "Fever, facial oedema, eosinophilia, liver/kidney involvement"],
["Staphylococcal scalded skin", "Children; superficial peeling"],
["Toxic shock syndrome", "Hypotension, multi-organ involvement"],
["Widespread scabies (crusted)", "Thick crusts, contacts itchy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use (Merck; DermNet)"], [
["Electrolytes, urea, creatinine, albumin", "Fluid and protein loss"],
["CBC with eosinophils, blood film", "Eosinophilia (drug, lymphoma); Sézary cells (> 20% suggests Sézary syndrome)"],
["CRP / ESR", "Inflammation; may be normal"],
["Skin biopsy (often repeated)", "Cause — psoriasis, eczema, CTCL, PRP"],
["T-cell receptor gene rearrangement", "Suspected CTCL"],
["HIV test; IgE", "Systemic cause; IgE raised in idiopathic"],
["Swab, blood cultures", "Infection"]])}
` },

{ id: "staging", title: "Erythroderma check", html: `
<div class="calc" data-calc="erythrocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Supportive (Merck; DermNet)</h4>
<ul><li>Hospital admission usually; warm room; monitor temperature, fluid balance, weight, urine output.</li>
<li>IV or oral fluids, correct electrolytes, high-protein nutrition.</li>
<li>Stop all non-essential medicines — especially those started in the past 2 months.</li>
<li>Skin: bland emollient (white soft paraffin) liberally; wet wraps or wet dressings; oatmeal baths; mild topical steroid such as 1–2.5% hydrocortisone ointment.</li>
<li>Antibiotics (e.g. ${dr("cloxacillin")}) only for proven or clinical infection.</li>
<li>Itch: sedating antihistamine at night may help.</li></ul>
<h4>Specific</h4>
<ul><li>Atopic: topical ± systemic steroids (DermNet).</li>
<li>Psoriatic: avoid systemic steroids; acitretin or methotrexate via dermatology (DermNet).</li>
<li>Drug: withdraw; manage DRESS if present.</li>
<li>CTCL / Sézary: haematology-oncology.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["White soft paraffin", "Emollient", "NEML; apply generously"],
["Hydrocortisone 1–2.5% ointment", "Mild topical steroid", "Merck"],
["Betamethasone dipropionate 0.05%", "Stronger topical steroid (limited areas)", "NEML (RRH)"],
[dr("prednisolone"), "Severe non-psoriatic cases", "Caution (Merck; DermNet)"],
[dr("cetirizine"), "Itch", "May help"],
[dr("cloxacillin"), "Secondary infection", "NEML"],
["Methotrexate / acitretin", "Psoriatic erythroderma", "Specialist"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Elderly", "Heart failure, hypothermia risk"],
["Psoriasis on oral steroids", "Withdrawal can trigger erythroderma (DermNet)"],
["HIV", "Test — listed cause"],
["Children", "Consider ichthyoses, immunodeficiency, staph scalded skin"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Psoriasis patient stopped prednisolone from a pharmacy; now red all over, shivering", "Admit; warmth, fluids, emollients; no steroids; dermatology for methotrexate"],
["3 weeks after starting carbamazepine: red skin, fever, eosinophils 15%", "DRESS — stop drug; admit; check liver"],
["Older man: itchy erythroderma, big nodes, atypical lymphocytes", "Sézary — film, biopsy, TCR studies"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note (DermNet; Merck)"], [
["Hypothermia", "Heat loss"],
["Dehydration, electrolyte imbalance", "Fluid loss"],
["High-output heart failure", "Vasodilation"],
["Infection, pneumonia, sepsis", "Barrier loss"],
["Hypoalbuminaemia, oedema", "Protein loss"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Dermatology follow-up until cause found and controlled; repeat biopsy if idiopathic and persistent (lymphoma can declare later). Prognosis is good if the cause can be removed (DermNet).</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Find the cause", [F.s("Drug history (last 2 months)"), F.a, F.e("Previous skin disease: psoriasis, eczema"), F.a, F.e("Nodes, weight loss → lymphoma"), F.a, F.e("Biopsy ± blood film")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red skin > 70% of body", [F.e("Admit: temperature, fluids, electrolytes, albumin"), F.a, F.e("Stop suspect drugs"), F.a, F.ok("Emollient, wet wraps, mild steroid"), F.a, F.d("Cause?"), F.a, F.b([["Psoriasis", F.e("No systemic steroid; methotrexate/acitretin")], ["Eczema / drug / lymphoma", F.e("Specific treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as outpatient rash", "Hypothermia, heart failure, sepsis", "Admit"],
["Systemic steroids for psoriatic erythroderma", "Rebound, pustular flare", "Identify psoriasis first"],
["Continuing all regular drugs", "Drug cause persists", "Stop non-essential medicines"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of erythroderma?", "Erythema over > 70% (Merck) / ≥ 90% (DermNet) of body surface.")}
${qa("Intern/MO", "Three systemic complications?", "Hypothermia, dehydration/electrolyte loss, high-output heart failure (also infection).")}
${qa("Specialist", "Sézary cell level suggesting Sézary syndrome?", "> 20% circulating Sézary cells (DermNet).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Erythroderma. Apr 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/dermatitis/erythroderma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Oakley A. Erythroderma. DermNet. Feb 2016. <a href="https://dermnetnz.org/topics/erythroderma" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck erythroderma", "<span class='pass'>Read directly</span>", "Apr 2025"],
["DermNet erythroderma", "<span class='pass'>Read</span>", "2016"],
["Supportive care", "<span class='pass'>2 sources</span>", "Merck + DermNet"],
["Calculator", "<span class='pass'>Tested</span>", "erythrocheck"]], "qc")}` }
]
});
