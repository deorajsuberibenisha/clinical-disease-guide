/* Fluoride and preventive dental care in children (dental caries prevention). NEW page (batch N-22, 4 Dec 2026).
   Sources read 4 Dec 2026: Merck Manual Professional 'Caries' (last updated Aug 2026: tooth decay; symptoms late; plaque bacteria (S. mutans) ferment
   carbohydrates → acid demineralisation; risks: poor plaque control, defects, frequent sugars/acidic foods, low fluoride, low saliva, genetics; fluoride,
   hygiene, sealants and diet prevent virtually all caries; incipient (enamel) caries remineralised with home care, high-fluoride toothpaste, office fluoride;
   silver diamine fluoride arrests lesions; glass ionomer releases fluoride; prevention: brush and floss (plaque removal every 24 h), fluoride in water/
   toothpaste, professional cleaning; fluoridated toothpaste for all ages; oral fluoride supplements from 6 months–16 years if water not adequately
   fluoridated, dose by water fluoride, age and other sources; prenatal supplements not recommended; excess → fluorosis; young children use children's
   toothpaste; sealants for deep pits and fissures; chlorhexidine 0.12% and xylitol low-quality evidence; maternal oral health in pregnancy limits
   transmission).
   CDC 'About fluoride' and 'About dental fluorosis' (both dated 15 May 2024; read via web-fetch agent): brush twice daily with fluoride toothpaste;
   under 3 years no more than a grain of rice; 3–6 years no more than a pea; ask doctor/dentist before fluoride products under 2; supervise, spit not
   swallow; varnish applied by professionals (dental, paediatric, school settings), reapplied at regular intervals; fluorosis only while teeth form —
   enamel complete by ~8 years; mostly mild; US water target 0.7 mg/L; mouth rinse under 6 only on advice.
   Bhutan STG 2024 ch 17 oral health: dental caries listed as cause of toothache (no prevention protocol read). Varnish frequency and sealant age not in
   sources read — marked. NEML 2025: no fluoride product found (grep). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "fluoride-dental-child",
title: "Fluoride and Preventive Dental Care in Children",
subtitle: "Brush twice a day with fluoride toothpaste from the first tooth — a rice-grain smear under 3, a pea-size blob at 3–6 — cut sugary drinks and snacks, and see a dental worker for varnish and sealants",
age: "Child", specs: ["dental", "paeds", "ph"],
keywords: ["fluoride", "fluoride toothpaste", "toothpaste amount child", "rice grain toothpaste", "pea size toothpaste", "dental caries prevention", "tooth decay", "early childhood caries", "bottle caries", "fluoride varnish", "dental sealants", "silver diamine fluoride", "fluorosis", "brushing teeth child", "sugar and teeth", "oral health promotion"],
related: ["oral-health", "toothache", "gum-disease", "dental-trauma", "nutrition-adult", "sam-child", "ftt-child", "breastfeeding", "immunisation-schedule"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fluoride, daily plaque removal, sealants and a low-sugar diet can prevent virtually all tooth decay ${r(1)}. The right toothpaste amount protects teeth without causing fluorosis ${r(2)}.</p>
<div class="glance">
<div><h4>Brush</h4><p>Twice daily with fluoride toothpaste; supervise; spit, do not rinse/swallow ${r(2)}.</p></div>
<div><h4>Amount</h4><p>&lt;3 y: grain of rice. 3–6 y: pea-size ${r(2)}.</p></div>
<div><h4>Diet</h4><p>Limit frequent sugary snacks, sweet drinks and acidic drinks ${r(1)}.</p></div>
<div><h4>Professional</h4><p>Fluoride varnish (reapplied regularly) and pit-and-fissure sealants ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG lists dental caries as a cause of toothache but gives no prevention protocol; no fluoride product was found on the NEML 2025 ${r(3)} ${r(4)}. Sweet tea with sugar, packaged snacks and bottle feeding at night are common risks — counsel at immunisation and growth-monitoring visits ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Prevention tools", html: `
${tbl(["Tool", "Point"], [
["Fluoride toothpaste", "For all ages; children's toothpaste for young children " + r(1) + " " + r(2)],
["Fluoride varnish", "Applied by dental/health workers, in clinics or schools; reapply at regular intervals " + r(2) + " " + LB.exp("INTERVAL NOT IN SOURCE")],
["Sealants", "Resin coating for deep pits and fissures of molars " + r(1)],
["Oral fluoride supplements", "6 months–16 years only where water is not adequately fluoridated; dose by water fluoride and age " + r(1)],
["Silver diamine fluoride", "Arrests and remineralises existing lesions " + r(1)],
["Diet and hygiene", "Plaque removal every 24 h; less sugar/acid " + r(1)]
])}
` },

{ id: "patho", title: "How decay forms", html: `${F.chart("Caries", [F.s("Plaque forms within ~24 h of cleaning"), F.a, F.s("Bacteria (S. mutans) ferment sugars → acid"), F.a, F.s("Enamel demineralises; fluoride helps it remineralise"), F.a, F.e("Cavity → pain, abscess")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Toothpaste before age 2", "CDC: ask a doctor/dentist first " + r(2) + "; amount still a rice grain " + r(2)],
["Prenatal fluoride", "Not recommended (no benefit) " + r(1)],
["Chlorhexidine, xylitol", "Low-quality evidence " + r(1)],
["Mouth rinse under 6", "Only on dental advice (swallowing → fluorosis) " + r(2)]
])}
` },

{ id: "presentation", title: "Recognising early decay", html: `
<ul>
<li>White chalky spots near the gum line (early, reversible) → brown/black cavities → pain, swelling ${r(1)} ${LB.exp("WHITE SPOT DESCRIPTION")}.</li>
<li>Early childhood caries on upper front teeth with night bottle/sweet drinks ${LB.exp("NOT IN SOURCE")}.</li>
<li>Fluorosis: white streaks/mottling from too much fluoride while teeth form (under ~8 years) ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 2-year-old has brown marks on the upper front teeth; she sleeps with a bottle of sweet milk tea and no one brushes her teeth. → Stop night bottle and sugar in drinks; brush twice daily with a rice-grain smear of fluoride toothpaste; refer to dental unit for varnish/treatment ${r(1)} ${r(2)} ${P("toothache", "Toothache")}.</p>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Finding", "Think of"], [
["White streaks/mottling", "Fluorosis " + r(2)],
["Grey tooth after a fall", P("dental-trauma", "Dental trauma")],
["Red bleeding gums", P("gum-disease", "Gum disease")],
["Swelling + fever", "Dental abscess " + P("toothache", "Toothache")]
])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Lift the lip and look at the teeth at child health visits ${LB.exp("NOT IN SOURCE")}.</li>
<li>Ask: brushing, toothpaste type and amount, sugary foods/drinks, night feeds, water source ${r(1)} ${r(2)}.</li>
<li>Dental examination and radiographs by dental staff ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Toothpaste and caries-risk helper", html: `<div class="calc" data-calc="fluorcheck"></div>` },

{ id: "manage", title: "Advice and care", html: `
<ul>
<li>Brush twice a day with fluoride toothpaste; parent brushes/supervises young children; spit out, do not swallow ${r(2)}.</li>
<li>Amount: under 3 years a grain of rice; 3–6 years a pea ${r(2)}.</li>
<li>Diet: fewer sugary snacks and drinks between meals; calcium-rich foods ${r(1)}.</li>
<li>Professional: fluoride varnish; sealants on deep fissures; early cavities remineralised with fluoride; silver diamine fluoride to arrest lesions ${r(1)} ${r(2)}.</li>
<li>Mothers: good oral health in pregnancy reduces transfer of decay bacteria ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Products", html: `
${tbl(["Product", "Use", "Availability"], [
["Fluoride toothpaste", "Daily, all ages " + r(1), "Shops"],
["Fluoride varnish", "Professional application " + r(2), "Dental units " + LB.loc()],
["Silver diamine fluoride", "Arrest caries " + r(1), LB.exp("NOT CHECKED")],
["Oral fluoride supplements", "Only if water low in fluoride, by age " + r(1), "Not on NEML " + r(4)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Under 2:</b> ask dental/health worker before fluoride products ${r(2)}.</li>
<li><b>Children with disability or chronic illness:</b> higher risk — more frequent dental review ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Malnourished children:</b> combine with nutrition care ${P("sam-child", "SAM")} ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Family has no toothpaste", "Brush with water and a soft brush; get fluoride toothpaste when possible " + LB.exp("NOT IN SOURCE")],
["Child swallows toothpaste", "Use the rice/pea amount; teach spitting " + r(2)],
["Area with high natural water fluoride", "Avoid supplements; watch for fluorosis " + r(1) + " " + r(2)]
])}
` },

{ id: "complications", title: "Complications of decay", html: `<p>Pain, abscess, facial cellulitis, early tooth loss, poor eating and sleep, missed school ${r(1)} ${LB.exp("SOCIAL EFFECTS")} ${P("toothache", "Toothache")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Dental check from the first tooth and regularly after ${LB.exp("INTERVAL NOT IN SOURCE")}.</li><li>School oral-health and varnish programmes ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child oral health visit", [F.s("Lift lip, look at teeth"), F.a, F.s("Ask: brushing, toothpaste amount, sugar, night bottle"), F.a, F.d("Spots or cavities?"), F.a, F.b([["Yes", F.s("Refer dental: varnish, SDF, fillings")], ["No", F.s("Praise + advice; varnish/sealants at dental visit")]]), F.a, F.e("Twice-daily fluoride toothpaste for life")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Large blob of adult toothpaste for a toddler", "Fluorosis", "Rice grain under 3 " + r(2)],
["Rinsing with water after brushing", "Washes off fluoride", "Spit, don't rinse " + LB.exp("NOT IN SOURCE")],
["Fluoride tablets everywhere", "Fluorosis if water already has fluoride", "Only if water is low " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Toothpaste amount for a 2-year-old?", "No more than a grain of rice of fluoride toothpaste.")}
${qa("Intern/MO", "And for a 5-year-old?", "No more than a pea-size amount.")}
${qa("Registrar", "Until what age can dental fluorosis develop?", "While enamel forms — about 8 years.")}
${qa("Specialist", "Where do sealants help most?", "Deep pits and fissures, where fluoride protects less.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Caries. Last updated Aug 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/common-dental-disorders/caries" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">CDC. About fluoride; About dental fluorosis. 15 May 2024. <a href="https://www.cdc.gov/oral-health/prevention/about-fluoride.html" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, chapter 17 (toothache causes).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck caries", "<span class='pass'>Read</span>", "Aug 2026"], ["CDC fluoride + fluorosis", "<span class='pass'>Read</span>", "Toothpaste amounts"], ["Varnish interval, sealant age", "<span class='unv'>Not in source</span>", "Marked"], ["Bhutan programme", "<span class='unv'>Not read</span>", "Marked"]], "qc")}` }
]
});
})();
