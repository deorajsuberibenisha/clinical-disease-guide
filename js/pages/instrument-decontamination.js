/* Decontamination and sterilisation of medical instruments — NEW (batch N-224, 22 Dec 2026). Related: surgical-site-infection, healthcare-waste-management, occupational-blood-exposure, prosthetic-joint-infection, mdr-gram-negative-infections, ugib-adult, prion-disease, hepatitis-adult, hiv-adult, medication-safety. Sources (search summaries): Spaulding classification (CDC Guideline for disinfection and sterilization in healthcare facilities — A rational approach; PMC7158362 table; California CDPH disinfection of medical instruments; Wisconsin DHS infection preventionist starter kit; Wyoming IDEU; AAMI ST79 summary; Wikipedia overview): critical devices require sterilization (surgical instruments, cardiac catheters, implants — steam, plasma, ethylene oxide), semicritical at least high-level disinfection (flexible endoscopes), noncritical cleaning plus disinfection (BP cuffs); steam preferred for heat- and moisture-resistant devices, low-temperature for heat-sensitive; meticulous cleaning must precede HLD or sterilization. Autoclave parameters, WHO/PAHO cycle, HLD agents, boiling, monitoring, prions recalled (not confirmed), marked. Calculator: spaulcalc. */
registerPage({
id: "instrument-decontamination",
title: "Decontamination and sterilisation of medical instruments",
subtitle: "Reprocessing of reusable medical devices follows the Spaulding classification, which sets the minimum outcome by infection risk: Critical items (enter sterile tissue or the vascular system: surgical instruments, implants, needles) need sterilisation; Semi-critical items (contact mucous membranes or non-intact skin: endoscopes, laryngoscope blades, vaginal specula, anaesthesia circuits) need at least high-level disinfection (HLD), and sterilisation where possible; Non-critical items (intact skin: BP cuffs, stethoscopes, bed rails) need cleaning plus low-level disinfection; The decontamination cycle (WHO/PAHO manual) runs in a dedicated central sterile services department (CSSD) with one-way dirty-to-clean flow: Point-of-use pre-cleaning, then transport in closed containers; Cleaning: manual or ultrasonic or washer-disinfector, with detergent or enzymatic agent. This is the most important step, because organic material blocks sterilant; Inspection, then packaging; Sterilisation: steam autoclave is preferred for heat-tolerant items, typically 121 °C for 15–30 minutes (gravity) or 134 °C for 3–18 minutes (pre-vacuum, the longer cycle for prion concern). Low-temperature methods for heat-sensitive items: hydrogen peroxide plasma, ethylene oxide; Storage, then use, with traceability; HLD: glutaraldehyde 2% (20 minutes or more; toxic), ortho-phthalaldehyde, peracetic acid, or boiling for 20 minutes as an HLD fallback in resource-limited settings (not sterilisation). Monitoring: physical (time, temperature, pressure printout), chemical indicators (tape, Bowie–Dick test for pre-vacuum), and biological indicators (Geobacillus stearothermophilus spores) weekly or per load for implants. Prions (CJD): single-use instruments or special protocols. Single-use devices must not be reprocessed. Failures cause outbreaks (endoscope-related CRE, HCV, mycobacteria).",
age: "Not applicable (health system)", specs: ["ph","surg"],
keywords: ["instrument decontamination","sterilisation","Spaulding classification","autoclave","high-level disinfection","CSSD","steam sterilisation 121 134","glutaraldehyde","endoscope reprocessing","biological indicator","Bowie-Dick test","reusable medical devices"],
related: ["surgical-site-infection","healthcare-waste-management","occupational-blood-exposure","prosthetic-joint-infection","mdr-gram-negative-infections","ugib-adult","prion-disease","hepatitis-adult","hiv-adult","medication-safety"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Spaulding: critical → sterilise, semi-critical → at least high-level disinfection, non-critical → clean and low-level disinfect; cleaning first, steam autoclave preferred, monitor every cycle.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Critical</h4><p>Sterilise.</p></div>
<div><h4>Semi-critical</h4><p>HLD.</p></div>
<div><h4>Non-critical</h4><p>Clean + LLD.</p></div>
<div><h4>First</h4><p>Clean.</p></div>
<div><h4>Steam</h4><p>121/134 °C.</p></div>
<div><h4>Check</h4><p>Indicators.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In district hospitals and BHUs with small autoclaves, keep a cycle log, use chemical indicator tape on every pack and biological indicators weekly; never reuse single-use devices ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Inadequate reprocessing transmits infections ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Biofilm and organic debris shield microbes; spores and prions most resistant.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cycle times vary by sterilizer and standard.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — system topic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cycle printouts, indicators.</li><li>Outbreak investigation if clusters.</li></ul>
` },

{ id: "staging", title: "Spaulding tool", html: `
<p>Select the item: the tool gives the required process.</p>
<div class="calc" data-calc="spaulcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Classify, clean, process.${r(1)}</li><li>Monitor and trace.</li><li>Train CSSD staff.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not applicable.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CJD suspects: quarantine instruments.</li><li>Endoscopy units: AER, drying cabinets.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Failed biological indicator", "Recall loads since last pass"],["Autoclave broken, urgent surgery", "Sterile disposables/other facility"],["Wet packs after cycle", "Treat as non-sterile"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HAI outbreaks, SSI.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Validation and maintenance schedules.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reusable device", [F.s("Classify (Spaulding)"), F.a, F.d("Enters sterile tissue?"), F.b([["Yes", F.e("Clean → sterilise")], ["No", F.e("Mucosa: HLD; skin: LLD")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping cleaning", "Sterilant fails", "Clean first"],["Overloading autoclave", "Steam can't penetrate", "Load properly"],["Reprocessing single-use items", "Infection, failure", "Don't"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Spaulding categories?", "Critical, semi-critical, non-critical.")}
${qa("Intern/MO", "Endoscope requirement?", "At least high-level disinfection.")}
${qa("Specialist", "Biological indicator organism?", "Geobacillus stearothermophilus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC. A rational approach to disinfection and sterilization (via search summary). <a href="https://cdc.gov/infection-control/hcp/disinfection-sterilization/rational-approach.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">California CDPH. Disinfection of medical instruments (via search summary). <a href="https://www.cdph.ca.gov/Programs/CHCQ/LCP/Pages/Disenfection-of-Medical-Instruments.aspx" target="_blank" rel="noopener">CDPH</a></li>
<li id="ref-3">Wisconsin DHS. Cleaning, disinfection and sterilization starter kit (via search summary). <a href="https://www.dhs.wisconsin.gov/hai/starter-kit-disinfection.htm" target="_blank" rel="noopener">WI DHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Spaulding tiers, steam preference, cleaning first", "<span class='warn'>Search summary</span>", "CDC"],["Cycle parameters, HLD agents, monitoring, prions", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "spaulcalc"]], "qc")}
` }
]
});
