/* BCG vaccine complications — NEW (batch N-284, 22 Dec 2026). Related: tb-child, aefi, immunisation-schedule, primary-immunodeficiency, hiv-child, tb-lymphadenitis, lymphnode-adult, neck-cysts-child, bonejoint-child, catch-up-immunisation. Sources (search summaries): WHO TB Knowledge Sharing Platform 3.2.1.4 Adverse reactions (disseminated BCG &gt; 70% case fatality in infants living with HIV; systemic events need specialist care; treatment usually isoniazid, rifampicin, ethambutol ± fluoroquinolone; early ART reduces BCG IRIS adenitis); Cochrane review Treating BCG-induced disease in children (CD008300: needle aspiration may reduce persistent disease RR 0.13, low-quality; only 5 studies; no RCTs in HIV-infected infants); reviews PMC3216207, PMC6372430 (non-suppurative majority regress; aspiration for suppurative, excision for sinus/failed aspiration). Normal reaction timeline, local care, pyrazinamide resistance and contraindications recalled, marked. Calculator: bcgcalc. */
registerPage({
id: "bcg-complications",
title: "BCG vaccine complications",
subtitle: "BCG (bacille Calmette–Guérin) is given at birth in TB-endemic countries. The normal reaction is a papule at 2–6 weeks that may ulcerate and discharge, then heals over about 3 months to leave a scar. Complications (WHO TB knowledge platform and reviews): Local: large ulcer (over 1 cm) or abscess at the site (often from too deep or too large a dose; injection error), keloid; Regional BCG lymphadenitis (left axillary, supraclavicular or cervical nodes), usually within 2–6 months. Non-suppurative (firm nodes): the majority, regressing spontaneously over weeks to months. Suppurative (fluctuant, may form a sinus); Distant or disseminated BCG disease (\"BCG-osis\"): osteitis or osteomyelitis (months to years later), or systemic infection in immunodeficient infants: HIV, severe combined immunodeficiency (SCID), chronic granulomatous disease, IFN-γ/IL-12 pathway defects. In infants living with HIV, disseminated BCG has a case fatality rate of over 70%; BCG immune reconstitution inflammatory syndrome (IRIS) in HIV-infected infants starting ART: regional adenitis; Management: Normal reaction or small ulcer: keep clean and dry, no dressing needed; do not apply ointments; Non-suppurative lymphadenitis: observation and reassurance; antibiotics and anti-TB drugs do not speed resolution; Suppurative lymphadenitis: needle aspiration (may need repeating; one aspiration is usually adequate). It may reduce persistent disease (Cochrane: low-quality evidence). Surgical excision for draining sinus or failed aspiration (multiloculated). Avoid incision and drainage (chronic sinus); Disseminated or distant disease: urgent specialist referral; investigate immunodeficiency (HIV test, immunology); treat with isoniazid, rifampicin and ethambutol with or without a fluoroquinolone. BCG (M. bovis) is intrinsically resistant to pyrazinamide; Prevention: correct intradermal technique and dose; do not give BCG to infants known to have HIV infection or severe immunodeficiency (follow national HIV-exposure policy); early ART reduces BCG IRIS; Report as an AEFI;",
age: "Infants and young children", specs: ["paeds","id"],
keywords: ["BCG complications","BCG lymphadenitis","suppurative BCG adenitis needle aspiration","BCG abscess ulcer","disseminated BCG BCG-osis","BCG osteitis","BCG immune reconstitution HIV infants","BCG and SCID chronic granulomatous disease","Mycobacterium bovis pyrazinamide resistant","normal BCG scar reaction","BCG injection technique error","Cochrane BCG-induced disease treatment"],
related: ["tb-child","aefi","immunisation-schedule","primary-immunodeficiency","hiv-child","tb-lymphadenitis","lymphnode-adult","neck-cysts-child","bonejoint-child","catch-up-immunisation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A BCG papule that ulcerates and scars is normal; non-suppurative axillary/cervical lymphadenitis usually resolves without treatment; fluctuant (suppurative) nodes need needle aspiration (excision for sinus or failure, not incision); disseminated BCG or osteitis signals immunodeficiency (HIV, SCID, CGD) — refer urgently and treat with isoniazid, rifampicin and ethambutol (M. bovis resists pyrazinamide); report as an AEFI.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Normal</h4><p>Papule → scar.</p></div>
<div><h4>Firm node</h4><p>Observe.</p></div>
<div><h4>Fluctuant</h4><p>Aspirate.</p></div>
<div><h4>Don't</h4><p>Incise.</p></div>
<div><h4>Disseminated</h4><p>Immunodeficiency.</p></div>
<div><h4>Treat</h4><p>HRE, no Z.</p></div>
</div>
${box("bt", "Bhutan note", `<p>BCG is given at birth across Bhutan — reassure parents about the normal ulcer and scar, observe firm axillary nodes, refer fluctuant nodes for aspiration at district hospitals, and refer any infant with disseminated disease to JDWNRH paediatrics for immunodeficiency and HIV work-up ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly benign, rarely life-threatening ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Live attenuated M. bovis; local replication; dissemination when cellular immunity defective.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of antibiotics in lymphadenitis (not helpful).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ulcer, abscess, axillary node, osteitis, systemic illness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TB lymphadenitis, NTM adenitis, bacterial adenitis, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Aspirate for AFB/culture if unclear; HIV test; immunology for disseminated disease; imaging for osteitis.</li></ul>
` },

{ id: "staging", title: "BCG complication tool", html: `
<p>Tick findings: the tool suggests management.</p>
<div class="calc" data-calc="bcgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observation, aspiration, or anti-TB therapy.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("ethambutol")}; ${dr("levofloxacin")} (selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV-exposed infants: follow national BCG policy; ART early.</li><li>SCID/CGD: specialist immunology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["4-month-old, firm 2 cm axillary node", "Observe — non-suppurative"],["Fluctuant node with thin skin", "Needle aspiration"],["Infant with fever, hepatosplenomegaly after BCG", "Disseminated BCG — urgent HIV/immunology, HRE"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic sinus, scarring, disseminated disease, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until resolution; immunology if disseminated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Problem after BCG", [F.s("Local, regional or systemic?"), F.a, F.d("Systemic/distant?"), F.b([["Yes", F.e("Urgent referral, HIV/immunology, HRE ± FQ")], ["No", F.e("Observe; aspirate if fluctuant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Incising suppurative node", "Chronic sinus", "Aspirate"],["Antibiotics for firm node", "No benefit", "Observe"],["Missing immunodeficiency", "Death", "Investigate disseminated cases"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal BCG reaction?", "Papule, ulcer, scar over ~3 months.")}
${qa("Intern/MO", "Suppurative node management?", "Needle aspiration.")}
${qa("Specialist", "Drug M. bovis resists?", "Pyrazinamide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO TB Knowledge Sharing Platform. BCG adverse reactions (via search summary). <a href="https://tbksp.who.int/en/node/2053" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">Cochrane. Treating BCG-induced disease in children (via search summary). <a href="https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD008300.pub2" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-3">BCG lymphadenitis review (PMC3216207) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3216207" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Lymphadenitis management, disseminated BCG", "<span class='warn'>Search summary</span>", "WHO, Cochrane"],["Normal reaction, contraindications, PZA resistance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bcgcalc"]], "qc")}
` }
]
});
