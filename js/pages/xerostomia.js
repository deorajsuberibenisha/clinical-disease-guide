/* Xerostomia (dry mouth) — mainly adults and older people.
   NEW page (batch N-67, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Xerostomia (Hennessy; Full Review Mar 2026, updated Oct 2026): reduced
   or absent saliva → discomfort, speech/swallowing difficulty, denture problems, halitosis, low oral pH, bacterial growth, severe caries,
   oral candidiasis; ~20% of older adults; medulla salivatory nuclei → acetylcholine → M3 receptors; causes — medicines (most common:
   anticholinergics incl. antidepressants, antiemetics, antihistamines, antipsychotics, antispasmodics, anxiolytics; antiparkinsonian;
   antineoplastics; antihypertensives, bronchodilators, decongestants, diuretics, opioids), recreational (cannabis, methamphetamine,
   tobacco), head-and-neck radiotherapy (5200 cGy severe permanent; low doses temporary), systemic (Sjögren, HIV, uncontrolled
   diabetes, amyloidosis, leprosy, sarcoidosis, TB), mouth breathing, head/neck trauma, viral infection; SSRIs less than tricyclics;
   chemotherapy dryness/stomatitis resolves after therapy; meth mouth; history — onset, pattern (only on waking → mouth breathing),
   fluid status, sleep, drugs; ROS dry eyes, skin, rash, joints; exam — mucosa dry/sticky, saliva foamy/thick/stringy, candida
   (erythema, atrophic tongue papillae; curd less common), caries at margins/gum line/incisal edges/cusp tips; tongue blade test
   (10 s against buccal mucosa), lipstick sign; palpate glands, watch duct flow; spit test — normal 0.3–0.4 mL/min, significant
   xerostomia 0.1 mL/min; red flags — extensive decay, dry eyes/skin/rash/joint pain, HIV risk; new drug and resolves on stopping or
   within weeks of radiotherapy → no further tests; sialometry (parotid 0.4–1.5 mL/min/gland), minor salivary gland (lower lip) biopsy
   for Sjögren, sarcoid, amyloid, TB, cancer; HIV test; treatment — stop/change drugs, daytime dosing, avoid sublingual forms, liquid
   formulations, moisten mouth before tablets, avoid decongestants and antihistamines; CPAP humidifier; cevimeline, pilocarpine
   (exclude ophthalmic and cardiorespiratory contraindications; sweating, flushing, polyuria); sugarless sips, xylitol gum, saliva
   substitutes (carboxymethylcellulose, hydroxyethylcellulose, glycerin), petroleum jelly on lips and under dentures, cold-air humidifier;
   hygiene — brush/floss including before bed, daily fluoride rinse/gel, calcium-phosphate toothpaste, frequent cleanings; best caries
   prevention — nightly custom carriers with 1.1% sodium fluoride or 0.4% stannous fluoride; 5% NaF varnish 2–4 times/year; avoid sugary,
   acidic, dry, spicy, astringent, very hot or cold foods, especially sugar near bedtime; older age itself not the cause — medicines are.
   Bhutan STG 2024 chapter 17: xerostomia listed as a feature of oral submucous fibrosis; no separate dry-mouth section; 17.12 drink
   plenty of water to maintain saliva. STG palliative/other chapters mention dry mouth (not read in detail). NEML 2025: pilocarpine only
   as 2% eye drops; nystatin, clotrimazole, miconazole, fluconazole listed; saliva substitutes, cevimeline, fluoride gels not found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "xerostomia",
title: "Xerostomia (Dry Mouth)",
subtitle: "Usually a medicine side effect, sometimes radiotherapy, Sjögren disease or HIV — find the cause, then protect the teeth: dry mouths decay fast",
age: "Adult, older adult", specs: ["dental", "medicine", "ent", "rheum"],
keywords: ["xerostomia", "dry mouth", "hyposalivation", "reduced saliva", "salivary hypofunction", "anticholinergic dry mouth", "radiation xerostomia", "Sjogren dry mouth", "meth mouth", "saliva substitute", "artificial saliva", "pilocarpine", "cevimeline", "sialometry", "lipstick sign", "tongue blade test", "lip biopsy", "fluoride tray", "mouth breathing", "dry mouth at night"],
related: ["sjogren-syndrome", "salivary-gland-disorders", "dental-caries", "burning-mouth-syndrome", "oral-lesions", "halitosis", "chemo-symptoms", "hiv-adult", "dm-adult", "sarcoidosis", "amyloidosis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Commonest cause</h4><p>Medicines — anticholinergics (tricyclics, antihistamines, antipsychotics, antiemetics, antispasmodics), antiparkinsonian drugs, chemotherapy, antihypertensives, diuretics, opioids ${r(1)}.</p></div>
<div><h4>Other causes</h4><p>Head-and-neck radiotherapy; Sjögren disease; HIV; uncontrolled diabetes; sarcoidosis, amyloidosis, TB, leprosy; mouth breathing; cannabis, methamphetamine, tobacco ${r(1)}.</p></div>
<div><h4>Check</h4><p>Dry, sticky mucosa; tongue blade sticks; candida; decay at the gum line or tooth tips. Spit test: normal 0.3–0.4 mL/min; 0.1 mL/min = significant ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Remove or change the drug; sip water, xylitol gum, saliva substitute; pilocarpine/cevimeline; daily fluoride and nightly fluoride trays ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No separate STG section; the STG lists xerostomia as a feature of oral submucous fibrosis (betel/areca chewing) and advises plenty of water for saliva ${r(2)} ${P("oral-lesions", "Oral lesions")}. NEML 2025 has pilocarpine only as 2% eye drops; saliva substitutes, cevimeline and fluoride gels were not found ${r(3)}. Practical options: medicine review (especially amitriptyline, chlorpheniramine, antipsychotics), sips of water, sugar-free gum, petroleum jelly for lips, fluoride toothpaste twice daily, dental review for early decay ${r(1)} ${LB.loc()}. Treat thrush with ${dr("nystatin")} (STG) ${r(2)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Definition", "Dry mouth from reduced or absent salivary flow " + r(1)],
["Frequency", "About 20% of older adults — because of medicines, not age itself " + r(1)],
["Effects", "Discomfort, difficulty speaking and swallowing, denture problems, halitosis, low oral pH, bacterial overgrowth, rampant caries, candidiasis " + r(1)],
["Course", "Drug-related: resolves on stopping. Chemotherapy: ends after therapy. Radiation ≥ 5200 cGy: severe and permanent " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Stimulation of the oral mucosa (and taste, smell, even anxiety via cortical input) signals the salivatory nuclei in the medulla. Efferent parasympathetic fibres release acetylcholine onto muscarinic M3 receptors in the salivary glands, increasing saliva production. Anticholinergic drugs block this; radiation destroys acinar tissue; Sjögren disease and infiltrative diseases (sarcoidosis, amyloidosis, TB) replace glandular tissue. Without saliva's buffering, washing and antimicrobial action, oral pH falls and cariogenic bacteria and <i>Candida</i> flourish ${r(1)}.</p>
<p>Pilocarpine and cevimeline are cholinergic agonists that stimulate remaining gland tissue; cevimeline has less M2 (cardiac) activity and a longer half-life ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Ageing as cause", "Merck: dry mouth in older people mostly reflects medicines, not age " + r(1)],
["Antihistamines and decongestants", "Avoid in dry mouth — they worsen it " + r(1)],
["Pilocarpine availability (Bhutan)", "Only eye drops on NEML; oral tablets not listed " + r(3) + " " + LB.loc()],
["Night-time vs daytime drug dosing", "Shift doses so peak effect is daytime — night dryness causes more caries " + r(1)],
["Antidepressant choice", "SSRIs cause less dryness than tricyclics " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Dry, sticky or burning mouth; thick, stringy or foamy saliva ${r(1)}.</li>
<li>Difficulty speaking, chewing, swallowing dry food; dentures loose or sore ${r(1)}.</li>
<li>Halitosis; altered taste ${r(1)} ${P("halitosis", "Halitosis")}.</li>
<li>Caries in unusual places — margins of fillings, gum line, incisal edges, cusp tips ${r(1)}.</li>
<li>Candidiasis — usually red atrophic patches and smooth tongue; white curds less common ${r(1)}.</li>
<li>Only on waking → mouth breathing in a dry room ${r(1)}.</li>
<li>With dry eyes, dry skin, rash or joint pain (especially in women) → think Sjögren ${r(1)} ${P("sjogren-syndrome", "Sjögren")}.</li>
<li>Abrupt onset after head and neck trauma → nerve damage ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Cause", "Clue"], [
["Medicine", "Started a new drug; resolves on stopping " + r(1)],
["Radiotherapy", "Head-and-neck cancer treatment; dryness within weeks " + r(1)],
["Sjögren disease", "Dry eyes, joints, rash, parotid swelling " + r(1) + " " + P("sjogren-syndrome", "Sjögren")],
["HIV", "Risk factors; parotid enlargement " + r(1) + " " + P("hiv-adult", "HIV")],
["Uncontrolled diabetes / dehydration", "Thirst, polyuria; vomiting or diarrhoea " + r(1) + " " + P("dm-adult", "Diabetes")],
["Sarcoidosis, amyloidosis, TB, leprosy", "Systemic features; lip biopsy " + r(1)],
["Mouth breathing / CPAP", "Worse on waking " + r(1)],
["Methamphetamine use", "Decay out of proportion, bruxism " + r(1) + " " + P("substance-use-adult", "Substance use")],
["Burning mouth syndrome", "Burning with normal mucosa; subjective dryness " + P("burning-mouth-syndrome", "Burning mouth")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Medicine and drug history</b> including over-the-counter and recreational drugs ${r(1)}.</li>
<li><b>Tongue blade test:</b> hold against cheek mucosa for 10 seconds — falls off at once if flow normal; the harder to remove, the drier ${r(1)}.</li>
<li><b>Lipstick sign:</b> lipstick sticks to front teeth ${r(1)}.</li>
<li><b>Gland massage:</b> dry the duct openings, palpate parotid, submandibular and sublingual glands, watch for flow ${r(1)}.</li>
<li><b>Spit test:</b> after emptying the mouth, collect all saliva — normal 0.3–0.4 mL/min; significant xerostomia 0.1 mL/min ${r(1)}.</li>
<li><b>Sialometry</b> (stimulated parotid flow normal 0.4–1.5 mL/min/gland) if doubtful; also tracks response ${r(1)}.</li>
<li>Cause unclear: <b>minor salivary gland biopsy</b> (lower lip) for Sjögren, sarcoidosis, amyloidosis, TB, cancer; <b>HIV test</b> ${r(1)}.</li>
<li>No further tests if dryness followed a new drug and stopped on withdrawal, or appeared within weeks of radiotherapy ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Dry mouth cause and care planner", html: `<div class="calc" data-calc="xeroplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>1. Treat the cause</h4>
<ul>
<li>Stop or change offending medicines and recreational drugs where possible ${r(1)}.</li>
<li>If the drug must continue: schedule so peak effect is daytime; use liquid forms; avoid sublingual forms; moisten mouth before swallowing tablets or using sublingual nitroglycerin ${r(1)}.</li>
<li>Avoid decongestants and antihistamines ${r(1)}.</li>
<li>CPAP users: use the humidifier; oral appliance users: room humidifier ${r(1)}.</li>
</ul>
<h4>2. Increase saliva</h4>
<ul>
<li>Sugar-free sips, xylitol gum, sugarless candy ${r(1)}.</li>
<li>Cholinergic agonists: ${dr("pilocarpine")} (oral) after excluding eye and cardiorespiratory contraindications — sweating, flushing, polyuria; cevimeline — nausea ${r(1)} ${LB.exp("PILOCARPINE ORAL DOSE")}.</li>
</ul>
<h4>3. Replace saliva</h4>
<ul>
<li>Saliva substitutes with carboxymethylcellulose, hydroxyethylcellulose or glycerin ${r(1)}.</li>
<li>Petroleum jelly on lips and under dentures ${r(1)}.</li>
<li>Cold-air humidifier at night for mouth breathers ${r(1)}.</li>
</ul>
<h4>4. Protect the teeth</h4>
<ul>
<li>Brush and floss regularly, including just before bed; daily fluoride rinse or gel; calcium-phosphate toothpaste ${r(1)}.</li>
<li><b>Most effective:</b> sleep with custom trays of 1.1% sodium fluoride or 0.4% stannous fluoride; 5% sodium fluoride varnish 2–4 times a year ${r(1)}.</li>
<li>More frequent dental cleaning ${r(1)} ${P("dental-caries", "Caries")}.</li>
<li>Avoid sugary and acidic foods (especially near bedtime) and dry, spicy, astringent, very hot or cold foods ${r(1)}.</li>
</ul>
<h4>5. Treat candidiasis</h4>
<ul><li>${dr("nystatin")} 100,000 IU/mL 6-hourly for 7–14 days (STG); severe/immunocompromised: ${dr("fluconazole")} 150 mg daily 7 days ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("pilocarpine") + " (oral)", "Saliva stimulant; not for uncontrolled asthma or eye disease " + r(1) + " " + LB.exp("PILOCARPINE CONTRAINDICATIONS DETAIL")],
["Cevimeline", "Saliva stimulant; less cardiac effect " + r(1)],
["Saliva substitutes (CMC, HEC, glycerin)", "Symptom relief " + r(1)],
["1.1% NaF / 0.4% SnF2 gel in trays; 5% NaF varnish", "Caries prevention " + r(1)],
[dr("nystatin") + ", " + dr("fluconazole"), "Oral candidiasis " + r(2)],
["Xylitol gum", "Stimulates flow " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults:</b> review polypharmacy; candidiasis under dentures; root caries ${r(1)}.</li>
<li><b>Head-and-neck radiotherapy:</b> lifelong fluoride and dental surveillance ${r(1)}.</li>
<li><b>Chemotherapy:</b> dryness and stomatitis usually resolve after therapy ${r(1)} ${P("chemo-symptoms", "Chemo symptoms")}.</li>
<li><b>Palliative care:</b> frequent mouth care, sips, lip lubricant ${LB.exp("PALLIATIVE DRY MOUTH")}.</li>
<li><b>Children:</b> rare — think dehydration, mouth breathing, anticholinergic overdose ${LB.exp("CHILD XEROSTOMIA CAUSES")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["78-year-old on amitriptyline, chlorpheniramine and furosemide with sore dentures and rampant root caries", "Medicine review (stop antihistamine, consider SSRI), petroleum jelly under denture, fluoride trays, dental review " + r(1)],
["Woman, 45, dry mouth, gritty eyes and joint pains", "Suspect Sjögren: serology, lip biopsy, rheumatology " + r(1)],
["Head-and-neck cancer survivor with new cavities every visit", "Nightly fluoride trays + varnish 2–4×/year + saliva substitutes " + r(1)],
["Young man with severe decay out of proportion and bruxism", "Ask about methamphetamine " + r(1)],
["Dry mouth only on waking", "Mouth breathing; cold-air humidifier; CPAP humidifier if used " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Rampant caries, tooth loss ${r(1)}.</li>
<li>Oral candidiasis, halitosis ${r(1)}.</li>
<li>Denture intolerance, mucosal trauma, swallowing difficulty, poor nutrition ${r(1)} ${LB.exp("NUTRITION XEROSTOMIA")}.</li>
<li>Drug-induced dryness usually reverses; high-dose radiotherapy dryness is permanent ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Recheck after medicine change ${r(1)}.</li>
<li>Repeat flow measurement to judge response ${r(1)}.</li>
<li>More frequent preventive dental visits ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Dry mouth", [F.s("Drug, radiation, trauma history; dry eyes/skin/joints; HIV risk"), F.a, F.d("Clear drug or radiation cause?"), F.a, F.b([["Yes", F.s("Stop/change drug; no further tests")], ["No", F.s("Spit test, gland massage; lip biopsy, HIV test, Sjögren serology")]]), F.a, F.s("Saliva stimulants, substitutes, humidifier"), F.a, F.e("Fluoride trays/varnish; treat candida; frequent dental review")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Blaming age", "Drug cause missed", "Review every medicine " + r(1)],
["Antihistamine for 'mouth discomfort'", "Worsens dryness", "Avoid antihistamines and decongestants " + r(1)],
["Sugary sweets to stimulate saliva", "Rampant caries", "Xylitol / sugar-free " + r(1)],
["No dental referral", "Root caries progress quietly", "Fluoride plan, frequent cleaning " + r(1)],
["Missing Sjögren", "Lymphoma risk unmonitored", "Ask about eyes, joints, rash " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest cause of dry mouth?", "Medicines, especially anticholinergics.")}
${qa("Intern/MO", "Normal unstimulated whole saliva flow?", "About 0.3–0.4 mL/min; 0.1 mL/min = significant xerostomia.")}
${qa("Registrar", "Best tissue for biopsy if systemic cause suspected?", "Minor salivary glands of the lower lip.")}
${qa("Registrar", "Most effective caries prevention in severe dry mouth?", "Nightly custom trays with 1.1% NaF or 0.4% SnF2, plus varnish 2–4 times a year.")}
${qa("Specialist", "Why might cevimeline be preferred over pilocarpine?", "Less M2 (cardiac) activity and longer half-life.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Xerostomia. Hennessy BJ. Mar 2026 (updated Oct 2026). <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/xerostomia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. Chapter 17 Dental: 17.4.1 Oral candidiasis; OSMF; 17.12 Oral hygiene.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck xerostomia", "<span class='pass'>Read</span>", "Oct 2026"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No dry-mouth section; pilocarpine eye drops only"],
["Pilocarpine oral dose, palliative and child details", "<span class='warn'>Open</span>", "Not in source; marked for review"]
])}` }
]
});
})();
