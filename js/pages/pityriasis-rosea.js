/* Pityriasis rosea. NEW disease (batch N-51, 6 Dec 2026).
   Sources read: Bhutan STG 2024 §16.2.5 Pityriasis rosea (section heading and figures "Herald patch" and "oval plaques showing collarette
   of scales" — section text not machine-readable in our copy); NEML 2025 (cetirizine, chlorphenamine, aciclovir; topical steroids).
   Merck Manual Professional, Pityriasis Rosea (Nov 2025: incidence 172 per 100,000 person-years; age 10–35; slight female preponderance;
   HHV-6/7 implicated; drugs (ACE inhibitors, hydrochlorothiazide, metronidazole, allopurinol) cause PR-like eruptions; single 2–10 cm herald
   patch on trunk; then 0.5–2 cm oval scaly lesions within 7–14 days; Christmas-tree pattern; itch common; test for syphilis if palms/soles
   involved, no herald patch, or unusual course; usually remits within 5 weeks; topical steroids, antihistamines, sunlight; limited data
   for a short acyclovir course; PR in the first 15 weeks of pregnancy linked to preterm birth or fetal demise — offer acyclovir).
   DermNet, Pityriasis rosea (Dec 2021: herald patch 2–5 cm; secondary lesions about 2 weeks later along cleavage lines; itch in up to 25%;
   flu-like symptoms before rash in up to 69%; resolves in about 6–10 weeks; recurrence 1–3%; 7-day aciclovir may speed resolution in
   severe cases; narrowband UVB for extensive cases; HHV serology not indicated). */
