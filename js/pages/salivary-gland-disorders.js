/* Salivary gland disorders: stones (sialolithiasis), bacterial sialadenitis, juvenile recurrent parotitis and salivary gland tumours.
   NEW disease (batch N-48, 6 Dec 2026).
   Sources read directly: Merck Manual Professional "Salivary Stones" (Jun 2026: 80% submandibular/Wharton duct, rest mostly parotid,
   ~1% sublingual; multiple in ~25%; swelling and pain after eating; CT, ultrasound (sens 60–95%, spec 85–100%), MRI > 90%;
   sialagogues every 2–3 h, massage, hydration, analgesia; probing; sialendoscopy for stones up to 5 mm; transoral removal or gland
   excision; early antistaphylococcal antibiotics prevent sialadenitis). Merck "Sialadenitis" (Jun 2026, updated Oct 2026: S. aureus most
   common, also streptococci, coliforms, anaerobes; MRSA in nursing-home elderly; risk groups; fever, unilateral pain, firm tender gland,
   pus from duct; dicloxacillin 250 mg qid, first-generation cephalosporin or clindamycin; vancomycin for MRSA; abscess drainage;
   chlorhexidine 0.12% tds; ultrasound first-line, preferred in children; juvenile recurrent parotitis age 4–6, resolves by puberty,
   second commonest childhood parotitis after mumps). Merck "Salivary Gland Tumors" (Sept 2024: 85% parotid; 75–80% benign; smaller
   glands higher malignancy risk; pleomorphic adenoma commonest, can transform after 15–20 years; Warthin tumour; mucoepidermoid
   commonest cancer — 5-year survival > 90% low grade, < 50% high grade; adenoid cystic — pain, facial palsy, late lung metastases; red
   flags; FNA; CT/MRI; surgery ± radiotherapy). Koch et al., J Clin Med 2021 (full text PMC8746135: stones 40–60% of submandibular and
   70–85% of parotid obstructive disease; up to 80% submandibular; high-resolution ultrasound the primary diagnostic tool; gland-
   preserving techniques — transoral duct surgery, sialendoscopy, intraductal lithotripsy, ESWL; gland resection increasingly rare).
   van Herpen et al., ESMO–EURACAN guideline 2022 (full text PMC9808465: incidence 0.69/100,000; sixth–seventh decade; ultrasound-guided
   FNA distinguishes benign from malignant in 90%; core biopsy next; avoid open biopsy; MRI preferred; complete excision with free
   margins). Bhutan: STG 2024 has no salivary gland section; NEML 2025: cloxacillin, cefalexin, cefazolin, vancomycin, ibuprofen,
   paracetamol (no dicloxacillin or clindamycin). */
