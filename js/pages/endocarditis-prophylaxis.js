/* Infective endocarditis prophylaxis — NEW (batch N-222, 22 Dec 2026). Related: endocarditis-adult, rhd-adult, rhd-child, valvular-heart-disease, achd-adult, dental-caries, systemic-disease-mouth, oral-health, penicillin-allergy, amr-stewardship. Sources (search summaries): Thornhill et al. 2024 review of endocarditis prophylaxis guidelines (PMC10933542; White Rose eprint; Br Dent J s41415-024-7344-5); NICE CG64 2024 exceptional surveillance; ADA antibiotic prophylaxis prior to dental procedures; SDCEP overview of ESC and AHA guidelines; SCIRP European recommendations for oral surgery: ESC 2023 Class I prophylaxis for high-risk patients undergoing dental extractions, oral surgery (implant, periodontal) and gingival/periapical manipulation (scaling, root canal); AHA 2021 scientific statement reaffirmed 2007 recommendations, high-risk categories only, clindamycin removed as alternative; NICE softened wording since 2016, consulting on update; evidence low certainty. High-risk list, amoxicillin 2 g / 50 mg/kg, alternatives, RHD context recalled, marked. Calculator: iepcalc. */
registerPage({
id: "endocarditis-prophylaxis",
title: "Infective endocarditis prophylaxis",
subtitle: "Antibiotic prophylaxis against infective endocarditis is now restricted to patients at highest risk of adverse outcomes who are undergoing high-risk dental procedures. Highest-risk patients (AHA 2021, ESC 2023): Prosthetic valves, including transcatheter valves and repairs with prosthetic material; Previous infective endocarditis; Unrepaired cyanotic congenital heart disease, and repaired CHD with prosthetic material for 6 months or with residual defects; Cardiac transplant with valvulopathy (AHA); ESC 2023 also includes ventricular assist devices and considers TAVI and other high-risk states; Procedures: those involving manipulation of the gingiva or periapical region, or perforation of the oral mucosa (extractions, scaling, root canal, implant and periodontal surgery). ESC 2023 upgraded prophylaxis in these to Class I. Not routinely for GI, GU, respiratory or dermatological procedures (unless an infected site), and not for routine anaesthetic injections in non-infected tissue, radiographs, orthodontic adjustments or shedding of deciduous teeth. Regimen, 30–60 minutes before the procedure: amoxicillin 2 g orally (children 50 mg/kg); if unable to take orally, ampicillin or cefazolin IV. In penicillin allergy: azithromycin or clarithromycin 500 mg, or doxycycline 100 mg (children per weight). Clindamycin was dropped by AHA 2021 because of C. difficile risk. NICE (UK) does not recommend routine prophylaxis, and the evidence is low-certainty. Rheumatic heart disease is common in South Asia: prophylaxis is advised for RHD with prosthetic valves or previous IE, and secondary prophylaxis of rheumatic fever (benzathine penicillin) is separate. The most important prevention is good oral hygiene and regular dental review for all at-risk patients, plus avoiding tattoos and piercings and maintaining aseptic technique with lines.",
age: "All ages", specs: ["cardio","id","medicine"],
keywords: ["endocarditis prophylaxis","antibiotic prophylaxis dental","infective endocarditis prevention","prosthetic valve dental","amoxicillin 2 g prophylaxis","AHA 2021 endocarditis","ESC 2023 endocarditis","rheumatic heart disease dental","high-risk cardiac conditions","oral hygiene endocarditis","penicillin allergy prophylaxis","congenital heart disease prophylaxis"],
related: ["endocarditis-adult","rhd-adult","rhd-child","valvular-heart-disease","achd-adult","dental-caries","systemic-disease-mouth","oral-health","penicillin-allergy","amr-stewardship"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Prophylaxis only for highest-risk patients (prosthetic valve, previous IE, certain CHD) undergoing gingival/periapical dental procedures — ESC 2023 Class I; AHA 2021 unchanged, clindamycin removed; NICE does not advise routine use.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Prosthetic valve, prior IE.</p></div>
<div><h4>When</h4><p>Gingival/periapical work.</p></div>
<div><h4>Drug</h4><p>Amoxicillin 2 g.</p></div>
<div><h4>Allergy</h4><p>Azithromycin/doxycycline.</p></div>
<div><h4>Not</h4><p>GI/GU routine.</p></div>
<div><h4>Always</h4><p>Oral hygiene.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rheumatic heart disease and valve replacements are relatively common in Bhutan — ensure patients with prosthetic valves carry a card for dental prophylaxis, and link dental services with cardiology follow-up ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Guidelines narrowed prophylaxis over two decades ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Transient bacteraemia (viridans streptococci) seeds damaged endocardium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ESC/AHA recommend; NICE does not routinely.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — prevention.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cardiac history, echo report, prosthesis details.</li><li>Allergy history.</li></ul>
` },

{ id: "staging", title: "IE prophylaxis tool", html: `
<p>Tick condition and procedure: the tool advises.</p>
<div class="calc" data-calc="iepcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Identify high-risk patients.${r(1)}</li><li>Single pre-procedure dose.</li><li>Oral hygiene programme.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amoxicillin")}; ${dr("ampicillin")}; ${dr("cefazolin")}; ${dr("azithromycin")}; ${dr("doxycycline")}; ${dr("cefalexin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: weight-based dosing.</li><li>Pregnancy: amoxicillin safe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mechanical valve, tooth extraction", "Amoxicillin 2 g; INR check"],["Mitral valve prolapse, scaling", "No prophylaxis"],["Penicillin anaphylaxis, prosthetic valve", "Azithromycin 500 mg"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Antibiotic adverse reactions, resistance, C. difficile.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Dental review 6–12-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dental procedure planned", [F.s("Cardiac condition?"), F.a, F.d("Highest risk + gingival/periapical procedure?"), F.b([["Yes", F.e("Single-dose prophylaxis")], ["No", F.e("No prophylaxis; oral hygiene")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prophylaxis for all murmurs", "Unnecessary antibiotics", "High-risk only"],["Clindamycin in allergy", "C. difficile", "Azithromycin/doxycycline"],["Neglecting oral health", "Daily bacteraemia", "Dental care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Standard drug?", "Amoxicillin 2 g orally.")}
${qa("Intern/MO", "Timing?", "30–60 minutes before procedure.")}
${qa("Specialist", "Why clindamycin removed?", "C. difficile and adverse effects.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Thornhill MH, et al. Endocarditis prophylaxis guideline review (2024) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10933542" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ADA. Antibiotic prophylaxis prior to dental procedures (via search summary). <a href="https://www.ada.org/resources/ada-library/oral-health-topics/antibiotic-prophylaxis/" target="_blank" rel="noopener">ADA</a></li>
<li id="ref-3">SDCEP. ESC and AHA guidelines overview (via search summary). <a href="https://www.antibioticprophylaxis.sdcep.org.uk/implementation-advice/overview-of-other-guidelines/esc-and-aha-guidelines/" target="_blank" rel="noopener">SDCEP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ESC Class I, procedures, AHA unchanged, clindamycin, NICE", "<span class='warn'>Search summary</span>", "Reviews/ADA/SDCEP"],["High-risk list detail, doses, alternatives", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "iepcalc"]], "qc")}
` }
]
});
