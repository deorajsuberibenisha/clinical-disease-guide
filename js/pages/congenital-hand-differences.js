/* Congenital hand differences (polydactyly, syndactyly) — NEW (batch N-356, 22 Dec 2026). Related: newborn-examination, microdeletion-syndromes, trisomy-13-18, trigger-thumb-child, clubfoot-child, toe-deformities-child, chd-child, inherited-bone-marrow-failure, neonatal-brachial-plexus-palsy, devdelay-child. Sources (search summaries): PRS 2015 syndactyly review (PMC4404786 — timing to prevent progressive deformity; prefer 18–24 months); Wash U syndactyly FAQ (simple ≥ 12 months); 2025 retrospective polydactyly timing study (PMC12505949 — no consensus; before 3 years better outcomes); Curr Rev Musculoskelet Med 2020 preaxial polydactyly (PMC7340718 — careful classification/timing); NSQIP-P timing analysis (PMC11571587); BSSH common paediatric congenital hand conditions; NYU Langone. Neonatal nubbin ligation/excision, syndrome associations, amniotic band recalled, marked. Calculator: handdiffcalc. */
registerPage({
id: "congenital-hand-differences",
title: "Congenital hand differences (polydactyly, syndactyly)",
subtitle: "Extra digits (polydactyly: postaxial on the little-finger side, commonest and often familial; preaxial on the thumb side, which needs careful classification) and joined digits (syndactyly, simple or complex) (via search summary). Timing (via search summary): Syndactyly release usually at 12–24 months, earlier for border digits or complex forms to prevent deformity; Polydactyly surgery often before age 3 (no consensus); Recalled: Small pedunculated postaxial nubbins may be tied or excised in the neonatal period; leaving a neuroma is a risk; Look for syndromes: preaxial/thumb anomalies (Fanconi anaemia, Holt-Oram, VACTERL, TAR) and postaxial with dysmorphism (trisomy 13, Bardet-Biedl, Ellis-van Creveld); Amniotic band sequence;",
age: "Neonates and infants", specs: ["ortho","paeds","neo","surg"],
keywords: ["polydactyly","syndactyly","postaxial polydactyly","preaxial thumb duplication","congenital hand difference","syndactyly release","amniotic band","Holt-Oram","Fanconi anaemia thumb","VACTERL","radial ray","hand surgery timing"],
related: ["newborn-examination","microdeletion-syndromes","trisomy-13-18","trigger-thumb-child","clubfoot-child","toe-deformities-child","chd-child","inherited-bone-marrow-failure","neonatal-brachial-plexus-palsy","devdelay-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">At the newborn check, an extra little finger or joined fingers are usually isolated and often familial, but look at the whole baby — thumb-side (radial) differences can come with heart defects (Holt-Oram), blood disorders (Fanconi anaemia, TAR) or VACTERL anomalies, and extra digits with dysmorphism suggest a syndrome: small postaxial skin-tag digits can be removed early, while syndactyly release and reconstruction of thumb duplications are planned by a hand surgeon, usually between 1 and 3 years of age (earlier for border or complex syndactyly).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Postaxial extra digit.</p></div>
<div><h4>Look</h4><p>Whole baby.</p></div>
<div><h4>Radial</h4><p>Heart, blood.</p></div>
<div><h4>Syndactyly</h4><p>Release 1–2 y.</p></div>
<div><h4>Thumb dup</h4><p>Hand surgeon.</p></div>
<div><h4>Family</h4><p>Often inherited.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, traditional thread-tying of extra digits is common; it is acceptable only for narrow-stalked postaxial nubbins — broad-based or thumb duplications need surgical review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Among the commonest congenital anomalies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disordered limb bud patterning (SHH pathway) or failed apoptosis between digits.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgical timing.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Extra digit (nubbin to fully formed), webbing, nail fusion, bone fusion (complex).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Amniotic band sequence, symbrachydactyly, cleft hand.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray before surgery; echo/FBC/renal ultrasound if radial or syndromic.</li></ul>
` },

{ id: "staging", title: "Hand difference tool", html: `
<p>Enter findings: the tool suggests next steps.</p>
<div class="calc" data-calc="handdiffcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Screen associations; plan surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}) after procedures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Familial postaxial type B: isolated, reassure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Absent/hypoplastic thumb", "FBC, echo, renal US; genetics"],["Constriction rings", "Amniotic band — urgent if distal swelling"],["Multiple anomalies", "Genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neuroma, web creep, angulation, nail deformity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Through growth after surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hand difference at birth", [F.s("Type; other anomalies?"), F.a, F.d("Radial/syndromic features?"), F.b([["Yes", F.e("Echo, FBC, renal US, genetics")], ["No", F.e("Hand surgeon; plan timing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Tying broad-based digit", "Deformity/neuroma", "Refer"],["Missing radial associations", "Missed heart/blood disease", "Screen"],["Late syndactyly release", "Progressive deviation", "Timely referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest polydactyly?", "Postaxial.")}
${qa("Intern/MO", "Radial anomaly + heart?", "Holt-Oram.")}
${qa("Specialist", "Syndactyly timing?", "12–24 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Syndactyly review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4404786/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Preaxial polydactyly review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7340718/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">BSSH congenital hand conditions (via search summary). <a href="https://www.bssh.ac.uk/_userfiles/pages/files/professionals/Resources/Common_Pediatric_Congenital_Conditions_of_the_Hand_35.pdf" target="_blank" rel="noopener">BSSH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Timing", "<span class='warn'>Search summary</span>", "Reviews"],["Associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "handdiffcalc"]], "qc")}
` }
]
});