registerPage({
id: "pityriasis-rosea",
title: "Pityriasis Rosea",
subtitle: "A common, harmless rash of teenagers and young adults. It starts with one larger oval 'herald patch' on the trunk, followed 1–2 weeks later by many smaller oval scaly patches in a 'Christmas-tree' pattern on the back. It fades by itself in about 5–10 weeks. Rule out secondary syphilis, and take extra care in early pregnancy.",
age: "Mostly 10–35 years", specs: ["derm", "paeds", "obg"],
keywords: ["pityriasis rosea", "herald patch", "Christmas tree rash", "oval scaly rash trunk", "collarette scale", "HHV-6", "HHV-7", "rash after flu", "pityriasis rosea pregnancy", "secondary syphilis rash"],
related: ["fungal-skin", "sti-adult", "viral-skin", "rash-approach", "lichen-planus", "antenatal-care"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pityriasis rosea (PR) is a self-limited inflammatory rash, probably linked to human herpesviruses 6 and 7 (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Herald patch</h4><p>Single oval pink scaly patch, 2–10 cm, on the trunk (Merck).</p></div>
<div><h4>Then</h4><p>Many small oval patches within 7–14 days, along skin lines — "Christmas tree" on the back.</p></div>
<div><h4>Itch</h4><p>Common, sometimes severe.</p></div>
<div><h4>Course</h4><p>Fades within about 5 weeks (Merck) to 6–10 weeks (DermNet).</p></div>
<div><h4>Check</h4><p>Syphilis test if palms or soles are involved or no herald patch (Merck).</p></div>
<div><h4>Pregnancy</h4><p>In the first 15 weeks linked to miscarriage and preterm birth (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 §16.2.5 covers pityriasis rosea with photographs of the herald patch and oval collarette-scaled plaques. Treatment is reassurance and itch relief: <b>cetirizine</b> or <b>chlorphenamine</b>, emollients, a mild topical steroid; <b>aciclovir</b> is on the NEML for pregnant women or severe early disease. Do an RPR/VDRL when the rash is atypical.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Incidence is about 172 per 100,000 person-years, mostly between ages 10 and 35, slightly more in women (Merck). Up to 69% have flu-like symptoms a few days before the rash (DermNet).${r(3)} Some medicines cause a PR-like eruption: ACE inhibitors, hydrochlorothiazide, metronidazole, allopurinol, NSAIDs (Merck; DermNet).</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Pityriasis rosea", [F.s("Possible HHV-6/7 reactivation"), F.a, F.e("Herald patch"), F.a, F.e("7–14 days: secondary oval patches along skin lines"), F.a, F.ok("Fades over 5–10 weeks; recurrence rare")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "DermNet", "This guide"], [
["Herald patch size", "2–10 cm", "2–5 cm", "Usually a few cm"],
["Duration", "Remits within 5 weeks", "About 6–10 weeks", "5–10 weeks"],
["Aciclovir", "Limited data; short course in early widespread disease; offer in pregnancy", "7-day course may speed resolution in severe cases", "Pregnancy or severe early disease"],
["Itch", "Most patients", "Up to 25%", "Common"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Herald patch", "Salmon-pink oval patch with a fine collarette of scale inside the edge (DermNet; STG figure)"],
["Secondary rash", "0.5–2 cm oval patches on trunk and upper limbs; long axis along the ribs (Merck; DermNet)"],
["Face, palms, soles", "Usually spared — involvement raises concern for syphilis"],
["Children, pregnancy", "More papular, less scaly; children may have an inverse pattern in armpits and groin (Merck)"],
["Prodrome", "Malaise, headache, joint aches in some"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Secondary syphilis", "Palms and soles, lymph nodes, mouth sores — RPR/VDRL (Merck)"],
["Tinea corporis", "Scaly advancing edge; KOH positive; usually fewer patches"],
["Guttate psoriasis", "After strep throat; thicker silvery scale"],
["Pityriasis versicolor", "Fine scale, hypo/hyperpigmented, upper trunk"],
["Drug eruption", "New medicine (ACE inhibitor, etc.)"],
["Lichen planus", "Purple flat-topped papules, wrists"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical cases — clinical diagnosis (Merck; DermNet)"],
["RPR / VDRL", "Palms or soles involved, no herald patch, unusual sequence or distribution, sexual risk (Merck)"],
["KOH scraping", "If tinea is possible"],
["Pregnancy test", "Women of child-bearing age with PR"],
["HHV-6/7 serology or PCR", "Not indicated (DermNet)"]])}
` },

{ id: "staging", title: "PR check", html: `
<p>Tick features; the tool says whether the picture is typical and what to do.</p>
<div class="calc" data-calc="prcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reassure: harmless, not very contagious, fades on its own (Merck).${r(2)}</li>
<li>Itch: emollients, mild-to-moderate topical steroid, oral antihistamine (${dr("cetirizine")}) (Merck; DermNet).</li>
<li>Sunlight or narrowband UVB may hasten resolution (Merck; DermNet).</li>
<li>${dr("aciclovir")}: a short (7-day) course may help severe or early widespread disease (DermNet; Merck "limited data").${r(3)}</li>
<li>Pregnancy, especially before 15 weeks: offer aciclovir and inform the obstetric team (Merck).</li>
<li>Stop a drug that may be causing a PR-like eruption.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("cetirizine"), "Itch", "NEML"],
["Topical steroid (e.g. betamethasone or hydrocortisone cream)", "Itch", "Mild–moderate potency"],
[dr("aciclovir"), "Severe early disease; pregnancy", "NEML; dose not given in sources read — use formulary"],
["Macrolides", "Not useful", "DermNet"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy < 15 weeks", "Association with preterm birth or fetal death (Merck; DermNet) — obstetric review, offer aciclovir"],
["Children", "Often papular or in armpits and groin (Merck)"],
["Darker skin", "Colour change may last months after the rash (DermNet)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teenager, one oval patch then a 'Christmas-tree' rash", "Reassure; antihistamine; review if not fading by 3 months"],
["Same rash plus palm lesions", "RPR/VDRL — secondary syphilis"],
["Woman 10 weeks pregnant with PR", "Inform obstetrics; offer aciclovir (Merck)"],
["Single scaly ring that grows", "Tinea — KOH; antifungal"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Pregnancy loss / preterm birth", "PR in the first 15 weeks (Merck; DermNet)"],
["Post-inflammatory colour change", "Darker skin (DermNet)"],
["Recurrence", "1–3% (DermNet)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>No routine follow-up. Return if the rash lasts longer than about 3 months, changes character, or involves palms, soles or mouth.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Pityriasis rosea on the back", src: "images/pr-back.jpg", mod: "Clinical photograph", ctx: "Young adult with a widespread trunk rash", loc: "Back", find: "Many small pink oval patches scattered over the back, with a larger patch on the upper back", interp: "Secondary eruption of pityriasis rosea in a 'Christmas-tree' distribution with a herald patch (Merck)", by: "Aceofhearts1968", page: "https://commons.wikimedia.org/wiki/File:Pityriasis_rosea-4.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Oval scaly rash on trunk", [F.d("Herald patch, trunk, spares palms/soles?"), F.a, F.b([["Yes", F.ok("Pityriasis rosea — reassure, treat itch")], ["No / atypical", F.e("RPR/VDRL, KOH, drug history")]]), F.a, F.d("Pregnant?"), F.a, F.b([["Yes", F.e("Obstetric review; offer aciclovir")], ["No", F.ok("Review if > 3 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating the herald patch as ringworm", "Wrong drug", "Wait for and look for secondary rash; KOH"],
["Not testing for syphilis in atypical PR", "Syphilis missed", "RPR/VDRL"],
["Ignoring pregnancy", "Fetal risk", "Ask; obstetric review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the first lesion of PR called?", "The herald patch.")}
${qa("Intern/MO", "Main differential to exclude?", "Secondary syphilis.")}
${qa("Specialist", "Why does PR in early pregnancy matter?", "Association with preterm birth and fetal death in the first 15 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §16.2.5 Pityriasis rosea. National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Pityriasis Rosea. Nov 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/psoriasis-and-other-papulosquamous-disorders/pityriasis-rosea" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">DermNet. Pityriasis rosea. Reviewed Dec 2021. <a href="https://dermnetnz.org/topics/pityriasis-rosea" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG §16.2.5", "<span class='unv'>Heading and figures only</span>", "Text not machine-readable"],
["Merck PR", "<span class='pass'>Read directly</span>", "Nov 2025"],
["DermNet PR", "<span class='pass'>Read directly</span>", "Dec 2021"],
["Pregnancy risk", "<span class='pass'>2 sources</span>", "Merck + DermNet"],
["Aciclovir dose", "<span class='unv'>Not read</span>", "Neither source gives a dose"],
["Calculator", "<span class='pass'>Tested</span>", "prcheck"]], "qc")}` }
]
});
