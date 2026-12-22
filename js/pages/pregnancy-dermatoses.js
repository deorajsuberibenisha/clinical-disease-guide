/* Skin rashes specific to pregnancy — NEW (batch N-144, 22 Dec 2026). Related: cholestasis-pregnancy, eczema, generalised-pruritus, urticaria, antenatal-care, prescribing-pregnancy, stillbirth, scabies-adult. Sources (search summaries): Recognizing, diagnosing and managing pregnancy dermatoses (Obstet Gynecol 2022; PubMed 36075066); reviews PMC4644842, PMC8860374 (table), PMC4311336: Ambros-Rudolph 2006 classification — atopic eruption, polymorphic eruption, pemphigoid gestationis, intrahepatic cholestasis (some add pustular psoriasis of pregnancy); itch may be first sign; atopic eruption commonest, early onset; most managed conservatively, some need fetal surveillance; AEP treatment topical steroids, antihistamines, UVB. Clinical details recalled, marked. Calculator: pregrash. */
registerPage({
id: "pregnancy-dermatoses",
title: "Skin rashes specific to pregnancy",
subtitle: "Four itchy conditions occur only in pregnancy: atopic eruption (commonest, early), polymorphic eruption (late, in stretch marks, sparing the navel), pemphigoid gestationis (blisters, involves the navel, fetal risk) and cholestasis (itch without rash, fetal risk). Telling them apart decides whether the baby needs monitoring.",
age: "Pregnant and postpartum women", specs: ["derm","obg"],
keywords: ["pregnancy rash","PUPPP","polymorphic eruption of pregnancy","pemphigoid gestationis","herpes gestationis","atopic eruption of pregnancy","prurigo of pregnancy","itch in pregnancy","impetigo herpetiformis"],
related:["cholestasis-pregnancy","eczema","generalised-pruritus","urticaria","antenatal-care","prescribing-pregnancy","stillbirth","scabies-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Four core conditions;${r(1,2)} two carry fetal risk — <b>pemphigoid gestationis</b> and <b>cholestasis</b> (and pustular psoriasis of pregnancy). Always check bile acids when itch has no rash.${r(1)}</p>
<div class="glance">
<div><h4>Atopic</h4><p>Commonest, early.</p></div>
<div><h4>Polymorphic</h4><p>Striae, spares navel.</p></div>
<div><h4>Pemphigoid</h4><p>Navel, blisters.</p></div>
<div><h4>Cholestasis</h4><p>Itch, no rash.</p></div>
<div><h4>Fetal risk</h4><p>PG, ICP, pustular.</p></div>
<div><h4>Treat</h4><p>Emollient, steroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Dermatology is available at JDWNRH and regional referral hospitals; bile acids may need to be sent to a referral laboratory ${LB.loc()}. Scabies is common — examine finger webs and family members before labelling a pregnancy rash.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Classification", html: `
${tbl(["Condition", "Timing", "Rash", "Fetal risk"], [["Atopic eruption (AEP)", "Early (1st–2nd trimester)", "Eczema or papules on flexures, trunk", "None"],["Polymorphic eruption (PEP/PUPPP)", "3rd trimester or postpartum, first pregnancy", "Urticarial papules starting in striae, <b>sparing the navel</b>", "None"],["Pemphigoid gestationis (PG)", "Late 2nd/3rd trimester, flare at delivery", "Urticarial plaques <b>around the navel</b> → tense blisters", "Prematurity, small baby, transient newborn blisters"],["Intrahepatic cholestasis (ICP)", "Late 2nd/3rd trimester", "No primary rash (scratch marks), palms and soles", "Stillbirth risk with high bile acids"],["Pustular psoriasis of pregnancy", "3rd trimester", "Sterile pustules at rim of red plaques, unwell", "Placental insufficiency"]])}
<p>Details ${LB.exp("RECALLED")}; classification per reviews.${r(1,2)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>PG is autoimmune (antibodies to BP180 collagen XVII); AEP reflects atopic immune shift; PEP may relate to abdominal skin stretching; ICP is hormonal bile acid retention ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Some authors fold prurigo and pruritic folliculitis of pregnancy into atopic eruption; others keep them separate.${r(1,3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Itch is often the first symptom.${r(3)}</li><li>Look at the navel (PEP spares it, PG involves it), striae, blisters, palms/soles, flexures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Burrows, finger webs, family itching", "Scabies"],["Wheals that resolve in hours", "Urticaria"],["Drug started recently", "Drug eruption"],["Vesicles in clusters, pain", "Herpes/varicella"],["Jaundice, abnormal LFT", "Cholestasis, hepatitis, HELLP"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bile acids and LFT in any itch without rash (ICP).</li><li>Suspected PG: skin biopsy with direct immunofluorescence (linear C3 at basement membrane); BP180 ELISA ${LB.exp()}.</li><li>Pustular psoriasis: FBC, calcium, albumin, cultures.</li></ul>
` },

{ id: "staging", title: "Rash sorter", html: `
<p>Enter features: the tool suggests the most likely condition and fetal risk (pattern from reviews; not a substitute for biopsy).</p>
<div class="calc" data-calc="pregrash"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All: emollients, cool showers, loose cotton clothing.</li><li>AEP/PEP: moderate–potent topical steroid, sedating antihistamine at night; UVB for AEP.${r(4)}</li><li>PG: potent topical steroid for mild; oral prednisolone for widespread blisters; fetal growth scans; dermatology and obstetrics together ${LB.exp()}.</li><li>ICP: see cholestasis page (ursodeoxycholic acid for itch; timing of birth by bile acids).</li><li>Pustular psoriasis: admit, systemic steroid, fluids, electrolytes, fetal monitoring.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("prednisolone")} for PG/severe PEP; ${dr("cetirizine")} (non-sedating) or a sedating antihistamine at night; ${dr("calamine")} for symptomatic relief. Topical steroids (moderate–potent) are safe in pregnancy in normal amounts ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Multiple pregnancy: PEP more frequent.</li><li>PG recurs earlier and more severely in later pregnancies and with combined hormonal contraception.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["36 weeks, first pregnancy, itchy papules in stretch marks, navel spared", "PEP — reassure, topical steroid"],["30 weeks, plaques around navel turning to blisters", "Suspect PG — biopsy, prednisolone, growth scans"],["Itch of palms at night, no rash", "Bile acids and LFT for cholestasis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PG: preterm birth, small baby, newborn blisters (transient); ICP: stillbirth; pustular psoriasis: maternal sepsis, hypocalcaemia, placental insufficiency.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>PG may flare postpartum and recur; ICP — LFT after birth; counsel about recurrence in future pregnancies.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Itch in pregnancy", [F.s("Look at skin and navel"), F.a, F.d("Primary rash?"), F.b([["No", F.e("Bile acids, LFT — cholestasis")], ["Yes", F.e("Early eczema: AEP; striae, navel spared: PEP; navel/blisters: PG (biopsy); pustules: pustular psoriasis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling every itch 'pregnancy itch'", "Missed ICP and stillbirth", "Bile acids"],["Missing PG", "Fetal risk not monitored", "Check navel, biopsy blisters"],["Overlooking scabies", "Spreads to family", "Examine finger webs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which pregnancy rash spares the navel?", "Polymorphic eruption (PUPPP).")}
${qa("Intern/MO", "Which conditions carry fetal risk?", "Pemphigoid gestationis, cholestasis, pustular psoriasis of pregnancy.")}
${qa("Specialist", "Diagnostic test for PG?", "Direct immunofluorescence — linear C3 at basement membrane; BP180 ELISA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Recognizing, diagnosing, and managing pregnancy dermatoses. Obstet Gynecol 2022 (PubMed 36075066) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36075066/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Specific dermatoses of pregnancy review (PMC4644842) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4644842" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Pregnancy dermatoses review table (PMC8860374) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8860374/table/Tab2" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Dermatoses of pregnancy review (PMC4311336) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4311336" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification", "<span class='warn'>Search summary</span>", "Four conditions"],["Clinical details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pregrash"]], "qc")}
` }
]
});
