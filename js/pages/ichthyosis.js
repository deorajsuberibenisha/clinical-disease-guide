/* Ichthyosis (inherited and acquired). NEW disease (batch N-92, 9 Dec 2026). Related: eczema, erythroderma, keratosis-pilaris.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: emollients/urea not specifically checked — confirm locally; retinoids specialist.
   Merck Manual Professional, Ichthyosis (read directly 9 Dec 2026: differs from simple dry skin by association with systemic disorder or
   drug, heritability, severity; inherited — ichthyosis vulgaris (autosomal dominant/semidominant, FLG, childhood, fine scale, back and
   extensors, spares flexures, atopy), X-linked recessive (STS, birth/infancy, large dark scale, flexures spared), lamellar (TGM1 etc.,
   birth, large plate-like scale, ectropion, eclabium, hypohidrosis), congenital ichthyosiform erythroderma, epidermolytic, harlequin
   (ABCA12; armour-like plates, ectropion, dehydration, severe infection, respiratory insufficiency); collodion baby; acquired — adult onset
   with leprosy, hypothyroidism, lymphoma, late HIV, myeloma, SLE, dermatomyositis, sarcoidosis, drugs; treatment — minimise exacerbating
   factors, moisturise immediately after bathing, keratolytics (propylene glycol, urea, alpha-hydroxy acids such as lactic acid, 6%
   salicylic acid gel; caution with absorption in small children), retinoids (acitretin for most inherited forms; tretinoin 0.1% cream or
   oral isotretinoin in lamellar), lowest effective dose; isotretinoin and acitretin teratogenic — avoid acitretin in women of childbearing
   potential; genetic counselling).
   DermNet, Ichthyosis vulgaris (read 9 Dec 2026: commonest inherited ichthyosis; 'fish scale disease'; filaggrin loss-of-function;
   affects about 1 in 250; autosomal semidominant; reduced hydration of stratum corneum). */
