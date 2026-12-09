/* Vulvovaginal candidiasis. NEW disease (batch N-55, 9 Dec 2026).
   Sources read: Bhutan STG 2024 Table 9.1 vaginal discharge (candidiasis — white thick curdy discharge; clotrimazole vaginal pessary
   200 mg at night for 3 nights; alternative fluconazole 150 mg single dose) and §16.1.1.3 candidiasis (predisposing factors —
   obesity, diabetes, pregnancy, broad-spectrum antibiotics; sore itchy vulvovaginitis with white curdy discharge; clotrimazole
   pessary 200 mg at night for 3 nights; complicated candidiasis needs oral antifungal). NEML 2025: clotrimazole 100 mg pessary pack
   of 6; fluconazole tablet. CDC STI Treatment Guidelines 2021 — VVC (75% of women have ≥ 1 episode, 40–45% two or more; complicated
   10–20%; recurrent ≥ 3 episodes in < 1 year, < 5% of women; itch, soreness, dyspareunia, external dysuria, discharge; oedema,
   fissures, thick curdy discharge; wet mount saline/10% KOH, pH < 4.5; culture reference standard, for complicated disease; no
   treatment if culture-positive without symptoms; uncomplicated — short-course topical azoles or fluconazole 150 mg once, 80–90%
   relief; severe — 7–14 days topical or fluconazole 150 mg 2 doses 72 h apart; recurrent — induction 7–14 days topical or
   fluconazole 100/150/200 mg every 3 days × 3 then weekly × 6 months; non-albicans — 7–14 days non-fluconazole azole; boric acid
   600 mg vaginally daily × 3 weeks; pregnancy — only topical azoles for 7 days, oral fluconazole should not be used; partners not
   treated; oil-based creams weaken latex condoms). Merck Manual Professional, Candidal vaginitis (Jul 2026: colonisation 15–20%
   non-pregnant, 20–40% pregnant; symptoms worse the week before menses; KOH raises wet-mount sensitivity to 60–80% from 30–40%;
   fluconazole 150 mg single dose preferred; severe — 150 mg every 72 h × 2–3 doses; suppression fluconazole 150 mg weekly–monthly
   for 6 months; boric acid 600 mg daily 14–21 days for C. glabrata; partner infection rare). */
