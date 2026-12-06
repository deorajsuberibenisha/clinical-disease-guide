/* Neuromyelitis optica spectrum disorder (NMOSD) and MOG-antibody disease — severe optic neuritis, longitudinally extensive
   transverse myelitis (LETM), area postrema syndrome; AQP4-IgG; 2015 IPND criteria; acute IV methylprednisolone ± plasma exchange;
   relapse prevention (rituximab, azathioprine, complement/IL-6/CD19 agents); MS drugs may harm.
   NEW page (batch N-77, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — NMOSD (Levin MC; Full Review Oct 2025): demyelinating disorder mainly of optic nerves and spinal cord,
     aquaporin-4-containing CNS; distinct from MS; AQP4 (astrocyte) or MOG targets; types AQP4+, MOG+, double-negative; visual loss,
     spasms, para/quadriparesis, incontinence; severe bilateral/chiasmal optic neuritis with altitudinal defect or acuity ≤ 20/200;
     complete cord syndrome with paroxysmal tonic spasms; area postrema syndrome (intractable hiccups, nausea, vomiting); myelitis
     ≥ 3 contiguous segments; MRI brain + cord, VEP, AQP4/MOG antibodies; white-matter lesions uncommon vs MS; MOG — fewer relapses,
     better recovery; acute — high-dose methylprednisolone then plasma exchange if ineffective; prevention — eculizumab/ravulizumab
     (meningococcal vaccination first), satralizumab/tocilizumab (IL-6R), inebilizumab (CD19), rituximab (CD20); if monoclonals
     unavailable azathioprine or mycophenolate ± steroids; natalizumab and fingolimod ineffective/harmful; baclofen/tizanidine for
     spasms.
   - Wingerchuk DM, Banwell B, Bennett JL, et al. International consensus diagnostic criteria for neuromyelitis optica spectrum
     disorders. Neurology 2015;85(2):177–189 (PMC4515040): AQP4-IgG+ — ≥ 1 of 6 core characteristics (optic nerve, spinal cord, area
     postrema, other brainstem, diencephalon, cerebrum) after excluding alternatives; AQP4-IgG− or untested — ≥ 2 different core
     characteristics, at least one optic neuritis, myelitis with LETM, or area postrema syndrome (with medullary lesion), plus MRI
     requirements; cell-based assay preferred (sensitivity ~77%, false positive 0.1%) vs IIF/ELISA (63–64%); progressive course
     over months–years very uncommon (1–2%) = red flag; 7–14% of myelitis attacks not LETM; ~60% asymptomatic white-matter lesions;
     CSF > 50 cells/μL in ~35%, neutrophils 44%; female up to 9:1 in adults (~3:1 children); relapse ~60% within 1 year after LETM in
     AQP4+; consider AQP4+ at indefinite relapse risk; coexisting SLE, Sjögren, myasthenia. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "nmosd",
title: "Neuromyelitis optica spectrum disorder (NMOSD) and MOG-antibody disease",
subtitle: "Severe optic neuritis, a long spinal cord lesion, or days of unexplained hiccups and vomiting — test aquaporin-4 and MOG antibodies; NMOSD is not MS and some MS drugs make it worse",
age: "Adults (mostly women, often 30s–40s); also children", specs: ["neuro", "eye", "medicine"],
keywords: ["neuromyelitis optica", "NMO", "NMOSD", "Devic disease", "aquaporin-4", "AQP4-IgG", "NMO-IgG", "MOG antibody", "MOGAD", "longitudinally extensive transverse myelitis", "LETM", "area postrema syndrome", "intractable hiccups vomiting", "bilateral optic neuritis", "eculizumab", "satralizumab", "inebilizumab", "rituximab NMO"],
related: ["ms-adult", "transverse-myelitis", "sudden-vision-loss", "sle-adult", "sjogren-syndrome", "hiccups", "myasthenia-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Core attacks</h4><p>Optic neuritis (often bilateral, severe), LETM ≥ 3 segments, area postrema (hiccups/vomiting) ${r(1)} ${r(2)}.</p></div>
<div><h4>Test</h4><p>AQP4-IgG (cell-based assay), MOG-IgG; MRI brain + whole cord ${r(1)} ${r(2)}.</p></div>
<div><h4>Acute</h4><p>High-dose IV methylprednisolone; plasma exchange if poor response ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Rituximab, azathioprine/mycophenolate, or targeted antibodies — not MS drugs ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>AQP4/MOG antibody tests need to be sent to India — send before giving plasma exchange ${LB.loc()} ${LB.exp("TIMING")}. Azathioprine with low-dose prednisolone is the realistic long-term option where biologics are unavailable ${r(1)}. Asian populations have relatively more NMOSD than MS ${LB.exp("ASIA")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Types", "AQP4-IgG+, MOG-IgG+, double-negative " + r(1)],
["Sex", "Women up to 9:1 (adults) " + r(2)],
["Course", "Relapsing; ~60% relapse within 1 year after LETM (AQP4+) " + r(2)],
["Associations", "SLE, Sjögren, myasthenia " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>AQP4-IgG binds astrocyte water channels, activates complement and destroys astrocytes with secondary demyelination; MOG-IgG targets oligodendrocyte myelin ${r(1)} ${r(2)}. Attacks cause stepwise disability — a slowly progressive course is a red flag for another diagnosis ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["MOGAD", "Merck groups within NMOSD spectrum; increasingly considered separate disease " + r(1)],
["Prevention drug", "Biologics vs rituximab vs azathioprine — availability/cost driven " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Optic neuritis: bilateral, chiasmal, altitudinal field loss, acuity ≤ 6/60 ${r(1)} ${r(2)}.</li>
<li>Myelitis: complete cord syndrome, paroxysmal tonic spasms ${r(1)} ${P("transverse-myelitis", "Transverse myelitis")}.</li>
<li>Area postrema: intractable hiccups, nausea, vomiting ${r(1)} ${P("hiccups", "Hiccups")}.</li>
<li>Brainstem, diencephalic (narcolepsy), cerebral syndromes ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Short cord lesions, periventricular plaques, oligoclonal bands", "MS " + P("ms-adult", "MS")],
["Painless altitudinal loss, older, vascular risk", "Ischaemic optic neuropathy " + P("sudden-vision-loss", "Vision loss")],
["Systemic lupus features", "SLE myelitis " + P("sle-adult", "SLE")],
["Gradual progression", "B12, tumour, compression — red flag " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Serum AQP4-IgG (cell-based assay), MOG-IgG ${r(2)}.</li>
<li>MRI brain, orbits and whole spine (LETM ≥ 3 segments) ${r(1)}.</li>
<li>VEP ${r(1)}.</li>
<li>CSF: cells > 50/μL in ~35%, neutrophils ${r(2)}.</li>
<li>ANA, ENA, B12, HIV, syphilis to exclude mimics ${LB.exp("LABS")}.</li>
</ul>
` },

{ id: "staging", title: "IPND 2015 criteria checker", html: `<div class="calc" data-calc="nmosdcrit"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Attack:</b> IV ${dr("methylprednisolone")} (high dose, e.g., 5 days); plasma exchange if not improving ${r(1)} ${LB.exp("DOSE")}.</li>
<li><b>Prevention (AQP4+):</b> eculizumab/ravulizumab (vaccinate meningococcus), satralizumab, tocilizumab, inebilizumab, rituximab; else ${dr("azathioprine")} or mycophenolate ± ${dr("prednisolone")} ${r(1)}.</li>
<li><b>Avoid:</b> natalizumab, fingolimod (and other MS drugs without evidence) ${r(1)}.</li>
<li>Spasms: ${dr("baclofen")}, tizanidine ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("methylprednisolone"), "Acute attack " + r(1)],
[dr("azathioprine"), "Prevention if biologics unavailable " + r(1)],
["Rituximab", "Prevention (RIN-1 evidence) " + r(1)],
[dr("baclofen"), "Tonic spasms " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> female excess smaller; MOG and ADEM-like presentations ${r(2)}.</li>
<li><b>Pregnancy:</b> relapse risk postpartum; plan therapy ${LB.exp("PREG")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2 weeks of hiccups/vomiting, normal GI work-up, then leg weakness", "MRI medulla + cord; AQP4 " + r(1)],
["Diagnosed 'MS', worse on fingolimod", "Test AQP4 — switch " + r(1)],
["AQP4+ after single LETM, now well", "Start prevention anyway " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Blindness, paraplegia, respiratory failure (high cervical) ${r(1)} ${LB.exp("RESP")}.</li><li>Infection with immunotherapy; meningococcal with complement inhibitors ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lifelong review; relapse can occur after a decade ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Severe optic neuritis / LETM / area postrema", [F.s("MRI brain + spine; AQP4/MOG"), F.a, F.s("IV methylprednisolone"), F.a, F.d("Improving?"), F.a, F.b([["No", F.s("Plasma exchange")], ["Yes", F.s("Taper")]]), F.a, F.e("Long-term prevention")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as MS", "Some MS drugs worsen NMOSD", "AQP4 test " + r(1)],
["Ignoring hiccups/vomiting", "Missed area postrema attack", "Think NMOSD " + r(1)],
["Stopping prevention in remission", "Relapse", "Indefinite risk " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Target antigen in NMOSD?", "Aquaporin-4 (astrocyte water channel).")}
${qa("Intern/MO", "LETM definition?", "Cord lesion over ≥ 3 contiguous vertebral segments.")}
${qa("Registrar", "Area postrema syndrome?", "Unexplained hiccups, nausea, vomiting.")}
${qa("Specialist", "AQP4-negative diagnosis needs?", "≥ 2 core characteristics incl. ON, LETM myelitis or area postrema, plus MRI requirements.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Neuromyelitis optica spectrum disorder (NMOSD). Levin MC. Oct 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/demyelinating-disorders/neuromyelitis-optica-spectrum-disorder-nmosd" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Wingerchuk DM, Banwell B, Bennett JL, Cabre P, Carroll W, Chitnis T, et al. International consensus diagnostic criteria for neuromyelitis optica spectrum disorders. Neurology 2015;85(2):177–189. <a href="https://europepmc.org/article/PMC/PMC4515040" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck NMOSD", "<span class='pass'>Read</span>", "Oct 2025"],
["IPND 2015 criteria (text)", "<span class='pass'>Read</span>", "Table 1 is image — rules taken from text"],
["Steroid dose, pregnancy, Asia epidemiology", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
