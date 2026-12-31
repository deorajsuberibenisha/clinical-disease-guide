/* Broncholithiasis — NEW (batch N-414, 22 Dec 2026). Related: haemoptysis-adult, tb-adult, histoplasmosis-talaromycosis, bronchiectasis-adult, foreign-body-aspiration, neuroendocrine-tumours, lung-cancer-adult, pneumonia-adult, tracheobronchomalacia-adult. Sources (search summaries): RadioGraphics 2002 Broncholithiasis review with radiologic-pathologic correlation (causes, CT criteria); J Thorac Dis Management of broncholithiasis (PMC6218369 — presentations, bronchoscopic visualisation 28–56%, management factors, historical surgery); PMC4480076 (CT case); QxMD 12376611. Lithoptysis frequency, middle lobe predilection, obstructive features, haemorrhage risk with extraction, rigid bronchoscopy/laser, surgical indications, TB evaluation, differential recalled, marked. Calculator: blcalc. */
registerPage({
id: "broncholithiasis",
title: "Broncholithiasis",
subtitle: "RadioGraphics 2002 and J Thorac Dis review (via search summary): calcified peribronchial lymph node erodes into airway, usually after histoplasmosis or tuberculosis; rarer — calcified cartilage, migrated pleural plaque; presentations silent to serious — cough with \"gravel\", recurrent pneumonia, haemoptysis, bronchoesophageal fistula; CT strongly suggestive — calcified endobronchial/peribronchial node, bronchiectasis/post-obstructive change, no soft-tissue mass; bronchoscopy confirms but broncholith seen in only 28–56%; management depends on symptoms, size, airway wall relation and adjacent structures; historical surgery — lobectomy, bilobectomy, thoracotomy; transbronchial excision in selected. Recalled: lithoptysis (coughing up stones) pathognomonic but uncommon (~15–20%); right middle lobe syndrome common site (right middle lobe bronchus, lymph node anatomy); wheeze, atelectasis, obstructive pneumonitis; massive haemoptysis from erosion of bronchial/pulmonary artery — risk with forceful bronchoscopic extraction of embedded stones; free (loose) stones removed bronchoscopically (rigid preferred, forceps/basket, laser lithotripsy); embedded stones — surgery if complications (fistula, bleeding, bronchiectasis, suspected malignancy); TB endemic areas — evaluate for active TB (sputum), treat infection with antibiotics; differential — endobronchial carcinoid (may calcify), carcinoma, foreign body, calcified tumour.",
age: "Adults", specs: ["resp","surg","id"],
keywords: ["broncholithiasis","broncholith","lithoptysis","coughing up stones","calcified lymph node eroding bronchus","right middle lobe syndrome","calcified node airway","stone in bronchus","post tb calcified node haemoptysis"],
related: ["haemoptysis-adult","tb-adult","histoplasmosis-talaromycosis","bronchiectasis-adult","foreign-body-aspiration","neuroendocrine-tumours","lung-cancer-adult","pneumonia-adult","tracheobronchomalacia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A person with old TB (or histoplasmosis) who coughs up small stones or "gravel", or has recurrent pneumonia, wheeze or haemoptysis in one lobe (often the right middle lobe), may have broncholithiasis — a calcified lymph node eroding into the bronchus; CT shows a calcified node in or next to the airway with distal collapse or bronchiectasis; loose stones can be removed bronchoscopically, but embedded stones or complications (bleeding, fistula) need thoracic surgery — never pull hard on an embedded stone.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Old TB/histo.</p></div>
<div><h4>Sign</h4><p>Lithoptysis.</p></div>
<div><h4>CT</h4><p>Calcified node.</p></div>
<div><h4>Site</h4><p>Middle lobe.</p></div>
<div><h4>Loose</h4><p>Bronchoscopy.</p></div>
<div><h4>Embedded</h4><p>Surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, with high past TB burden, recurrent lobar pneumonia or haemoptysis with calcified hilar nodes on CT should prompt sputum TB testing (GeneXpert) and respiratory review at JDWNRH; bronchoscopic extraction of embedded stones should only be done where thoracic surgery is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; about 0.1–0.2% of lung diseases in surgical series (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Granulomatous lymphadenitis heals with calcification; respiratory and cardiac motion erodes the calcified node through the bronchial wall, causing obstruction, inflammation, bleeding or fistula.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bronchoscopic vs surgical removal for partially embedded stones.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chronic cough, lithoptysis, wheeze.</li><li>Haemoptysis (can be massive).</li><li>Recurrent pneumonia, atelectasis, bronchiectasis.</li><li>Fistula: cough on swallowing.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Carcinoid tumour", "Enhancing mass, may calcify"],["Lung cancer", "Soft-tissue mass, older smoker"],["Foreign body", "History of aspiration"],["Active TB", "Sputum positive, cavitation"],["Bronchiectasis (other)", "Diffuse, no calcified node"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT chest (thin section).</li><li>Bronchoscopy; sputum for TB/fungi.</li><li>Contrast swallow if fistula suspected.</li></ul>
` },

{ id: "staging", title: "Broncholithiasis tool", html: `
<p>Tick findings: the tool suggests management.</p>
<div class="calc" data-calc="blcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic: observe.${r(1,2)}</li><li>Loose stone: bronchoscopic removal (rigid preferred).</li><li>Embedded with complications: segmentectomy/lobectomy, fistula repair.</li><li>Treat infection (${dr("coamoxiclav")}); exclude/treat active TB.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics for obstructive pneumonia; ${dr("tranexamic_acid")} for haemoptysis while planning definitive treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>TB-endemic regions: higher prevalence.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Massive haemoptysis", "Airway protection, bronchial artery embolisation, surgery"],["Stone partially embedded", "Do not force — surgical team"],["Cough on drinking", "Bronchoesophageal fistula — imaging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Massive haemoptysis, fistula, post-obstructive pneumonia, bronchiectasis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT if symptoms recur.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lithoptysis/recurrent lobar pneumonia", [F.s("CT chest"), F.a, F.d("Calcified endobronchial node — loose?"), F.b([["Loose", F.e("Bronchoscopic removal")], ["Embedded + complications", F.e("Surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Forceful extraction", "Massive bleeding", "Remove loose stones only"],["Calling it tumour without CT", "Wrong surgery", "Thin-section CT"],["Missing active TB", "Spread", "Sputum testing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pathognomonic symptom?", "Lithoptysis.")}
${qa("Intern/MO", "Usual causes?", "Healed TB or histoplasmosis.")}
${qa("Specialist", "Main risk of bronchoscopic removal?", "Massive haemorrhage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Management of broncholithiasis (J Thorac Dis, via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6218369" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Broncholithiasis: review of the causes (RadioGraphics, via search summary). <a href="https://pubs.rsna.org/doi/full/10.1148/radiographics.22.suppl_1.g02oc07s199" target="_blank" rel="noopener">RSNA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, CT criteria, complications, management factors", "<span class='warn'>Search summary</span>", "Reviews"],["Lithoptysis frequency, bronchoscopy technique, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "blcalc"]], "qc")}
` }
]
});
