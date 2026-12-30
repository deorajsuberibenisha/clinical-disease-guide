/* Normal gait and leg-alignment variants in children (in-toeing, bow legs, knock knees, toe walking) — NEW (batch N-107, 14 Dec 2026).
   Related: flat-feet, rickets-child, hip-child, cerebral-palsy, neuromuscular-child, leg-pain-child, obesity-child, clubfoot?
   Sources read: Bhutan STG 2024 — rickets covered; no gait variant section (searched). Merck Manual Professional, Femoral torsion
   (internal — knees and toes in; anteversion), Tibial torsion (internal common at birth, resolves by ~5 years; thigh-foot angle; rare
   surgery if > 15° internal), Genu varum and genu valgum (varus at birth → neutral by ~2 years; persistent/severe varum → Blount disease
   or rickets; Blount linked to overweight; medial metaphyseal beaking). Marked: valgum age range, intermalleolar thresholds, toe-walking
   guidance, no shoes/braces, Bhutan context (expert/local). No image used. */
registerPage({
id: "gait-variants-child",
title: "In-toeing, bow legs, knock knees and toe walking",
subtitle: "Parents often worry about how their toddler walks. Most in-toeing, bow legs, knock knees and early toe walking are normal stages that correct with growth and need no shoes or braces. Asymmetry, pain, worsening, short stature, rickets or neurological signs mean it is not a simple variant.",
age: "Children 1–10 years", specs: ["paeds", "ortho"],
keywords: ["in-toeing", "pigeon toe", "femoral anteversion", "tibial torsion", "metatarsus adductus", "bow legs", "genu varum", "knock knees", "genu valgum", "toe walking", "Blount disease", "W-sitting", "gait variants", "flat feet"],
related: ["flat-feet", "rickets-child", "hip-child", "neuromuscular-child", "leg-pain-child", "obesity-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Legs go from <b>bowed at birth to straight by about 2</b> (Merck), often knock-kneed at 3–7, then straight ${LB.exp()}.${r(1)} Internal tibial torsion resolves by ~5 years; femoral anteversion improves with growth (Merck).${r(2)} Refer for <b>asymmetry, pain, worsening, short stature, rickets signs or neurological signs</b>. Shoes and braces do not help normal variants ${LB.exp()}.</p>
<div class="glance">
<div><h4>Bow legs</h4><p>Normal to 2.</p></div>
<div><h4>Knock knees</h4><p>Normal 3–7.</p></div>
<div><h4>In-toeing</h4><p>Improves with growth.</p></div>
<div><h4>Toe walking</h4><p>Check neuro after 3.</p></div>
<div><h4>Red flags</h4><p>Asymmetry, pain.</p></div>
<div><h4>No braces</h4><p>For variants.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers gait variants; rickets is covered ${r(3)}. Rickets from low sunlight exposure (heavily wrapped infants) and poor diet occurs in Bhutan — check bow legs carefully ${LB.loc()}. Orthopaedic and physiotherapy services are at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Variants", html: `
${tbl(["Variant", "Age", "Course (Merck)"], [
["Metatarsus adductus", "Infant", "Most resolve " + LB.exp()],
["Internal tibial torsion", "1–3 years", "Resolves by ~5 years"],
["Femoral anteversion", "3–8 years", "Improves with growth; W-sitting"],
["Genu varum", "Birth–2", "Neutral by ~2"],
["Genu valgum", "3–7", "Straightens " + LB.exp()],
["Idiopathic toe walking", "Starting walking", "Often resolves by 3 " + LB.exp()]])}
` },

{ id: "patho", title: "Why it happens", html: `
${F.chart("Development (Merck)", [F.e("Fetal position moulds femur and tibia"), F.a, F.e("Torsion and varus at birth"), F.a, F.e("Remodelling with growth and walking"), F.a, F.e("Adult alignment by ~8–10 years")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Common practice", "Evidence", "This guide"], [
["Corrective shoes/insoles", "Prescribed", "No effect on natural history", "Avoid " + LB.exp()],
["Night splints for torsion", "Used", "Not effective", "Avoid " + LB.exp()]])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Watch walking and running; foot progression angle.</li>
<li>Rotational profile: hip internal/external rotation prone (femoral), thigh-foot angle prone with knees at 90° (tibial) (Merck) ${r(2)}.</li>
<li>Intercondylar (bow) or intermalleolar (knock) distance standing ${LB.exp()}.</li>
<li>Height, signs of rickets, hips, spine, neurology, calf tightness.</li>
</ul>
` },

{ id: "ddx", title: "Pathological causes", html: `
${tbl(["Condition", "Clue", "Page"], [
["Rickets", "Wide wrists, rosary, bow legs worsening", "rickets-child"],
["Blount disease", "Progressive, overweight, medial beaking on X-ray (Merck)", ""],
["Cerebral palsy", "Tight calves, brisk reflexes, toe walking", "cerebral-palsy"],
["Muscular dystrophy", "Boys, calf hypertrophy, Gowers' sign", "neuromuscular-child"],
["DDH", "Limp, leg length difference", "hip-child"],
["Skeletal dysplasia", "Short stature"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical variant"],
["Standing leg X-ray", "Severe, asymmetric or progressive angulation (Merck)"],
["Ca, PO₄, ALP, vitamin D", "Rickets signs"],
["CK", "Toe walking/weakness in boys " + LB.exp()]])}
` },

{ id: "staging", title: "Gait tool", html: `
<p>Enter age and concern and tick red flags: the tool separates normal variants from those needing referral (Merck).</p>
<div class="calc" data-calc="gaitvar"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Explain natural history; photographs to track ${LB.exp()}.</li>
<li>No special shoes, insoles or braces for normal variants ${LB.exp()}.</li>
<li>Encourage normal play; W-sitting need not be banned ${LB.exp()}.</li>
<li>Toe walking: calf stretches; physiotherapy; refer if tight or neurological ${LB.exp()}.</li>
<li>Rickets: treat (see rickets-child). Blount: orthopaedic referral (Merck).</li>
<li>Surgery rarely for persistent severe torsion after 8–10 years (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>None for variants; vitamin D and ${dr("calcium_vitd")} only for rickets (see rickets-child).</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Overweight children", "Blount disease, knock knees (Merck)"],
["Late walkers", "Check development"],
["Ex-preterm", "Toe walking more common " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["18-month-old bow-legged, symmetric", "Reassure; review at 2.5–3 years"],
["3-year-old bow legs worsening, wide wrists", "Rickets work-up"],
["4-year-old toe walker, can't put heels down", "Neuro exam, CK; physio/referral"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Missed rickets or Blount", "Merck"],
["Unnecessary shoes/braces cost", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>6–12 months with photographs ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gait/leg shape concern", [F.s("Age-appropriate pattern?"), F.a, F.d("Red flags?"), F.a, F.b([["No", F.e("Reassure; review")], ["Yes", F.e("X-ray/bloods; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing shoes", "Cost, no benefit", "Explain"],
["Missing rickets", "Deformity", "Check wrists, diet, sunlight"],
["Ignoring asymmetry", "Pathology missed", "Refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When do bow legs usually straighten?", "By about 2 years (Merck).")}
${qa("Intern/MO", "How is tibial torsion assessed?", "Thigh-foot angle, prone with knees at 90° (Merck).")}
${qa("Specialist", "X-ray sign of Blount disease?", "Medial metaphyseal beaking (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Genu varum (bowlegs) and genu valgum (knock-knees). <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-musculoskeletal-anomalies/genu-varum-bowlegs-and-genu-valgum-knock-knees" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Femoral torsion; Tibial torsion. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-musculoskeletal-anomalies/tibial-torsion-twisting" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (rickets; no gait section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Searched</span>", "Rickets only"],
["Merck torsion, genu varum/valgum", "<span class='pass'>Read directly</span>", "Natural history, Blount"],
["Valgum ages, toe walking, shoes/braces, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "gaitvar"]], "qc")}` }
]
});