registerPage({
id: "salivary-gland-disorders",
title: "Salivary Gland Disorders (Stones, Sialadenitis, Tumours)",
subtitle: "Swelling of the parotid (in front of the ear) or submandibular gland (under the jaw). Stones cause swelling and pain at mealtimes. Bacterial infection causes a hot, tender gland with pus from the duct. Tumours are usually painless, slow lumps, most of them benign — but pain, fast growth, fixation or facial weakness suggest cancer.",
age: "Adults and children (juvenile recurrent parotitis)", specs: ["ent", "surg", "medicine"],
keywords: ["salivary gland", "salivary stone", "sialolithiasis", "sialolith", "submandibular stone", "Wharton duct", "Stensen duct", "sialadenitis", "suppurative parotitis", "bacterial parotitis", "parotid swelling", "parotid lump", "parotid tumour", "pleomorphic adenoma", "Warthin tumour", "mucoepidermoid carcinoma", "adenoid cystic carcinoma", "swelling under the jaw when eating", "juvenile recurrent parotitis", "sialendoscopy", "parotidectomy"],
related: ["mumps", "sjogren-syndrome", "oral-lesions", "lymphnode-adult", "dental-trauma", "oral-health"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">There are three major salivary glands on each side: the <b>parotid</b>, <b>submandibular</b> and <b>sublingual</b>. Their main problems are blockage (stones), infection and tumours (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Stones</h4><p>About 80% in the submandibular gland; swelling and pain with meals (Merck; Koch).</p></div>
<div><h4>Infection</h4><p>Usually <i>Staphylococcus aureus</i>; pus from the duct; antistaphylococcal antibiotic (Merck).</p></div>
<div><h4>Tumours</h4><p>85% in the parotid; 75–80% benign (Merck).</p></div>
<div><h4>First test</h4><p><b>Ultrasound</b> (Koch; Merck; ESMO).</p></div>
<div><h4>Lump work-up</h4><p>Ultrasound-guided fine-needle aspiration, then MRI — never open biopsy (ESMO).</p></div>
<div><h4>Red flags</h4><p>Pain, rapid growth, fixed lump, facial palsy, nodes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no salivary gland section. For bacterial sialadenitis, NEML 2025 has <b>cloxacillin</b> (capsule and injection), <b>cefalexin</b> and <b>cefazolin</b> (first-generation cephalosporins) and <b>vancomycin</b> for MRSA. Dicloxacillin and clindamycin are not listed. Ultrasound is widely available. Fine-needle aspiration cytology, sialendoscopy and parotid surgery are done at JDWNRH or abroad. Refer every persistent salivary lump.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Main conditions", html: `
${tbl(["Condition", "Key facts"], [
["Salivary stones (sialolithiasis)", "Most common cause of obstruction: 40–60% of submandibular and 70–85% of parotid obstructive disease (Koch). Submandibular about 80%, sublingual about 1%; multiple in about 25% (Merck)"],
["Acute bacterial sialadenitis", "Follows reduced saliva flow or a blocked duct; <i>S. aureus</i> most common; also streptococci, coliforms, anaerobes (Merck)"],
["Juvenile recurrent parotitis", "Repeated parotid swelling in children, most often aged 4–6; usually settles by puberty (Merck)"],
["Viral parotitis", "Mumps and others — see the mumps page"],
["Benign tumours", "Pleomorphic adenoma (most common), Warthin tumour, oncocytoma (Merck)"],
["Malignant tumours", "Mucoepidermoid (most common), acinic cell and adenoid cystic carcinoma; incidence 0.69 per 100,000 a year (Merck; ESMO)"],
["Systemic disease", "Sjögren, IgG4-related disease, sarcoidosis, HIV, diabetes, uraemia, medicines (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Salivary gland swelling", [F.s("Duct blocked (stone, stricture) or saliva flow reduced (dehydration, drugs, Sjögren)"), F.a, F.e("Saliva stagnates"), F.a, F.d("Bacteria ascend the duct?"), F.a, F.b([["No", F.e("Meal-time swelling (stone)")], ["Yes", F.e("Acute sialadenitis → abscess if untreated")]]), F.a, F.e("Separately: a slow lump = tumour until proved otherwise")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Koch 2021 / ESMO 2022", "This guide"], [
["Imaging for stones", "CT, ultrasound or sialography; CT and ultrasound highly sensitive", "High-resolution ultrasound is the primary tool (Koch)", "Ultrasound first"],
["Stone removal", "Sialendoscopy preferred; stones up to 5 mm endoscopically; gland excision for hilar stones", "Gland-preserving methods; resection increasingly rare (Koch)", "Preserve the gland when possible"],
["Tumour imaging", "CT and MRI", "MRI preferred; CT if MRI not possible (ESMO)", "MRI where available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Condition", "Features"], [
["Stone", "Swelling and pain after eating, settling over a few hours, sometimes with a gush of saliva; stone may be felt or seen at the duct opening (Merck)"],
["Bacterial sialadenitis", "Fever, chills, one-sided painful swelling; firm, tender, red gland; pus expressed from the duct; a focal soft area suggests abscess (Merck)"],
["Juvenile recurrent parotitis", "Repeated swelling episodes in a child (Merck)"],
["Benign tumour", "Slow, painless, mobile lump (Merck)"],
["Malignant tumour", "Rapid growth, firm fixed nodular mass, ulceration, pain, numbness, facial nerve weakness, neck nodes (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Mumps", "Bilateral, viral prodrome, contacts, unvaccinated"],
["Cervical lymphadenitis or lymphoma", "Node separate from the gland; B symptoms"],
["Dental abscess", "Bad tooth, trismus"],
["Sjögren", "Dry eyes and mouth, anti-Ro; persistent swelling raises lymphoma risk"],
["Masseter hypertrophy", "Firm with clenching; bilateral"],
["Branchial cyst", "Front of sternocleidomastoid"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Ultrasound", "First line for stones and lumps (Koch; ESMO); preferred in children (Merck). Sensitivity for stones 60–95% (Merck)"],
["CT (non-contrast)", "Stones; abscess (Merck)"],
["MRI", "Preferred for suspected cancer, with neck nodes (ESMO); > 90% accurate for stones (Merck)"],
["Pus Gram stain and culture", "Acute sialadenitis (Merck)"],
["Ultrasound-guided FNA", "Any persistent lump: separates benign from malignant in about 90% (ESMO); core biopsy if non-diagnostic"],
["Open biopsy", "<b>Avoid</b> in major glands — tumour spill (ESMO)"],
["Glucose, renal function; anti-Ro, IgG4 if bilateral", "Systemic causes"]])}
` },

{ id: "staging", title: "Salivary swelling sorter", html: `
<p>Describe the swelling; the tool suggests the likely type and next step.</p>
<div class="calc" data-calc="salivaryplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Salivary stones</h4>
<ul>
<li>Conservative: hydration, massage, analgesia, sialagogues such as a lemon wedge or sour sweet every 2–3 hours (Merck).${r(1)}</li>
<li>A stone at the duct opening can be milked out or removed through the mouth (Merck).</li>
<li>Specialist: sialendoscopy (basket or forceps for small mobile stones), intraductal lithotripsy, transoral duct surgery or ESWL. Gland removal only when these fail (Koch; Merck).${r(4)}</li>
<li>Start an antistaphylococcal antibiotic early if infection begins (Merck).</li>
</ul>
<h4>Acute bacterial sialadenitis</h4>
<ul>
<li>Antibiotic active against <i>S. aureus</i>: dicloxacillin 250 mg orally four times a day, a first-generation cephalosporin, or clindamycin (Merck). In Bhutan use ${dr("cloxacillin")} or ${dr("cefalexin")}.</li>
<li>${dr("vancomycin")} if MRSA is likely, e.g. elderly nursing-home residents (Merck).</li>
<li>Hydration, warm compresses, massage, sialagogues; chlorhexidine 0.12% mouth rinse three times a day (Merck).</li>
<li><b>Drain</b> an abscess (Merck).</li>
<li>Chronic or relapsing disease: sialendoscopy; occasionally gland surgery (Merck).</li>
</ul>
<h4>Tumours</h4>
<ul>
<li>All persistent lumps: ultrasound-guided FNA and referral (ESMO).${r(5)}</li>
<li>Benign: surgical excision — incomplete removal often recurs (Merck).</li>
<li>Malignant: complete excision with clear margins, preserving the facial nerve unless it is invaded; radiotherapy for high-grade disease; multidisciplinary head-and-neck team (ESMO; Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use (source)", "Bhutan"], [
["Dicloxacillin", "250 mg orally 4 times a day (Merck)", "Not on NEML — use cloxacillin"],
[dr("cloxacillin"), "Antistaphylococcal penicillin", "NEML"],
[dr("cefalexin"), "First-generation cephalosporin option (Merck: class named)", "NEML"],
[dr("vancomycin"), "MRSA (Merck)", "NEML"],
[dr("ibuprofen") + " / " + dr("paracetamol"), "Pain", "NEML"],
["Chlorhexidine 0.12% mouth rinse", "3 times a day (Merck)", "Check local supply"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Mumps and juvenile recurrent parotitis are the commonest parotid problems; ultrasound first (Merck)"],
["Frail elderly, dehydrated, after surgery, on anticholinergics", "High risk of bacterial parotitis — hydrate, mouth care (Merck)"],
["Sjögren and IgG4 disease", "Recurrent swelling; persistent enlargement in Sjögren raises lymphoma risk"],
["People with gout", "Uric acid stones (Merck)"],
["Older adults with a new lump", "Higher cancer risk in the sixth to seventh decade (ESMO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Swelling under the jaw every time he eats", "Submandibular stone — ultrasound; sialagogues, massage; ENT if it persists"],
["Post-operative elderly patient: hot, swollen parotid, pus from the duct", "Bacterial parotitis — fluids, cloxacillin (vancomycin if MRSA risk), mouth care"],
["Painless parotid lump for 3 years", "Probably pleomorphic adenoma — FNA and surgery (it can turn malignant after 15–20 years, Merck)"],
["Parotid lump with facial droop", "Malignancy until proved otherwise — urgent ENT/oncology"],
["Child with fifth episode of parotid swelling", "Juvenile recurrent parotitis — ultrasound; usually settles by puberty"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Abscess, spread to neck spaces</li><li>Recurrent infection and gland fibrosis</li><li>Malignant change in long-standing pleomorphic adenoma (Merck)</li><li>Facial nerve injury from tumour or surgery</li><li>Late lung metastases in adenoid cystic carcinoma (Merck)</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Stones: review after conservative care and refer if attacks continue. Sialadenitis: review within a few days for response and abscess. Tumours: long-term follow-up by the head-and-neck team. Adenoid cystic carcinoma can recur decades later (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Major salivary glands", src: "images/salivary-glands.svg", mod: "Diagram", ctx: "Side view of the face", loc: "Parotid (in front of the ear), submandibular (under the jaw), sublingual (floor of mouth)", find: "Position of the three paired major salivary glands", interp: "Parotid swelling lifts the ear lobe; submandibular swelling lies under the jaw", by: "Goran tek-en", page: "https://commons.wikimedia.org/wiki/File:Salivary_glands_labeled.svg", lic: "CC BY-SA 4.0" })}
${fig({ title: "Salivary stone after removal", src: "images/salivary-stone.jpg", mod: "Clinical photograph", ctx: "Stone removed from a salivary duct", loc: "Floor of the mouth shown beside the stone", find: "Yellow, irregular calculus held between the fingers", interp: "A sialolith — most arise in the submandibular gland and block Wharton duct (Merck)", by: "Peternickson", page: "https://commons.wikimedia.org/wiki/File:Salivary_gland_stone_removed.jpeg", lic: "CC0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Salivary gland swelling", [F.d("Acute, hot, tender, pus from duct?"), F.a, F.b([["Yes", F.e("Sialadenitis: cloxacillin, fluids, drain abscess")], ["No", F.s("Pattern?")]]), F.a, F.d("Swells with meals?"), F.a, F.b([["Yes", F.ok("Stone: ultrasound, sialagogues, ENT")], ["No", F.e("Persistent lump: ultrasound-guided FNA, MRI, ENT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Open biopsy of a parotid lump", "Tumour spill, harder surgery (ESMO)", "Ultrasound-guided FNA"],
["Calling every parotid swelling mumps", "Misses bacterial parotitis and tumours", "Check pus, pattern, duration"],
["Leaving a painless lump for years", "Malignant change (Merck)", "Refer for FNA and excision"],
["Antibiotic without hydration in frail elderly", "Ongoing stasis", "Fluids, mouth care, sialagogues"],
["Removing the whole gland first for a stone", "Unnecessary surgery", "Gland-preserving methods (Koch)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gland most often forms stones?", "The submandibular gland (about 80%).")}
${qa("Intern/MO", "Most common organism in acute bacterial sialadenitis?", "Staphylococcus aureus.")}
${qa("Intern/MO", "First imaging test for a salivary lump or stone?", "Ultrasound.")}
${qa("Specialist", "Commonest benign and malignant salivary tumours?", "Pleomorphic adenoma; mucoepidermoid carcinoma.")}
${qa("Specialist", "Why avoid open biopsy of a parotid mass?", "Risk of tumour spillage and complicating definitive surgery (ESMO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Salivary stones (sialolithiasis). Full review Jun 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/oral-and-pharyngeal-disorders/salivary-stones" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Sialadenitis. Updated Oct 2026. <a href="https://www.merckmanuals.com/professional/ear,-nose,-and-throat-disorders/oral-and-pharyngeal-disorders/sialadenitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Salivary gland tumors. Sept 2024. <a href="https://www.merckmanuals.com/professional/ear,-nose,-and-throat-disorders/tumors-of-the-head-and-neck/salivary-gland-tumors" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Koch M, Mantsopoulos K, Müller S, et al. Treatment of sialolithiasis: what has changed? An update of the treatment algorithms and a review of the literature. J Clin Med 2021;11(1):231. <a href="https://doi.org/10.3390/jcm11010231" target="_blank" rel="noopener">doi:10.3390/jcm11010231</a></li>
<li id="ref-5">van Herpen C, Vander Poorten V, Skalova A, et al. Salivary gland cancer: ESMO–EURACAN Clinical Practice Guideline. ESMO Open 2022;7(6):100602. <a href="https://doi.org/10.1016/j.esmoop.2022.100602" target="_blank" rel="noopener">doi:10.1016/j.esmoop.2022.100602</a></li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck stones, sialadenitis, tumours", "<span class='pass'>Read directly</span>", "2024–2026"],
["Koch 2021 sialolithiasis review", "<span class='pass'>Read directly</span>", "Full text PMC8746135"],
["ESMO–EURACAN 2022", "<span class='pass'>Read directly</span>", "Full text PMC9808465"],
["Stone location 80% submandibular", "<span class='pass'>2 sources</span>", "Merck + Koch"],
["Dicloxacillin 250 mg qid", "<span class='unv'>1 source</span>", "Merck"],
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No STG section; NEML antibiotics listed"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "salivaryplan"]], "qc")}` }
]
});
