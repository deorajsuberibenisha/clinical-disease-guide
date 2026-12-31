/* Umbilical granuloma — NEW (batch N-387, 22 Dec 2026). Related: neolocal-child, urachal-anomalies, umbilical-cord-abnormalities, neosepsis-child, ssti-child, inguinal-hernia-child, meckel-diverticulum, neonatal-rashes, breastfeeding, tetanus-child. Sources (search summaries): RACGP AJGP 2021 management of umbilical granuloma (systematic review 11 RCTs, n = 890); Fawzi 2021 RCT (J Pediatr Neonat Individual Med); Banerjee 2024 pilot RCT (J Indian Assoc Pediatr Surg); PMC7533262; Patient Prefer Adherence 2020. Appearance, salt technique, skin protection, differentials (polyp, urachus, VID, omphalitis), ligation recalled, marked. Calculator: ugcalc. */
registerPage({
id: "umbilical-granuloma",
title: "Umbilical granuloma",
subtitle: "Trials and review (via search summary): RACGP systematic review of 11 RCTs (n = 890) — silver nitrate, topical steroids, ethanol wipes, electro/cryocautery, copper sulphate and common salt studied; high/unclear risk of bias; silver nitrate remains textbook first-line; salt vs silver nitrate RCTs — Iraq 2021 (85 neonates; salt 3 days 92.9% vs silver nitrate 95.3%, no significant difference); India 2024 pilot (salt 86% vs silver nitrate 65%, not significant); salt cheap, safe, home-applied; persistent discharge or no response should prompt surgical assessment. Recalled: moist pink-red fleshy nodule at umbilicus after cord separation (first weeks), serous discharge, no pain; salt technique — clean, pinch of table salt on granuloma, cover with gauze 10–30 min, clean off, twice daily for 3 days; protect surrounding skin (silver nitrate burns — petroleum jelly); differentials — umbilical polyp (bright red, firm, does not respond — excise), patent urachus (urine), vitello-intestinal duct (faeces/mucus), omphalitis (redness spreading, fever — urgent antibiotics); ligature for pedunculated;",
age: "Newborns and infants (first weeks to months)", specs: ["paeds","neo","surg"],
keywords: ["umbilical granuloma","wet umbilicus baby","navel discharge baby","belly button lump newborn","salt treatment umbilical granuloma","silver nitrate umbilicus","umbilical polyp","weeping umbilicus"],
related: ["neolocal-child","urachal-anomalies","umbilical-cord-abnormalities","neosepsis-child","ssti-child","inguinal-hernia-child","meckel-diverticulum","neonatal-rashes","breastfeeding","tetanus-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small moist pink lump in a baby's navel after the cord falls off, with a little clear discharge, is usually an umbilical granuloma — harmless and easy to treat: a pinch of ordinary table salt applied twice daily for 3 days works about as well as silver nitrate in trials; refer if it persists after treatment, is firm and bright red (polyp), or leaks urine or bowel content, and treat urgently if the surrounding skin is red and spreading (omphalitis).${r(1,2)}</p>
<div class="glance">
<div><h4>Looks</h4><p>Moist pink lump.</p></div>
<div><h4>When</h4><p>After cord falls.</p></div>
<div><h4>Treat</h4><p>Table salt 3 days.</p></div>
<div><h4>Or</h4><p>Silver nitrate.</p></div>
<div><h4>Refer</h4><p>Urine/faeces leak.</p></div>
<div><h4>Urgent</h4><p>Red skin, fever.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, umbilical granulomas are commonly seen at BHU and MCH clinics; teach mothers the salt method, keep the cord area clean and dry (no applying oils, ash or ointments), and refer any baby with spreading redness, fever or poor feeding immediately ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about 1 in 500 newborns (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Excess granulation tissue from incomplete epithelialisation after cord separation; salt draws water out (osmotic desiccation).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line salt vs silver nitrate.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Soft pink/red moist nodule, 3–10 mm.</li><li>Clear or slightly blood-stained discharge; no pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Umbilical polyp, patent urachus, vitello-intestinal duct remnant, omphalitis, umbilical hernia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; ultrasound if discharge persists or suspected remnant.</li></ul>
` },

{ id: "staging", title: "Granuloma tool", html: `
<p>Enter features: the tool suggests treatment.</p>
<div class="calc" data-calc="ugcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Salt: clean, apply pinch, cover 10–30 min, wash off; twice daily 3 days.${r(1,2)}</li><li>Silver nitrate (protect skin with petroleum jelly).</li><li>Ligation/excision if pedunculated or persistent.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Common salt; silver nitrate stick; antibiotics only for omphalitis (see neonatal sepsis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm infants: gentle care, watch for infection.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Granuloma persists after 2 courses", "Silver nitrate or surgical referral"],["Clear fluid increases on crying", "Patent urachus — ultrasound"],["Red skin around navel", "Omphalitis — urgent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chemical burns from silver nitrate; missed remnants.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after 1 week.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Wet navel lump", [F.s("Redness? urine/faeces?"), F.a, F.d("Simple granuloma?"), F.b([["Yes", F.e("Salt 3 days")], ["No", F.e("Refer/treat infection")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Silver nitrate on normal skin", "Burns", "Protect skin"],["Missing omphalitis", "Sepsis", "Check spreading redness"],["Repeated treatment of polyp", "Delay", "Excise firm red lesions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Home treatment?", "Table salt.")}
${qa("Intern/MO", "Discharge of urine suggests?", "Patent urachus.")}
${qa("Specialist", "Salt vs silver nitrate?", "Similar efficacy in small RCTs.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RACGP — Management of umbilical granuloma in infants (via search summary). <a href="https://www1.racgp.org.au/ajgp/2021/august/management-of-umbilical-granuloma-in-infants" target="_blank" rel="noopener">RACGP</a></li>
<li id="ref-2">Salt vs silver nitrate pilot RCT 2024 (via search summary). <a href="https://doaj.org/article/0969af78f69b4a42a25a0c0fc798fe2f" target="_blank" rel="noopener">DOAJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Salt vs silver nitrate evidence", "<span class='warn'>Search summary</span>", "RCTs, review"],["Technique, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ugcalc"]], "qc")}
` }
]
});
