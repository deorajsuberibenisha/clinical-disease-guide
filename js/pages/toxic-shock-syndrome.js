/* Toxic shock syndrome (staphylococcal and streptococcal) — NEW (batch N-289, 22 Dec 2026). Related: sepsis-adult, shock-adult, necfasc-fournier, staphylococcus-aureus-bacteraemia, mrsa-infection, burns-child, scarlet-fever, chickenpox-child, puerperal-preg, sepsis-child. Sources (search summaries): MSD/Merck Manual Professional — Toxic shock syndrome (clindamycin or linezolid + vancomycin/daptomycin/ceftaroline empirically; clindamycin/linezolid + beta-lactam for strep; IVIG adjunct; irrigate colonised sites; tampon risk); CDC Clinical guidance for streptococcal toxic shock syndrome (hypotension + multi-organ involvement + GAS isolation; penicillin + clindamycin first line; IVIG may be considered early, efficacy unproven; source removal and debridement); Arizona DHS TSS investigation manual (CDC 2010/2011 definitions; clindamycin + oxacillin or vancomycin for non-streptococcal). Fever threshold, mortality, desquamation timing and recurrence advice recalled, marked. Calculator: tsscalc. */
registerPage({
id: "toxic-shock-syndrome",
title: "Toxic shock syndrome (staphylococcal and streptococcal)",
subtitle: "A toxin-mediated syndrome. Superantigen exotoxins (TSST-1 and staphylococcal enterotoxins from Staphylococcus aureus; streptococcal pyrogenic exotoxins from group A streptococcus) cause massive cytokine release, leading to fever, shock and multi-organ failure. Staphylococcal TSS: menstrual (tampons, menstrual cups, contraceptive sponges or diaphragms left in place) or non-menstrual (surgical wounds, nasal packing, burns, skin infections, postpartum). Blood cultures are often negative; Streptococcal TSS (STSS): usually from deep soft tissue infection (necrotising fasciitis, myositis), often after minor trauma, varicella, childbirth or surgery. Bacteraemia is common, and mortality is 30–60%; Features: Fever of 38.9 °C or higher; hypotension; diffuse macular erythroderma (\"sunburn\") with desquamation of the palms and soles 1–2 weeks later; Multi-organ involvement: vomiting or diarrhoea, myalgia with raised CK, mucous membrane hyperaemia, AKI, liver dysfunction, thrombocytopenia, confusion; STSS: severe pain out of proportion to findings at the infection site; CDC case definitions (2010 STSS, 2011 non-streptococcal TSS) require hypotension plus multi-organ involvement; STSS also requires group A streptococcus isolation (via search summary). Management (MSD/Merck manual and CDC clinical guidance, via search summary): Resuscitate: IV fluids (often large volumes), vasopressors, ICU; Source control: REMOVE tampons or packing and foreign bodies; drain abscesses; urgent surgical debridement for necrotising infection; irrigate colonised sites; Antibiotics: Empirical: clindamycin (or linezolid) to suppress toxin production, PLUS vancomycin (MRSA cover) or an anti-staphylococcal beta-lactam; STSS confirmed: penicillin plus clindamycin; MSSA: flucloxacillin or cefazolin plus clindamycin; IVIG: consider in severe STSS early (unproven benefit); Notify public health for invasive group A strep. Close household contacts may need prophylaxis per local policy; Recurrence of menstrual TSS is possible (no antibody response): advise avoiding tampons;",
age: "All ages (menstruating women; children with varicella or burns)", specs: ["id","emerg","obg","picu"],
keywords: ["toxic shock syndrome","TSS staphylococcal TSST-1","streptococcal toxic shock syndrome STSS","tampon menstrual toxic shock","nasal packing postoperative TSS","erythroderma desquamation palms soles","superantigen exotoxin","clindamycin toxin suppression","vancomycin plus clindamycin","IVIG streptococcal toxic shock","source control remove tampon debridement","invasive group A streptococcus notification"],
related: ["sepsis-adult","shock-adult","necfasc-fournier","staphylococcus-aureus-bacteraemia","mrsa-infection","burns-child","scarlet-fever","chickenpox-child","puerperal-preg","sepsis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever, shock and a sunburn-like rash in a menstruating woman (tampon), a patient with nasal packing or a wound, or a child with varicella or burns is TSS — resuscitate in ICU, remove the source (tampon, packing, debride necrotising tissue), give clindamycin (toxin suppression) plus vancomycin or a beta-lactam (penicillin + clindamycin for group A strep), consider IVIG in severe streptococcal cases, and notify invasive GAS.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Fever, shock, rash.</p></div>
<div><h4>Source</h4><p>Tampon, wound.</p></div>
<div><h4>Remove</h4><p>Foreign body.</p></div>
<div><h4>Antitoxin</h4><p>Clindamycin.</p></div>
<div><h4>Plus</h4><p>Vanc/β-lactam.</p></div>
<div><h4>STSS</h4><p>Debride, IVIG?</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider TSS in postpartum women, burns patients and children with infected chickenpox lesions who develop shock with rash — clindamycin and vancomycin are available at referral hospitals; transfer early to ICU at JDWNRH or regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rapidly fatal without source control ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Superantigens bypass antigen processing → polyclonal T-cell activation → cytokine storm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Empirical anti-staphylococcal agent; IVIG strength of recommendation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, hypotension, erythroderma, vomiting, diarrhoea, confusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Septic shock, meningococcaemia, Kawasaki/MIS-C, SJS/TEN, DRESS, scrub typhus, dengue shock.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cultures (blood, site, vaginal), FBC, U&amp;E, LFT, CK, coagulation, lactate; imaging for deep infection.</li></ul>
` },

{ id: "staging", title: "TSS criteria and action tool", html: `
<p>Tick features: the tool estimates TSS likelihood and actions.</p>
<div class="calc" data-calc="tsscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitation, source control, antitoxin antibiotics.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>clindamycin; ${dr("vancomycin")}; ${dr("benzylpenicillin")}; ${dr("cefazolin")}; ${dr("linezolid")}; ${dr("ivig")}; ${dr("noradrenaline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: varicella, burns — high suspicion.</li><li>Postpartum: GAS puerperal sepsis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman, fever, shock, tampon in situ", "Remove tampon, fluids, clindamycin + vancomycin"],["Severe limb pain then shock", "STSS/necrotising fasciitis — surgery now"],["Child with chickenpox, rash, hypotension", "STSS — penicillin + clindamycin, PICU"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Multi-organ failure, gangrene, amputation, death, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Desquamation; counsel against tampons after menstrual TSS.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever + shock + rash", [F.s("Resuscitate, cultures"), F.a, F.d("Source found?"), F.b([["Yes", F.e("Remove/debride + clindamycin + vancomycin")], ["No", F.e("Search (vaginal exam, wounds, imaging)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Forgetting vaginal examination", "Retained tampon", "Examine"],["Beta-lactam alone", "Toxin continues", "Add clindamycin"],["Delayed surgery in STSS", "Death", "Early debridement"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxin of staphylococcal TSS?", "TSST-1.")}
${qa("Intern/MO", "Why clindamycin?", "Suppresses toxin production.")}
${qa("Specialist", "Adjunct in severe STSS?", "IVIG (unproven).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. Toxic shock syndrome (via search summary). <a href="https://www.msdmanuals.com/professional/infectious-diseases/gram-positive-cocci/toxic-shock-syndrome-tss" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">CDC. Clinical guidance for streptococcal toxic shock syndrome (via search summary). <a href="https://www.cdc.gov/groupastrep/diseases-hcp/streptococcal-toxic-shock-syndrome.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">Arizona DHS. Toxic shock syndrome investigation manual (via search summary). <a href="https://www.azdhs.gov/documents/preparedness/epidemiology-disease-control/investigation-manual/other/toxic-shock-syndrome.pdf" target="_blank" rel="noopener">AZDHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, antibiotics, IVIG, source control", "<span class='warn'>Search summary</span>", "MSD, CDC"],["Thresholds, mortality, recurrence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tsscalc"]], "qc")}
` }
]
});
