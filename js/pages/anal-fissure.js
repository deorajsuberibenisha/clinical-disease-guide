/* Anal fissure — adults (notes for children and pregnancy). NEW disease (batch N-35, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Anal fissure (2026: posterior midline, sentinel pile, pain with and after defecation,
   off-midline → Crohn's; differentiate cancer, syphilis, TB; stool softeners, fibre, sitz baths, topical anaesthetic, GTN 0.2%,
   nifedipine 0.2%, diltiazem 2%, botulinum toxin, internal sphincterotomy); Newman & Collie, BJGP 2019 (acute < 6 weeks, chronic > 6;
   fibre 18–30 g/day; lidocaine 5% max 14 days; GTN 0.2–0.4% twice daily up to 8 weeks, headache, ~50% recurrence, avoid in pregnancy and
   lactation; referral rules); ACPGBI 2023 guideline (abstract only). Bhutan NEML 2025: lignocaine 2% gel, beclomethasone/phenylephrine/
   lidocaine ointment, lactulose, ispaghula, nifedipine SR tablets (oral); no GTN ointment or topical diltiazem. */
registerPage({
id: "anal-fissure",
title: "Anal Fissure",
subtitle: "Sharp, tearing pain when passing stool that lasts an hour or more, with bright blood on the paper, is a fissure until proven otherwise. Soften the stool, numb the pain and relax the sphincter; most acute fissures heal. Look again at any fissure that is off the midline, multiple or not healing — Crohn's, TB, syphilis, HIV or cancer",
age: "Adults (notes for children)", specs: ["surg", "gi"],
keywords: ["anal fissure", "fissure in ano", "painful defecation", "sentinel pile", "sentinel tag", "chronic anal fissure", "glyceryl trinitrate ointment", "diltiazem gel", "botulinum toxin fissure", "lateral internal sphincterotomy", "rectal bleeding bright red", "anal tear", "painful bowel motion"],
related: ["haemorrhoids-adult", "constipation-adult", "anorectal-child", "perianal-abscess", "crohns-adult", "lgib-adult", "colorectal-cancer-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An anal fissure is a tear in the lining of the anal canal below the dentate line. Spasm of the internal sphincter reduces blood flow and stops it healing (Merck; BJGP 2019).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Pain during and for hours after a bowel movement; bright red blood on the paper.</p></div>
<div><h4>Look</h4><p>Part the buttocks gently: a split in the <b>posterior midline</b> (sometimes anterior). No finger examination if very painful.</p></div>
<div><h4>Acute / chronic</h4><p>Acute under 6 weeks; chronic over 6 weeks — sentinel tag, exposed sphincter fibres (BJGP).</p></div>
<div><h4>First</h4><p>Fibre and fluids, laxative, warm sitz baths, analgesia, lidocaine before stools.</p></div>
<div><h4>Then</h4><p>Sphincter relaxant: GTN 0.2–0.4% or diltiazem 2% / nifedipine 0.2% twice daily for up to 8 weeks.</p></div>
<div><h4>Refer</h4><p>Adult not better at 8 weeks; child not better at 2 weeks; unusual site or suspected cause.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no fissure section. NEML 2025 has <b>lignocaine 2% gel</b>, an anti-haemorrhoidal ointment (beclomethasone + phenylephrine + lidocaine), <b>lactulose</b> and ispaghula — enough for first-line care. <b>GTN ointment and topical diltiazem are not on NEML</b>; nifedipine is listed only as oral SR tablets. Chronic fissures are referred to a surgeon for sphincterotomy at district and referral hospitals. In Bhutan, think of <b>TB</b> for a lateral or indolent fissure. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Primary (typical)", "Posterior midline (most), anterior midline (some, more in women after childbirth); no other cause"],
["Secondary", "Off the midline, multiple, large or painless: Crohn's disease, TB, syphilis, HIV, anal cancer, trauma, opioids or chemotherapy (Merck; BJGP)"],
["Acute", "Fresh, clean-edged tear, under 6 weeks"],
["Chronic", "Over 6 weeks: sentinel tag at the outer end, hypertrophied papilla at the inner end, exposed internal sphincter"]])}
<p>Lifetime incidence about 11%, men and women equally (BJGP 2019).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Hard stool (or diarrhoea)", [F.s("Tear in the anoderm"), F.a, F.e("Pain → internal sphincter spasm"), F.a, F.e("High resting pressure → poor blood flow to posterior midline"), F.a, F.e("Poor healing; fear of passing stool → constipation → re-tearing"), F.a, F.ok("Break the cycle: soft stools + sphincter relaxation")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "BJGP 2019", "This guide"], [
["GTN strength", "0.2% ointment", "0.2% or 0.4%; higher strength does not heal faster", "Either strength; use what is available"],
["First topical agent", "GTN, nifedipine or diltiazem", "GTN in primary care; CCBs in secondary care", "Diltiazem/nifedipine if available (fewer headaches)"],
["Botulinum toxin", "Option when topical fails", "After medical failure; at most twice", "Specialist"],
["Surgery", "Internal sphincterotomy when conservative care fails", "Last option; small risk of incontinence", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Pain", "Severe, sharp with defecation; lasts minutes to hours afterwards"],
["Bleeding", "Small amount of bright red blood on paper or stool surface"],
["Examination", "Gentle buttock separation; tear in the midline; sphincter spasm; sentinel tag in chronic fissure"],
["Constipation", "Often both cause and result"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Haemorrhoids", "Painless bleeding, prolapse; thrombosed pile = tender blue lump"],
["Perianal abscess", "Constant throbbing pain, swelling, fever"],
["Anal cancer", "Indurated, irregular ulcer; mass; weight loss"],
["Crohn's disease", "Lateral or multiple fissures, diarrhoea, weight loss"],
["TB, syphilis, HIV, herpes", "Off-midline painless or indolent ulcer; risk history"],
["Proctalgia fugax", "Brief cramping pain not linked to stools, normal examination"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>The diagnosis is by inspection; no tests are needed for a typical fissure (Merck).${r(1)} For atypical fissures: HIV and syphilis serology, biopsy (histology, TB Xpert), colonoscopy if Crohn's or cancer is possible; examination under anaesthesia if too painful to examine.</p>
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Answer the questions to get the stepwise plan.</p>
<div class="calc" data-calc="fissureplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Step 1 — everyone</h4>
<ul>
<li><b>Soft, regular stools</b>: fibre 18–30 g/day with fluids; ispaghula or lactulose short term; keep the high-fibre diet after healing (BJGP).${r(2)}</li>
<li><b>Analgesia</b>: paracetamol or ibuprofen; avoid codeine and other constipating opioids where possible.</li>
<li><b>Warm sitz baths</b> 10–15 minutes after each stool (Merck).${r(1)}</li>
<li><b>Lidocaine</b> gel or ointment 1–2 minutes before a stool; short term only (max 14 days, BJGP).</li>
</ul>
<h4>Step 2 — not healing or chronic</h4>
<ul>
<li><b>GTN 0.2–0.4% ointment</b> twice daily for up to 8 weeks — headache is common; avoid in pregnancy and lactation; recurrence about 50% (BJGP).</li>
<li><b>Diltiazem 2%</b> or <b>nifedipine 0.2%</b> topical twice daily — as effective with fewer side effects (Merck; BJGP).</li>
</ul>
<h4>Step 3 — refer</h4>
<ul>
<li><b>Botulinum toxin</b> injection into the internal sphincter.</li>
<li><b>Lateral internal sphincterotomy</b> — highest healing, small risk of permanent incontinence; advancement flap for low-pressure fissures.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose", "Notes"], [
[dr("ispaghula"), "1 sachet once or twice daily with water", "Fibre"],
[dr("lactulose"), "15 mL twice daily, adjust", "Osmotic softener"],
[dr("lignocaine_gel", "Lignocaine 2% gel (NEML)"), "Apply before stools", "Short term"],
[dr("paracetamol"), "1 g 6-hourly", "Pain"],
[dr("ibuprofen"), "400 mg 8-hourly with food", "Pain"],
["Glyceryl trinitrate 0.2–0.4% ointment", "Pea-sized amount to anal margin twice daily, up to 8 weeks", "Not on NEML; headache; avoid in pregnancy/lactation"],
["Diltiazem 2% gel / nifedipine 0.2% ointment", "Twice daily, up to 8 weeks", "Not on NEML (compounded); fewer headaches"],
[dr("glycerin_supp", "Glycerin suppository"), "1 as needed", "Lubricates, softens stool (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants and children", "Acute fissures from hard stools are common; treat constipation; refer if not better in 2 weeks (BJGP); think of abuse if unusual"],
["Pregnancy and breastfeeding", "Fibre, lactulose, lidocaine; avoid GTN (BJGP)"],
["After childbirth", "Anterior fissures; sphincter may be weak — avoid sphincterotomy, specialist care"],
["HIV", "Atypical ulcers; test and refer"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman 6 weeks postpartum with anterior fissure and some incontinence of flatus", "Medical treatment; refer — no sphincterotomy without anorectal assessment"],
["Painless lateral ulcer in a man with cough and weight loss", "Biopsy, Xpert, chest X-ray — suspect TB"],
["Fissure healed with GTN, back 3 months later", "Restart fibre and topical therapy; refer if recurrent"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Chronic fissure, sentinel tag</li><li>Abscess and fistula (rare)</li><li>Faecal impaction from avoiding stools (BJGP)</li><li>After sphincterotomy: incontinence (small risk)</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6–8 weeks. Refer adults with pain after 8 weeks or a fissure still visible at 16 weeks, children not better after 2 weeks, and any suspected secondary cause (BJGP).${r(2)}</p>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Anal fissure", src: "images/anal-fissure.jpg", mod: "Clinical photograph", ctx: "Perianal inspection", loc: "Anal verge", find: "Linear tear in the anoderm", interp: "Midline fissure; look for sentinel tag in chronic cases", by: "Bernardo Gui", page: "https://commons.wikimedia.org/wiki/File:Anal_fissure_1.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful defecation with bright blood", [F.s("Gentle inspection"), F.a, F.d("Midline, typical?"), F.a, F.b([["No", F.e("Atypical: HIV, syphilis, biopsy/TB, colonoscopy — refer")], ["Yes", F.s("Fibre, laxative, sitz bath, lidocaine, analgesia")]]), F.a, F.d("Healed in 6–8 weeks?"), F.a, F.b([["Yes", F.ok("Keep fibre")], ["No", F.e("GTN or diltiazem/nifedipine 8 weeks → botulinum toxin or sphincterotomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Forcing a digital rectal examination", "Severe pain, loses trust", "Inspect gently; EUA if needed"],
["Calling every anal bleed 'piles'", "Missed fissure or cancer", "Look"],
["Codeine for pain", "Constipation worsens fissure", "Paracetamol, NSAID, lidocaine"],
["Long-term lidocaine", "Only short-term use is supported", "Max 14 days (BJGP)"],
["Ignoring a lateral fissure", "Missed Crohn's, TB, cancer", "Investigate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site of an anal fissure?", "Posterior midline.")}
${qa("Intern/MO", "When is a fissure chronic?", "After 6 weeks (sentinel tag, exposed sphincter fibres).")}
${qa("Intern/MO", "Main side effect of GTN ointment?", "Headache.")}
${qa("Specialist", "Surgery for a chronic fissure that fails medical therapy?", "Lateral internal sphincterotomy (risk of incontinence).")}
${qa("Specialist", "Causes of a lateral fissure?", "Crohn's disease, TB, syphilis, HIV, anal cancer.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Anal fissure. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/anal-fissure" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Newman M, Collie M. Anal fissure: diagnosis, management, and referral in primary care. Br J Gen Pract 2019;69(685):409–410. <a href="https://doi.org/10.3399/bjgp19X704957" target="_blank" rel="noopener">doi:10.3399/bjgp19X704957</a></li>
<li id="ref-3">Cross KLR, Brown SR, Kleijnen J, et al. The Association of Coloproctology of Great Britain and Ireland guideline on the management of anal fissure. Colorectal Dis 2023;25(12):2423–2457. <a href="https://doi.org/10.1111/codi.16762" target="_blank" rel="noopener">doi:10.1111/codi.16762</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Features, differential, treatment ladder"],
["BJGP 2019", "<span class='pass'>Read directly</span>", "Full text (PMC): doses, durations, referral"],
["ACPGBI 2023", "<span class='unv'>Not read</span>", "Abstract only; 23 recommendations not read"],
["GTN/CCB regimen", "<span class='pass'>Two sources</span>", "Merck + BJGP"],
["Bhutan NEML", "<span class='pass'>Checked</span>", "Lignocaine gel, lactulose; no GTN or topical CCB"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "fissureplan"]], "qc")}` }
]
});
