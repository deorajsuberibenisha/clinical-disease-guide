/* Moyamoya disease and moyamoya syndrome. NEW disease (batch N-91, 9 Dec 2026). Related: stroke-child, stroke-adult,
   sickle-cell-disease, neurocutaneous-syndromes, down-child.
   Sources read: Chinese expert consensus on the diagnosis and treatment of moyamoya disease and moyamoya syndrome (2024), Stroke Vasc
   Neurol 2026 (PMC13540286: chronic occlusive cerebrovascular disorder of unclear cause; higher incidence in Asia; peak in children
   5–9 years, adults 35–44 years; RNF213 p.R4810K susceptibility variant with low penetrance; Suzuki six-stage DSA grading supplemented
   by Berlin and collateral grading; antiplatelet may reduce ischaemic recurrence — weigh haemorrhage; surgical revascularisation for
   ischaemic symptoms or cognitive decline, perfusion deficit supports bypass; after haemorrhage revascularise once haematoma absorbed,
   1–3 months; endovascular therapy not effective; combined revascularisation durable in adults; children — indirect revascularisation
   first; perioperative transient neurological dysfunction, stroke, epilepsy). Neurological complications in children with moyamoya —
   case report and review, J Clin Med 2026 (PMC13027288: 6–10% of childhood ischaemic strokes/TIAs; moyamoya syndrome with sickle cell
   disease, NF1, Down syndrome; epilepsy, headache, cognitive and psychiatric burden; EDAS; aspirin 75 mg daily long term).
   App pages stroke-child (aspirin 3–5 mg/kg/day after haemorrhage excluded) and sickle-cell-disease. Bhutan STG 2024: no section;
   NEML 2025: aspirin 75 mg (V). Triggers (crying, hyperventilation, dehydration) and perioperative care are standard moyamoya
   teaching — marked where not in the two sources. Images: Frank Gaillard (CC BY 3.0). */
