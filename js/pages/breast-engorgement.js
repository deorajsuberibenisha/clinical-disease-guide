/* Breast engorgement (and plugged ducts) in early lactation — NEW (batch N-121, 16 Dec 2026).
   Related: breastfeeding, mastitis-preg, postnatal-care, puerperal-preg, ankyloglossia, benign-breast.
   Sources read: Merck Manual Professional, Breastfeeding — maternal complications: engorgement commonest on days 3–5 when mature milk comes in;
   frequent feeding, hand expression when uncomfortable, supportive bra, cool compresses between feeds, mild analgesic (ibuprofen); before
   feeds massage, warm compresses and expressing to soften the areola for latch; excessive expression increases supply and engorgement;
   plugged ducts — mildly tender lumps without systemic signs; continue feeding, warm compresses, massage, vary positions, avoid underwire;
   persistent lump → exclude cancer; mastitis — tender warm swollen area, milk stasis, oversupply/excess pumping, latch problems, skipped
   feeds; infection (S. aureus) with fever ≥ 38.5 °C; conservative first, antibiotics if no improvement 12–24 h. Merck Postpartum care
   (Nov 2026): engorgement during early lactation; breastfeeding mothers — expression in warm shower/pump only when necessary, regular
   feeding, supportive bra 24 h; non-breastfeeding — firm support, cold packs, analgesics, avoid nipple stimulation. Bhutan STG — no section.
   Marked: cabbage leaves (limited evidence), reverse pressure softening (expert). */
