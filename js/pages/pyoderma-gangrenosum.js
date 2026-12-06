/* Pyoderma gangrenosum. NEW disease (batch N-66, 6 Dec 2026).
   Source read: Merck Manual Professional, Pyoderma Gangrenosum (Julia Benedetti, full review Sept 2026: rare noninfectious neutrophilic
   dermatosis; ~50% have systemic disease — IBD, RA, cancers, haematologic (MGUS, MDS, PV); PAPA/PASH/PAPASH; most ≥ 55; pathergy ~30%;
   starts as papule/pustule/nodule resembling furuncle or bite, ulcerates rapidly with necrotic base and raised violaceous undermined border,
   cribriform scars; fever, malaise; subtypes classic (legs, buttocks, perineum), bullous (haematologic; arms/face), pustular (IBD flares),
   vegetative (head/neck), peristomal, genital, extracutaneous; clinical diagnosis of exclusion; PARACELSUS score; expansion after debridement
   suggests PG; biopsy supportive; CBC follow-up in bullous; moist/absorptive dressings, avoid wet-to-dry; topical potent steroid or
   tacrolimus; prednisone 60–80 mg daily; TNF inhibitors (esp. IBD); ciclosporin 3 mg/kg daily; azathioprine, methotrexate, MMF; JAK
   inhibitors; avoid surgical debridement). Single source (no MedlinePlus article). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "pyoderma-gangrenosum",
title: "Pyoderma Gangrenosum",
subtitle: "A painful ulcer that grows fast with a purple, undermined edge — not an infection, and it worsens if you cut it. Look for IBD, arthritis or a blood disorder, avoid debridement, and treat with steroids or ciclosporin.",
age: "Adults (most ≥ 55)", specs: ["derm", "gi", "rheum", "surg"],
keywords: ["pyoderma gangrenosum", "PG ulcer", "violaceous undermined ulcer", "pathergy", "ulcer with IBD", "peristomal ulcer", "neutrophilic dermatosis"],
related: ["uc-adult", "crohns-adult", "ra-adult", "sweet-syndrome", "myelodysplastic-syndromes", "varicose-veins-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A chronic, progressive, neutrophilic skin necrosis of unknown cause, often with systemic illness; the diagnosis is clinical and of exclusion ${r(1)}.</p>
<div class="glance"><div><h4>Look</h4><p>Rapidly enlarging ulcer, necrotic base, raised violaceous undermined border ${r(1)}.</p></div><div><h4>Associations</h4><p>IBD, RA, cancers, blood disorders in ~50% ${r(1)}.</p></div><div><h4>Pathergy</h4><p>~30% follow minor injury; debridement makes it worse ${r(1)}.</p></div><div><h4>Treat</h4><p>Wound care + potent topical steroid; prednisolone 60–80 mg or ciclosporin 3 mg/kg for severe ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Often mistaken for an infected ulcer or Buruli-type lesion and debrided repeatedly. If an ulcer worsens after surgery, think pyoderma gangrenosum and refer to dermatology at JDWNRH. ${D("prednisolone", "Prednisolone")}, ${D("ciclosporin", "ciclosporin")} and tacrolimus 0.1% ointment are on the NEML.</p>${LB.loc()}`)}` },
{ id: "overview", title: "Subtypes", html: `${tbl(["Subtype", "Features"], [["Classic (ulcerative)", "Legs, trunk, buttocks, perineum " + r(1)], ["Bullous (atypical)", "Bullae → superficial ulcers on arms/face; haematologic disorders " + r(1)], ["Pustular", "Painful pustules during IBD flares; arthralgia " + r(1)], ["Vegetative", "Single indolent plaque/ulcer, head or neck " + r(1)], ["Others", "Peristomal, genital, extracutaneous " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("PG", [F.s("Dysregulated innate/adaptive immunity (IL-8, neutrophils)"), F.a, F.d("Minor trauma (pathergy) in ~30%"), F.a, F.e("Expanding necrotic ulcer")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Single source read. It recommends avoiding surgical debridement and wet-to-dry dressings ${r(1)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Start", "Inflamed papule, pustule or nodule like a boil or insect bite " + r(1)], ["Ulcer", "Rapid expansion, necrotic base, raised dusky-violet undermined border " + r(1)], ["Healing", "Cribriform (sieve-like) scars " + r(1)], ["Systemic", "Fever, malaise common " + r(1)]])}<h3>The typical patient</h3><p>A 58-year-old woman with ulcerative colitis has a leg ulcer that started as a 'boil' and doubled in size after it was incised. The edge is purple and undermined. Stop debridement, use moist dressings and a potent topical steroid, start prednisolone and review her colitis ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Infected ulcer, cellulitis, abscess", "Pus, culture positive, responds to antibiotics"], ["Venous or arterial ulcer", "Location, pulses, varicose veins"], ["Vasculitis", "Purpura, biopsy"], ["Cutaneous TB, fungal infection, cancer", "Biopsy and culture"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Diagnosis of exclusion: biopsy edge and culture to exclude infection, vasculitis and cancer ${r(1)}.</li><li>Look for IBD, arthritis, haematologic disease (FBC, protein electrophoresis) ${r(1)}.</li><li>PARACELSUS score may help ${r(1)}.</li></ul>` },
{ id: "staging", title: "Ulcer helper", html: `<div class="calc" data-calc="pgcheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Wound care: moisture-retaining dressings (dry ulcers) or absorptive dressings (exudative); avoid wet-to-dry ${r(1)}.</li><li>Small/early lesions: high-potency topical steroid (e.g. ${D("clobetasol", "clobetasol")} 0.05%) or ${D("tacrolimus", "tacrolimus")} 0.1% ointment ${r(1)}.</li><li>Severe: prednisone/${D("prednisolone", "prednisolone")} 60–80 mg once daily ${r(1)}.</li><li>Rapidly progressive or steroid-sparing: ${D("ciclosporin", "ciclosporin")} 3 mg/kg/day; azathioprine, methotrexate, mycophenolate ${r(1)}.</li><li>IBD-associated or refractory: TNF inhibitors (infliximab, adalimumab) ${r(1)}.</li><li><b>No surgical debridement</b> ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [[D("prednisolone", "Prednisolone"), "5 mg, 20 mg tablets"], [D("ciclosporin", "Ciclosporin"), "25 mg capsule"], [D("tacrolimus", "Tacrolimus 0.1% ointment"), "Listed"], [D("clobetasol", "Clobetasol 0.05% cream"), "Listed (supplementary)"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Bullous PG: monitor FBC for a developing blood disorder ${r(1)}.</li><li>Stoma patients: peristomal PG ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Ulcer enlarging after debridement", "Suspect PG — stop debridement"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Infection, scarring, steroid side effects.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Weekly wound review while active ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Rapid violaceous ulcer", [F.s("Exclude infection, vasculitis, cancer"), F.a, F.s("Search for IBD/RA/blood disease"), F.a, F.ok("Wound care + steroids/ciclosporin; no debridement")])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Repeated debridement", "Pathergy — avoid"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "What is pathergy?", "New or worsening lesions at sites of minor trauma — in about 30% of PG.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Benedetti J. Pyoderma Gangrenosum. Merck Manual Professional Version, full review September 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hypersensitivity-and-reactive-skin-disorders/pyoderma-gangrenosum" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content and doses", "<span class='pass'>Merck</span>"], ["Second source", "<span class='unv'>Single source</span>"]], "qc")}` }
]
});
})();
