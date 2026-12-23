/* Umbilical cord abnormalities — NEW (batch N-279, 22 Dec 2026). Related: vasa-praevia, fetal-growth-restriction, stillbirth, prenatal-screening, trisomy-13-18, intrapartum-emergencies, multiple-pregnancy, reduced-fetal-movements, chd-child, antenatal-hydronephrosis. Sources: no search run for this topic this batch — content recalled from SMFM/ISUOG guidance on isolated single umbilical artery, RCOG Green-top 27b (velamentous insertion and vasa praevia), Hammad IA, et al. Umbilical cord abnormalities and stillbirth (Obstet Gynecol 2020), WHO recommendation on delayed cord clamping (2014), marked. Calculator: cordcalc. */
registerPage({
id: "umbilical-cord-abnormalities",
title: "Umbilical cord abnormalities",
subtitle: "The umbilical cord normally contains two arteries and one vein in Wharton's jelly and is about 50–60 cm long at term. Abnormalities are found on prenatal ultrasound or at delivery and can affect fetal growth and intrapartum safety. Main types (recalled): Single umbilical artery (SUA): about 0.5–1% of pregnancies. Isolated SUA is usually benign but is associated with slightly higher risks of fetal growth restriction and renal anomalies. With other anomalies it raises aneuploidy risk (especially trisomy 18) and cardiac, renal and gastrointestinal anomalies. Management: detailed anomaly scan and fetal echocardiography as indicated; offer diagnostic testing if other anomalies; consider third-trimester growth scans; neonatal renal ultrasound only if indicated; Abnormal cord insertion: velamentous insertion (into the membranes; about 1%, more in twins and IVF; risks of vasa praevia, growth restriction, vessel rupture) and marginal insertion (at the placental edge). Velamentous insertion requires assessment for vasa praevia; Cord length: short cord (under 35 cm; reduced fetal movement, abruption, cord rupture) and long cord (over 80 cm; entanglement, knots, prolapse); Nuchal cord (around the neck): about 20–30% at delivery, usually harmless. Do not clamp and cut before birth of the shoulders routinely; use the somersault manoeuvre; True knot (about 1%): associated with stillbirth; usually found at birth; Hyper- or hypocoiling, cord cysts (persistent cysts associated with aneuploidy and omphalocele), cord haematoma, umbilical vein varix; Cord prolapse: an obstetric emergency (see intrapartum emergencies); Delayed cord clamping (at least 1 minute in term and preterm infants not needing resuscitation, WHO) is recommended regardless of these findings unless there is a specific contraindication.",
age: "Pregnant women and newborns", specs: ["obg","neo"],
keywords: ["umbilical cord abnormalities","single umbilical artery","two vessel cord","velamentous cord insertion","marginal cord insertion","nuchal cord somersault manoeuvre","true knot umbilical cord","short umbilical cord","long umbilical cord","umbilical cord cyst","hypercoiled cord","delayed cord clamping"],
related: ["vasa-praevia","fetal-growth-restriction","stillbirth","prenatal-screening","trisomy-13-18","intrapartum-emergencies","multiple-pregnancy","reduced-fetal-movements","chd-child","antenatal-hydronephrosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Check cord vessels and insertion at the anomaly scan: isolated single umbilical artery is usually benign (consider growth scans), but with other anomalies offer fetal echo and diagnostic testing; velamentous insertion requires vasa praevia assessment; nuchal cords are common and usually harmless (somersault, avoid routine cutting); true knots and abnormal cord length are linked to stillbirth; delay cord clamping ≥ 1 minute when the baby is well.${r(1,2,3)}</p>
<div class="glance">
<div><h4>SUA</h4><p>0.5–1%.</p></div>
<div><h4>Isolated</h4><p>Growth scans.</p></div>
<div><h4>+ anomaly</h4><p>Echo, karyotype.</p></div>
<div><h4>Velamentous</h4><p>Check vasa.</p></div>
<div><h4>Nuchal</h4><p>Somersault.</p></div>
<div><h4>Clamp</h4><p>≥ 1 min.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sonographers in Bhutan should record cord vessel number and placental cord insertion at the anomaly scan; refer SUA with other anomalies and velamentous insertion to JDWNRH fetal medicine/obstetrics; practise delayed cord clamping at all births ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly incidental, occasionally significant ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Agenesis/atrophy of an artery; abnormal placentation/trophotropism; fetal activity affects length and knots.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Growth scans for isolated SUA.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ultrasound findings; at birth.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>N/A.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Colour Doppler around fetal bladder (SUA), detailed anomaly scan, fetal echo.</li></ul>
` },

{ id: "staging", title: "Cord abnormality helper", html: `
<p>Tick findings: the tool suggests surveillance.</p>
<div class="calc" data-calc="cordcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Targeted surveillance; delivery planning.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Twins/IVF: more velamentous insertion.</li><li>Monoamniotic twins: cord entanglement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Isolated SUA at 20 weeks", "Reassure, consider growth scans"],["SUA + VSD", "Fetal echo, offer diagnostic testing"],["Velamentous insertion near os", "TVS Doppler for vasa praevia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>FGR, stillbirth, vasa praevia, intrapartum hypoxia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Growth scans as indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cord finding on scan", [F.s("Other anomalies?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Fetal echo, diagnostic testing")], ["No", F.e("Targeted surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking insertion", "Missed vasa praevia", "Record at anomaly scan"],["Cutting nuchal cord routinely", "Hypovolaemia", "Somersault"],["Early clamping", "Lost iron stores", "Delay ≥ 1 min"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal cord vessels?", "Two arteries, one vein.")}
${qa("Intern/MO", "Velamentous insertion risk?", "Vasa praevia.")}
${qa("Specialist", "Aneuploidy linked to SUA?", "Trisomy 18.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hammad IA, et al. Umbilical cord abnormalities and stillbirth (Obstet Gynecol 2020) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/32028507/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">RCOG Green-top 27b. Vasa praevia (velamentous insertion) (recalled). <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-3">WHO. Delayed umbilical cord clamping recommendation (2014) (recalled). <a href="https://www.who.int/publications/i/item/9789241508209" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, frequencies, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cordcalc"]], "qc")}
` }
]
});
