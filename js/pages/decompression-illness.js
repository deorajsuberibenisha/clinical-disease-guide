/* Decompression illness (diving and altitude) — NEW (batch N-269, 22 Dec 2026). Related: eardrum-perforation-barotrauma, pneumothorax-adult, drowning, altitude-adult, fitness-to-fly, oxygen-therapy, stroke-adult, hypothermia-frostbite, travel-medicine, cord-compression-adult. Sources: no search run for this topic this batch — content recalled from UHMS Best Practice Guidelines: Prevention and Treatment of Decompression Sickness and Arterial Gas Embolism (2011), Vann RD, et al. Decompression illness (Lancet 2011), DAN (Divers Alert Network) first aid and flying-after-diving guidance (12/18/24 h), Mitchell SJ, et al. pre-hospital management consensus (Diving Hyperb Med 2018), marked. Calculator: dcicalc. */
registerPage({
id: "decompression-illness",
title: "Decompression illness (diving and altitude)",
subtitle: "Decompression illness (DCI) covers decompression sickness (DCS: nitrogen bubbles forming in tissues and blood during or after ascent from depth, or rapid ascent to altitude or in unpressurised aircraft) and arterial gas embolism (AGE: lung barotrauma with gas entering the arterial circulation). Risk factors: deep or long dives, rapid ascent, missed decompression stops, multiple dives, flying soon after diving, cold, exertion, dehydration, obesity, older age, patent foramen ovale (PFO). Features: DCS type 1 (mild): joint pain (\"the bends\", shoulders and elbows), skin marbling (cutis marmorata), itching, lymphatic swelling, fatigue; DCS type 2 (serious): neurological (spinal cord: back pain, paraesthesia, weakness, urinary retention; brain: confusion, visual change, vertigo or hearing loss from inner ear DCS), pulmonary (\"the chokes\": cough, chest pain, dyspnoea), shock; Symptoms usually start within 1 hour (90% by 6 hours; up to 24 hours, especially after flying); AGE: sudden onset within minutes of surfacing: stroke-like deficits, seizures, loss of consciousness, cardiac arrest; may coexist with pneumothorax or mediastinal emphysema; Other diving injuries: ear and sinus barotrauma, pulmonary barotrauma (pneumothorax), nitrogen narcosis, oxygen toxicity, immersion pulmonary oedema, drowning, hypothermia, marine envenomation. First aid and management: 100% oxygen as soon as possible (non-rebreather or demand valve), continued until recompression; this is the most important first aid; Lie flat (supine or recovery position; head-down positioning is no longer recommended); Oral fluids if conscious, or IV isotonic fluids (avoid glucose-only fluids); Contact a diving medicine hotline (DAN) and arrange urgent transfer to a hyperbaric (recompression) chamber: definitive treatment is the US Navy Table 6 or equivalent. Do not delay for mild symptoms either; Air evacuation: low cabin altitude (under 300 m, or pressurised to sea level) or fly low; Treat pneumothorax before recompression (chest drain); Avoid NSAIDs and steroids as specific treatment; lidocaine is not standard; Return to diving and flying: no flying for at least 12 hours after a single no-decompression dive, 18 hours after repetitive dives, and longer (at least 24–48 hours) after DCS treatment; fitness-to-dive review after serious DCI; consider PFO testing after unexplained or recurrent neurological DCS.",
age: "Adults (recreational, occupational and military divers; aviators)", specs: ["emerg","medicine"],
keywords: ["decompression sickness","the bends","arterial gas embolism diving","decompression illness","hyperbaric oxygen recompression","100 percent oxygen diving injury","spinal decompression sickness","inner ear decompression sickness","flying after diving","patent foramen ovale diving","cutis marmorata","pulmonary barotrauma"],
related: ["eardrum-perforation-barotrauma","pneumothorax-adult","drowning","altitude-adult","fitness-to-fly","oxygen-therapy","stroke-adult","hypothermia-frostbite","travel-medicine","cord-compression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After diving (or rapid decompression), joint pain, skin marbling, neurological or breathing symptoms = decompression illness until proven otherwise; give 100% oxygen immediately, lie flat, fluids, call a diving medicine service and transfer to a recompression chamber (fly low); sudden stroke-like symptoms within minutes of surfacing = arterial gas embolism; treat pneumothorax first.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>100% O₂.</p></div>
<div><h4>Position</h4><p>Flat.</p></div>
<div><h4>Fluids</h4><p>Oral/IV.</p></div>
<div><h4>Definitive</h4><p>Recompression.</p></div>
<div><h4>AGE</h4><p>Minutes, stroke-like.</p></div>
<div><h4>Fly</h4><p>Low cabin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Diving is not practised in landlocked Bhutan, but Bhutanese travellers dive abroad (Thailand, Maldives) and may present after flying home — ask about diving within 48 hours of flights in anyone with joint pain or neurological symptoms; there is no hyperbaric chamber in Bhutan, so give oxygen and seek urgent specialist advice for transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time to recompression affects outcome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Henry's law: dissolved inert gas forms bubbles on decompression; Boyle's law: gas expansion causes barotrauma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management of mild DCS remote from chambers.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As above; onset timing key.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Musculoskeletal injury, stroke, immersion pulmonary oedema, hypoglycaemia, marine envenomation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; CXR for pneumothorax; don't delay recompression for imaging.</li></ul>
` },

{ id: "staging", title: "DCI triage tool", html: `
<p>Enter dive details and symptoms: the tool advises urgency.</p>
<div class="calc" data-calc="dcicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oxygen, fluids, recompression.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oxygen 100%; isotonic fluids; seizure management with ${dr("diazepam")} if needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>PFO: higher neurological DCS risk.</li><li>Pregnancy: diving not advised.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Shoulder pain after flight home from dive trip", "DCS — oxygen, specialist advice, recompression"],["Unconscious diver after rapid ascent", "AGE — BLS, 100% O₂, chamber"],["Mild symptoms, chamber 6 h away", "Oxygen, fluids, consult diving medicine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent spinal or brain injury, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Fitness-to-dive assessment; PFO evaluation if indicated.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptoms after diving", [F.s("100% oxygen, lie flat"), F.a, F.d("Neurological/cardiorespiratory?"), F.b([["Yes", F.e("Emergency recompression")], ["No", F.e("Diving medicine advice, recompression likely")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing joint pain to strain", "Untreated DCS", "Ask about diving"],["No oxygen while awaiting transfer", "Worse outcome", "100% O₂ early"],["High-altitude transfer", "Bubble growth", "Fly low/pressurised"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gas law behind DCS?", "Henry's law.")}
${qa("Intern/MO", "Most important first aid?", "100% oxygen.")}
${qa("Specialist", "Flying after repetitive dives?", "≥ 18 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Vann RD, et al. Decompression illness (Lancet 2011) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/21215883/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Mitchell SJ, et al. Pre-hospital management of decompression illness: expert review (2018) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29557102/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Divers Alert Network. Flying after diving guidance (recalled). <a href="https://dan.org/health-medicine/health-resources/diseases-conditions/flying-after-diving/" target="_blank" rel="noopener">DAN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, first aid, recompression, flying", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dcicalc"]], "qc")}
` }
]
});
