/* MRI safety: implants, devices and screening — NEW (batch N-248, 22 Dec 2026). Related: imaging-radiation-safety, contrast-reactions, contrast-associated-aki, pacemaker-devices, ckd-adult, eye-injury, ct-head-interpretation, informed-consent, procedural-sedation, anxiety-adult. Sources (search summaries): ACR Manual on MR Safety (2024; changes note: Zone III description expanded, effective February 2026); MR Conditional definition — no known hazards in a specified MR environment with specified conditions; no pacemakers/ICDs declared MR Safe by FDA; conditions vary by manufacturer and model; patients with older MR non-conditional devices can usually undergo MRI safely with proper precautions (RCR/BHRS device MRI guidelines 2022; University of Wisconsin memo). Zone definitions, screening items, gadolinium/NSF groups, pregnancy recalled, marked. Calculator: mrisafecalc. */
registerPage({
id: "mri-safety",
title: "MRI safety: implants, devices and screening",
subtitle: "MRI uses a powerful static magnetic field (always on), gradient and radiofrequency fields. Hazards: projectile ferromagnetic objects, device malfunction or heating, burns, acoustic noise, gadolinium contrast reactions or NSF, claustrophobia. Labelling (ASTM): MR Safe: no hazard; MR Conditional: safe only under specified conditions (field strength, SAR, gradient, position). Check the exact device model and its conditions; MR Unsafe: do not scan (ferromagnetic aneurysm clips of older types, some cochlear implants, metallic foreign bodies in the orbit); Zones (ACR): Zone I public; II screening; III controlled (only screened people; ACR expanded its definition); IV the magnet room. Screening: a questionnaire for every patient and staff member. Ask about: Pacemaker or ICD, neurostimulator, cochlear implant, programmable shunt, insulin pump or CGM (remove); Aneurysm clips, heart valves (most are conditional or safe), stents (most conditional), orthopaedic implants (usually safe; heating); Metal fragments: welders and metalworkers need an orbital X-ray if eye injury is possible; Bullets or shrapnel; Tattoos (rare burns), medication patches with metal backing (remove); Pregnancy, renal function (gadolinium), claustrophobia; Cardiac devices: no pacemaker or ICD is \"MR Safe\". MR-conditional systems (generator plus leads) can be scanned under a protocol: cardiology reprogramming, monitoring, resuscitation available. Older non-conditional devices can often be scanned safely with precautions in experienced centres (RCR/BHRS 2022, ACR). Abandoned or fractured leads need specialist assessment. Gadolinium: avoid group I agents in eGFR under 30 (NSF risk; use group II macrocyclic agents if essential). Avoid in pregnancy unless essential. Breastfeeding can continue. Pregnancy: MRI without gadolinium is acceptable in any trimester when clinically indicated. Emergencies in Zone IV: remove the patient from the room for resuscitation; never bring a ferromagnetic crash trolley in.",
age: "All ages", specs: ["medicine","surg","emerg"],
keywords: ["MRI safety","MR conditional","MR unsafe","MRI pacemaker ICD","MRI screening questionnaire","ACR MR safety zones","orbital X-ray metal worker MRI","aneurysm clip MRI","cochlear implant MRI","gadolinium eGFR 30 NSF","MRI in pregnancy","projectile ferromagnetic"],
related: ["imaging-radiation-safety","contrast-reactions","contrast-associated-aki","ckd-adult","eye-injury","ct-head-interpretation","informed-consent","procedural-sedation","anxiety-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Screen everyone; the magnet is always on; MR Conditional devices only under their exact conditions; no pacemaker is "MR Safe" — conditional systems via protocol, older devices in experienced centres; orbital X-ray for metal workers with possible eye fragments; avoid group I gadolinium if eGFR &lt; 30; MRI without contrast is fine in pregnancy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Everyone.</p></div>
<div><h4>Conditional</h4><p>Exact conditions.</p></div>
<div><h4>Pacemaker</h4><p>Protocol.</p></div>
<div><h4>Metal worker</h4><p>Orbit X-ray.</p></div>
<div><h4>eGFR &lt; 30</h4><p>Gadolinium caution.</p></div>
<div><h4>Arrest</h4><p>Remove from room.</p></div>
</div>
${box("bt", "Bhutan note", `<p>MRI is available at JDWNRH — fill the screening form fully before referral (device cards, implant details); patients with pacemakers usually need device information from the implanting centre abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable harms with systematic screening ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Magnetic attraction, torque, RF heating, induced currents.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Scanning non-conditional cardiac devices.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Implants, occupation, pregnancy, kidney function, anxiety.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CT or ultrasound when MRI unsafe.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Device identification, orbital X-ray, eGFR.</li></ul>
` },

{ id: "staging", title: "MRI safety tool", html: `
<p>Tick items: the tool flags risks and actions.</p>
<div class="calc" data-calc="mrisafecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Screen, plan, protocol.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sedation for claustrophobia per policy (${dr("midazolam")}); contrast reaction treatment (${dr("adrenaline_im")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: sedation/anaesthesia.</li><li>Pregnancy: avoid gadolinium.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Welder, previous eye injury", "Orbital X-ray first"],["Pacemaker, MRI spine needed", "Check conditional status; cardiology protocol"],["Arrest in scanner room", "Move patient out, then resuscitate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Projectile injury, device failure, burns, NSF.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Device check after scan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("MRI request", [F.s("Screening form"), F.a, F.d("Implant/device/metal?"), F.b([["Yes", F.e("Identify model: safe/conditional/unsafe")], ["No", F.e("Proceed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping screening in emergencies", "Injury", "Always screen"],["Assuming all pacemakers excluded", "Missed diagnosis", "Conditional protocol"],["Gadolinium in eGFR &lt; 30 without need", "NSF", "Group II only if essential"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MR Conditional?", "Safe under specified conditions.")}
${qa("Intern/MO", "Metal worker?", "Orbital X-ray.")}
${qa("Specialist", "Any pacemaker MR Safe?", "No — conditional at best.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACR Manual on MR Safety (via search summary). <a href="https://edge.sitecorecloud.io/americancoldf5f-acrorgf92a-productioncb02-3650/media/ACR/Files/Clinical/Radiology-Safety/Manual-on-MR-Safety.pdf" target="_blank" rel="noopener">ACR</a></li>
<li id="ref-2">RCR/BHRS. Guidance on MRI in patients with cardiac devices (2022) (via search summary). <a href="https://discovery.ucl.ac.uk/10159083/1/Device_MRI_Guidelines_Final%20for%20RCR%20Feb%202022.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-3">MRI in patients with pacemakers — review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7963729" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Labelling, devices", "<span class='warn'>Search summary</span>", "ACR/RCR"],["Zones, screening, gadolinium, pregnancy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mrisafecalc"]], "qc")}
` }
]
});
