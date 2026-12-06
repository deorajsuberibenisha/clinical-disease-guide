/* Halitosis (bad breath). NEW disease (batch N-37, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Halitosis (2026: anaerobic gram-negative bacteria make volatile sulfur compounds;
   periodontal pockets and dorsal posterior tongue; dry mouth, anticholinergics, Sjögren; most cases intraoral; commonest causes
   periodontal disease, smoking, foods; GI causes rare — GERD, Zenker, stomach cancer; DKA fruity, liver failure mousy, renal failure
   urine/ammonia; table of causes; organoleptic test ~10 cm, mouth vs nose, spoon tongue scraping ~5 cm; avoid pungent food ~48 h before;
   red flags fever, purulent nasal discharge or sputum, oral lesions; testing rarely needed; treatment — dentist, brushing, flossing,
   tongue cleaning, chlorhexidine or cetylpyridinium rinses, chlorine/zinc rinses neutralise sulfur, limited benefit; psychogenic
   halitosis → psychiatric consultation; older adults — dry-mouth drugs, oral cancer); Bollen & Beikler, Int J Oral Sci 2012 (full text:
   ~85% oral origin; Belgian 2000-patient series 76% oral — tongue coating 43%, gingivitis/periodontitis 11%, both 18%; ENT up to 10%,
   tonsils 3%; tonsilloliths never a reason for tonsillectomy alone; morning breath; tongue scraper; CHX + CPC + zinc rinse effective but
   stains; trimethylaminuria fishy); Cochrane 2019 (Kumbargere Nagraj) cited by Merck. Bhutan STG 2024 §17.1 Toothache and §17.5 Aphthous
   ulceration list bad breath as a sign; §17.5 advises mild alcohol-free mouthwash; §17.1 warm salt-water rinse. NEML 2025: no
   chlorhexidine mouthwash found. */
