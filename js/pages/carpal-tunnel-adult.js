/* Carpal tunnel syndrome — adults (including pregnancy). NEW page (batch N-10, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Carpal Tunnel Syndrome (Steinberg, full review May 2024, updated Sept 2025:
   features, Tinel/Phalen/compression test, CTS-6, splint, injection recipe and site, surgery); Palmbergen WAC et al. DISTRICTS,
   Lancet 2025;405:2153–2163 (abstract via Europe PMC: surgery-first 61% vs injection-first 45% recovered at 18 months);
   Bhutan NEML 2025 (dexamethasone 4 mg/mL; triamcinolone 40 mg/mL to DH with orthopaedic surgeon; lidocaine; paracetamol, ibuprofen).
   Bhutan STG 2024 has no section. */
registerPage({
id: "carpal-tunnel-adult",
title: "Carpal Tunnel Syndrome",
subtitle: "Night-time tingling and numbness of the thumb, index and middle fingers that wakes the patient, who shakes the hand for relief. Splint at night first; injection or surgery if it persists — and operate early if the thumb muscles are wasting",
age: "Adults", specs: ["ortho", "neuro", "rheum"],
keywords: ["carpal tunnel syndrome", "CTS", "median nerve compression", "tingling fingers at night", "numb hand", "Tinel sign", "Phalen test", "thenar wasting", "wrist splint", "carpal tunnel injection", "carpal tunnel release", "hand numbness pregnancy", "entrapment neuropathy"],
related: ["neuropathy-adult", "ra-adult", "dm-adult", "thyroid-adult", "neckpain-adult", "oa-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The median nerve runs through a tight tunnel at the wrist under a thick ligament. Anything that crowds the tunnel — swelling, arthritis, pregnancy fluid, thickened tendons — squeezes the nerve. It is very common, mostly in women aged 40–59 (Merck).</p>
<div class="glance">
<div><h4>Recognise</h4><p>Tingling, numbness and burning in the <b>thumb, index, middle and half the ring finger</b>, worst at night; shaking the hand helps.</p></div>
<div><h4>Bedside tests</h4><p>Tinel (tap over the wrist), Phalen (flexed wrists 60 s), median nerve compression (symptoms within 30 s).</p></div>
<div><h4>Look for a cause</h4><p>Diabetes, hypothyroidism, rheumatoid arthritis, pregnancy, acromegaly, amyloid (dialysis).</p></div>
<div><h4>First step</h4><p><b>Neutral wrist splint at night</b> for 6–8 weeks, simple analgesia, treat the cause.</p></div>
<div><h4>Next</h4><p>Steroid injection (helps mild and pregnancy-related cases) or <b>surgery</b> — surgery first gives more recovery at 18 months (DISTRICTS 2025).</p></div>
<div><h4>Urgent surgery</h4><p>Thenar muscle wasting, weakness, or constant numbness.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Carpal tunnel release is done by orthopaedic and general surgeons at JDWNRH and the regional referral hospitals; nerve conduction studies are available only at JDWNRH. NEML 2025: <b>dexamethasone 4 mg/mL</b> (widely), <b>triamcinolone 40 mg/mL</b> (DH with an orthopaedic surgeon), lidocaine, paracetamol, ibuprofen. Ready-made wrist splints may not be stocked — a padded aluminium or plaster-of-Paris volar slab in neutral works. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "Severity", html: `
${tbl(["Grade", "Features", "Usual plan"], [
["Mild", "Intermittent night tingling; normal strength and sensation", "Splint, analgesia, treat cause; injection if needed"],
["Moderate", "Daytime symptoms, clumsiness, reduced sensation", "Splint + injection or surgery"],
["Severe", "Constant numbness, <b>thenar wasting</b>, weak thumb abduction/opposition", "Surgery soon — nerve damage may become permanent"]])}
<p>Merck 2025.${r(1)} Grading is clinical ${LB.exp("CLINICAL CONVENTION")}.</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Median nerve squeeze", [F.s("Tunnel contents swell (tenosynovitis, fluid, arthritis) or space narrows"), F.a, F.s("Pressure rises, especially with the wrist bent during sleep"), F.a, F.e("Nerve blood flow falls → tingling, pain at night"), F.a, F.e("Prolonged pressure → myelin loss → numbness, weakness"), F.a, F.e("Axon loss → thenar wasting (may not recover)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "DISTRICTS trial 2025", "This guide"], [
["Injection vs surgery when splint fails", "Either; injection works better for mild or pregnancy-related CTS", "Surgery first: 61% recovered at 18 months vs 45% injection first; about half of injection patients had surgery later", "Offer both; recommend surgery for moderate–severe; injection for mild, pregnancy, or patient choice"],
["Nerve conduction tests", "If severe or diagnosis uncertain", "Diagnosis confirmed by NCS or ultrasound in the trial", "Not needed for typical mild cases; before surgery if available"],
["Steroid choice", "Dexamethasone 1.5 mL of 4 mg/mL + 1.5 mL 1% lidocaine", "—", "Same (NEML); triamcinolone where an orthopaedic surgeon stocks it"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain, tingling and numbness in the median nerve area; can involve the whole hand; pain may spread up the forearm.</li><li>Wakes at night; shakes or hangs the hand (the "flick sign").</li><li>Worse with driving, phone use, holding a book; dropping things.</li><li>Late: thenar wasting, weak thumb abduction and opposition (Merck).</li><li>Often both hands, dominant hand worse.</li></ul>
<h3>The typical patient</h3>
<p>Tshering, 48, a weaver from Lhuentse, wakes every night with burning and tingling in her right thumb and first two fingers; she shakes her hand to get relief. Weaving makes it worse. Phalen test reproduces the tingling in 40 seconds; no wasting; sensation normal. Her TSH is high. <b>Mild–moderate carpal tunnel syndrome with hypothyroidism.</b> She starts levothyroxine and wears a neutral night splint. At 8 weeks she still wakes twice a week; she chooses a dexamethasone–lidocaine injection, with surgery planned if symptoms return.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Cervical radiculopathy (C6/C7)", "Neck pain, symptoms in forearm/arm, reflex change"],
["Peripheral polyneuropathy", "Both feet involved; glove-and-stocking loss"],
["Ulnar neuropathy", "Little and ring fingers"],
["Thumb base osteoarthritis", "Pain at the base of the thumb on gripping, no tingling"],
["De Quervain tenosynovitis", "Pain on the thumb side of the wrist; Finkelstein test"],
["Thoracic outlet syndrome, MND, syringomyelia", "Wasting without sensory loss, other neurological signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis for typical cases (Merck); CTS-6 score 12 or more = high probability.</li><li>Look for causes: blood glucose/HbA1c, TSH; RA factor/anti-CCP if joint swelling; pregnancy test where relevant.</li><li>Nerve conduction studies: severe, atypical, or before surgery (JDWNRH).</li><li>Ultrasound of the median nerve where skilled (enlarged cross-section) (Merck).</li></ul>
` },

{ id: "staging", title: "Carpal tunnel assessment and plan", html: `
<p>Enter the findings to get the likely grade and next step.</p>
<div class="calc" data-calc="ctsplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Conservative (mild, or while waiting)</h3>
<ul><li><b>Neutral wrist splint at night</b> (and during aggravating tasks) for 6–8 weeks (Merck).</li><li>Paracetamol or an NSAID for pain; change grip and work posture; frequent breaks from repetitive wrist bending.</li><li>Treat the cause: diabetes, hypothyroidism, rheumatoid arthritis; weight loss.</li></ul>
<h3>2. Steroid injection</h3>
<ul><li>Mix <b>1.5 mL of dexamethasone 4 mg/mL with 1.5 mL of 1% lidocaine</b> (Merck).</li><li>Site: just <b>ulnar to the palmaris longus tendon, proximal to the distal wrist crease</b>, needle angled distally about 30–45° towards the ring finger ${LB.exp()}; stop and redirect if shooting pain into the fingers (needle in the nerve).</li><li>Works best in mild and pregnancy-related CTS; relief may fade over months. Limit repeat injections. ${LB.exp()}</li></ul>
<h3>3. Surgery (carpal tunnel release)</h3>
<ul><li>Indications: thenar wasting, weakness, constant numbness, or troublesome symptoms despite splinting/injection (Merck).</li><li>Open or endoscopic division of the transverse carpal ligament under local anaesthetic; day case.</li><li>DISTRICTS: starting with surgery gave higher recovery at 18 months than starting with injection (61% vs 45%).${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("dexamethasone"), "6 mg (1.5 mL of 4 mg/mL) with 1.5 mL 1% lidocaine, single carpal tunnel injection", "Merck recipe"],
["Triamcinolone acetonide 40 mg/mL (DH with orthopaedic surgeon)", "Alternative depot steroid for injection", "Dose by local orthopaedic practice " + LB.exp() + ""],
[dr("paracetamol"), "1 g 6-hourly (max 4 g/day)", "Pain"],
[dr("ibuprofen"), "400 mg 8-hourly with food, short course", "Avoid in kidney disease, ulcers, late pregnancy"]])}
<p>Injection recipe: Merck;${r(1)} NEML availability: NEML 2025.${r(3)} Oral steroids, diuretics and vitamin B6 are not recommended as routine treatments. ${LB.exp()}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Pregnancy</b>", "Common in the third trimester from fluid; splint; usually resolves after delivery; injection if severe (Merck)"],
["<b>Diabetes</b>", "More common; polyneuropathy may coexist — NCS helps; surgery still works"],
["<b>Dialysis patients</b>", "Amyloid deposition — often needs surgery; avoid the fistula arm for injections"],
["<b>Manual workers</b>", "Splint at work too; job modification"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Thenar wasting at first visit", "Refer for surgery without delay; splint meanwhile"],
["Symptoms return 3 months after injection", "Surgery is the better long-term option"],
["Persisting symptoms after surgery", "Check diagnosis (cervical root, neuropathy), incomplete release — refer back"],
["Both hands, diabetes, numb feet", "Polyneuropathy ± CTS — NCS before surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Of the disease: permanent numbness, thenar wasting, weak pinch and grip.</li><li>Of injection: nerve injury if injected into the nerve, tendon damage, skin thinning, transient sugar rise in diabetes.</li><li>Of surgery: scar tenderness (pillar pain), infection, incomplete release, rarely nerve injury.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Review 6–8 weeks after starting a splint, and 6 weeks after injection.</li><li>After surgery: wound check at 10–14 days; hand use as comfort allows; numbness may take months to settle.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "The carpal tunnel", src: "images/carpal-tunnel-anatomy.jpg", mod: "Anatomical illustration", ctx: "Cross-section of the wrist", loc: "Carpal tunnel bounded by carpal bones and the flexor retinaculum", find: "Median nerve lies with the flexor tendons under the flexor retinaculum", interp: "Anything that crowds this space compresses the median nerve; surgery divides the retinaculum", by: "OpenStax College", page: "https://commons.wikimedia.org/wiki/File:815_The_Carpal_Tunnel.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tingling thumb and fingers", [F.d("Median distribution, worse at night, Tinel/Phalen positive?"), F.a, F.b([["No", F.s("Think neck, neuropathy, ulnar nerve")], ["Yes", F.d("Wasting, weakness or constant numbness?")]]), F.a, F.b([["Yes", F.e("Refer for surgery")], ["No", F.s("Night splint 6–8 weeks + analgesia + treat cause")]]), F.a, F.d("Better?"), F.a, F.b([["Yes", F.ok("Continue splint as needed")], ["No", F.e("Injection or surgery (surgery gives more lasting recovery)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Splinting a wrist in extension (cock-up)", "Raises tunnel pressure", "Neutral position"],
["Missing thenar wasting", "Permanent loss", "Look at the thumb muscles every visit"],
["Calling neck radiculopathy CTS", "Wrong operation", "Check neck, reflexes, arm symptoms"],
["Repeated injections for years", "Tendon and nerve damage, delayed cure", "Surgery after recurrence"],
["Not checking TSH and glucose", "Treatable cause missed", "Test once"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which fingers are affected?", "The palmar side of the thumb, index, middle and radial half of the ring finger (median nerve) (Merck).")}
${qa("Student", "Name three provocative tests.", "Tinel sign, Phalen test, median nerve compression test (positive within 30 seconds).")}
${qa("Intern/MO", "First-line treatment for mild CTS?", "Neutral night splint, analgesia, ergonomic changes and treating the cause.")}
${qa("Intern/MO", "What injection mixture does Merck describe?", "1.5 mL dexamethasone 4 mg/mL with 1.5 mL 1% lidocaine, just ulnar to palmaris longus, proximal to the distal wrist crease.")}
${qa("Specialist", "What did the DISTRICTS trial show?", "Starting with surgery led to more recovery at 18 months than starting with steroid injection (61% vs 45%, RR 1.36).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Steinberg DR. Carpal tunnel syndrome. Merck Manual Professional Version. Full review May 2024, updated September 2025. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/carpal-tunnel-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Palmbergen WAC, Beekman R, Heeren AM, et al. Surgery versus corticosteroid injection for carpal tunnel syndrome (DISTRICTS): an open-label, multicentre, randomised controlled trial. Lancet. 2025;405(10495):2153–2163. <a href="https://doi.org/10.1016/S0140-6736(25)00368-X" target="_blank" rel="noopener">doi:10.1016/S0140-6736(25)00368-X</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Features, tests, CTS-6 threshold, splint, injection recipe and site, surgery"],
["DISTRICTS 2025", "<span class='pass'>Abstract read</span>", "Recovery 61% vs 45%; DOI verified on Europe PMC"],
["Two-source injection dose", "<span class='unv'>One source</span>", "Dexamethasone 6 mg recipe from Merck only — marked; needle angle expert opinion"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No section exists"],
["Image", "<span class='pass'>Checked</span>", "CC BY 3.0"],
["Calculator", "<span class='pass'>Tested</span>", "ctsplan"]], "qc")}` }
]
});
