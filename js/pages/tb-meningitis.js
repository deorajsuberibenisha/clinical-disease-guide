/* Tuberculous meningitis (TBM) — NEW (batch N-230, 22 Dec 2026). Related: tb-adult, tb-child, meningitis-adult, meningitis-child, lumbar-puncture, hydrocephalus-child, hyponatraemia-adult, hiv-tb-coinfection, cryptococcosis, iris-hiv-tb. Sources (search summaries): WHO consolidated TB guidelines Module 4 (2022 DS-TB, carried into 2025; tbksp.who.int node 2965; BIGG recommendations; NCBI NBK613096): strong recommendation — adjuvant dexamethasone or prednisolone tapered over 6–8 weeks for TBM regardless of severity; oral if IV unavailable; RCTs show lower mortality/disability/relapse, greater benefit with higher stage; origin 2017 update. WHO 2022 children/adolescents (tbksp nodes 1773, 1774, 2141, 2146; OFID ofac108; PMC9167638): 6HRZEto conditional alternative to 12-month regimen without suspected DR-TB, very low certainty; ethionamide better CNS penetration, higher H/R doses; not for children with HIV; ethionamide adverse effects; evidence mainly one South African centre. ICMR adult TBM STW (RHZ continuation ≥ 10 months). TBM International Research Consortium guideline (Oxford ORA). WHO HIV–TB: ART delayed ≥ 4 weeks, within 8 weeks, for TBM (tbksp node 2820). MRC grading, CSF features, imaging, ICP and sodium management, aspirin recalled, marked. Calculator: tbmcalc. */
registerPage({
id: "tb-meningitis",
title: "Tuberculous meningitis (TBM)",
subtitle: "Tuberculous meningitis is the most severe form of TB: untreated it is almost always fatal, and up to half of survivors have neurological disability. Delay in treatment is the strongest predictor of death. Presentation is subacute (1–4 weeks): fever, headache, vomiting, behaviour change, then neck stiffness, cranial nerve palsies (VI most often), hemiparesis (vasculitic infarcts in the basal ganglia), seizures, falling consciousness, and hydrocephalus. Severity (modified MRC/BMRC grade): I = GCS 15 without focal deficit; II = GCS 11–14, or GCS 15 with focal deficit; III = GCS 10 or below. CSF: raised opening pressure, lymphocytic pleocytosis (often 50–500 cells), protein high (1–5 g/L), glucose low (CSF:plasma ratio under 0.5), often clear or slightly yellow. Send a large volume (≥ 6 mL) for Xpert MTB/RIF Ultra (the WHO recommended initial test), AFB smear and culture. Imaging: CT or MRI shows basal meningeal enhancement, hydrocephalus, infarcts and tuberculomas. A chest X-ray shows TB in about half. Test for HIV. Treatment: start empirically when TBM is suspected — do not wait for confirmation. Adults: 2HRZE + 10HR (12 months total; many guidelines, e.g. ICMR, continue RHE for at least 10 months); Children and adolescents without HIV or suspected resistance: WHO 2022 conditionally allows a short intensive regimen (6HRZEto: high-dose H and R, Z, ethionamide) as an alternative to 12 months; Adjunctive corticosteroids for all severities (WHO strong recommendation): dexamethasone (0.4 mg/kg/day IV for adults, tapered over 6–8 weeks) or prednisolone; Manage raised ICP and hydrocephalus (VP shunt or ETV for obstructive), hyponatraemia (SIADH or cerebral salt wasting), and seizures; Aspirin may reduce infarcts (trials ongoing); HIV: delay ART until at least 4 weeks after starting TB treatment, and start within 8 weeks; Watch for paradoxical reactions (enlarging tuberculomas) and drug-induced liver injury;",
age: "All ages", specs: ["id","neuro","paeds"],
keywords: ["tuberculous meningitis","TB meningitis","TBM","MRC grade TBM","CSF lymphocytic low glucose","Xpert Ultra CSF","dexamethasone TB meningitis","6HRZEto","12 month TB meningitis","hydrocephalus TB","tuberculoma","ART timing TB meningitis"],
related: ["tb-adult","tb-child","meningitis-adult","meningitis-child","lumbar-puncture","hydrocephalus-child","hyponatraemia-adult","hiv-tb-coinfection","cryptococcosis","iris-hiv-tb"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect in subacute meningitis with lymphocytic CSF and low glucose; send large-volume CSF for Xpert Ultra; start anti-TB treatment empirically plus steroids for every grade (WHO strong); 12 months in adults (6HRZEto option in HIV-negative children); delay ART 4–8 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>CSF</h4><p>Lymphs, ↓glucose, ↑protein.</p></div>
<div><h4>Test</h4><p>Xpert Ultra.</p></div>
<div><h4>Treat</h4><p>Empirical, now.</p></div>
<div><h4>Steroid</h4><p>All grades, 6–8 wk.</p></div>
<div><h4>Duration</h4><p>12 months.</p></div>
<div><h4>ART</h4><p>Delay 4–8 wk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>TBM is seen in Bhutanese children and adults; Xpert testing is available through the National TB Control Programme — start treatment and dexamethasone at once on clinical suspicion and refer for neuroimaging and neurosurgical review of hydrocephalus at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Outcome depends on grade at treatment start ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rich foci rupture into subarachnoid space → basal exudate, vasculitis, hydrocephalus.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration (9–12 months), short intensive regimen, high-dose rifampicin in adults.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Subacute fever, headache, cranial nerve palsy, confusion, hemiparesis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cryptococcal, partially treated bacterial, viral, neurobrucellosis, carcinomatous meningitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CSF: cells, protein, glucose ratio, Xpert Ultra, culture, cryptococcal antigen.</li><li>CT/MRI with contrast; chest X-ray; HIV; sodium.</li></ul>
` },

{ id: "staging", title: "TBM tool", html: `
<p>Enter GCS and weight: the tool grades severity and gives steroid and regimen plan.</p>
<div class="calc" data-calc="tbmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Empirical HRZE + steroids.${r(1)}</li><li>Children: 12-month or 6HRZEto.${r(2)}</li><li>ICP, hydrocephalus, sodium.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("ethionamide")}; ${dr("dexamethasone")}; ${dr("prednisolone")}; ${dr("pyridoxine")}; ${dr("aspirin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: higher mortality, check CrAg, ART at 4–8 weeks.</li><li>Children: BCG does not exclude; contact tracing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CSF suggestive, Xpert negative", "Treat empirically; negative does not exclude"],["Deteriorating on treatment", "Imaging: hydrocephalus, tuberculoma, infarct; check adherence/resistance"],["Rifampicin resistance on Xpert", "DR-TB regimen with CNS-penetrating drugs, specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hydrocephalus, stroke, SIADH, blindness, deafness, cognitive impairment, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurodevelopmental and rehabilitation follow-up.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Subacute meningitis", [F.s("LP (after CT if focal signs): CSF profile"), F.a, F.d("Lymphocytic, low glucose?"), F.b([["Yes", F.e("Start HRZE + steroids now")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for culture", "Death/disability", "Empirical treatment"],["Small CSF volume", "Low Xpert yield", "≥ 6 mL"],["Early ART in TBM", "More severe adverse events", "Delay 4–8 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cranial nerve palsy?", "VI.")}
${qa("Intern/MO", "Steroids for which grades?", "All grades.")}
${qa("Specialist", "Short intensive regimen for children?", "6HRZEto (high-dose H/R, ethionamide) if HIV-negative, no DR suspicion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. TB guidelines Module 4: corticosteroids in TB meningitis (via search summary). <a href="https://tbksp.who.int/en/node/2965" target="_blank" rel="noopener">WHO TBKSP</a></li>
<li id="ref-2">WHO. Treatment regimens for TB meningitis in children and adolescents (via search summary). <a href="https://tbksp.who.int/en/node/1773" target="_blank" rel="noopener">WHO TBKSP</a></li>
<li id="ref-3">WHO. HIV treatment for people with TB (ART timing) (via search summary). <a href="https://tbksp.who.int/en/node/2820" target="_blank" rel="noopener">WHO TBKSP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroids, child regimen, ART timing", "<span class='warn'>Search summary</span>", "WHO"],["MRC grade, CSF, imaging, ICP", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tbmcalc"]], "qc")}
` }
]
});
