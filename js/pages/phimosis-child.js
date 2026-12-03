/* Phimosis, paraphimosis, balanitis and circumcision — boys (with adult notes). NEW disease (batch N-8, 4 Dec 2026).
   Sources read directly: EAU Guidelines on Paediatric Urology 2026, chapter 3 "Phimosis and other abnormalities of the penile skin"
   (uroweb.org, full chapter incl. recommendations and strength ratings); Merck Manual Professional — Phimosis and Paraphimosis
   (Shenot, reviewed Dec 2025, updated Sept 2026); Bhutan NEML 2025 (hydrocortisone 1% cream; betamethasone dipropionate 0.05% and
   clobetasol 0.05% supplied to regional referral hospitals; clotrimazole; mupirocin; paracetamol, ibuprofen). Bhutan STG 2024 has no
   phimosis section. */
registerPage({
id: "phimosis-child",
title: "Phimosis, Paraphimosis & Circumcision",
subtitle: "A tight foreskin is normal in young boys and usually loosens by itself — do not force it back. Treat only symptomatic phimosis, first with a steroid cream; operate when that fails or the foreskin is scarred. Paraphimosis is an emergency: reduce the foreskin now",
age: "Boys (adult notes)", specs: ["paeds", "surg", "uro"],
keywords: ["phimosis", "physiological phimosis", "pathological phimosis", "tight foreskin", "foreskin", "prepuce", "preputial adhesions", "ballooning", "paraphimosis", "balanitis", "balanoposthitis", "balanitis xerotica obliterans", "BXO", "lichen sclerosus", "circumcision", "preputioplasty", "dorsal slit", "topical steroid foreskin", "betamethasone cream"],
related: ["uti-child", "hernia-adult", "ssti-child", "sti-adult", "dm-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">At birth the foreskin is stuck to the glans and its opening is narrow. It loosens slowly with growth and erections: only about half of boys can retract it by age 1, and about 9 in 10 by age 3 (EAU). Most worried parents need reassurance, not an operation.</p>
<div class="glance">
<div><h4>Normal</h4><p>Non-retractile foreskin, adhesions, smegma lumps and <b>ballooning when passing urine</b> are normal before puberty if there are no symptoms (EAU).</p></div>
<div><h4>Never force</h4><p>Forced retraction tears and scars the foreskin and causes the true phimosis it aims to prevent.</p></div>
<div><h4>Symptomatic phimosis</h4><p>Steroid cream 0.05–0.1% <b>twice daily for 4–8 weeks</b> on the tight ring — over 80% success (EAU strong).</p></div>
<div><h4>Operate</h4><p>Scarred (white, fibrous) foreskin/BXO, recurrent balanoposthitis, or cream failure → circumcision or preputioplasty.</p></div>
<div><h4>Paraphimosis</h4><p><b>Emergency</b>: analgesia, squeeze the swollen glans, pull the foreskin forward; dorsal slit if this fails.</p></div>
<div><h4>Balanitis</h4><p>Warm baths, hygiene; antibiotic or antifungal only if infected.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on phimosis, and routine circumcision is not a cultural practice for most Bhutanese families, so medical circumcision is the main reason for surgery. NEML 2025 has <b>hydrocortisone 1% cream</b> everywhere and <b>betamethasone dipropionate 0.05%</b> and <b>clobetasol 0.05%</b> at regional referral hospitals (with a dermatologist); circumcision and preputioplasty are done by surgeons at district and referral hospitals. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "What is normal and what is not", html: `
${tbl(["Finding", "Meaning (EAU 2026)"], [
["Foreskin will not retract, opening looks normal, inner skin 'pouts' out when gently pulled", "<b>Physiological phimosis</b> — normal; resolves with time"],
["Foreskin partly retracts, stuck to the glans", "<b>Preputial adhesions</b> — normal (63% at age 6–7, 3% at 16–17); no treatment"],
["White lumps under the foreskin", "Smegma pearls — normal; released as 'pus-like' material"],
["Foreskin balloons when passing urine", "Normal if flow is normal; treat only if recurrent balanitis"],
["White, scarred, fibrous ring that does not pout", "<b>Pathological phimosis</b> — treat"],
["White, shiny, scarred glans and foreskin, meatal narrowing", "<b>Balanitis xerotica obliterans</b> (genital lichen sclerosus) — circumcision, follow-up"],
["Red, swollen glans/foreskin with pus", "<b>Balanoposthitis</b> (about 6% of uncircumcised boys)"],
["Foreskin stuck behind the glans with swelling", "<b>Paraphimosis</b> — emergency"]])}
<p>Phimosis affects 9–20% of 5–13-year-olds but only 1% of 16–18-year-olds (EAU).${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("The foreskin through childhood", [F.s("Birth: foreskin fused to glans, narrow opening"), F.a, F.s("Erections, growth, smegma separate the layers"), F.a, F.ok("Most retract by age 3–5; nearly all by adolescence"), F.a, F.e("Forced retraction or infection → tears → scar ring → pathological phimosis"), F.a, F.e("Tight ring left retracted → swelling → paraphimosis → risk of glans necrosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "EAU 2026", "Merck 2025", "This guide"], [
["Steroid regimen", "0.05–0.1% steroid twice daily for 4–8 weeks (strong); lower-potency may be almost as effective", "Betamethasone 0.05% 2–3 times daily for 3 months", "Betamethasone 0.05% twice daily for 4–8 weeks; hydrocortisone 1% if nothing else"],
["Stretching", "Steroid more effective than manual stretching", "Gentle stretching for 2–3 weeks also successful", "Gentle retraction after steroid course to prevent recurrence"],
["Surgery", "Circumcision or preputioplasty by family preference; circumcision for BXO", "Circumcision if conservative measures fail", "Same"],
["Routine circumcision to prevent penile cancer", "Not indicated", "—", "Not indicated"],
["Recurrent UTI with urinary tract anomalies", "Offer treatment of asymptomatic phimosis (strong)", "—", "Same — see UTI in children"]])}
<p>EAU 2026;${r(1)} Merck.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Parents worried the foreskin does not go back; ballooning during urination.</li><li>Pain, painful erections, bleeding or splitting of the foreskin.</li><li>Recurrent redness, swelling and discharge (balanoposthitis).</li><li>Thin stream or straining (true obstruction is uncommon).</li><li>Paraphimosis: painful swelling of the glans with a tight band behind it, often after catheterisation or after the child pulled the foreskin back.</li></ul>
<h3>Examination</h3>
<p>Gently pull the skin down without force: in physiological phimosis the inner layer pouts out; in pathological phimosis the ring is white and fibrous. Look at the meatus, glans and for other anomalies (hypospadias, buried penis, curvature) — these need a specialist before any circumcision.</p>
<h3>The typical patient</h3>
<p>Sonam, 4, is brought because his foreskin balloons each time he passes urine and will not go back. He has never had pain or infection; his stream is good. On gentle traction the inner foreskin pouts out with no scarring. <b>Physiological phimosis</b>: reassurance, no forced retraction, review only if pain, infection or difficulty passing urine develops. At 9 he has two episodes of balanitis and a white scarred ring: a 6-week course of betamethasone 0.05% twice daily on the ring fails, and he has a circumcision; histology shows BXO and he is followed for meatal stenosis.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Why it matters"], [
["Hypospadias, buried penis, megaprepuce, epispadias, penile curvature", "Do not circumcise — foreskin may be needed for repair (EAU strong)"],
["BXO / lichen sclerosus", "Scarring, meatal stenosis in up to 20%; needs follow-up"],
["Hair-thread tourniquet", "Swollen glans in an infant — look for a hair"],
["Insect bite, allergic swelling", "Swollen foreskin without a constriction ring"],
["Diabetes", "Recurrent balanitis in an older boy or adult — check glucose"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None for most — diagnosis is by examination (EAU).</li><li>Urine dipstick and culture if urinary symptoms or fever.</li><li>Swab only for severe or recurrent balanoposthitis.</li><li>Glucose in recurrent balanitis (adolescents, adults).</li><li>Histology of every foreskin removed for pathological phimosis (to find BXO).</li></ul>
` },

{ id: "staging", title: "Foreskin assessment tool", html: `
<p>Answer the questions to classify the problem and get the plan.</p>
<div class="calc" data-calc="foreskinplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Physiological phimosis, adhesions, ballooning</h3>
<ul><li>Reassure. No forced retraction. Clean the outside only; once the foreskin retracts easily, pull it back gently in the bath and <b>always return it</b>.</li></ul>
<h3>2. Symptomatic or pathological phimosis</h3>
<ul><li>Topical steroid on the tight ring under gentle retraction: betamethasone dipropionate 0.05% (or clobetasol 0.05%) <b>twice daily for 4–8 weeks</b>; hydrocortisone 1% if stronger creams are unavailable (lower-class steroids may be almost as effective — EAU).</li><li>After the course, keep retracting gently every day to prevent recurrence (up to 17% recur).</li><li>Surgery if steroid fails, BXO is suspected, or recurrent balanoposthitis: circumcision, or preputioplasty if the family wants to keep the foreskin.</li></ul>
<h3>3. Paraphimosis — emergency</h3>
<ol><li>Analgesia (paracetamol/ibuprofen; lignocaine 2% gel or a penile block).</li><li>Firm, steady squeezing of the glans for several minutes to reduce swelling (a cold pack in a glove helps).</li><li>Push the glans back with the thumbs while pulling the foreskin forward with the fingers.</li><li>If it fails: dorsal slit of the tight band under local or general anaesthesia (EAU, Merck); circumcision later when swelling settles.</li></ol>
<h3>4. Balanoposthitis</h3>
<ul><li>Warm salt-water baths, analgesia, gentle hygiene; mild cases settle without antibiotics.</li><li>Pus, cellulitis or fever: oral antibiotic (cefalexin or amoxicillin–clavulanate); candida in adults or diabetics: clotrimazole cream.</li><li>Recurrent attacks are an indication for circumcision.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
["Betamethasone dipropionate 0.05% (RRH)", "Thin layer to the tight ring twice daily for 4–8 weeks", "Do not exceed the course; skin atrophy if overused"],
["Clobetasol propionate 0.05% (RRH)", "As above", "Very potent — specialist"],
["Hydrocortisone 1% cream", "Twice daily for 4–8 weeks", "Widely available; lower potency"],
[dr("cefalexin"), "Child 25 mg/kg/day in 2–4 doses for 5–7 days", "Infected balanoposthitis"],
[dr("clotrimazole", "Clotrimazole 1% cream"), "2–3 times daily", "Candidal balanitis (adults, diabetics)"],
[dr("paracetamol"), "15 mg/kg 6-hourly", "Analgesia"]])}
<p>Steroid regimen: EAU 2026${r(1)} and Merck (betamethasone 0.05%).${r(2)} Antibiotic doses: existing drug cards.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Infants with urinary tract anomalies</b> (VUR, posterior urethral valves)", "Treat even asymptomatic phimosis to cut UTI risk (EAU strong)"],
["<b>Adolescents</b>", "Phimosis persisting after puberty rarely resolves — steroid then surgery"],
["<b>Adults</b>", "Often from balanoposthitis, diabetes or lichen sclerosus; circumcision usual (Merck); check glucose; consider STI"],
["<b>Catheterised patients</b>", "Always return the foreskin after catheterisation (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Grandmother retracts the foreskin forcibly every bath", "Explain the scarring risk; stop"],
["Paraphimosis for several hours, dusky glans", "Urgent reduction; dorsal slit without delay"],
["Family requests circumcision for a healthy boy", "Not medically indicated; explain risks (0–30% complications reported) and refer if they still wish"],
["Child with hypospadias and a tight foreskin", "Do not circumcise — refer to a paediatric surgeon"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Of phimosis: balanoposthitis, painful erections, urinary obstruction (rare), paraphimosis.</li><li>Of paraphimosis: necrosis of the glans.</li><li>Of circumcision: bleeding, infection, meatal stenosis (6%; 20% with BXO), poor cosmetic result, trapped penis (EAU).</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Review after the steroid course (4–8 weeks).</li><li>After surgery: check at 4–6 weeks (EAU); longer follow-up for BXO (meatal stenosis).</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Paraphimosis", src: "images/paraphimosis.jpg", mod: "Clinical photograph", ctx: "Retracted foreskin that could not be returned", loc: "Penis", find: "Oedematous foreskin forming a tight collar behind a swollen glans", interp: "Emergency — compress the swelling and reduce; dorsal slit if this fails", by: "Drvgaikwad", page: "https://commons.wikimedia.org/wiki/File:Paraphimosis.jpg", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy with a tight foreskin", [F.d("Foreskin stuck behind glans with swelling?"), F.a, F.b([["Yes", F.e("Paraphimosis: analgesia, compress, reduce; dorsal slit if fails")], ["No", F.d("Symptoms or scarring?")]]), F.a, F.b([["No", F.ok("Physiological — reassure, no forced retraction")], ["Yes", F.e("Steroid cream twice daily 4–8 weeks")]]), F.a, F.d("Resolved?"), F.a, F.b([["Yes", F.ok("Daily gentle retraction")], ["No / BXO / recurrent balanitis", F.e("Circumcision or preputioplasty; histology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Forcing the foreskin back", "Scarring → true phimosis", "Gentle examination only"],
["Circumcising for ballooning alone", "Unneeded surgery", "Ballooning is normal (EAU)"],
["Forgetting to return the foreskin after a catheter", "Paraphimosis", "Always reduce it"],
["Circumcising a boy with hypospadias", "Lost tissue for repair", "Examine for anomalies first"],
["Calling smegma pearls an abscess", "Unneeded antibiotics", "Recognise normal smegma"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "By what age can about 9 in 10 boys retract the foreskin?", "About 3 years (89%, EAU).")}
${qa("Student", "Is ballooning of the foreskin during urination a reason for surgery?", "No — it is a normal phase if flow is normal (EAU).")}
${qa("Intern/MO", "First-line treatment for symptomatic phimosis?", "Topical steroid (0.05–0.1%) twice daily for 4–8 weeks on the tight ring — over 80% success (EAU strong).")}
${qa("Intern/MO", "How do you treat paraphimosis?", "Analgesia, compress the swollen glans, push the glans back while pulling the foreskin forward; dorsal slit if this fails.")}
${qa("Specialist", "Why send circumcision specimens for histology?", "To diagnose BXO (lichen sclerosus), which needs follow-up because of meatal stenosis risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">European Association of Urology. EAU Guidelines on Paediatric Urology 2026, chapter 3: Phimosis and other abnormalities of the penile skin. <a href="https://uroweb.org/guidelines/paediatric-urology/chapter/phimosis-and-other-abnormalities-of-the-penile-skin" target="_blank" rel="noopener">uroweb.org</a></li>
<li id="ref-2">Shenot PJ. Phimosis and paraphimosis. Merck Manual Professional Version. Reviewed December 2025, updated September 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/phimosis-and-paraphimosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["EAU 2026 chapter 3", "<span class='pass'>Read directly</span>", "Normal development, classification, steroid regimen, surgery, paraphimosis, recommendations"],
["Merck 2025", "<span class='pass'>Read directly</span>", "Betamethasone regimen, paraphimosis, adults"],
["Two-source steroid regimen", "<span class='pass'>Checked</span>", "EAU and Merck agree on 0.05% potent steroid (duration differs — shown)"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No phimosis section exists"],
["Image", "<span class='pass'>Checked</span>", "Clinical photograph, CC BY 3.0"],
["Calculator", "<span class='pass'>Tested</span>", "foreskinplan"]], "qc")}` }
]
});
