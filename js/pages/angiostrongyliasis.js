/* Angiostrongyliasis — NEW (batch N-151, 22 Dec 2026, session fac334e4). Sources (search summaries): Merck Professional Angiostrongyliasis (A. cantonensis — eosinophilic meningitis with headache, diplopia, paraesthesia, hyperaesthesia, seizures, neck stiffness; diagnosis LP with CSF PCR and serology; treatment corticosteroids and supportive care; one of the commonest causes of eosinophilic meningitis worldwide); CDC health professionals (suggested by blood eosinophils > 5% or CSF > 10% with exposure; elevated protein, low/normal glucose; organism rarely seen; CT without focal lesions); Murphy & Johnson PMC3689484 (2-week high-dose corticosteroids shorten symptoms; weaker evidence for albendazole; combination increasingly used); Ansdell 2021 guidelines update PMC7887556 (presumptive diagnosis enough to start treatment; CSF RT-PCR confirms); CDC MMWR series (CSF eosinophilia ≥ 10% or ≥ 10/mm³ in 83%; steroids given to most). Bhutan STG: no section. Marked: Bhutan occurrence (unknown), albendazole dose (expert). */
registerPage({
id: "angiostrongyliasis",
title: "Angiostrongyliasis — Eosinophilic Meningitis (Rat Lungworm)",
subtitle: "Severe headache, neck stiffness, tingling or burning skin and a lumbar puncture full of eosinophils after eating raw snails, slugs, prawns or unwashed vegetables. Treatment is supportive with steroids; most recover.",
age: "Adults and children", specs: ["id","neuro"],
keywords: ["angiostrongyliasis","Angiostrongylus cantonensis","rat lungworm","eosinophilic meningitis","snail","slug","raw prawns","CSF eosinophils","parasitic meningitis","hyperaesthesia"],
related: ["meningitis-adult","neurocysticercosis","toxocariasis","strongyloidiasis","hypereosinophilic-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Eosinophilic meningitis = <b>CSF eosinophils ≥ 10% (or ≥ 10/µL)</b>; Angiostrongylus is one of the commonest causes worldwide.${r(1,2)} Think of it after eating raw snails, slugs, freshwater prawns, crabs or contaminated vegetables. Treat with <b>corticosteroids (2 weeks)</b>, analgesia and repeated LP for pressure; albendazole is often added.${r(3,4)}</p>
<div class="glance">
<div><h4>Exposure</h4><p>Raw snails/slugs/prawns, salad.</p></div>
<div><h4>Symptoms</h4><p>Headache, neck stiffness, burning skin.</p></div>
<div><h4>CSF</h4><p>Eosinophils ≥ 10%.</p></div>
<div><h4>CT</h4><p>Usually no focal lesion.</p></div>
<div><h4>Treat</h4><p>Prednisolone 2 weeks ± albendazole.</p></div>
<div><h4>Exclude</h4><p>Bacterial, TB, fungal meningitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section; occurrence in Bhutan is not documented in sources read ${LB.loc()}. Cases are reported across tropical Asia; ask about eating raw snails, crabs or freshwater prawns and unwashed vegetables, especially in southern dzongkhags ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The parasite", html: `
<p>Rats carry the adult worm; snails and slugs are intermediate hosts; humans swallow larvae, which migrate to the brain and die, causing eosinophilic inflammation.${r(1)}</p>
` },

{ id: "patho", title: "Course", html: `
<p>Incubation usually 1–3 weeks; headache may last weeks; most recover fully, but heavy infections can cause encephalitis or death ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Albendazole", "Weaker evidence; concern about worsening inflammation; often combined with steroids", "Specialist choice, always with steroids"],["Steroids", "Good evidence (2 weeks)", "Yes"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe headache, neck stiffness, vomiting; fever often low or absent.${r(1)}</li><li>Paraesthesia, burning or hypersensitive skin, diplopia, cranial nerve palsies, seizures.${r(1)}</li><li>Eye involvement (larva in the eye) occasionally.</li></ul>
` },

{ id: "ddx", title: "Causes of eosinophilic meningitis", html: `
${tbl(["Cause", "Clue"], [["Angiostrongylus", "Snail/slug/prawn exposure"],["Gnathostoma", "Raw fish, migratory swellings, bleeding"],["Neurocysticercosis", "Cysts on CT/MRI"],["Toxocara, Baylisascaris", "Soil/animal exposure"],["Fungal (Coccidioides), lymphoma, drugs", "Context"]])}
<p>${r(5)}</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding"], [["Lumbar puncture", "Raised pressure, pleocytosis, eosinophils ≥ 10%, high protein, normal/low glucose"],["Blood count", "Eosinophilia (> 5%)"],["CT/MRI", "Usually no focal lesion (helps exclude others)"],["CSF PCR/serology", "Confirmation (reference lab)"]])}
<p>${r(2,4)}</p>
` },

{ id: "staging", title: "Eosinophilic meningitis tool", html: `
<p>Enter CSF counts and tick exposures: the tool says if criteria are met and lists treatment steps.</p>
<div class="calc" data-calc="eosmen"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Exclude bacterial, TB and fungal meningitis; treat empirically until excluded.</li><li>Corticosteroids: e.g. ${dr("prednisolone")} 60 mg daily for 2 weeks (adults) ${LB.exp()}.${r(3)}</li><li>Analgesia; repeat LP to relieve high pressure.${r(4)}</li><li>${dr("albendazole")} with steroids at specialist discretion ${LB.exp()}.${r(3)}</li><li>Eye exam; remove ocular larva surgically.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("prednisolone"), "2-week course " + LB.exp()],[dr("albendazole"), "Adjunct (specialist)"],[dr("paracetamol"), "Headache"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: more vomiting, encephalitis; prednisolone 1–2 mg/kg used in case reports.${r(6)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Headache 10 days after eating raw snails, CSF 40% eosinophils", "Steroids, LP for pressure, exclude others"],["CSF eosinophils + cysts on CT", "Think neurocysticercosis"],["Child licked a slug, now irritable", "LP, steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Prolonged headache, cranial nerve palsies, encephalitis, rarely death.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review for persistent neurological symptoms ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Meningitis with CSF eosinophils", [F.s("≥ 10% eosinophils"), F.a, F.s("Exposure history, CT/MRI"), F.a, F.e("Steroids 2 weeks, LP for pressure")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking for a CSF differential", "Eosinophils missed", "Request eosinophil count"],["Albendazole without steroids", "Worse inflammation", "Steroids first"],["Ignoring diet history", "Missed diagnosis", "Ask about snails, prawns"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Host animals?", "Rats (definitive), snails/slugs (intermediate).")}
${qa("Intern/MO", "CSF definition?", "Eosinophils ≥ 10% or ≥ 10/µL.")}
${qa("Specialist", "Best-supported treatment?", "2 weeks of corticosteroids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Angiostrongyliasis — via search summary.</li>
<li id="ref-2">CDC: Angiostrongylus — resources for health professionals — summary.</li>
<li id="ref-3">Murphy GS, Johnson S. Hawaii J Med Public Health (PMC3689484) — abstract.</li>
<li id="ref-4">Ansdell V et al. Guidelines for neuroangiostrongyliasis 2021 (PMC7887556) — summary.</li>
<li id="ref-5">JMCR clinical reasoning — eosinophilic meningitis causes — summary.</li>
<li id="ref-6">Case Rep Neurol 2021 (PMC8077498) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Merck, CDC"],["Bhutan", "<span class='warn'>Unknown</span>", "Not documented"],["Doses", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "eosmen"]], "qc")}
` }
]
});