registerPage({
id: "vulvovaginal-candidiasis",
title: "Vulvovaginal Candidiasis (Vaginal Thrush)",
subtitle: "A very common yeast infection of the vulva and vagina that causes itching, soreness and a thick white 'curdy' discharge. Three in four women have it at least once. A short course of a clotrimazole pessary or a single fluconazole tablet cures most; recurrent, severe or pregnancy cases need longer or different treatment — and pregnant women should use only vaginal treatment.",
age: "Women of reproductive age; also pregnancy, diabetes, after antibiotics", specs: ["obg", "derm"],
keywords: ["vulvovaginal candidiasis", "vaginal candidiasis", "vaginal thrush", "yeast infection", "candida vaginitis", "curdy white discharge", "vulval itching", "recurrent thrush", "clotrimazole pessary", "fluconazole 150", "boric acid", "candida glabrata", "vaginal discharge"],
related: ["sti-adult", "pid-adult", "oral-candidiasis", "dm-pregnancy", "lichen-sclerosus", "antenatal-care"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">About 75% of women have at least one episode and 40–45% have two or more (CDC).${r(2)} Treat the symptoms, not a swab result — yeast found without symptoms needs no treatment (CDC).</p>
<div class="glance">
<div><h4>Looks like</h4><p>Itch, soreness, thick white curdy discharge (STG; CDC).</p></div>
<div><h4>Test</h4><p>KOH wet mount: yeast/pseudohyphae; pH &lt; 4.5 (CDC).</p></div>
<div><h4>Treat (Bhutan)</h4><p>${dr("clotrimazole")} pessary 200 mg nightly × 3 (STG).</p></div>
<div><h4>Or</h4><p>${dr("fluconazole")} 150 mg once (STG; CDC).</p></div>
<div><h4>Pregnancy</h4><p>Vaginal azole for 7 days only — no oral fluconazole (CDC).</p></div>
<div><h4>Recurrent</h4><p>≥ 3 episodes a year → induction + 6 months weekly fluconazole (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG Table 9.1 and §16.1.1.3: clotrimazole pessary 200 mg at night for 3 nights, or fluconazole 150 mg single dose; complicated candidiasis needs oral antifungals. The NEML 2025 lists clotrimazole as a <b>100 mg</b> pessary (pack of 6) — use 2 pessaries (200 mg) nightly for 3 nights to match the STG dose. Under the STG syndromic approach, a woman with vaginal discharge is also treated for gonorrhoea, chlamydia and trichomonas at the same visit.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Cause", "Candida albicans; non-albicans (e.g. C. glabrata) in 10–20% of recurrent cases (CDC)"],
["Colonisation", "15–20% non-pregnant, 20–40% pregnant women (Merck)"],
["Risks", "Diabetes, pregnancy, broad-spectrum antibiotics, obesity (STG)"],
["Complicated", "Recurrent, severe, non-albicans, or diabetes/immunosuppression (CDC)"],
["Sexual spread", "Not usually; partners not treated (CDC)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("VVC", [F.s("Candida colonises vagina"), F.a, F.e("Trigger: antibiotics, pregnancy, diabetes"), F.a, F.e("Overgrowth → inflammation"), F.a, F.e("Itch, soreness, curdy discharge")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG", "CDC", "Merck", "This guide"], [
["First line", "Clotrimazole 200 mg × 3 nights", "Short-course azole or fluconazole 150 mg", "Fluconazole 150 mg preferred", "Either"],
["Severe", "Oral antifungal", "Fluconazole 150 mg × 2 (72 h apart)", "150 mg every 72 h × 2–3", "CDC"],
["Boric acid", "—", "600 mg × 3 weeks", "14–21 days", "Specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Symptoms", "Itch, soreness, pain on sex, burning on passing urine (external), discharge (CDC)"],
["Signs", "Vulval swelling, fissures, scratch marks, thick curdy discharge (CDC)"],
["Timing", "Often worse the week before menses (Merck)"],
["Little discharge", "Possible (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (STG)"], [
["Bacterial vaginosis", "White discharge with abnormal odour"],
["Trichomoniasis", "Yellow-green frothy discharge, red vaginal walls"],
["Gonorrhoea/chlamydia", "Mucopurulent cervical discharge"],
["Lichen sclerosus", "White, thin vulval skin"],
["Contact dermatitis", "New soap, product"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Wet mount with 10% KOH", "Yeast, pseudohyphae; KOH raises sensitivity to 60–80% (Merck)"],
["Vaginal pH", "&lt; 4.5 (CDC)"],
["Culture", "Reference standard; for recurrent/complicated cases (CDC)"],
["Blood glucose", "Recurrent or severe — diabetes"]])}
` },

{ id: "staging", title: "VVC treatment helper", html: `
<p>Tick the features; the tool classifies uncomplicated vs complicated (CDC) and gives the regimen, including pregnancy and recurrent disease.</p>
<div class="calc" data-calc="vvcplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Uncomplicated</b>: ${dr("clotrimazole")} pessary 200 mg nightly × 3 (STG), or ${dr("fluconazole")} 150 mg once (STG; CDC).${r(1)}${r(2)}</li>
<li><b>Severe</b>: 7–14 days topical azole, or fluconazole 150 mg two doses 72 hours apart (CDC).</li>
<li><b>Recurrent (≥ 3/year)</b>: induction 7–14 days topical or fluconazole 100–200 mg every 3 days × 3, then weekly for 6 months (CDC).</li>
<li><b>Non-albicans</b>: 7–14 days non-fluconazole azole; boric acid 600 mg vaginally daily for 3 weeks if recurs (CDC).</li>
<li><b>Pregnancy</b>: topical azole for 7 days only (CDC).</li>
<li>Look for diabetes; review antibiotics. No partner treatment (CDC).</li>
<li>Oil-based creams may weaken latex condoms (CDC).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("clotrimazole"), "Pessary 200 mg nightly × 3 (STG); 7 nights in pregnancy (CDC)", "NEML 100 mg pessary — 2 per night"],
[dr("fluconazole"), "150 mg once; severe 150 mg × 2 (72 h); recurrent weekly × 6 months", "Not in pregnancy (CDC)"],
["Miconazole", "100 mg suppository × 7 d, 200 mg × 3 d, 1200 mg × 1 (CDC)", "Alternative"],
["Boric acid", "600 mg vaginal capsule daily × 3 weeks (CDC)", "Non-albicans; specialist"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Topical azole 7 days; oral fluconazole may be linked with miscarriage/anomalies (CDC)"],
["Diabetes", "Complicated — longer treatment (CDC)"],
["HIV", "Same treatment; no routine prophylaxis (CDC)"],
["Any woman with discharge", "STG syndromic cover for gonorrhoea, chlamydia, trichomonas"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Pregnant, 24 weeks, curdy discharge", "Clotrimazole pessary nightly × 7 (CDC)"],
["Fourth episode this year", "Culture; fluconazole induction then weekly × 6 months (CDC)"],
["Swab shows yeast, no symptoms", "No treatment (CDC)"],
["Recurs within 2 months", "Re-examine and test (CDC)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Recurrent disease", "&lt; 5% of women (CDC)"],
["Fissures, excoriation", "CDC"],
["Missed STI", "Syndromic cover (STG)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Not routinely needed (CDC). Return if not better or symptoms recur within 2 months.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Candidal vulvovaginitis on speculum examination", src: "images/vvc-speculum.jpg", mod: "Clinical photograph", ctx: "Speculum examination", loc: "Vagina", find: "White, curd-like plaques of discharge on the reddened vaginal walls", interp: "Thick curdy discharge on inflamed mucosa is typical of VVC (CDC; STG); confirm with KOH mount if unsure", by: "Mikael Häggström", page: "https://commons.wikimedia.org/wiki/File:Speculum_exam_in_candidal_vulvovaginitis.jpg", lic: "CC0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vulval itch + curdy discharge", [F.e("Exam; KOH mount, pH if available"), F.a, F.d("Pregnant?"), F.a, F.b([["Yes", F.e("Topical azole 7 days")], ["No", F.d("Complicated?")]]), F.a, F.b([["No", F.ok("Clotrimazole 3 nights or fluconazole 150 mg")], ["Yes", F.e("Longer course; culture; check glucose")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Oral fluconazole in pregnancy", "Possible harm (CDC)", "Topical 7 days"],
["Treating positive swab without symptoms", "Unnecessary", "Treat symptoms"],
["Missing diabetes in recurrent cases", "Ongoing recurrence", "Check glucose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical discharge?", "Thick, white, curdy (STG).")}
${qa("Intern/MO", "Bhutan STG first line?", "Clotrimazole pessary 200 mg at night for 3 nights.")}
${qa("Specialist", "Recurrent VVC maintenance?", "Weekly fluconazole for 6 months after induction (CDC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, Table 9.1 vaginal discharge and §16.1.1.3 candidiasis. National Essential Medicines List 2025.</li>
<li id="ref-2">Workowski KA, et al. Sexually transmitted infections treatment guidelines, 2021 — vulvovaginal candidiasis. CDC. <a href="https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm" target="_blank" rel="noopener">cdc.gov</a></li>
<li id="ref-3">Merck Manual Professional. Candidal vaginitis. Jul 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/vaginitis-cervicitis-and-pelvic-inflammatory-disease/candidal-vaginitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "Table 9.1, §16.1.1.3"],
["CDC 2021", "<span class='pass'>Read directly</span>", ""],
["Merck", "<span class='pass'>Read directly</span>", "Jul 2026"],
["Fluconazole 150 mg", "<span class='pass'>3 sources</span>", "STG, CDC, Merck"],
["Calculator", "<span class='pass'>Tested</span>", "vvcplan"]], "qc")}` }
]
});