registerPage({
id: "moyamoya",
title: "Moyamoya Disease",
subtitle: "Slow narrowing of the large arteries at the base of the brain (the ends of both internal carotids), with a fragile net of small collateral vessels that look like a 'puff of smoke' on angiography. Children present with TIAs or strokes, often triggered by crying or overbreathing; adults may bleed into the brain. Antiplatelets and avoiding dehydration help, but surgical revascularisation is the main treatment.",
age: "Children (peak 5–9 years) and adults (peak 35–44 years)", specs: ["neuro", "paeds", "nsurg"],
keywords: ["moyamoya", "moyamoya disease", "moyamoya syndrome", "puff of smoke", "RNF213", "Suzuki stage", "childhood stroke", "TIA in child", "internal carotid stenosis", "EDAS", "revascularisation", "STA-MCA bypass", "sickle cell moyamoya", "NF1 moyamoya", "Down syndrome moyamoya"],
related: ["stroke-child","stroke-adult","sickle-cell-disease","neurocutaneous-syndromes","down-child","epilepsy-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with repeated TIAs or stroke, or a young adult with an unexplained brain bleed — look for moyamoya with MRI + MR angiography (Chinese consensus 2024).${r(1)} It causes 6–10% of childhood ischaemic strokes and TIAs (JCM 2026).${r(2)} Ischaemic type: ${dr("aspirin")} after bleeding is excluded and referral for revascularisation surgery.</p>
<div class="glance">
<div><h4>Who</h4><p>Children 5–9; adults 35–44; Asian ancestry.</p></div>
<div><h4>Clue</h4><p>TIA with crying/overbreathing ${LB.exp()}</p></div>
<div><h4>Image</h4><p>MRI/MRA; DSA for Suzuki stage.</p></div>
<div><h4>Medicine</h4><p>Antiplatelet if ischaemic.</p></div>
<div><h4>Surgery</h4><p>Indirect bypass (children); combined (adults).</p></div>
<div><h4>Avoid</h4><p>Dehydration, low BP, hyperventilation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. MRI/MRA is at JDWNRH; angiography and revascularisation surgery need referral abroad (India) through the Ministry's referral system ${LB.loc()}. ${dr("aspirin")} 75 mg is on the NEML ${r(3)}. Children with sickle cell disease, NF1 or Down syndrome who have a TIA need urgent imaging.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Definition", "Chronic progressive stenosis/occlusion of terminal internal carotid arteries and proximal anterior/middle cerebral arteries, with abnormal basal collaterals (consensus 2024)"],
["Disease vs syndrome", "Moyamoya disease = no cause; moyamoya syndrome = with sickle cell disease, NF1, Down syndrome, cranial radiotherapy, infection (JCM 2026)"],
["Genetics", "RNF213 p.R4810K susceptibility variant, low penetrance (consensus 2024)"],
["Epidemiology", "Higher in East Asia; bimodal — children 5–9, adults 35–44 (consensus 2024)"],
["Child stroke share", "6–10% of childhood ischaemic strokes and TIAs (JCM 2026)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Moyamoya", [F.s("Progressive narrowing of terminal ICA"), F.a, F.e("Low perfusion; fragile basal collaterals ('puff of smoke')"), F.a, F.b([["Children", F.e("Ischaemia: TIA, stroke, seizures, cognitive decline")], ["Adults", F.e("Collateral/aneurysm rupture: haemorrhage; or ischaemia")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Evidence", "This guide"], [
["Antiplatelets", "May reduce ischaemic recurrence; haemorrhage risk must be weighed (consensus 2024)", "Use in ischaemic type after bleeding excluded"],
["Surgery type in children", "Uncertain if combined beats indirect (consensus 2024)", "Indirect first in children"],
["Endovascular stenting", "Not effective (consensus 2024)", "Not used"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Presentation", "Notes"], [
["TIAs — weakness, numbness, speech loss, sometimes alternating sides", "Children; may follow crying, blowing, exercise, fever " + LB.exp() + ""],
["Ischaemic stroke", "Children and adults"],
["Intracerebral/intraventricular haemorrhage", "Mainly adults"],
["Seizures, headache", "Common in children (JCM 2026)"],
["Cognitive decline, learning and psychiatric problems", "JCM 2026; consensus 2024"],
["Involuntary movements (chorea)", "Occasional " + LB.exp() + ""]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Focal cerebral arteriopathy of childhood", "Unilateral, monophasic"],
["Arterial dissection", "Neck pain, trauma — see cervical-artery-dissection"],
["Cardioembolic stroke", "Congenital heart disease, multiple territories"],
["Vasculitis (CNS, TB, Takayasu)", "Inflammation, systemic signs"],
["Atherosclerotic ICA disease (adults)", "Risk factors, no basal collaterals"],
["Migraine with aura / epilepsy", "Normal angiography"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding / use", "Note"], [
["MRI brain (DWI, FLAIR 'ivy sign')", "Infarcts, haemorrhage, slow collateral flow", "Consensus 2024"],
["MR angiography", "Bilateral terminal ICA/proximal ACA–MCA narrowing, basal collaterals", "Screening"],
["Digital subtraction angiography", "Gold standard; Suzuki stage I–VI; surgical planning", "Consensus 2024"],
["Perfusion (CT/MR perfusion, SPECT)", "Reduced reserve supports bypass", "Consensus 2024"],
["Haemoglobin electrophoresis, NF1 signs, thyroid", "Moyamoya syndrome causes", "JCM 2026"],
["EEG", "Seizures (re-build-up on hyperventilation is classic) " + LB.exp() + "", "—"]])}
` },

{ id: "staging", title: "Suspicion and first-steps tool", html: `
<p>Tick the features; the tool estimates suspicion, labels disease vs syndrome and gives the child aspirin dose by weight (Chinese consensus 2024; stroke-child page dose).</p>
<div class="calc" data-calc="moyacheck"></div>
<p>Suzuki stages (angiography): I narrowing of ICA terminus → II moyamoya vessels appear → III intensify → IV minimise → V reduce → VI disappear, external carotid supply only (consensus 2024).</p>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Acute stroke:</b> as stroke-child / stroke-adult; keep well hydrated, normal BP and CO₂; avoid hyperventilation ${LB.exp()}.</li>
<li><b>Ischaemic type:</b> ${dr("aspirin")} after haemorrhage excluded (child 3–5 mg/kg/day; adult 75 mg) — consensus suggests antiplatelets after weighing bleeding risk.${r(1, 2)}</li>
<li><b>Revascularisation</b> for ischaemic symptoms, cognitive decline or perfusion deficit: indirect (EDAS) first in children, combined direct + indirect in adults (consensus 2024).</li>
<li><b>Haemorrhagic type:</b> no antiplatelet; neurosurgery; revascularise after the clot absorbs (1–3 months); treat circle-of-Willis aneurysms (consensus 2024).</li>
<li>Seizures: antiepileptic per epilepsy guidance; headache management; school and cognitive support (JCM 2026).</li>
<li>Moyamoya syndrome: treat the cause (e.g. transfusion programme in sickle cell disease).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("aspirin"), "Child 3–5 mg/kg/day; adult 75 mg/day", "Ischaemic type only (consensus 2024; JCM 2026)"],
[dr("clopidogrel"), "Alternative antiplatelet", "Specialist"],
[dr("levetiracetam"), "Seizures", "Per epilepsy pages"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Sickle cell disease", "Moyamoya syndrome raises stroke risk — transfusion programme, refer"],
["NF1, Down syndrome", "Lower threshold for MRA after TIA (JCM 2026)"],
["Pregnancy", "Avoid hypotension and hyperventilation in labour; plan delivery with anaesthesia " + LB.exp() + ""],
["Surgery/anaesthesia", "Normocapnia, normotension, hydration " + LB.exp() + ""]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["7-year-old with arm weakness every time she blows on hot food", "MRI/MRA; aspirin after imaging; neurosurgical referral"],
["35-year-old with intraventricular haemorrhage, no hypertension", "CT/MR angiography for moyamoya or AVM"],
["Child with sickle cell disease and new TIA", "Urgent imaging, haematology; transfusion"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Recurrent stroke", "Consensus 2024"],
["Haemorrhage", "Consensus 2024"],
["Epilepsy, cognitive impairment, psychiatric problems", "JCM 2026"],
["Perioperative transient deficit, stroke", "Consensus 2024"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Neurology/neurosurgery follow-up with periodic MRI/MRA and perfusion; developmental and school review in children; seizure and headache review (JCM 2026).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Moyamoya on catheter angiography", src: "images/moyamoya-dsa.jpg", mod: "Digital subtraction angiography (right ICA injection)", ctx: "Moyamoya disease", loc: "Right internal carotid territory", find: "Narrowed distal internal carotid artery with a network of fine basal collateral vessels", interp: "The 'puff of smoke' collateral network that gives the disease its name; DSA gives the Suzuki stage (consensus 2024)", by: "Frank Gaillard", page: "https://commons.wikimedia.org/wiki/File:Moyamoya02.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child TIA/stroke or young adult haemorrhage", [F.e("MRI + MRA"), F.a, F.d("Bilateral terminal ICA narrowing + collaterals?"), F.a, F.b([["Yes", F.e("Moyamoya: DSA + perfusion; look for syndrome cause")], ["No", F.e("Other stroke causes")]]), F.a, F.b([["Ischaemic", F.e("Aspirin; revascularisation referral")], ["Haemorrhagic", F.e("No antiplatelet; neurosurgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling recurrent child TIAs 'migraine' or 'seizures'", "Missed stroke risk", "MRA"],
["Hyperventilation (EEG, anaesthesia, crying)", "Triggers ischaemia", "Keep CO₂ normal " + LB.exp() + ""],
["Aspirin in haemorrhagic type", "Re-bleed", "Image first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Meaning of 'moyamoya'?", "Japanese for 'puff of smoke' — the collateral network on angiography.")}
${qa("Intern/MO", "Share of childhood ischaemic strokes/TIAs?", "About 6–10% (JCM 2026).")}
${qa("Specialist", "First-choice surgery in children?", "Indirect revascularisation (e.g. EDAS) (consensus 2024).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chinese expert consensus on the treatment and diagnosis of moyamoya disease and moyamoya syndrome (2024). Stroke Vasc Neurol 2026. doi:10.1136/svn-2024-003925. PMC13540286. <a href="https://europepmc.org/article/PMC/PMC13540286" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-2">Neurological complications in children with moyamoya disease — case report and literature review. J Clin Med 2026;15(6):2242. doi:10.3390/jcm15062242. PMC13027288. <a href="https://europepmc.org/article/PMC/PMC13027288" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; aspirin on NEML"],
["Consensus 2024, JCM 2026", "<span class='pass'>Read directly</span>", "Europe PMC full text"],
["Triggers, anaesthesia advice", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "moyacheck"]], "qc")}` }
]
});
