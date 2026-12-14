/* Benign skin growths (seborrhoeic keratoses, skin tags, dermatofibromas, cherry angiomas, pyogenic granulomas, common moles) — NEW (batch N-105, 14 Dec 2026).
   Related: skin-cancer, lumps-lipoma-cyst, keloid-scars, viral-skin, acanthosis-nigricans, oral-growths, infantile-haemangioma.
   Sources read: Bhutan STG 2024 — no benign skin tumour section (searched). Merck Manual Professional (Aug 2025), Seborrheic keratoses
   (stuck-on, verrucous, older adults; cryotherapy or curettage), Skin tags (removal by freezing, electrodesiccation, snip if irritating),
   Dermatofibromas (firm, 0.5–1 cm, dimple sign; excision if troublesome), Cherry angiomas (increase with age), Pyogenic granulomas
   (friable, bleeds, pregnancy gingival form; excision/curettage, may recur), Nevi (ABCDE; > 50 nevi, atypical nevi or family history →
   melanoma risk). Marked: Leser–Trélat, glucose check for many tags, histology of pyogenic granuloma, ugly-duckling sign, Bhutan
   services (expert/local). No image used. */
registerPage({
id: "benign-skin-growths",
title: "Benign skin growths (seborrhoeic keratosis, skin tags, moles)",
subtitle: "Most lumps and spots on adult skin are harmless: seborrhoeic keratoses, skin tags, dermatofibromas, cherry angiomas and ordinary moles. The skill is to recognise them confidently, reassure, and pick out the few that could be skin cancer.",
age: "Adults (mostly over 30)", specs: ["derm", "medicine", "surg"],
keywords: ["seborrhoeic keratosis", "seborrheic keratosis", "senile wart", "skin tag", "acrochordon", "dermatofibroma", "cherry angioma", "Campbell de Morgan spot", "pyogenic granuloma", "lobular capillary haemangioma", "mole", "naevus", "nevus", "benign skin lesion", "ABCDE", "ugly duckling", "cryotherapy", "Leser-Trélat"],
related: ["skin-cancer", "lumps-lipoma-cyst", "keloid-scars", "viral-skin", "oral-growths", "infantile-haemangioma"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Recognise the common benign lesions by look: <b>stuck-on warty brown</b> (seborrhoeic keratosis), <b>soft stalk</b> (skin tag), <b>firm dimpling button</b> (dermatofibroma), <b>small red domes</b> (cherry angioma) (Merck).${r(1)} Any lesion with <b>ABCDE</b> features, that is changing, bleeding without cause, or is the 'ugly duckling' needs excision biopsy — not freezing (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Stuck-on</h4><p>Seborrhoeic keratosis.</p></div>
<div><h4>Stalk</h4><p>Skin tag.</p></div>
<div><h4>Dimple</h4><p>Dermatofibroma.</p></div>
<div><h4>Red dots</h4><p>Cherry angioma.</p></div>
<div><h4>Bleeds</h4><p>Pyogenic granuloma.</p></div>
<div><h4>ABCDE</h4><p>Biopsy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers benign skin growths ${r(3)}. Cryotherapy and minor excision are available at JDWNRH and regional referral hospitals ${LB.loc()}. Melanoma is uncommon in Bhutanese skin but acral melanoma (sole, palm, nail) occurs — examine the feet ${LB.exp()}. Do not use caustic home remedies or tight thread ligation on unknown lesions ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The common lesions", html: `
${tbl(["Lesion", "Look (Merck)", "Treatment"], [
["Seborrhoeic keratosis", "Tan to black, waxy/warty, 'stuck-on', trunk and face; older adults", "None; cryotherapy or curettage if irritated"],
["Skin tag", "Soft, flesh-coloured, pedunculated; neck, axilla, groin", "Snip, freeze or cautery if irritating"],
["Dermatofibroma", "Firm 0.5–1 cm papule, brown-pink, dimples on pinching; legs", "Excise only if troublesome"],
["Cherry angioma", "1–3 mm bright red papules, trunk; increase with age", "None"],
["Pyogenic granuloma", "Rapidly growing red friable lump, bleeds; fingers, lips, gums in pregnancy", "Curettage/cautery or excision; send histology"],
["Common mole", "Uniform brown, round, < 6 mm, stable", "None; self-check"]])}
` },

{ id: "patho", title: "Why they occur", html: `
${F.chart("Benign growths (Merck; expert)", [F.b([["Age, genetics", F.e("Seborrhoeic keratoses, cherry angiomas")], ["Friction, obesity, insulin resistance", F.e("Skin tags")], ["Minor trauma, insect bite", F.e("Dermatofibroma, pyogenic granuloma")], ["Sun, genetics", F.e("Moles")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Common practice", "Merck / expert", "This guide"], [
["Freezing without diagnosis", "Often done", "Only for confident benign diagnosis", "Biopsy if any doubt"],
["Pyogenic granuloma histology", "Discarded", "Amelanotic melanoma can mimic", "Always send " + LB.exp()],
["Mole removal for cosmetic reasons", "Shave", "Shave loses margin information", "Excision if any concern " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>How long, any change, bleeding, itch; personal or family history of skin cancer.</li>
<li>Look at all the skin, including soles, palms, nails; compare with the person's other lesions (ugly duckling) ${LB.exp()}.</li>
<li>ABCDE: Asymmetry, Border irregular, Colour varied (black, blue, red), Diameter > 6 mm, Evolution (Merck) ${r(2)}.</li>
<li>Many moles (> 50), atypical moles, or family melanoma → higher melanoma risk (Merck).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Mimic", "Clue"], [
["Melanoma", "ABCDE, change, bleeding (see skin-cancer)"],
["Basal cell carcinoma", "Pearly, rolled edge, telangiectasia, ulcer"],
["Squamous cell carcinoma", "Scaly, growing, sun-exposed, tender"],
["Viral wart", "Black dots, loss of skin lines (see viral-skin)"],
["Acanthosis nigricans", "Velvety plaques with many tags (see acanthosis-nigricans)"],
["Keloid", "Scar extending beyond wound (see keloid-scars)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Dermoscopy", "Where available — helps separate seborrhoeic keratosis from melanoma " + LB.exp()],
["Excision biopsy (2 mm margin)", "Any suspicious pigmented lesion " + LB.exp()],
["Histology", "All excised lesions, pyogenic granuloma"],
["Blood glucose", "Many skin tags " + LB.exp()]])}
` },

{ id: "staging", title: "Skin growth tool", html: `
<p>Choose the appearance and tick ABCDE and red-flag features: the tool says whether it is likely benign and what to do (Merck).</p>
<div class="calc" data-calc="skingrowth"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reassure when typical and benign; no treatment needed (Merck) ${r(1)}.</li>
<li>Cryotherapy (liquid nitrogen) for seborrhoeic keratoses and skin tags — warn of blistering and pale marks in dark skin (Merck).</li>
<li>Curettage/shave under injected lidocaine local anaesthetic for raised seborrhoeic keratoses and pyogenic granulomas ${LB.exp()}.</li>
<li>Snip small skin tags with sterile scissors; cautery for bleeding.</li>
<li>Excision with margin for any suspicious lesion; send everything for histology.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Lidocaine 1–2% injection", "Local anaesthesia for removal", "Standard"],
[dr("silver_sulfadiazine") + " / " + dr("mupirocin"), "After removal if raw", LB.exp()],
[dr("paracetamol"), "Pain after procedure", ""]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Skin tags and pyogenic granulomas common; often regress after delivery (Merck)"],
["Diabetes/obesity", "Many skin tags; check glucose " + LB.exp()],
["Older adults", "Seborrhoeic keratoses increase; watch for skin cancer among them"],
["Albinism", "High skin cancer risk — see albinism"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["70-year-old with many stuck-on brown spots, one black and growing", "Biopsy the changing one"],
["Bleeding red lump on finger after a thorn", "Pyogenic granuloma — curette and send histology"],
["Woman wants skin tags removed before a wedding", "Snip/freeze; check glucose"],
["Black streak in a nail", "Refer — exclude acral melanoma " + LB.exp()]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Irritation, bleeding from clothing", "Merck"],
["Pigment change or scarring after removal", "Merck"],
["Recurrence of pyogenic granuloma", "Merck"],
["Missed melanoma", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Self-check monthly; high-risk people (many/atypical moles, family melanoma) yearly skin check ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Skin lesion", [F.s("History, full skin exam"), F.a, F.d("ABCDE, change, ugly duckling, unexplained bleeding?"), F.a, F.b([["Yes", F.e("Excision biopsy")], ["No", F.e("Name the benign lesion; reassure; remove if bothersome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Freezing a lesion you are unsure of", "Melanoma destroyed without diagnosis", "Biopsy if doubt"],
["Not looking at the feet", "Acral melanoma missed", "Examine soles and nails"],
["Discarding removed tissue", "Missed cancer", "Send histology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does the dimple sign suggest?", "Dermatofibroma (Merck).")}
${qa("Student", "List the ABCDE features.", "Asymmetry, Border, Colour, Diameter > 6 mm, Evolution (Merck).")}
${qa("Intern/MO", "Pyogenic granuloma treatment?", "Curettage with cautery or excision; send histology; may recur (Merck).")}
${qa("Specialist", "What is the Leser–Trélat sign?", "Sudden eruption of many seborrhoeic keratoses associated with internal malignancy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Seborrheic keratoses; Skin tags; Dermatofibromas; Cherry angiomas; Pyogenic granulomas (2025). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/seborrheic-keratoses" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Nevi (moles). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/nevi-moles" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["Merck benign skin tumours (6 chapters)", "<span class='pass'>Read directly</span>", "Features and treatment"],
["Leser–Trélat, histology, acral melanoma, Bhutan services", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "skingrowth"]], "qc")}` }
]
});
