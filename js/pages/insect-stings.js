/* Bee, wasp and hornet stings — all ages. NEW page (batch N-15, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Insect stings (Barish & Arnold, Jan 2025, updated Sept 2025: Hymenoptera (apids — honeybees;
   vespids — wasps, hornets, yellow jackets; fire ants); local toxic reactions in all, allergic only in sensitised; swarm attacks and high venom IgE
   most at risk; an unsensitised person tolerates about 22 stings/kg — >1000 for an adult but 500 can kill a child; local burning, pain, itch,
   swelling up to a few cm, peaking at 48 h, may involve a whole limb, often mistaken for cellulitis; swelling alone is not allergy; allergic —
   urticaria, angioedema, bronchospasm, refractory hypotension; check for bee stinger; secondary cellulitis if redness starts a day or two later;
   remove stinger quickly by scraping; ice, oral antihistamines, NSAIDs, topical steroid for local reactions; IV antihistamine for moderate reactions;
   anaphylaxis — parenteral adrenaline, IV fluids, vasopressors; adrenaline auto-injector kit and alert bracelet for those with prior anaphylaxis;
   venom immunotherapy (maintenance up to 5 years, safe in pregnancy)). This app's anaphylaxis pages (IM adrenaline doses). Mass-envenomation
   toxicity (rhabdomyolysis, haemolysis, AKI, myocardial injury) and observation periods are standard — marked. Covers remaining-list item
   'Bee, wasp and hornet stings'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "insect-stings",
title: "Bee, Wasp & Hornet Stings",
subtitle: "Most stings cause only local pain and swelling; act fast for anaphylaxis (IM adrenaline) and for swarm attacks (many stings — kidney and muscle injury), scrape out bee stingers, and give at-risk people an emergency plan",
age: "All ages", specs: ["emerg", "paeds", "medicine", "derm"],
keywords: ["bee sting", "wasp sting", "hornet sting", "hymenoptera", "insect sting allergy", "anaphylaxis sting", "swarm attack", "multiple stings", "large local reaction", "stinger removal", "adrenaline auto-injector", "venom immunotherapy", "rhabdomyolysis stings", "acute kidney injury hornet"],
related: ["anaphylaxis-adult", "anaphylaxis-child", "urticaria", "aki-adult", "aki-child", "ssti-adult", "snakebite-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Two dangers: <b>allergy</b> (anaphylaxis — even after one sting) and <b>venom load</b> (many stings — toxic injury). Local swelling, even of a whole limb, is not allergy ${r(1)}.</p>
<div class="glance">
<div><h4>Anaphylaxis</h4><p>Hives, throat/face swelling, wheeze, low BP, collapse → ${dr("adrenaline_im", "IM adrenaline")} now; see ${P("anaphylaxis-adult", "Anaphylaxis")} ${r(1)}.</p></div>
<div><h4>Swarm</h4><p>Many stings (child especially): admit, fluids, monitor urine, CK, creatinine, potassium ${r(1)} ${LB.exp("TOXICITY — STANDARD")}.</p></div>
<div><h4>Local</h4><p>Scrape out bee stinger quickly; ice, oral antihistamine, NSAID or paracetamol ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Prior anaphylaxis: adrenaline kit, alert bracelet, refer for venom immunotherapy ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hornet swarm attacks occur in rural Bhutan during farming and forest work ${LB.loc()}. Adrenaline injection, promethazine, cetirizine and IV hydrocortisone are on the NEML ${LB.loc()}. An unsensitised adult tolerates many stings, but about 500 can kill a child ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Types of reaction", html: `
${tbl(["Reaction", "Features"], [
["Local", "Burning pain, itch, redness, swelling a few cm " + r(1)],
["Large local", "Swelling peaking at 48 h, may involve a whole limb, lasts ~1 week; not allergy " + r(1)],
["Systemic allergic (anaphylaxis)", "Urticaria, angioedema, bronchospasm, hypotension — minutes " + r(1)],
["Toxic (many stings)", "Vomiting, haemolysis, rhabdomyolysis, AKI, myocardial injury, hours–days " + r(1) + " " + LB.exp("STANDARD")],
["Secondary infection", "Redness starting 1–2 days later — rare " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Stings", [F.s("Venom (melittin, phospholipases, amines)"), F.a, F.b([["Sensitised", F.e("IgE anaphylaxis")], ["Large dose", F.e("Direct toxicity: haemolysis, muscle and kidney injury")]])])} <p>${r(1)} ${LB.exp("MECHANISM STANDARD")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Venom immunotherapy is not available locally — refer people with past anaphylaxis to a specialist centre ${r(1)} ${LB.loc()}.</p>` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Immediate pain, burning, itch; wheal and swelling ${r(1)}.</li>
<li>Anaphylaxis within minutes: generalised hives, lip/throat swelling, wheeze, dizziness, collapse ${r(1)}.</li>
<li>Many stings: vomiting, diarrhoea, dark urine, jaundice, reduced urine, confusion over hours ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 9-year-old girl from Dagana was attacked by a hornet swarm while collecting firewood: about 60 stings, vomiting, now passing cola-coloured urine. <b>Mass envenomation</b>: admit, IV fluids to keep good urine output, CK, creatinine, potassium, FBC, urine for blood; watch for anaphylaxis and AKI ${LB.exp("STANDARD")} ${P("aki-child", "AKI (child)")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Cellulitis", "Starts 1–2 days later, more painful " + r(1) + " " + P("ssti-adult", "Skin infection")],
["Snakebite", "Fang marks, bleeding " + P("snakebite-adult", "Snakebite")],
["Urticaria from another cause", "No sting history " + P("urticaria", "Urticaria")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Single/few stings, no systemic features: none ${r(1)}.</li>
<li>Many stings: FBC, CK, creatinine, potassium, liver tests, urine dipstick (blood/myoglobin), ECG ${LB.exp("STANDARD")}.</li>
<li>After anaphylaxis: specialist venom IgE/skin tests for immunotherapy ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Sting helper", html: `<div class="calc" data-calc="stingcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Anaphylaxis ${r(1)}</h3>
<ul><li>${dr("adrenaline_im", "IM adrenaline")} immediately (repeat as needed), IV fluids, oxygen; antihistamine and steroid as adjuncts — follow ${P("anaphylaxis-adult", "Anaphylaxis (adult)")} / ${P("anaphylaxis-child", "Anaphylaxis (child)")}.</li></ul>
<h3>Local reactions ${r(1)}</h3>
<ul>
<li>Scrape out the bee stinger quickly (card edge, blunt knife).</li>
<li>Ice wrapped in cloth; oral antihistamine (${dr("cetirizine")}); ${dr("ibuprofen")} or paracetamol; mid-potency steroid cream.</li>
<li>Large local reaction: elevation, antihistamine; antibiotics only if true infection appears later.</li>
</ul>
<h3>Many stings ${LB.exp("STANDARD")}</h3>
<ul>
<li>Admit and observe (toxicity can be delayed); remove stingers; IV fluids for good urine output; monitor CK, creatinine, potassium, haemoglobin.</li>
<li>Treat hyperkalaemia, AKI (dialysis if needed) ${P("aki-adult", "AKI")}.</li>
</ul>
<h3>After anaphylaxis ${r(1)}</h3>
<ul><li>Adrenaline auto-injector (if obtainable) and antihistamine kit, written plan, alert bracelet, referral for venom immunotherapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("adrenaline_im", "Adrenaline (IM)"), "Anaphylaxis " + r(1), "Listed"],
[dr("cetirizine"), "Itch, urticaria " + r(1), "Listed"],
[dr("promethazine"), "IV/IM antihistamine " + r(1), "Listed"],
[dr("hydrocortisone_iv", "Hydrocortisone"), "Adjunct in anaphylaxis " + LB.exp("STANDARD"), "Listed"],
[dr("ibuprofen"), "Pain " + r(1), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Children:</b> lower venom tolerance — admit after multiple stings ${r(1)}.</li><li><b>Pregnancy:</b> treat anaphylaxis normally; venom immunotherapy appears safe ${r(1)}.</li><li><b>Beta-blocker users:</b> anaphylaxis may resist adrenaline ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sting in the mouth/throat", "Airway risk — observe closely, ice, antihistamine, adrenaline if swelling progresses " + LB.exp("STANDARD")],
["Whole arm swollen next day", "Large local reaction, not infection or allergy " + r(1)],
["Farmer with past anaphylaxis", "Kit, plan, referral for immunotherapy " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Anaphylaxis and death; rhabdomyolysis, haemolysis, AKI, myocardial injury after mass stings; rarely neurological reactions ${r(1)} ${LB.exp("STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Mass stings: kidney function until stable ${LB.exp("STANDARD")}.</li><li>Anaphylaxis: allergy referral ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Sting", [F.d("Systemic allergic signs?"), F.a, F.b([["Yes", F.e("IM adrenaline, fluids — anaphylaxis pathway")], ["No", F.d("Many stings / child?")]]), F.a, F.b([["Yes", F.s("Admit: fluids, CK, creatinine, K, urine")], ["No", F.s("Remove stinger, ice, antihistamine, analgesia")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Delaying adrenaline for antihistamine", "Death from anaphylaxis", "Adrenaline first"],
["Sending home after a swarm attack", "Delayed AKI, haemolysis", "Admit and monitor"],
["Antibiotics for every swollen sting", "Unnecessary", "Large local reactions are not infection " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Is a whole-limb swelling after a sting an allergy?", "No — it is a large local reaction.")}
${qa("Intern/MO", "How to remove a bee stinger?", "Scrape it out quickly with a blunt edge.")}
${qa("Registrar", "Approximate tolerable venom load?", "About 22 stings/kg in an unsensitised person; ~500 stings can kill a child.")}
${qa("Specialist", "Who should get venom immunotherapy?", "People with systemic allergic reactions (anaphylaxis) to stings.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Insect stings (Barish RA, Arnold T, Jan 2025, updated Sept 2025).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck insect stings", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Mass envenomation care", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
