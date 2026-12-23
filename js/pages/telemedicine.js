/* Telemedicine and remote consultation — NEW (batch N-226, 22 Dec 2026). Related: clinical-handover, safe-transfer, medication-safety, informed-consent, evidence-based-medicine, frailty, rop-child, climate-change-health, htn-adult, dm-adult. Sources (search summaries): WHO Consolidated telemedicine implementation guide (2022; WHO news 10 Nov 2022); WHO first guideline on digital health interventions (2019 news); WHO SEARO telemedicine workshop Feb 2023 (consent covering risks, benefits, limitations; data privacy and security; consent to recording); JMIR Formative Research 2026 and JMIR blog (81/194 countries, 41.8%, formal telemedicine regulation; low-income countries underrepresented); PMC10518689 SEAR policy review (5 of 11 countries with telemedicine guidelines: India, Bangladesh, Thailand, Indonesia, Nepal); Maldives national teleconsultation guide; Warwick NIHR remote consulting in LMICs review (evidence dominated by HICs); NCBI NBK541905. Red flags, safe practice steps, Bhutan services recalled, marked. Calculator: telecalc. */
registerPage({
id: "telemedicine",
title: "Telemedicine and remote consultation",
subtitle: "Telemedicine is the delivery of health care at a distance using information and communication technology. Forms: Synchronous video or telephone consultations; Asynchronous store-and-forward (teledermatology, tele-radiology, retinal images, ECGs); Remote patient monitoring (BP, glucose, home spirometry); Clinician-to-clinician teleconsultation (specialist advice for remote facilities, tele-ICU); WHO's consolidated implementation guide (2022) covers planning, implementation, maintenance and budgeting for equitable services. Benefits: access for remote and mountain populations, reduced travel and cost, continuity of chronic care, infection control. Limitations: no physical examination, connectivity problems, the digital divide (older, poorer, less literate patients), risk of missed diagnoses, and fragmented records. Safe practice: Verify the patient's identity and location (for emergencies), and obtain informed consent (risks, limitations, recording); Ensure privacy (secure platforms, a private room) and data protection; Decide early whether the issue suits a remote consultation; Use structured history and guided self-examination (video inspection, home observations); Safety-net clearly (what to watch for, when to seek in-person care) and document as for face-to-face care, including the modality; Red flags needing in-person or emergency review: chest pain, severe breathlessness, neurological deficit, acute abdomen, severely ill child, suicidal risk, safeguarding concerns, need for examination or tests; Prescribing: avoid controlled drugs or high-risk first prescriptions without adequate assessment; Regulation: only about 42% of countries have formal telemedicine regulations; in the WHO South-East Asia region, 5 of 11 countries have specific guidelines. Bhutan's health system uses teleconsultation linking BHUs and district hospitals to JDWNRH and regional referral hospitals, as well as digital platforms for health information.",
age: "All ages", specs: ["ph","medicine"],
keywords: ["telemedicine","telehealth","teleconsultation","video consultation","remote consultation","store and forward","remote patient monitoring","digital health","WHO telemedicine implementation guide","safety-netting remote","teledermatology","tele-ICU"],
related: ["clinical-handover","safe-transfer","medication-safety","informed-consent","evidence-based-medicine","frailty","rop-child","climate-change-health","htn-adult","dm-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Telemedicine extends access but cannot examine: verify identity, consent, protect privacy, triage suitability, safety-net clearly, document, and convert to in-person care for red flags (WHO 2022 implementation guide).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Verify</h4><p>Identity, location.</p></div>
<div><h4>Consent</h4><p>Limits, recording.</p></div>
<div><h4>Privacy</h4><p>Secure platform.</p></div>
<div><h4>Triage</h4><p>Suitable remotely?</p></div>
<div><h4>Safety-net</h4><p>Clear advice.</p></div>
<div><h4>Red flags</h4><p>See in person.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's mountainous terrain makes teleconsultation valuable for BHUs and remote districts — use it for specialist advice and follow-up, but arrange evacuation or referral early when red flags are present; follow Ministry of Health digital health policies on confidentiality ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Digital care has expanded rapidly ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Not applicable — service model.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Regulation and evidence vary by country.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Home observations, photos, local tests.</li><li>Shared records.</li></ul>
` },

{ id: "staging", title: "Teleconsultation tool", html: `
<p>Tick features: the tool decides whether remote care is suitable.</p>
<div class="calc" data-calc="telecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Structured remote consultation.${r(1)}</li><li>Escalate when needed.</li><li>Document and safety-net.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Remote prescribing with caution; avoid controlled drugs without assessment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older people: support from family/health worker.</li><li>Children: parent-guided examination.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Chest pain on video call", "Emergency services now"],["Poor connection mid-consultation", "Switch to phone, call back"],["Patient in another country", "Check legal/licensing rules"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed diagnoses, privacy breaches, inequity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Planned follow-up; in-person review if not improving.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Request for remote consultation", [F.s("Identity, consent, privacy"), F.a, F.d("Red flags/needs examination?"), F.b([["Yes", F.e("In-person/emergency care")], ["No", F.e("Remote care, safety-net, document")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No location check", "Can't send help", "Confirm location"],["Vague safety-netting", "Delayed return", "Specific advice"],["Unsecured apps", "Privacy breach", "Approved platforms"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Store-and-forward example?", "Teledermatology images.")}
${qa("Intern/MO", "First steps of a video consultation?", "Verify identity/location, consent, privacy.")}
${qa("Specialist", "Proportion of countries with telemedicine regulation?", "About 42%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Consolidated telemedicine implementation guide (2022) (via search summary). <a href="https://www.who.int/publications/i/item/9789240059184" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO SEARO telemedicine workshop 2023 (via search summary). <a href="https://seaextranet.searo.who.int/meetings/TMwrshp/Shared%20Documents/Presentations/Plenary%20VI/SEAR%20TLM%20workshop-7-9%20Feb%202023-%20Plenary%20VI%20-%20Ms%20Tigest%20Tamrat%20.pdf" target="_blank" rel="noopener">WHO SEARO</a></li>
<li id="ref-3">Telemedicine policy review in WHO SEAR (PMC10518689) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10518689" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO guide, consent/privacy, regulation figures", "<span class='warn'>Search summary</span>", "WHO/JMIR"],["Red flags, safe practice, Bhutan services", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "telecalc"]], "qc")}
` }
]
});