registerPage({
id: "ichthyosis",
title: "Ichthyosis",
subtitle: "A group of conditions with very dry, scaly skin that looks like fish scales. The common type, ichthyosis vulgaris, starts in childhood, runs in families and often comes with eczema or asthma. Rarer types are present at birth. New ichthyosis in an adult can signal another illness. Daily moisturising straight after bathing and scale-softening creams are the core care.",
age: "Any age; most types begin in childhood or at birth", specs: ["derm", "paeds", "nicu"],
keywords: ["ichthyosis", "ichthyosis vulgaris", "fish scale skin", "fish skin disease", "X-linked ichthyosis", "lamellar ichthyosis", "collodion baby", "harlequin ichthyosis", "acquired ichthyosis", "very dry scaly skin", "filaggrin"],
related: ["eczema", "erythroderma", "keratosis-pilaris", "hiv-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fine white scale on the shins and back since childhood, sparing the elbow and knee creases, often with eczema = ichthyosis vulgaris, affecting about 1 in 250 (DermNet).${r(2)} Large dark scale from birth in a boy = X-linked ichthyosis; a shiny membrane at birth = collodion baby; new ichthyosis in an adult = look for a cause (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Vulgaris, ~1 in 250.</p></div>
<div><h4>Gene</h4><p>Filaggrin (FLG).</p></div>
<div><h4>Spares</h4><p>Flexures (vulgaris, X-linked).</p></div>
<div><h4>Newborn</h4><p>Collodion, harlequin — NICU.</p></div>
<div><h4>Adult onset</h4><p>Hypothyroid, lymphoma, HIV.</p></div>
<div><h4>Care</h4><p>Moisturise after bath; keratolytic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Moisturise straight after bathing (Merck). Severe neonatal forms (collodion, harlequin) need referral to the national referral hospital neonatal unit. An adult with new scaly skin should be checked for thyroid disease, HIV, lymphoma and leprosy (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Onset", "Features (Merck)"], [
["Ichthyosis vulgaris", "Childhood", "Fine scale, back and extensor limbs, flexures spared; atopy"],
["X-linked recessive", "Birth or infancy (males)", "Large, dark scale; flexures spared"],
["Lamellar", "Birth", "Large plate-like scale; ectropion, eclabium, poor sweating"],
["Congenital ichthyosiform erythroderma", "Birth", "Red skin with fine scale"],
["Harlequin", "Birth", "Armour-like plates, fissures; dehydration, infection, breathing problems"],
["Acquired", "Adulthood", "With systemic disease or drugs"]])}
` },

{ id: "patho", title: "What happens", html: `
<p>In ichthyosis vulgaris, loss-of-function filaggrin mutations weaken the skin barrier; the outer skin cells cannot stay hydrated, and the skin makes more cells to compensate, so scale builds up (DermNet).</p>
${F.chart("Ichthyosis", [F.s("Gene defect (FLG, STS, TGM1…) or systemic disease"), F.a, F.e("Faulty skin barrier"), F.a, F.e("Water loss + scale build-up"), F.a, F.b([["Mild", F.ok("Moisturiser, keratolytic")], ["Severe", F.e("Retinoid, specialist")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "DermNet", "This guide"], [
["Inheritance of vulgaris", "Autosomal dominant", "Autosomal semidominant", "Semidominant (one gene copy gives mild disease)"],
["Frequency", "Varies widely by population", "About 1 in 250", "Common; varies by population"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Dry, scaly skin like fish scales", "DermNet"],
["Shins and back worst; elbow/knee creases spared", "Merck"],
["Eczema, asthma, hay fever (vulgaris)", "Merck"],
["Newborn with shiny tight membrane, everted lips and eyelids", "Merck (collodion)"],
["Reduced sweating, heat intolerance (lamellar)", "Merck"],
["New scaly skin in adulthood", "Merck (acquired)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Simple dry skin (xerosis)", "Mild, seasonal, no family pattern (Merck)"],
["Atopic eczema", "Itchy, red, flexures involved — see eczema"],
["Psoriasis", "Thick plaques with silvery scale"],
["Keratosis pilaris", "Rough follicular bumps on upper arms"],
["Leprosy", "Anaesthetic patches; acquired ichthyosis (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Clinical diagnosis", "Most cases (Merck)"],
["Thyroid function, HIV, FBC", "Acquired ichthyosis (Merck)"],
["Further tests for lymphoma, myeloma, sarcoidosis", "Adult onset (Merck)"],
["Genetic testing", "Congenital types; counselling (Merck)"],
["Skin biopsy", "Unclear cases"]])}
` },

{ id: "staging", title: "Ichthyosis helper", html: `
<p>Choose the onset; the tool suggests the type and care plan (Merck; DermNet).</p>
<div class="calc" data-calc="ichplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Moisturise</b> immediately after bathing, every day (Merck).${r(1)}</li>
<li><b>Keratolytics</b> to thin scale: propylene glycol, urea or lactic acid lotions, 6% salicylic acid gel (Merck). Use caution over large areas in small children — skin absorption is higher (Merck).</li>
<li>Avoid factors that worsen dryness (Merck).</li>
<li><b>Retinoids</b> (specialist): acitretin for most inherited types; tretinoin 0.1% cream or oral isotretinoin in lamellar ichthyosis; lowest effective dose (Merck).</li>
<li><b>Acquired</b>: treat the underlying disease — the ichthyosis improves when it is controlled (Merck).</li>
<li>Genetic counselling for inherited types (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Emollient", "After every bath", "Merck"],
["Urea or lactic acid lotion", "Keratolytic", "Merck"],
["Salicylic acid 6% gel", "Thick areas; not over large areas in infants", "Merck"],
["Acitretin", "Inherited forms; teratogenic, long-acting — avoid in women who could become pregnant", "Merck"],
["Isotretinoin, tretinoin 0.1% cream", "Lamellar; teratogenic", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns (collodion, harlequin)", "Neonatal unit; dehydration and infection risk (Merck)"],
["Children with atopy", "Treat eczema too (DermNet)"],
["Women of childbearing age", "Avoid acitretin; pregnancy prevention with retinoids (Merck)"],
["Adults with new ichthyosis", "Search for systemic cause (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child with scaly shins and asthma; mother similar", "Ichthyosis vulgaris — emollients, urea lotion"],
["Newborn wrapped in shiny membrane", "Collodion baby — NICU, specialist"],
["Man, 55, new scaly legs, weight loss, night sweats", "Acquired — check for lymphoma, HIV, thyroid"],
["Teenage girl wants retinoid for severe lamellar ichthyosis", "Specialist; pregnancy prevention"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Overheating from poor sweating (lamellar)", "Merck"],
["Ectropion (everted eyelids)", "Merck"],
["Dehydration, severe infection (harlequin)", "Merck"],
["Retinoid side effects, teratogenicity", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review skin care routine and adherence. Retinoid patients need specialist monitoring. Adults with acquired ichthyosis are followed for the underlying disease (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Ichthyosis vulgaris on the legs", src: "images/ichthyosis-legs.jpg", mod: "Clinical photograph", ctx: "12-year-old child", loc: "Lower legs and feet", find: "Polygonal plate-like scale with pale cracks between darker plates over both shins, finer on the feet", interp: "Fish-scale pattern of ichthyosis vulgaris on extensor legs", by: "Gzzz (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Ichthyosis_(1).jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scaly skin", [F.d("Present at birth?"), F.a, F.b([["Yes", F.e("Congenital type — specialist, NICU")], ["No", F.d("Began in adulthood?")]]), F.a, F.b([["Yes", F.e("Acquired — find the cause")], ["No", F.ok("Vulgaris — emollient + keratolytic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling adult-onset ichthyosis 'dry skin'", "Missed lymphoma, HIV, thyroid", "Screen (Merck)"],
["Salicylic acid over large areas in infants", "Absorption toxicity", "Avoid (Merck)"],
["Retinoid without pregnancy plan", "Birth defects", "Counsel (Merck)"],
["Moisturising before bath only", "Less effective", "Apply right after bathing (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene in ichthyosis vulgaris?", "Filaggrin (FLG) (DermNet).")}
${qa("Intern/MO", "Systemic causes of acquired ichthyosis?", "Hypothyroidism, lymphoma, late HIV, myeloma, leprosy, SLE, sarcoidosis (Merck).")}
${qa("Specialist", "Retinoid for most inherited ichthyoses?", "Acitretin; avoid in women who could become pregnant (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Ichthyosis. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/cornification-disorders/ichthyosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">DermNet. Ichthyosis vulgaris. <a href="https://dermnetnz.org/topics/ichthyosis-vulgaris" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, DermNet", "<span class='pass'>Read directly</span>", ""],
["Treatment ladder", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "ichplan"]], "qc")}` }
]
});
