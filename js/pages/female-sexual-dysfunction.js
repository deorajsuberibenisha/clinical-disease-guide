/* Female sexual dysfunction (low desire/arousal, pain/penetration disorder, orgasm problems, genitourinary syndrome of menopause) — NEW (batch N-106, 14 Dec 2026).
   Related: ed-adult, menopause-adult, endometriosis-dysmenorrhoea, sti-adult, depression-adult, anxiety-adult, intimate-partner-violence,
   perineal-tears, lichen-sclerosus.
   Sources read: Bhutan STG 2024 — dyspareunia mentioned only as a symptom (searched). Merck Manual Professional, Overview of female
   sexual function and dysfunction (distress needed; only ~12% with sexual problems report distress; lifelong/acquired,
   situational/generalised; history of each domain; prolactin/TSH when indicated; testosterone levels not useful), Female sexual
   interest/arousal disorder (testosterone not routinely recommended), Genito-pelvic pain/penetration disorder (dyspareunia,
   vestibulodynia, vaginismus, vulvodynia; pelvic floor hypertonicity; cognitive factors), Genitourinary syndrome of menopause
   (moisturisers, lubricants; low-dose vaginal oestrogen first-line). Marked: Bhutan context, PLISSIT-style approach, dilator programme,
   lidocaine use, SSRI management (expert/local). No image used. */
