/* Clubbing and other key bedside signs (cyanosis, respiratory distress, JVP/Kussmaul, pulsus paradoxus, oedema) — learning page. NEW page (batch N-24, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Evaluation of the patient with pulmonary issues' (last updated Sept 2026: inspection for
   respiratory difficulty — tachypnoea, cyanosis, accessory muscles (sternocleidomastoid, intercostals, scalenes), intercostal retractions, paradoxical
   breathing (fatigue/weakness), tripod position; chronic disease — clubbing, barrel chest, pursed-lip breathing, raised JVP and leg oedema (right heart
   failure); abnormal patterns — prolonged expiration, Cheyne–Stokes, Kussmaul breathing; cyanosis requires ≥5 g/dL deoxygenated Hb, i.e. SaO2 <85%;
   absence does not exclude hypoxaemia; depends on Hb; clubbing = fingertip enlargement from connective-tissue proliferation; profile angle >180° or
   phalangeal depth ratio >1; spongy nail bed; commonest with lung cancer; chronic lung disease (CF, IPF); less often cyanotic heart disease, infective
   endocarditis, stroke, IBD, cirrhosis; hypertrophic osteoarthropathy/pachydermoperiostosis; benign hereditary clubbing from early age).
   Merck 'Cardiovascular examination' (last updated Sept 2026: pulsus paradoxus — normal inspiratory SBP fall up to 10 mmHg; >10 abnormal; measured by slow
   cuff deflation ≤2 mmHg/beat; Kussmaul sign — JVP rises on inspiration in constrictive pericarditis, RV infarction, COPD, heart failure, tricuspid
   stenosis; JVD photo in heart failure; oedema assessed for extent, symmetry, warmth, redness, tenderness; pitting graded 1–4 without agreed definition).
   Schamroth window test and TB/bronchiectasis/lung abscess as Asian causes are standard teaching — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "clubbing-signs",
title: "Clubbing and Key Clinical Signs",
subtitle: "New clubbing in an adult means look for lung cancer, chronic lung infection or fibrosis, cyanotic heart disease or endocarditis; learn to read cyanosis, breathing effort, JVP and pulsus paradoxus",
age: "All ages", specs: ["medicine", "resp", "cardio"],
keywords: ["clubbing", "finger clubbing", "digital clubbing", "Schamroth sign", "hypertrophic osteoarthropathy", "cyanosis", "central cyanosis", "accessory muscles", "paradoxical breathing", "tripod position", "Kussmaul breathing", "Kussmaul sign", "jugular venous pressure", "JVP", "pulsus paradoxus", "pitting oedema", "barrel chest", "clinical signs"],
related: ["lung-cancer-adult", "bronchiectasis-adult", "ild-adult", "lung-abscess-adult", "tb-adult", "chd-child", "achd-adult", "endocarditis-adult", "cirrhosis-adult", "crohns-adult", "copd-adult", "pericarditis-adult", "hf-adult", "oedema-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Bedside signs point to the organ system and severity before any test. Clubbing is most often due to lung cancer or chronic lung disease; cyanosis appears only when saturation is below about 85% ${r(1)}.</p>
<div class="glance">
<div><h4>Clubbing</h4><p>Nail profile angle &gt;180°, phalangeal depth ratio &gt;1, spongy nail bed ${r(1)}.</p></div>
<div><h4>Cyanosis</h4><p>Needs ≥5 g/dL deoxygenated Hb; may be absent in anaemia despite hypoxaemia ${r(1)}.</p></div>
<div><h4>Distress</h4><p>Accessory muscles, retractions, tripod position; paradoxical breathing = tiring ${r(1)}.</p></div>
<div><h4>Pulsus paradoxus</h4><p>Inspiratory SBP fall &gt;10 mmHg (tamponade, severe asthma) ${r(2)} ${LB.exp("CAUSES NOT IN EXTRACT")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chronic lung infection (bronchiectasis after TB, lung abscess), lung cancer in smokers and cyanotic congenital heart disease are the clubbing causes most often seen ${LB.loc()}. At altitude, lips may look dusky with lower normal saturation — use oximetry ${LB.exp("NOT IN SOURCE")}.</p>`)}
` },

{ id: "overview", title: "Causes of clubbing", html: `
${tbl(["System", "Causes " + r(1)], [
["Lung", "Lung cancer (commonest), cystic fibrosis, idiopathic pulmonary fibrosis; chronic suppuration (bronchiectasis, abscess, empyema) " + LB.exp("SUPPURATION NOT LISTED IN SOURCE")],
["Heart", "Cyanotic congenital heart disease, infective endocarditis"],
["Gut/liver", "Inflammatory bowel disease, cirrhosis"],
["Other", "Stroke (affected side), hypertrophic osteoarthropathy, pachydermoperiostosis, benign hereditary clubbing (from childhood)"]
])}
<p>COPD alone does not cause clubbing — look for cancer ${LB.exp("NOT IN SOURCE")}.</p>
` },

{ id: "patho", title: "Physiology of the signs", html: `${F.chart("Signs", [F.s("Clubbing: connective tissue proliferates between nail and bone"), F.a, F.s("Cyanosis: ≥5 g/dL deoxygenated Hb (SaO₂ &lt;85%)"), F.a, F.s("Paradoxical breathing: diaphragm fatigue/weakness"), F.a, F.e("Pulsus paradoxus: exaggerated inspiratory fall in SBP (&gt;10 mmHg)")])} <p>${r(1)} ${r(2)}</p>` },

{ id: "conflicts", title: "Limits of signs", html: `
${tbl(["Sign", "Caution"], [
["Cyanosis", "Unreliable in anaemia; skin colour affects visibility — check lips, mucosa, nail beds " + r(1)],
["Pitting oedema grade", "No agreed definition for grades 1–4 " + r(2)],
["Clubbing", "Hereditary clubbing from early age is benign " + r(1)]
])}
` },

{ id: "presentation", title: "How to examine", html: `
<ul>
<li><b>Clubbing:</b> look at the index finger from the side — angle where nail leaves the finger &gt;180°; depth at nail base &gt; depth at the last joint (ratio &gt;1); press nail bed for sponginess ${r(1)}; Schamroth window lost ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Breathing:</b> rate, accessory muscles, intercostal retractions, paradoxical abdominal movement, tripod sitting, pursed lips, ability to speak full sentences ${r(1)}.</li>
<li><b>JVP:</b> raised in right heart failure; Kussmaul sign = rise on inspiration (constriction, RV infarct, COPD, HF, tricuspid stenosis) ${r(2)}.</li>
<li><b>Pulsus paradoxus:</b> inflate cuff above SBP, deflate ≤2 mmHg/beat; note first sounds (expiration only) and when heard throughout; difference &gt;10 mmHg abnormal ${r(2)}.</li>
<li><b>Oedema:</b> extent, symmetry, warmth, redness, tenderness ${r(2)} ${P("oedema-adult", "Oedema")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 58-year-old smoker has new clubbing, cough and weight loss. → Chest x-ray now, suspect lung cancer; also consider TB, bronchiectasis, empyema ${r(1)} ${P("lung-cancer-adult", "Lung cancer")}.</p>
` },

{ id: "ddx", title: "Clubbing look-alikes", html: `
${tbl(["Finding", "Distinguish"], [
["Curved nails only (normal angle)", "Not clubbing — angle preserved " + LB.exp("NOT IN SOURCE")],
["Paronychia swelling", "Painful, one finger " + LB.exp("NOT IN SOURCE")],
["Hereditary clubbing", "Since childhood, no disease " + r(1)]
])}
` },

{ id: "invest", title: "Work-up of new clubbing", html: `
<ul>
<li>Chest x-ray; sputum (TB, bacteria) ${LB.exp("WORK-UP NOT IN SOURCE")}.</li>
<li>Oximetry; echocardiogram if cyanosis or murmur; blood cultures if fever + murmur ${P("endocarditis-adult", "Endocarditis")}.</li>
<li>LFTs (cirrhosis), bowel history (IBD) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Clubbing cause finder and pulsus paradoxus", html: `<div class="calc" data-calc="signcheck"></div>` },

{ id: "manage", title: "Using the signs", html: `
<ul>
<li>Respiratory distress signs → oxygen, urgent assessment ${P("oxygen-therapy", "Oxygen therapy")}.</li>
<li>Paradoxical breathing → respiratory muscle fatigue: consider ventilatory support ${r(1)}.</li>
<li>New clubbing → search for the cause; clubbing itself needs no treatment ${r(1)}.</li>
<li>Pulsus paradoxus &gt;10 mmHg with raised JVP and hypotension → think tamponade ${LB.exp("NOT IN SOURCE")} ${P("pericarditis-adult", "Pericarditis")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No treatment for the sign itself — treat the cause ${r(1)}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> clubbing suggests cyanotic heart disease, cystic fibrosis, bronchiectasis ${r(1)} ${P("chd-child", "CHD")}.</li>
<li><b>Infants/older patients with airflow limitation:</b> intercostal retractions common ${r(1)}.</li>
<li><b>Anaemic patients:</b> may be hypoxaemic without cyanosis ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Normal-looking lips but SpO₂ 82% in an anaemic patient", "Trust oximetry — cyanosis needs ≥5 g/dL deoxy-Hb " + r(1)],
["Asthmatic, can't finish sentences, abdomen moves in on inspiration", "Tiring — escalate now " + r(1) + " " + P("asthma-adult", "Asthma")],
["Young adult with clubbing and cyanosis since childhood", "Cyanotic CHD/Eisenmenger " + P("achd-adult", "ACHD")]
])}
` },

{ id: "complications", title: "Associated conditions", html: `<p>Hypertrophic osteoarthropathy (painful wrists/ankles, periostitis) often accompanies clubbing in lung cancer ${r(1)} ${LB.exp("ASSOCIATION WITH CANCER")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Clubbing may regress after the cause is treated (e.g. tumour removal) ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Clubbing found", [F.d("Since childhood, no symptoms?"), F.a, F.b([["Yes", F.s("Possibly hereditary — reassure, record")], ["No", F.s("Chest x-ray + oximetry")]]), F.a, F.d("Lung mass / chronic suppuration / fibrosis?"), F.a, F.e("If not: heart (cyanosis, murmur), liver, bowel")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling COPD the cause of clubbing", "Missed lung cancer", "Image the chest " + LB.exp("NOT IN SOURCE")],
["No cyanosis = no hypoxaemia", "Missed hypoxaemia (anaemia)", "Use oximetry " + r(1)],
["Deflating cuff fast for pulsus", "Missed paradoxus", "≤2 mmHg per beat " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of clubbing in adults?", "Lung cancer.")}
${qa("Intern/MO", "Deoxygenated haemoglobin needed for visible cyanosis?", "At least 5 g/dL (SaO₂ below about 85%).")}
${qa("Registrar", "Define pulsus paradoxus.", "Inspiratory fall in systolic BP of more than 10 mmHg.")}
${qa("Specialist", "Kussmaul sign causes?", "Constrictive pericarditis, RV infarction, COPD, heart failure, tricuspid stenosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Evaluation of the patient with pulmonary issues. Last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/approach-to-the-pulmonary-patient/evaluation-of-the-patient-with-pulmonary-issues" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Cardiovascular examination. Last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/approach-to-the-cardiac-patient/cardiovascular-examination" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck pulmonary + cardiovascular exam", "<span class='pass'>Read</span>", "Sept 2026"], ["Schamroth sign, suppurative causes", "<span class='unv'>Not in source</span>", "Marked"], ["Second source", "<span class='unv'>Not read</span>", "Merck only"]], "qc")}` }
]
});
})();