registerPage({
id: "halitosis",
title: "Halitosis — Bad Breath",
subtitle: "Most bad breath comes from the mouth: tongue coating and gum disease. Smell the breath (mouth vs nose), look in the mouth and nose, and send to a dentist. Brush teeth and tongue, floss, and add an antibacterial or zinc rinse. Look further only if there are red flags — fever, pus from nose or chest, or a mouth lesion",
age: "Adults and children", specs: ["dental", "ent", "medicine"],
keywords: ["halitosis", "bad breath", "mouth odour", "oral malodour", "foetor oris", "tongue coating", "tongue scraping", "volatile sulfur compounds", "pseudohalitosis", "halitophobia", "tonsil stones", "tonsillolith", "morning breath", "fishy breath", "trimethylaminuria"],
related: ["gum-disease", "oral-health", "toothache", "oral-lesions", "rhinosinusitis-adult", "ent-foreignbody", "gerd-adult", "bronchiectasis-adult", "lung-abscess-adult", "dka-adult", "cirrhosis-adult", "ckd-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Halitosis is a frequent or persistent unpleasant breath odour. It is usually caused by bacteria breaking down food and cells in the mouth, producing <b>volatile sulfur compounds</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Where from</h4><p>About <b>85% from the mouth</b>: tongue coating (most common), gingivitis, periodontitis (Bollen 2012).</p></div>
<div><h4>Other sources</h4><p>Nose and sinuses, tonsils, lungs (abscess, bronchiectasis), Zenker diverticulum, reflux — less common.</p></div>
<div><h4>Smell test</h4><p>Smell mouth breath, then nose breath. Worse from mouth → oral. Worse from nose → nose/sinus. Both → systemic or lung.</p></div>
<div><h4>Red flags</h4><p>Fever; purulent nasal discharge or sputum; a visible or palpable mouth lesion (Merck).</p></div>
<div><h4>Treatment</h4><p>Dentist; brushing, flossing, <b>tongue cleaning</b>; rinse with chlorhexidine, cetylpyridinium or zinc as an extra.</p></div>
<div><h4>No smell found?</h4><p>Pseudohalitosis or halitophobia — reassure, explain; psychiatric help if fixed belief.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 lists bad breath as a sign in <b>§17.1 Toothache</b> (dental infection) and in <b>§17.5</b> (mouth ulcers and infections), and advises warm salt-water rinses and a mild, alcohol-free mouthwash with good oral hygiene. Dental units at district hospitals can scale teeth and treat gum disease. Chlorhexidine mouthwash was not found in NEML 2025 — it is sold in pharmacies. Doma (betel nut) chewing and smoking are common local causes of oral disease and bad breath. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Source", "Examples", "Suggestive findings (Merck)"], [
["Mouth (most)", "Tongue coating, gingivitis, periodontitis, dental caries, food impaction, dentures", "Malodorous tongue scrapings; bleeding gums, pus"],
["Mouth (rare, serious)", "Necrotic oral cancer", "Visible lesion; older smoker or drinker"],
["Dry mouth", "Anticholinergic drugs, Sjögren disease, mouth breathing", "Dry sticky mucosa, foamy saliva"],
["Nose and sinus", "Sinusitis, nasal foreign body (children), nasopharyngeal cancer", "Purulent or bloody discharge; smell worse from nose"],
["Tonsils", "Tonsillitis, tonsil stones", "Crypts, tonsilloliths (Bollen)"],
["Lungs", "Lung abscess, bronchiectasis, inhaled foreign body", "Productive cough, fever"],
["Oesophagus/stomach", "Zenker diverticulum, GERD, stomach cancer", "Regurgitation of undigested food"],
["Food and habits", "Garlic, onion, alcohol, tobacco", "History; trial of avoidance"],
["Psychogenic", "Halitophobia, pseudohalitosis", "Odour not detected by others"]])}
${tbl(["Systemic odours (not true foul halitosis)", "Smell"], [
["Diabetic ketoacidosis", "Sweet, fruity (acetone)"],
["Liver failure", "Mousy, musty (foetor hepaticus)"],
["Kidney failure", "Urine or ammonia"],
["Trimethylaminuria", "Fishy (Bollen)"]])}
<p>In a Belgian series of 2000 patients, 76% had oral causes: tongue coating 43%, gum disease 11%, both 18%. ENT causes account for up to 10% (tonsils 3%).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Oral malodour", [F.s("Food debris, dead cells, saliva proteins on the back of the tongue and in gum pockets"), F.a, F.e("Anaerobic gram-negative bacteria break down sulfur-containing amino acids"), F.a, F.e("Hydrogen sulfide, methyl mercaptan (volatile sulfur compounds)"), F.a, F.e("Worse with dry mouth, stagnant saliva, high salivary pH; 'morning breath' from low saliva at night")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Bollen 2012", "This guide"], [
["Mouthwash", "Antimicrobial or zinc rinses helpful as adjunct, limited benefit", "CHX + CPC + zinc rinse reduced odour but stains", "Use as add-on, not instead of brushing and tongue cleaning"],
["Tongue cleaning", "Brush tongue with toothbrush or scraper", "Scraper advised; weak evidence that scrapers beat brushes", "Either; daily"],
["Tonsillectomy", "—", "Only if oral hygiene fails; tonsil stones alone are not a reason", "Rarely"]])}
` },

{ id: "presentation", title: "Clinical assessment", html: `
<p><b>History</b> (Merck): how long, how bad, whether <b>other people</b> have noticed; oral hygiene; foods, alcohol, tobacco; nasal discharge, facial pain; productive cough, fever; regurgitation of undigested food; dry mouth and dry eyes; drugs causing dry mouth.${r(1)}</p>
<p><b>Examination</b>: temperature; nose (discharge, foreign body); mouth (gums, teeth, tongue coating, ulcers, lumps, dryness); tonsils; pharynx.</p>
<p><b>Organoleptic (smell) test</b>: ideally no pungent food for about 48 hours and nothing by mouth or smoking just before. The patient breathes out about 10 cm from the examiner's nose — first through the mouth, then through the nose with the mouth closed. If unclear, scrape the back of the tongue with a plastic spoon and smell it at about 5 cm (Merck).</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Situation", "Think of"], [
["Child with one-sided smelly nasal discharge", "Nasal foreign body"],
["Fever and foul sputum", "Lung abscess, bronchiectasis, aspiration"],
["Older smoker with mouth ulcer that will not heal", "Oral cancer — biopsy"],
["Patient smells nothing wrong to others", "Pseudohalitosis, halitophobia"],
["Fruity breath, vomiting, high glucose", "DKA — emergency"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Usually none: history and examination are enough. Test only when an underlying disease is suspected (Merck):${r(1)}</p>
${tbl(["Suspected cause", "Test"], [
["Sinusitis, nasopharyngeal lesion", "Nasal endoscopy, CT sinuses"],
["Lung infection", "Chest X-ray, sputum culture; sometimes CT or bronchoscopy"],
["Zenker diverticulum, reflux", "Barium swallow, upper GI endoscopy"],
["Oral lesion", "Biopsy; CT or MRI"],
["Systemic odour", "Glucose and ketones, LFT, creatinine"]])}
<p>Sulfur monitors and gas chromatography are research or specialist tools, not routine.</p>
` },

{ id: "staging", title: "Source finder tool", html: `
<p>Choose where the smell is worst and tick the findings.</p>
<div class="calc" data-calc="halplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Treat the cause</b>: dentist for professional cleaning, gum treatment and caries (Merck); treat sinusitis, remove a nasal foreign body, manage lung disease or reflux.${r(1)}</li>
<li><b>Oral hygiene every day</b>: brush teeth twice daily, floss between teeth, and <b>clean the back of the tongue</b> with the toothbrush or a scraper (pull the tongue out to avoid gagging).${r(2)}</li>
<li><b>Mouth rinse as an extra</b>: chlorhexidine or cetylpyridinium chloride reduce tongue bacteria; zinc or chlorine rinses neutralise sulfur compounds. Benefit is limited without brushing (Merck; Cochrane 2019).${r(3)}</li>
<li><b>Dry mouth</b>: review anticholinergic drugs; sip water; sugar-free gum.</li>
<li><b>Stop smoking and doma chewing</b>; limit garlic, onion, alcohol if they are the cause.</li>
<li><b>Dentures</b>: clean daily, remove at night.</li>
<li><b>Psychogenic halitosis</b>: explain the normal test; refer for psychiatric or psychological help if the belief is fixed (Merck).</li>
</ol>
` },

{ id: "drugs", title: "Products", html: `
${tbl(["Product", "Use", "Notes"], [
["Chlorhexidine mouth rinse (pharmacy)", "Short courses for gum disease and tongue bacteria", "Brown staining of teeth and tongue, taste change (Bollen)"],
["Cetylpyridinium chloride rinse", "Antibacterial rinse", "Mild"],
["Zinc-containing rinse or toothpaste", "Neutralises sulfur compounds", "Effect lasts a limited time (Bollen)"],
["Warm salt-water rinse", "Bhutan STG §17.1 advice for dental pain", "Cheap, safe"],
[dr("metronidazole"), "Only for acute necrotising gum infection or dental abscess (with dental care)", "Not for simple bad breath"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "One-sided smelly nasal discharge = foreign body until proven otherwise (Merck); tonsillitis"],
["Older adults", "Dry-mouth drugs, poor dexterity (arthritis, Parkinson's) → poor hygiene; oral cancer more likely (Merck)"],
["Diabetes", "Gum disease commoner; fruity breath may mean ketoacidosis"],
["Pregnancy", "Pregnancy gingivitis — dental check"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young woman sure she has bad breath; nobody can smell it", "Do the smell test with her; explain; avoid unneeded tests; psychological support if persistent"],
["Man with bad breath and bleeding gums", "Periodontitis — dental referral, scaling, daily brushing and flossing"],
["Bad breath and cough with foul sputum after a drinking binge", "Lung abscess — chest X-ray"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Social embarrassment, anxiety, isolation</li><li>Missed underlying disease (oral cancer, lung abscess) if not examined</li><li>Tooth staining from long chlorhexidine use</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review after a few weeks of good oral hygiene and dental treatment. If still present, repeat the smell test and look for nose, throat and lung causes.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Coated tongue", src: "images/coated-tongue.jpg", mod: "Clinical photograph", ctx: "Oral examination", loc: "Dorsum of tongue", find: "Thick whitish coating on the tongue", interp: "Tongue coating is the commonest source of oral malodour; clean the back of the tongue daily", by: "Grook da oger", page: "https://commons.wikimedia.org/wiki/File:Langue_saburrale.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bad breath", [F.s("History, oral and nasal examination, smell test"), F.a, F.d("Red flag (fever, pus from nose or chest, mouth lesion)?"), F.a, F.b([["Yes", F.e("Investigate: sinus, chest X-ray, biopsy")], ["No", F.d("Odour detected?")]]), F.a, F.b([["Yes", F.ok("Oral cause likely: dentist, brushing, tongue cleaning, rinse")], ["No", F.e("Pseudohalitosis / halitophobia: explain, support")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Mouthwash alone", "Odour returns", "Brush teeth and tongue, floss"],
["Blaming the stomach", "Gut causes are rare", "Look in the mouth first"],
["Not smelling the breath", "Missed pseudohalitosis", "Organoleptic test"],
["Missing a nasal foreign body in a child", "Infection persists", "Look in the nose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest source of bad breath?", "The mouth — especially tongue coating and gum disease.")}
${qa("Intern/MO", "Smell worse through the nose than the mouth suggests?", "A nasal or sinus cause.")}
${qa("Intern/MO", "Three red flags in halitosis?", "Fever, purulent nasal discharge or sputum, oral lesions.")}
${qa("Specialist", "Fishy breath odour suggests which metabolic disorder?", "Trimethylaminuria.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Halitosis. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/halitosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Bollen CM, Beikler T. Halitosis: the multidisciplinary approach. Int J Oral Sci 2012;4(2):55–63. <a href="https://doi.org/10.1038/ijos.2012.39" target="_blank" rel="noopener">doi:10.1038/ijos.2012.39</a></li>
<li id="ref-3">Kumbargere Nagraj S, Eachempati P, Uma E, et al. Interventions for managing halitosis. Cochrane Database Syst Rev 2019;12:CD012213. <a href="https://doi.org/10.1002/14651858.CD012213.pub2" target="_blank" rel="noopener">doi:10.1002/14651858.CD012213.pub2</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, chapter 17 (oral health).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Causes, smell test, red flags, treatment"],
["Bollen 2012", "<span class='pass'>Read directly</span>", "Full text (PMC3412664)"],
["Cochrane 2019", "<span class='unv'>Not read</span>", "Cited via Merck; abstract not read"],
["Bhutan STG §17.1, §17.5", "<span class='pass'>Read directly</span>", "Bad breath sign; rinse advice"],
["Doma, dentures, sugar-free gum advice", "<span class='unv'>Not read</span>", "Practice advice, not in sources read"],
["Metronidazole indication", "<span class='unv'>Not read</span>", "Practice; see gum disease and toothache pages"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "halplan"]], "qc")}` }
]
});
