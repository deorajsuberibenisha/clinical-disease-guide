/* Chronic inflammatory demyelinating polyradiculoneuropathy (CIDP) — symmetric proximal + distal weakness, areflexia, progressing
   > 8 weeks; NCS demyelination; CSF albuminocytologic dissociation; IVIG, steroids, plasma exchange, FcRn inhibitors; misdiagnosis.
   NEW page (batch N-77, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — CIDP (Feldman AM; Full Review May 2026, updated Oct 2026): immune-mediated polyneuropathy, symmetric
     proximal and distal weakness, progression > 2 months (8 weeks); 2–5% initially diagnosed GBS reclassified as CIDP; autoimmune
     demyelination; insidious onset, progressive or relapsing, partial/complete recovery between relapses; weakness > sensory; reflexes
     lost; autonomic less than GBS; may be asymmetric, slower than GBS; CSF albuminocytologic dissociation; electrodiagnostic
     demyelination; nerve biopsy seldom needed; IVIG often first (no steroid adverse effects, easier than PLEX); pulsed steroids may
     give longer remissions with fewer serious adverse effects; regimens — daily oral prednisolone, pulsed dexamethasone 4 days every
     4 weeks, IV methylprednisolone weekly/monthly; combination possible; PLEX for non-responders/severe, de-escalation not maintenance;
     SCIG as effective; FcRn inhibitor efgartigimod approved 2024 — ADHERE: two-thirds improved (median 4 weeks), relapse risk −61%;
     azathioprine, cyclophosphamide, mycophenolate may spare steroids; long-term treatment.
   - Eftimov F, Lucke IM, Querol LA, Rajabally YA, Verhamme C. Diagnostic challenges in chronic inflammatory demyelinating
     polyradiculoneuropathy. Brain 2020;143(11):3214–3224 (PMC7719025): misdiagnosis in up to 50% of referred patients, mainly atypical;
     EFNS/PNS 2010 criteria — definite 73%/88%, probable 77%/84%, possible 91%/65% (sens/spec); EFNS/PNS electrodiagnostic sensitivity
     81% for definite/probable; mimics meeting NCS criteria — MMN, demyelinating CMT, HNPP, IgM paraprotein (anti-MAG), POEMS, diabetes,
     ALS; CSF protein raised in up to 90% of typical CIDP — not specific (diabetes, CMT1); proposed cut-off 0.6 g/L if > 50 y;
     leucocytes > 10/mm³ in up to 11%; nerve ultrasound/MRI enlargement 69–100%, ultrasound sens 97% spec 69% in one study; nodal/
     paranodal antibodies (NF155 commonest, NF186/140, CNTN1, CASPR1) in ~10% — subacute, poor IVIG response. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "cidp",
title: "Chronic inflammatory demyelinating polyradiculoneuropathy (CIDP)",
subtitle: "Weakness of arms and legs, near and far, with lost reflexes, worsening over more than 8 weeks — a treatable 'chronic Guillain–Barré'; confirm with nerve conduction studies and treat with immunoglobulin or steroids",
age: "Adults (any age; also children)", specs: ["neuro", "medicine", "rehab"],
keywords: ["CIDP", "chronic inflammatory demyelinating polyneuropathy", "chronic inflammatory demyelinating polyradiculoneuropathy", "chronic GBS", "relapsing polyneuropathy", "albuminocytologic dissociation", "demyelinating neuropathy", "IVIG neuropathy", "pulsed dexamethasone", "efgartigimod", "nodopathy", "neurofascin", "anti-MAG", "POEMS", "MMN"],
related: ["gbs-adult", "neuropathy-adult", "myeloma-adult", "dm-adult", "neuromuscular-child", "mnd-adult"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Symmetric proximal + distal weakness, sensory loss, areflexia; progressive or relapsing > 8 weeks ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>NCS demyelination; CSF high protein, normal cells (≤ 90%) ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>IVIG, steroids (pulsed), or plasma exchange; long term ${r(1)}.</p></div>
<div><h4>Pitfall</h4><p>Up to 50% of referred "CIDP" is misdiagnosed — check mimics ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IVIG is costly and limited — oral prednisolone or pulsed dexamethasone are practical first choices ${r(1)} ${LB.loc()}. Nerve conduction studies are available at JDWNRH ${LB.loc()}. Screen for diabetes, HIV, hepatitis, paraprotein ${LB.exp("SCREEN")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Definition", "Immune demyelinating polyneuropathy, progression > 2 months " + r(1)],
["From GBS", "2–5% of GBS reclassified as CIDP " + r(1)],
["Antibodies", "Nodal/paranodal ~10% (NF155 commonest) " + r(2)],
["Misdiagnosis", "Up to 50% in referred patients " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Autoimmune attack on myelin of roots and nerves causes conduction slowing and block; in nodopathies, antibodies target proteins at the node of Ranvier and respond poorly to IVIG ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["First-line", "IVIG often first (fewer side effects) vs pulsed steroids (longer remission, cheaper) " + r(1)],
["CSF protein cut-off", "Raise to 0.6 g/L if > 50 y to avoid over-diagnosis " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Weakness > sensory loss; both proximal and distal; reflexes absent ${r(1)}.</li>
<li>Insidious; progressive or relapsing–remitting ${r(1)}.</li>
<li>Autonomic and cranial nerve involvement less than GBS ${r(1)}.</li>
<li>Variants: distal, asymmetric (MADSAM), sensory, focal ${r(2)} ${LB.exp("VARIANTS")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Nadir < 4 weeks", "Guillain–Barré " + P("gbs-adult", "GBS")],
["Distal sensory, IgM paraprotein", "Anti-MAG neuropathy " + r(2)],
["Pure motor, asymmetric, conduction block", "Multifocal motor neuropathy " + r(2)],
["Family history, pes cavus", "Hereditary (CMT) " + r(2)],
["Organomegaly, skin, lambda paraprotein", "POEMS " + P("myeloma-adult", "Myeloma")],
["Upper motor neuron signs", "MND " + P("mnd-adult", "MND")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>NCS/EMG — demyelination (EFNS/PNS criteria) ${r(1)} ${r(2)}.</li>
<li>CSF protein/cells ${r(1)}.</li>
<li>Glucose/HbA1c, serum protein electrophoresis + immunofixation, HIV, hepatitis, TFT, B12 ${LB.exp("LABS")}.</li>
<li>Nerve ultrasound/MRI (root enlargement); nodal antibodies if atypical ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "CIDP checklist and treatment selector", html: `<div class="calc" data-calc="cidpcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>${dr("ivig")} — induction then maintenance ${r(1)}.</li>
<li>Steroids — ${dr("prednisolone")} daily, pulsed ${dr("dexamethasone")} 4 days every 4 weeks, or IV ${dr("methylprednisolone")} ${r(1)}.</li>
<li>Plasma exchange for severe/non-responders ${r(1)}.</li>
<li>Steroid-sparing: ${dr("azathioprine")}, mycophenolate, ${dr("cyclophosphamide")}; FcRn inhibitor (efgartigimod) ${r(1)}.</li>
<li>Physiotherapy, orthoses ${LB.exp("REHAB")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
[dr("ivig"), "First line in many centres " + r(1)],
[dr("dexamethasone"), "Pulsed oral 4 days/4 weeks " + r(1)],
[dr("prednisolone"), "Daily oral " + r(1)],
[dr("methylprednisolone"), "IV weekly/monthly " + r(1)],
[dr("azathioprine"), "Steroid-sparing " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Diabetes:</b> CSF protein may be raised anyway — rely on NCS ${r(2)}.</li>
<li><b>Children:</b> similar treatment ${LB.exp("PAED")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["'GBS' worsening again at 10 weeks", "Reclassify as CIDP; maintenance therapy " + r(1)],
["Subacute, tremor, poor IVIG response", "Test NF155 antibodies; rituximab " + r(2) + " " + LB.exp("RTX")],
["Diabetic, distal sensory loss only, CSF 0.55", "Probably diabetic neuropathy — avoid over-diagnosis " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Disability, falls ${LB.exp("DISAB")}.</li><li>Steroid side effects; IVIG thrombosis/renal ${LB.exp("AE")}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Objective strength/disability scores each visit; attempt dose reduction periodically ${LB.exp("FU")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Progressive weakness > 8 weeks, areflexia", [F.s("NCS/EMG"), F.a, F.d("Demyelinating?"), F.a, F.b([["No", F.s("Other neuropathy")], ["Yes", F.s("CSF, paraprotein, glucose")]]), F.a, F.d("Mimic excluded?"), F.a, F.e("IVIG or steroids")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing from CSF protein alone", "Over-diagnosis", "NCS criteria " + r(2)],
["Missing paraprotein", "POEMS, anti-MAG missed", "Immunofixation " + r(2)],
["Endless IVIG without objective benefit", "Cost, harm", "Measure response " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Duration separating CIDP from GBS?", "Progression > 8 weeks.")}
${qa("Intern/MO", "Typical CSF?", "High protein, normal cells.")}
${qa("Registrar", "Why steroids in CIDP but not GBS?", "Benefit shown in CIDP; mechanism unclear.")}
${qa("Specialist", "Commonest nodal antibody?", "Neurofascin-155.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Chronic inflammatory demyelinating polyneuropathy (CIDP). Feldman AM. May 2026 (updated Oct 2026). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/peripheral-nervous-system-and-motor-unit-disorders/chronic-inflammatory-demyelinating-polyneuropathy-cidp" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Eftimov F, Lucke IM, Querol LA, Rajabally YA, Verhamme C. Diagnostic challenges in chronic inflammatory demyelinating polyradiculoneuropathy. Brain 2020;143(11):3214–3224. <a href="https://europepmc.org/article/PMC/PMC7719025" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck CIDP", "<span class='pass'>Read</span>", "Oct 2026"],
["Eftimov 2020", "<span class='pass'>Read</span>", "Diagnosis, mimics"],
["Lab panel, variants, rituximab, follow-up", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