registerPage({
id: "female-sexual-dysfunction",
title: "Female sexual problems",
subtitle: "Low desire, pain with sex, difficulty with arousal or orgasm and dryness after menopause are common but rarely raised. They matter when they cause the woman distress. A private, respectful conversation, an examination for treatable causes, and simple measures — lubricants, vaginal oestrogen, pelvic floor therapy, couple counselling — help most women.",
age: "Adult women", specs: ["obg", "psych", "medicine"],
keywords: ["female sexual dysfunction", "low libido", "low sexual desire", "dyspareunia", "painful intercourse", "vaginismus", "vulvodynia", "vestibulodynia", "anorgasmia", "female orgasmic disorder", "genitourinary syndrome of menopause", "vaginal dryness", "vaginal atrophy", "sexual problems women", "GPPPD"],
related: ["ed-adult", "menopause-adult", "endometriosis-dysmenorrhoea", "sti-adult", "depression-adult", "anxiety-adult", "intimate-partner-violence", "perineal-tears", "lichen-sclerosus"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A sexual problem is a disorder only when it is persistent and causes the woman <b>distress</b> (Merck).${r(1)} Ask about desire, arousal, orgasm and pain; examine for infection, atrophy, scars and pelvic floor tension; treat causes. Dryness after menopause → lubricants and <b>low-dose vaginal oestrogen</b> (Merck).${r(2)} Pain with fear of penetration → pelvic floor physiotherapy and dilators (Merck).${r(3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Privately, simply.</p></div>
<div><h4>Distress</h4><p>Defines disorder.</p></div>
<div><h4>Pain</h4><p>Examine for causes.</p></div>
<div><h4>Dryness</h4><p>Lubricant, vaginal oestrogen.</p></div>
<div><h4>Medicines</h4><p>SSRIs often cause it.</p></div>
<div><h4>Relationship</h4><p>Ask about violence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 mentions dyspareunia only as a symptom ${r(4)}. Women rarely raise sexual concerns; asking during postnatal, family planning or menopause visits opens the door ${LB.loc()}. Vaginal oestrogen cream is not on the NEML 2025 (only ${dr("conjugated_oestrogen")} tablets); lubricating jelly is widely available ${r(4)}. Counselling services at hospitals and the National Commission for Women and Children support women in abusive relationships ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type (Merck)", "Main feature"], [
["Sexual interest/arousal disorder", "Little desire or arousal, distressing"],
["Genito-pelvic pain/penetration disorder", "Pain, fear, pelvic floor tightening; dyspareunia, vaginismus, vulvodynia"],
["Orgasmic disorder", "Delayed, reduced or absent orgasm"],
["Genitourinary syndrome of menopause", "Dryness, burning, pain, urinary symptoms after menopause"],
["Substance/medicine-induced", "SSRIs, antipsychotics, hormonal contraception"],
["Pregnancy/postpartum", "Fatigue, breastfeeding dryness, perineal pain"]])}
` },

{ id: "patho", title: "Contributors", html: `
${F.chart("Biopsychosocial (Merck)", [F.b([["Biological", F.e("Hormones, menopause, illness, medicines, pain")], ["Psychological", F.e("Depression, anxiety, past abuse, body image")], ["Relationship/social", F.e("Conflict, partner problems, fatigue, culture")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Popular", "Merck", "This guide"], [
["Testosterone for low desire", "Requested", "Not routine; levels not diagnostic", "Specialist only"],
["Vaginal oestrogen safety", "Feared", "First-line for GSM", "Use low dose"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>History of each domain (desire, arousal, orgasm, pain); lifelong or acquired; situational or generalised; distress (Merck) ${r(1)}.</li>
<li>Medical: diabetes, depression, pelvic surgery, childbirth, menopause, medicines.</li>
<li>Relationship and safety (see intimate-partner-violence).</li>
<li>Gentle examination: vulval skin (lichen sclerosus), discharge, atrophy, vestibule tenderness, pelvic floor tone (Merck) ${r(3)}.</li>
</ul>
` },

{ id: "ddx", title: "Causes to exclude", html: `
${tbl(["Condition", "Page"], [
["Vaginal infection, STI, PID", "sti-adult"],
["Endometriosis (deep dyspareunia)", "endometriosis-dysmenorrhoea"],
["Lichen sclerosus", "lichen-sclerosus"],
["Perineal scar", "perineal-tears"],
["Depression", "depression-adult"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["STI tests, wet mount", "Discharge, pain"],
["Prolactin, TSH", "Low desire with other features (Merck)"],
["Glucose", "Diabetes risk"],
["Testosterone", "Not useful for diagnosis (Merck)"]])}
` },

{ id: "staging", title: "Sexual problem tool", html: `
<p>Choose the main problem and tick context: the tool suggests type and first steps (Merck).</p>
<div class="calc" data-calc="fsdplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Education and permission-giving; treat causes ${LB.exp()}.</li>
<li>Low desire/arousal: address depression, fatigue, relationship; sex therapy, couple counselling, mindfulness (Merck) ${r(1)}.</li>
<li>Pain/penetration: lubricants; pelvic floor physiotherapy, graded dilators, CBT; lidocaine 5% before intercourse for vestibulodynia (Merck) ${r(3)}.</li>
<li>GSM: vaginal moisturisers, lubricants; low-dose vaginal oestrogen cream where obtainable (Merck) ${r(2)}.</li>
<li>Medicine-induced: dose change or switch (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Use"], [
["Vaginal oestrogen cream (not on NEML)", "0.5 g nightly × 2 weeks then twice weekly", "GSM " + LB.exp("dose")],
["Water-based lubricant", "Before sex", "Dryness"],
["Lidocaine 5% ointment", "Before sex", "Vestibulodynia (Merck)"],
[dr("amitriptyline"), "10–25 mg at night", "Vulvodynia " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Postpartum/breastfeeding", "Low oestrogen dryness — lubricant (Merck)"],
["Menopause", "GSM is common and treatable"],
["Survivors of sexual abuse", "Trauma-informed care, counselling"],
["Women with diabetes", "Arousal problems, candida"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Newly married woman, unable to have intercourse, muscles tighten", "Vaginismus — education, dilators, physiotherapy"],
["55-year-old with painful sex and burning", "GSM — vaginal oestrogen"],
["Woman on fluoxetine, no interest in sex", "Discuss switch/dose"],
["Pain since childbirth 8 months ago", "Examine scar; lubricant; physio"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Relationship strain, low mood", "Merck"],
["Avoidance, worsening pain cycle", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review in 6–12 weeks ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sexual concern", [F.s("Ask domains, distress, safety"), F.a, F.d("Main problem?"), F.a, F.b([["Desire/arousal", F.e("Causes; counselling")], ["Pain", F.e("Examine; treat cause; physio/dilators")], ["Dryness", F.e("Lubricant; vaginal oestrogen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Never asking", "Hidden suffering", "Ask at routine visits"],
["Ignoring SSRIs", "Treatable cause missed", "Review medicines"],
["Forcing an examination", "Worsens fear", "Woman controls the exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What makes a sexual problem a disorder?", "Persistent and causing personal distress (Merck).")}
${qa("Intern/MO", "First-line for genitourinary syndrome of menopause?", "Moisturisers/lubricants and low-dose vaginal oestrogen (Merck).")}
${qa("Specialist", "Is serum testosterone useful in low desire?", "No (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Overview of female sexual function and dysfunction; Female sexual interest/arousal disorder. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/female-sexual-function-and-dysfunction/overview-of-female-sexual-function-and-dysfunction" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Genitourinary syndrome of menopause. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/female-sexual-function-and-dysfunction/genitourinary-syndrome-of-menopause" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional Version. Genito-pelvic pain/penetration disorder. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/female-sexual-function-and-dysfunction/genito-pelvic-pain-penetration-disorder" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "Symptom mention only"],
["Merck female sexual dysfunction (4 chapters)", "<span class='pass'>Read directly</span>", "Definitions, GSM, GPPPD"],
["Doses, Bhutan services", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "fsdplan"]], "qc")}` }
]
});