registerPage({
id: "breast-engorgement",
title: "Breast engorgement and blocked ducts",
subtitle: "Around day 3–5 after birth, as mature milk comes in, breasts can become hard, hot and painful, and the swollen areola makes latching difficult. Frequent effective feeding, softening the areola before feeds, cool compresses and ibuprofen usually settle it within a day or two — and prevent mastitis.",
age: "Postpartum women", specs: ["obg", "neo"],
keywords: ["breast engorgement", "engorged breasts", "milk coming in", "blocked duct", "plugged duct", "breast lump breastfeeding", "breast pain after delivery", "hard breasts postpartum", "lactation suppression"],
related: ["breastfeeding", "mastitis-preg", "postnatal-care", "puerperal-preg", "ankyloglossia", "benign-breast"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Engorgement is commonest on <b>days 3–5 postpartum</b> when mature milk comes in (Merck).${r(1)} Relieve it with frequent feeding, hand expression only when uncomfortable, a supportive bra, cool compresses between feeds and a mild analgesic such as ibuprofen (Merck).${r(1)} Just before feeds, massage, warmth and expressing soften the areola so the baby can latch (Merck).${r(1)} Over-expressing increases supply and worsens engorgement (Merck).${r(1)}</p>
<div class="glance">
<div><h4>When</h4><p>Day 3–5.</p></div>
<div><h4>Key</h4><p>Feed often, latch well.</p></div>
<div><h4>Before feed</h4><p>Soften areola.</p></div>
<div><h4>Between</h4><p>Cool packs.</p></div>
<div><h4>Pain</h4><p>Ibuprofen.</p></div>
<div><h4>Fever ≥ 38.5</h4><p>Think mastitis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG has no engorgement section ${r(3)}. Most Bhutanese mothers breastfeed; health assistants at BHUs and postnatal home visits are the first line — check latch and positioning first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Spectrum", html: `
${tbl(["Condition", "Features (Merck)"], [
["Physiological fullness", "Warm, heavy, milk flows"],
["Engorgement", "Hard, painful, swollen, shiny; flat areola, poor latch"],
["Plugged duct", "Mildly tender lump, no systemic signs"],
["Mastitis", "Tender, warm, swollen area; fever ≥ 38.5 °C if infected"],
["Abscess", "Fluctuant mass " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Milk volume rises faster than removal; vascular congestion and oedema compress ducts, slowing flow further (Merck; mechanism expert).${r(1)} Missed feeds, poor latch and oversupply cause stasis (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Heat or cold", "Warm before feeds", "Cold between feeds", "Both — as Merck"],
["Pumping", "Pump to empty", "Express only for comfort", "Comfort only (Merck)"],
["Cabbage leaves", "Popular", "Weak evidence", "Harmless option " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Day postpartum, feeding frequency, latch, nipple pain, baby's weight/wet nappies ${LB.exp()}.</li>
<li>Both breasts hard and tender (engorgement) vs one lump (plugged duct) vs red wedge + fever (mastitis) (Merck).</li>
<li>Observe a full feed ${LB.exp()}.</li>
<li>Check the baby's mouth for tongue-tie if latch is poor (Merck: ankyloglossia cause of nipple pain).</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Mastitis", "Fever, flu-like aches, localised redness (Merck)"],
["Breast abscess", "Fluctuant, persistent " + LB.exp()],
["Galactocele", "Painless cystic lump " + LB.exp()],
["Breast cancer", "Persistent lump after feeding (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>None needed for engorgement ${LB.exp()}. Ultrasound for a persistent lump or suspected abscess; milk culture if mastitis fails to respond ${LB.exp()}.</p>` },

{ id: "staging", title: "Engorgement triage tool", html: `
<p>Enter the postpartum day and tick findings: the tool separates engorgement, blocked duct and mastitis and gives the plan (Merck).</p>
<div class="calc" data-calc="engorgechk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Feed 8–12 times in 24 h, on demand, both breasts; correct latch and position (Merck: frequent feeding; frequency expert).</li>
<li>Before feeds: warm compress, gentle massage, hand-express a little to soften the areola (Merck); reverse-pressure softening ${LB.exp()}.</li>
<li>Between feeds: cool compresses; supportive (not tight) bra (Merck).</li>
<li>${dr("ibuprofen")} or ${dr("paracetamol")} (Merck: mild analgesic).</li>
<li>Express only to comfort, not to empty (Merck).</li>
<li>Not breastfeeding: firm support, cold packs, analgesia, avoid nipple stimulation (Merck postpartum care).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("ibuprofen"), "Pain, inflammation", "Compatible with breastfeeding " + LB.exp()],
[dr("paracetamol"), "Pain", "Compatible " + LB.exp()],
["Antibiotics", "Only for infective mastitis (no response 12–24 h)", "Merck — see mastitis"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Mother separated from baby (NICU)", "Express 8 times/day to prevent engorgement " + LB.exp()],
["After stillbirth / not breastfeeding", "Suppression measures (Merck)"],
["Caesarean birth", "Positioning help " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 4, rock-hard breasts, baby slipping off nipple", "Soften areola, help latch, cool packs, ibuprofen"],
["Painful lump, no fever", "Plugged duct — feed from that side, warmth, massage, vary positions"],
["Red wedge, 39 °C, flu-like", "Mastitis — continue feeding; antibiotics if not better in 12–24 h"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Mastitis, abscess", "Merck"],
["Early weaning", LB.exp()],
["Poor infant weight gain", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review within 24–48 h; if a lump persists after the duct clears, examine to exclude cancer (Merck).${r(1)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful breasts postpartum", [F.d("Fever ≥ 38.5, red wedge?"), F.a, F.b([["Yes", F.e("Mastitis pathway")], ["No", F.e("Engorgement/plugged duct — feed often, soften, cool, analgesia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Advising to stop feeding", "Worse stasis", "Keep feeding (Merck)"],
["Pumping to empty", "Oversupply", "Express to comfort"],
["Tight binding in breastfeeding mothers", "Stasis", "Supportive bra only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does engorgement usually occur?", "Days 3–5 postpartum (Merck).")}
${qa("Intern/MO", "Why soften the areola before feeding?", "So the baby can latch (Merck).")}
${qa("Specialist", "Why limit expression?", "Increases supply and engorgement (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Breastfeeding — maternal breastfeeding complications. <a href="https://www.merckmanuals.com/professional/pediatrics/care-of-newborns-and-infants/breastfeeding" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Postpartum care (Nov 2026). <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/postpartum-care-and-associated-disorders/postpartum-care" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no engorgement section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck breastfeeding", "<span class='pass'>Read directly</span>", "Engorgement, ducts, mastitis"],
["Merck postpartum care", "<span class='pass'>Read directly</span>", "Suppression"],
["Calculator", "<span class='pass'>Tested</span>", "engorgechk"]], "qc")}` }
]
});
