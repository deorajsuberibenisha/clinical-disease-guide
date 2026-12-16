/* Areca nut (doma, betel quid) use — health effects, mouth check and quitting — NEW (batch N-120, 16 Dec 2026).
   Related: oral-submucous-fibrosis, oral-cancer, tobacco-dependence, dental-caries, oral-growths, alcohol-adult.
   Sources read: Rao NR et al. Oral submucous fibrosis: contemporary narrative review (J Otolaryngol Head Neck Surg 2020;49:3, CC BY) as used in
   this guide's OSMF chapter — areca nut in any form causes OSMF, with or without tobacco; Merck Manual Professional Oral squamous cell carcinoma
   (Sept 2024) — betel quid chewing is why oral cancer is common in parts of Asia; Bhutan STG 2024 — premalignant lesions: chewing betel nut and
   betel quid listed as risk, areca-nut in OSMF. Marked: IARC Group 1 carcinogen status of areca nut and betel quid with/without tobacco
   (well established; expert attribution), dependence (arecoline), cardiometabolic and pregnancy effects, brief-intervention method (5A's)
   adapted from tobacco cessation, Bhutanese doma culture (local). */
registerPage({
id: "areca-nut-doma-use",
title: "Areca nut (doma) use: health effects and quitting",
subtitle: "Doma — areca nut with betel leaf and lime — is part of Bhutanese hospitality, but areca nut itself causes cancer, oral submucous fibrosis, gum and tooth damage and dependence, even without tobacco. Every clinical contact is a chance to look in the mouth and help someone cut down or stop.",
age: "Adolescents and adults", specs: ["ph", "dental", "medicine", "ent"],
keywords: ["doma", "areca nut", "betel nut", "betel quid", "paan", "supari", "gutkha", "pan masala", "doma chewing", "areca nut addiction", "arecoline", "quit doma"],
related: ["oral-submucous-fibrosis", "oral-cancer", "tobacco-dependence", "dental-caries", "oral-growths", "alcohol-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Areca nut in any form — doma/betel quid, gutkha, pan masala, supari — causes <b>oral submucous fibrosis</b>, and "doma only" without tobacco is not safe.${r(1)} Betel quid chewing is why oral cancer is common in parts of Asia (Merck).${r(2)} Bhutan STG lists chewing betel nut and betel quid as a risk for oral premalignant lesions.${r(3)} Areca nut is classed as a human carcinogen ${LB.exp()}.</p>
<div class="glance">
<div><h4>Causes</h4><p>OSMF, oral cancer.</p></div>
<div><h4>Also</h4><p>Gum disease, stained teeth.</p></div>
<div><h4>Habit</h4><p>Dependence (arecoline).</p></div>
<div><h4>No tobacco?</h4><p>Still harmful.</p></div>
<div><h4>Every visit</h4><p>Look in the mouth.</p></div>
<div><h4>Help</h4><p>Ask–advise–plan.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Doma is offered socially at homes, offices and ceremonies, and chewing often starts in adolescence ${LB.loc()}. The STG includes betel chewing among oral-premalignancy risk factors ${r(3)}. Community health workers and dental units can screen the mouth of every chewer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Forms of use", html: `
${tbl(["Form", "Content"], [
["Doma (Bhutan)", "Areca nut + betel leaf + slaked lime " + LB.loc()],
["Betel quid with tobacco", "Higher cancer risk " + LB.exp()],
["Gutkha / pan masala", "Dry areca mixture ± tobacco " + LB.exp()],
["Supari", "Sweetened areca pieces — marketed to children " + LB.exp()]])}
` },

{ id: "patho", title: "How it harms", html: `<p>Arecoline and areca alkaloids stimulate fibroblasts and collagen cross-linking (OSMF); nitrosamines and reactive oxygen from lime and nut damage DNA; repeated friction and lime burns injure the mucosa.${r(1)} Arecoline is a cholinergic stimulant, giving alertness and dependence ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where views differ", html: `
${tbl(["Point", "Common belief", "Evidence", "This guide"], [
["Doma without tobacco is safe", "Yes", "Causes OSMF and cancer (review; Merck)", "Not safe"],
["Cutting down vs stopping", "Cut down", "Risk dose-related", "Stop; cut down as a step " + LB.exp()]])}
` },

{ id: "presentation", title: "Effects", html: `
${tbl(["System", "Effect"], [
["Mouth", "OSMF (blanching, stiff cheeks, limited opening), leukoplakia, erythroplakia, cancer (review; Merck)"],
["Teeth/gums", "Red-black staining, attrition, periodontal disease " + LB.exp()],
["Dependence", "Craving, withdrawal irritability " + LB.exp()],
["Cardiometabolic", "Associations with diabetes, hypertension " + LB.exp()],
["Pregnancy", "Low birth weight associations " + LB.exp()]])}
` },

{ id: "ddx", title: "Lesions to look for", html: `
${tbl(["Lesion", "Action"], [
["Blanched, leathery mucosa, fibrous bands", "OSMF — see chapter"],
["White patch not rubbing off", "Leukoplakia — refer, biopsy"],
["Red velvety patch", "Erythroplakia — urgent biopsy"],
["Ulcer > 2–3 weeks", "Urgent referral, oral cancer"]])}
` },

{ id: "invest", title: "Assessment", html: `${tbl(["Step", "Detail"], [
["Ask", "Type, pieces per day, years, tobacco, alcohol " + LB.exp()],
["Mouth examination", "Every surface, mouth opening in mm " + LB.exp()],
["Biopsy", "Any persistent red/white lesion or ulcer (Merck)"]])}` },

{ id: "staging", title: "Doma risk and quit plan tool", html: `
<p>Enter use and tick findings: the tool rates exposure, flags mouth lesions for referral and builds a quit plan (review; Merck; plan expert).</p>
<div class="calc" data-calc="domaquit"></div>
` },

{ id: "manage", title: "Helping someone stop", html: `
<ul>
<li><b>Ask</b> every patient; <b>advise</b> clearly ("doma causes mouth cancer, even without tobacco"); <b>assess</b> readiness; <b>assist</b> with a quit date; <b>arrange</b> follow-up — the tobacco 5A's approach ${LB.exp()}.</li>
<li>Triggers: social offering, after meals, work breaks — plan substitutes (sugar-free gum, cardamom, cloves, water) ${LB.exp()}.</li>
<li>Withdrawal: irritability and craving peak in the first weeks ${LB.exp()}.</li>
<li>Stop tobacco and alcohol too (see tobacco dependence) ${LB.exp()}.</li>
<li>Look in the mouth every visit; refer persistent lesions (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No medicine is proven for areca dependence ${LB.exp()}. If tobacco is also used, nicotine replacement and other cessation drugs apply (see tobacco dependence).</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Prevent initiation; school education " + LB.exp()],
["Pregnancy", "Advise stopping " + LB.exp()],
["Monks, drivers, shift workers", "Use for alertness " + LB.exp()],
["OSMF patients", "Must stop completely (review)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Elder says doma is tradition, harmless", "Respect culture; give facts; offer to check mouth"],
["Teen chewing supari daily", "Explain it is areca; involve family/school"],
["Patient with white patch and 20 years of doma", "Refer for biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["OSMF", "Review"],
["Oral cancer", "Merck"],
["Periodontitis, tooth loss", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review quit progress at 1–2 weeks and 1 month; yearly mouth check for long-term chewers, more often with lesions ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Doma user", [F.s("Ask, advise, look in mouth"), F.a, F.d("Lesion?"), F.a, F.b([["Yes", F.e("Refer for biopsy / OSMF care")], ["No", F.e("Quit plan, follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Only asking about cigarettes", "Doma missed", "Ask about doma specifically"],
["Not looking in the mouth", "Early cancer missed", "Every visit"],
["Accepting 'doma without tobacco'", "Still carcinogenic", "Clear advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is areca nut without tobacco harmful?", "Yes — OSMF and oral cancer.")}
${qa("Intern/MO", "Red velvety patch in a chewer?", "Erythroplakia — urgent biopsy.")}
${qa("Specialist", "Main alkaloid of areca nut?", "Arecoline.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Rao NR, Villa A, More CB, Jayasinghe RD, Kerr AR, Johnson NW. Oral submucous fibrosis: a contemporary narrative review. J Otolaryngol Head Neck Surg. 2020;49:3. CC BY 4.0. <a href="https://europepmc.org/article/PMC/PMC6951010" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-2">Merck Manual Professional. Oral squamous cell carcinoma (Sept 2024). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/tumors-of-the-head-and-neck/oral-squamous-cell-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — premalignant lesions; oral submucous fibrosis.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["OSMF review", "<span class='pass'>Used</span>", "Via OSMF chapter"],
["Merck oral SCC", "<span class='pass'>Used</span>", "Betel risk"],
["Bhutan STG", "<span class='pass'>Read directly</span>", "Risk factors"],
["Cessation method", "<span class='warn'>Expert</span>", "Adapted 5A's"],
["Calculator", "<span class='pass'>Tested</span>", "domaquit"]], "qc")}` }
]
});
