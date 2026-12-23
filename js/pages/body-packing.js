/* Body packing and body stuffing — NEW (batch N-282, 22 Dec 2026). Related: stimulant-toxicity, opioid-overdose, bowel-obstruction-adult, poisoning-adult, swallowed-foreign-body, opioid-use-disorder, substance-use-adult, informed-consent, first-seizure-adult, heat-illness. Sources (search summaries): Merck/MSD Manual Professional: Body packing and body stuffing (2026: observation until packets pass and several packet-free stools); reviews PMC2769129, PMC4391523, PMC6360268, Langenbecks Arch Surg 2011 (s00423-011-0846-z): conservative WBI with PEG safe for most; non-contrast CT standard, oral contrast lowers sensitivity, cocaine ~200 HU, heroin ~500 HU; WBI contraindicated with obstruction, perforation or GI surgery; endoscopy not indicated unless most packets in stomach; surgery for intoxication, obstruction, extended passage &gt; 48 h with suspected leakage; gastric retention &gt; 48 h alone not indication; pre-emptive surgery debated. Body stuffer management, toxidrome treatment and ethics recalled, marked. Calculator: packercalc. */
registerPage({
id: "body-packing",
title: "Body packing and body stuffing",
subtitle: "Internal concealment of illicit drugs, mainly cocaine and heroin, sometimes methamphetamine. Body packers (\"mules\"): swallow many well-wrapped packets for smuggling; Body stuffers: hastily swallow poorly wrapped drugs to avoid arrest. Lower total dose but higher leak risk; Body pushers: insert packets rectally or vaginally; Risks: packet rupture causing severe toxicity (cocaine: sympathomimetic crisis, seizures, hyperthermia, arrhythmia, death; heroin: opioid toxicity), and bowel obstruction or perforation. Imaging: non-contrast CT abdomen and pelvis is the standard first test (more sensitive than plain X-ray). Oral contrast can lower sensitivity. Packet density: cocaine about 200 HU, heroin about 500 HU. Plain X-ray and ultrasound are less sensitive. Follow-up CT confirms clearance. Management (Merck 2026 and reviews, search summary): Asymptomatic packers: conservative management in a monitored setting is safe for most. Whole bowel irrigation (WBI) with polyethylene glycol, ideally started after CT. WBI is contraindicated with obstruction, perforation or previous GI surgery. Observe until all packets have passed, confirmed by several packet-free stools and imaging; Upper endoscopy is not indicated for asymptomatic patients unless CT shows most or all packets in the stomach; Surgery (laparotomy) for signs of cocaine toxicity (no antidote; leak means ongoing absorption), bowel obstruction or perforation, or failure of passage with suspected leakage. Packets retained in the stomach over 48 hours alone are not necessarily an indication. Pre-emptive surgery in asymptomatic patients is debated; risks usually outweigh benefits; Heroin toxicity: naloxone (an infusion may be required, as absorption continues); Cocaine toxicity: benzodiazepines, cooling, treat hypertension and seizures, and urgent surgical removal; Body stuffers: usually observation (at least 6 hours, longer for sustained-release or cocaine), activated charcoal if within 1 hour; treat toxidromes; Ethical and legal issues: patient care comes first; confidentiality and consent apply; clinicians should not act as police agents;",
age: "Adults (occasionally adolescents)", specs: ["emerg","surg"],
keywords: ["body packing","body stuffing","drug mule","swallowed cocaine packets","heroin packets ingestion","CT abdomen drug packets Hounsfield","whole bowel irrigation polyethylene glycol","packet rupture cocaine toxicity surgery","naloxone infusion body packer","bowel obstruction drug packets","body pusher rectal concealment","ethics police custody patient"],
related: ["stimulant-toxicity","opioid-overdose","bowel-obstruction-adult","poisoning-adult","opioid-use-disorder","substance-use-adult","informed-consent","first-seizure-adult","heat-illness"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Swallowed drug packets risk fatal rupture (cocaine) or opioid toxicity (heroin) and bowel obstruction — confirm with non-contrast CT, manage asymptomatic packers conservatively with monitoring and whole bowel irrigation until packets and several clean stools have passed, operate for cocaine toxicity, obstruction or perforation, give naloxone infusion for heroin leak, observe body stuffers, and keep patient care separate from law enforcement.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Image</h4><p>Non-contrast CT.</p></div>
<div><h4>Asymptomatic</h4><p>WBI, observe.</p></div>
<div><h4>Cocaine leak</h4><p>Surgery.</p></div>
<div><h4>Heroin leak</h4><p>Naloxone.</p></div>
<div><h4>Obstruction</h4><p>Surgery.</p></div>
<div><h4>Clear</h4><p>Clean stools + CT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Drug trafficking through Bhutan's border points is uncommon but reported — suspected body packers brought by police to Phuentsholing or Gelephu hospitals need monitored care, CT where available, and referral to JDWNRH surgery if symptomatic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Medical and legal emergency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Packet rupture → massive absorption; mechanical obstruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pre-emptive surgery; WBI routine use.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; toxidrome or obstruction if complicated.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other ingested foreign bodies, primary drug intoxication.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Non-contrast CT; ECG; glucose; urine drug screen (limited value).</li></ul>
` },

{ id: "staging", title: "Body packer management tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="packercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative vs surgical by symptoms.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("naloxone")}; ${dr("lorazepam")}; ${dr("diazepam")}; polyethylene glycol (WBI); ${dr("activated_charcoal")} (stuffers).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnant packers: obstetric input.</li><li>Children used as couriers: safeguarding.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Asymptomatic, 60 packets on CT", "Monitored WBI, observe until clear"],["Agitation, tachycardia, hyperthermia", "Cocaine leak — benzodiazepines, cooling, laparotomy"],["Drowsy, pinpoint pupils", "Naloxone infusion, consider surgery if refractory"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, obstruction, perforation, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Confirm clearance; substance use services.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected body packer", [F.s("Non-contrast CT, monitoring"), F.a, F.d("Toxicity/obstruction?"), F.b([["Yes", F.e("Surgery (cocaine/obstruction); naloxone (heroin)")], ["No", F.e("WBI, observe until clear")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endoscopic retrieval routinely", "Packet rupture", "Avoid unless gastric only"],["Discharging after first clean stool", "Retained packets", "Several clean stools + CT"],["Oral contrast CT", "Missed packets", "Non-contrast"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Body packer vs stuffer?", "Planned smuggling vs hasty concealment.")}
${qa("Intern/MO", "First imaging?", "Non-contrast CT.")}
${qa("Specialist", "Indication for surgery?", "Cocaine toxicity, obstruction, perforation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Body packing and body stuffing (via search summary). <a href="https://www.msdmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/body-packing-and-body-stuffing" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Body packing review (PMC4391523) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4391523" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Surgical management of body packers (Langenbecks Arch Surg 2011) (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s00423-011-0846-z.pdf" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging, WBI, surgery indications", "<span class='warn'>Search summary</span>", "Merck, reviews"],["Stuffers, toxidromes, ethics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "packercalc"]], "qc")}
` }
]
});
