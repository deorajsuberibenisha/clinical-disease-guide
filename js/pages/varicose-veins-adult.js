/* Varicose veins and chronic venous disease — adults. NEW page (batch N-10, 4 Dec 2026).
   Sources read directly: NICE CG168 Varicose veins: diagnosis and management, recommendations 1.1–1.4 (nice.org.uk);
   Merck Manual Professional — Varicose Veins (Douketis, full review Jan 2026, updated May 2026); Bhutan NEML 2025 (heparin, enoxaparin,
   paracetamol, ibuprofen; no compression hosiery or sclerosant listed). Bhutan STG 2024 has no varicose vein section. */
registerPage({
id: "varicose-veins-adult",
title: "Varicose Veins",
subtitle: "Swollen, twisted leg veins are common and mostly harmless, but bleeding, skin changes, ulcers and clots need action. Refer symptomatic veins for a duplex scan; ablation is first-line treatment, and a bleeding varicose vein is stopped by lying down and pressing",
age: "Adults", specs: ["surg", "cardio"],
keywords: ["varicose veins", "varicosities", "chronic venous insufficiency", "venous reflux", "saphenous vein", "great saphenous vein", "bleeding varicose vein", "superficial thrombophlebitis", "superficial vein thrombosis", "venous ulcer", "venous eczema", "lipodermatosclerosis", "compression stockings", "endovenous ablation", "sclerotherapy", "CEAP", "swollen leg veins"],
related: ["vte-adult", "pad-adult", "oedema-adult", "wounds", "eczema"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Leg veins have one-way valves. When valves fail, blood falls back down the leg, pressure rises and surface veins stretch and twist. Varicose veins run in families and are commoner in women, with pregnancy and with standing work (Merck).</p>
<div class="glance">
<div><h4>Bleeding vein</h4><p><b>Lie flat, raise the leg above the heart, press firmly</b> with a pad for 10 minutes; then refer immediately (NICE). Rarely fatal if unnoticed during sleep (Merck).</p></div>
<div><h4>Refer when</h4><p>Symptoms (ache, heaviness, itch, swelling), skin changes, superficial vein thrombosis, an ulcer not healed in 2 weeks, or a healed ulcer (NICE CG168).</p></div>
<div><h4>Confirm</h4><p><b>Duplex ultrasound</b> to find reflux and plan treatment.</p></div>
<div><h4>Treat</h4><p>Endothermal ablation first, then foam sclerotherapy, then surgery (NICE).</p></div>
<div><h4>Stockings</h4><p>Not a treatment if intervention is possible; useful when it is not, and in pregnancy (NICE).</p></div>
<div><h4>Expect</h4><p>New veins often appear after any treatment (Merck, NICE).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no varicose vein section. Duplex scanning is available at JDWNRH and regional referral hospitals; endovenous ablation is limited, so most treated patients have <b>surgical ligation and stripping</b>. Compression stockings and sclerosants are not on NEML 2025 — patients usually buy stockings privately. Heparin and enoxaparin are listed for thrombosis. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "Clinical classes (CEAP clinical grades)", html: `
${tbl(["Class", "What you see", "Action"], [
["C1", "Thread or reticular veins", "Reassure; cosmetic"],
["C2", "Varicose veins (3 mm or more)", "Refer if symptomatic (NICE)"],
["C3", "Ankle swelling from venous disease", "Refer; elevation"],
["C4", "Skin changes: pigmentation, eczema, lipodermatosclerosis", "Refer (NICE)"],
["C5", "Healed venous ulcer", "Refer (NICE)"],
["C6", "Active venous ulcer", "Refer; compression once arterial supply confirmed"]])}
<p>CEAP clinical classes are used by the international vascular guidelines Merck cites;${r(2)} referral actions follow NICE CG168.${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("From faulty valve to ulcer", [F.s("Valve failure at the saphenofemoral or saphenopopliteal junction or perforators"), F.a, F.s("Reflux → high pressure in surface veins when standing"), F.a, F.s("Veins stretch, twist (varicose veins); fluid leaks (oedema)"), F.a, F.e("Red cells and protein leak into skin → pigmentation, eczema, fibrosis"), F.a, F.e("Minor injury → venous ulcer; thin skin over a vein → bleeding")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE CG168", "Merck 2026", "This guide"], [
["First-line treatment for truncal reflux", "Endothermal ablation; then foam sclerotherapy; then surgery", "Endovenous ablation preferred over ligation and stripping (faster recovery)", "Ablation where available; surgery is the usual option in Bhutan"],
["Compression stockings", "Do not offer as treatment unless intervention unsuitable; after intervention not more than 7 days", "Conservative care includes compression", "Stockings when intervention is not possible, in pregnancy, or for ulcers"],
["Who to refer", "Symptomatic veins, skin changes, SVT, ulcers", "Symptomatic veins with reflux", "NICE list"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Visible twisted veins on the inner leg or back of the calf, more obvious when standing.</li><li>Aching, heaviness, itching, cramps and swelling at the end of the day; better with legs raised.</li><li>Skin changes near the inner ankle: brown pigmentation, eczema, hard tight skin (lipodermatosclerosis); white atrophic patches.</li><li>Hard, tender, red cord = superficial vein thrombosis.</li><li>Bleeding from thin bluish blebs after minor trauma (Merck).</li></ul>
<h3>The typical patient</h3>
<p>Ap Dorji, 52, a cook who stands all day, has had veins on his left leg for years. Now his ankle itches and the skin above the inner ankle is brown and scaly; his legs ache by evening. Pedal pulses are normal. <b>Symptomatic varicose veins with skin changes (C4)</b> — he is referred to the surgical clinic for duplex scanning, gets emollient and a mild steroid for the venous eczema, and is advised to raise his legs in breaks. Duplex shows great saphenous reflux; he has ligation and stripping.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Deep vein thrombosis", "Whole-leg or calf swelling, pain, recent immobility — duplex (see VTE page)"],
["Peripheral arterial disease", "Cold foot, weak pulses, pain on walking — check before compression"],
["Cellulitis", "Spreading redness, fever — often confused with venous eczema"],
["Heart, liver or kidney oedema", "Both legs, other signs"],
["Arteriovenous malformation / Klippel–Trénaunay", "Young patient, birthmark, limb overgrowth (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li><b>Duplex ultrasound</b> for anyone referred — confirms reflux, excludes DVT, plans treatment (NICE).</li><li>Ankle–brachial pressure index before compression if pulses are weak, diabetes, or ulcer.</li><li>Ulcer: swab only if clinically infected; glucose; Hb.</li><li>Superficial vein thrombosis near the groin or over 5 cm: duplex to exclude extension into deep veins. ${LB.exp()}</li></ul>
` },

{ id: "staging", title: "Referral and care planner", html: `
<p>Tick what applies to get urgency and care steps (NICE CG168).</p>
<div class="calc" data-calc="varicoseplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Bleeding varicose vein (first aid)</h3>
<ol><li>Lie the patient flat and raise the leg above heart level.</li><li>Firm direct pressure with a pad for 10 minutes; then a firm bandage.</li><li>Do not use a tourniquet. Refer to the surgical team the same day (NICE: immediately).</li></ol>
<h3>2. Advice for all</h3>
<ul><li>Explain the condition, possible complications and that new veins may develop after treatment (NICE).</li><li>Weight loss if overweight; walking and calf exercises; raise legs when resting; avoid long periods standing still.</li><li>Moisturise dry skin; treat venous eczema with emollient ± a mild-to-moderate steroid.</li></ul>
<h3>3. Interventional treatment (vascular/surgical service)</h3>
<ul><li>Duplex-confirmed truncal reflux: endothermal ablation (radiofrequency or laser); if unsuitable, ultrasound-guided foam sclerotherapy; if unsuitable, surgery (ligation and stripping) (NICE).</li><li>Compression after intervention: not more than 7 days (NICE).</li></ul>
<h3>4. Superficial vein thrombosis</h3>
<p>Analgesia (NSAID), warm compresses, walking; duplex if near the saphenofemoral junction or extensive; anticoagulation decisions by the surgical/medical team (see VTE page). ${LB.exp()}</p>
<h3>5. Venous ulcer</h3>
<p>Check arterial supply (pulses/ABPI), clean and dress, compression bandaging once arteries are adequate, refer for treatment of reflux to cut recurrence.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Use"], [
[dr("paracetamol"), "1 g 6-hourly (max 4 g/day)", "Aching, after surgery"],
[dr("ibuprofen"), "400 mg 8-hourly with food, short course", "Superficial vein thrombosis pain"],
[dr("enoxaparin"), "By the VTE page if DVT is found", "Specialist decision for superficial thrombosis"],
["Emollient; hydrocortisone 1% or betamethasone cream", "Twice daily for venous eczema, short courses", "Skin changes"]])}
<p>No medicine treats the vein itself; venoactive drugs (e.g., diosmin) are not on NEML and are not recommended in NICE CG168. NEML 2025.${r(3)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Pregnancy</b>", "Veins often worsen and partly improve after birth; no intervention during pregnancy except exceptional cases; compression hosiery for swelling (NICE)"],
["<b>Arterial disease or diabetes</b>", "Check ABPI before any compression"],
["<b>Older or immobile</b>", "Ulcer and bleeding risk higher; skin care"],
["<b>Standing jobs (cooks, shopkeepers, teachers)</b>", "Movement breaks, leg elevation; stockings if no intervention"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Elderly woman found in a pool of blood from a leg vein", "Resuscitate, elevate and press, transfuse if needed; urgent surgical treatment of the vein"],
["Wants surgery for cosmetic reasons only", "Explain risks and recurrence; not a priority in a public service"],
["Ulcer not healing after 2 weeks", "Refer (NICE) — check arteries, diabetes, malignancy if atypical"],
["Recurrence after stripping", "Duplex; recurrence is common — further treatment possible"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Bleeding (rarely fatal).</li><li>Superficial vein thrombosis; DVT.</li><li>Venous eczema, lipodermatosclerosis, ulceration.</li><li>After treatment: bruising, nerve injury (saphenous/sural), DVT, recurrence.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Uncomplicated, asymptomatic veins: no routine follow-up; return if symptoms, skin changes or bleeding.</li><li>After intervention: surgical review; long-term skin care and movement advice.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Varicose veins of the lower leg", src: "images/varicose-veins-leg.jpg", mod: "Medical illustration (watercolour)", ctx: "Historical teaching illustration", loc: "Calf and medial lower leg", find: "Dilated tortuous superficial veins with brownish skin patches above the ankle", interp: "Varicose veins with early skin changes (C4) — refer for duplex assessment", by: "Wellcome Collection", page: "https://commons.wikimedia.org/wiki/File:Varicose_veins_affecting_the_lower_leg_Wellcome_L0061800.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient with varicose veins", [F.d("Bleeding?"), F.a, F.b([["Yes", F.e("Lie flat, elevate, press 10 min → refer immediately")], ["No", F.d("Symptoms, skin changes, SVT or ulcer?")]]), F.a, F.b([["No", F.ok("Reassure, lifestyle advice")], ["Yes", F.s("Refer for duplex ultrasound")]]), F.a, F.d("Truncal reflux?"), F.a, F.b([["Yes", F.e("Ablation → foam → surgery (NICE order)")], ["No / unfit", F.s("Compression hosiery, skin care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Compression on an ischaemic leg", "Skin necrosis", "Check pulses/ABPI first"],
["Treating venous eczema as cellulitis", "Unneeded antibiotics", "Both legs, itch, no fever → eczema"],
["Tourniquet for a bleeding vein", "Increases venous bleeding", "Elevate and press"],
["Promising no recurrence", "Disappointment", "Explain new veins are common"],
["Missing DVT", "Embolism", "Duplex if swelling or SVT near the groin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name four reasons to refer varicose veins (NICE).", "Bleeding (immediately), symptoms, skin changes, superficial vein thrombosis with incompetence, venous ulcer or healed ulcer.")}
${qa("Student", "How do you stop a bleeding varicose vein?", "Lie flat, raise the leg, firm direct pressure for 10 minutes; no tourniquet.")}
${qa("Intern/MO", "What test confirms reflux?", "Duplex ultrasound.")}
${qa("Intern/MO", "First-line intervention in NICE?", "Endothermal ablation, then ultrasound-guided foam sclerotherapy, then surgery.")}
${qa("Specialist", "How long after intervention should compression be used?", "Not more than 7 days (NICE CG168).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Institute for Health and Care Excellence. Varicose veins: diagnosis and management (CG168). Recommendations 1.1–1.4. <a href="https://www.nice.org.uk/guidance/cg168/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Douketis JD. Varicose veins. Merck Manual Professional Version. Full review January 2026, updated May 2026. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/peripheral-venous-disorders/varicose-veins" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE CG168", "<span class='pass'>Read directly</span>", "Referral, duplex, treatment order, compression, pregnancy"],
["Merck 2026", "<span class='pass'>Read directly</span>", "Causes, features, bleeding, treatment options, recurrence"],
["Two sources for treatment order", "<span class='pass'>Checked</span>", "NICE and Merck agree ablation over surgery"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No section exists; local service note is local adaptation"],
["SVT duplex threshold", "<span class='unv'>Expert opinion</span>", "Marked"],
["Image", "<span class='pass'>Checked</span>", "CC BY 4.0 illustration"],
["Calculator", "<span class='pass'>Tested</span>", "varicoseplan"]], "qc")}` }
]
});
