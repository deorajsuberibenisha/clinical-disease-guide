/* Mycetoma and sporotrichosis (subcutaneous mycoses / implantation infections). NEW disease (batch N-50, 6 Dec 2026).
   Sources read: Bhutan STG 2024 and NEML 2025 (no section; NEML fluconazole 100 mg, griseofulvin, cotrimoxazole, dapsone, amikacin
   restricted to MDR-TB; itraconazole, terbinafine and potassium iodide NOT on NEML). WHO fact sheet Mycetoma (14 Jan 2022: > 70 bacteria and
   fungi; mycetoma belt includes India; first described in Madurai, India — "Madura foot"; painless subcutaneous mass, multiple sinuses,
   discharge containing grains; males 15–30, manual workers, barefoot, thorn pricks; diagnosis by grains from FNA or biopsy, PCR most reliable;
   bacterial — antibiotic combinations, fungal — antifungals plus surgery; amputation common in fungal cases). Merck Manual Professional,
   Mycetoma (Nov 2025: actinomycetoma — Nocardia, Streptomyces, Actinomadura; eumycetoma — Madurella, Scedosporium, Fusarium; grains white
   or black 0.5–2 mm; sulfonamides and other antibacterials; eumycetoma prolonged itraconazole ± surgery, at least 12 months; does not
   disseminate). Hoekstra M, Lattwein KR, van de Sande WWJ. Mycetoma. PLoS Negl Trop Dis 2026;20(5):e0014291. doi 10.1371/journal.pntd.0014291
   (Crossref-verified; actinomycetoma cure up to 90% with antibiotic combinations — co-trimoxazole + amoxicillin-clavulanate (Sudan),
   co-trimoxazole + amikacin (Welsh regimen, Mexico); eumycetoma: 6 months itraconazole, surgery, then ≥ 6 more months; FNA cytology
   sensitivity 97–100%; lower limb ~77%; secondary bacterial infection 18–20%). Hussein SME, Saeed AA, Fahal AH. PLoS Negl Trop Dis
   2025;19(2):e0012827. doi 10.1371/journal.pntd.0012827 (itraconazole contraindicated in pregnancy unless essential; LFT monitoring).
   Merck Manual Professional, Sporotrichosis (Nov 2025/Sept 2026: Sporothrix from plants, moss, hay, soil; cats in Latin America;
   lymphocutaneous spread up an arm; culture definitive; itraconazole 2–4 weeks after lesions resolve, typically 3–6 months; amphotericin
   for severe). Kauffman CA, Bustamante B, Chapman SW, Pappas PG. Clinical Practice Guidelines for the Management of Sporotrichosis: 2007
   Update by the IDSA. Clin Infect Dis 2007;45(10):1255–1265. doi 10.1086/522765 (Crossref-verified: itraconazole 200 mg daily for
   lymphocutaneous disease until 2–4 weeks after resolution, usually 3–6 months; non-responders itraconazole 200 mg twice daily,
   terbinafine 500 mg twice daily or SSKI 5 drops three times daily rising to 40–50 drops three times daily; fluconazole 400–800 mg only if
   others not tolerated; pregnancy — avoid azoles, local hyperthermia for cutaneous disease, amphotericin for severe; children itraconazole
   6–10 mg/kg/day max 400 mg). CDC sporotrichosis clinical overview (Apr 2024). */
registerPage({
id: "mycetoma-sporotrichosis",
title: "Mycetoma (Madura Foot) & Sporotrichosis",
subtitle: "Two slow infections that enter the skin through thorn pricks and small cuts. Mycetoma makes a painless swelling, usually of the foot, with sinuses discharging grains — it was first described in Madurai, India. Sporotrichosis causes a chain of nodules up the arm after gardening. Both need long courses of treatment; mycetoma often needs surgery too.",
age: "Adults, especially farmers and barefoot workers; any age", specs: ["derm", "medicine", "surg", "ortho"],
keywords: ["mycetoma", "Madura foot", "maduramycosis", "eumycetoma", "actinomycetoma", "black grains", "sinuses discharging grains", "sporotrichosis", "rose gardener's disease", "Sporothrix", "lymphocutaneous nodules", "sporotrichoid spread", "subcutaneous mycosis", "implantation mycosis"],
related: ["fungal-skin", "tb-adult", "leprosy", "wounds", "lymphnode-adult", "snakebite-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Mycetoma and sporotrichosis are chronic infections introduced into the skin by minor injury (WHO; Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Mycetoma signs</h4><p>Painless swelling, many sinuses, discharge with grains (WHO).</p></div>
<div><h4>Two kinds</h4><p>Actinomycetoma (bacteria) — antibiotics; eumycetoma (fungi) — antifungal + surgery.</p></div>
<div><h4>Diagnose</h4><p>Look at the grains; FNA or biopsy; culture, PCR where available.</p></div>
<div><h4>Sporotrichosis</h4><p>Nodules spreading up the arm along lymph channels (Merck).</p></div>
<div><h4>Sporotrichosis treatment</h4><p>Itraconazole 200 mg daily, 3–6 months (IDSA).</p></div>
<div><h4>Do not</h4><p>Treat mycetoma with a short course — it relapses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG has no section on either. WHO places India in the mycetoma belt, and mycetoma was first described in Madurai, India. <b>Co-trimoxazole</b> and <b>fluconazole</b> are on the NEML; itraconazole, terbinafine and potassium iodide are not, and amikacin is restricted to MDR-TB. A suspected case needs referral (dermatology, surgery, microbiology at JDWNRH) for grain examination, culture and a long treatment plan. Encourage footwear and gloves for farm work.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Mycetoma (WHO; Merck; Hoekstra)", "Sporotrichosis (Merck; CDC)"], [
["Organisms", "> 70 bacteria and fungi: actinomycetoma (Nocardia, Actinomadura, Streptomyces); eumycetoma (Madurella, Scedosporium, Fusarium)", "Sporothrix schenckii and related species"],
["Entry", "Thorn pricks, minor trauma, barefoot", "Thorns (rose, barberry), moss, hay, soil; cat scratches in Latin America"],
["Who", "Males 15–30 (WHO); farmers 20–50 (Hoekstra)", "Gardeners, farmers, timber workers"],
["Site", "Lower limb about 77%, hand 9% (Hoekstra)", "One hand and arm"],
["Spread", "Local — skin, muscle, bone; does not disseminate (Merck)", "Lymphatic chain; rarely joints, bone, lung, meninges"],
["Course", "Years; deformity, amputation", "Weeks–months"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Implantation infection", [F.s("Thorn or splinter carries organism into skin"), F.a, F.d("Organism"), F.a, F.b([["Mycetoma", F.e("Grains form; sinuses; spreads into fascia and bone")], ["Sporothrix", F.e("Nodule at site; spreads along lymphatics")]]), F.a, F.e("Secondary bacterial infection, deformity")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Eumycetoma duration", "Merck: at least 12 months itraconazole", "Hoekstra: 6 months, surgery, then ≥ 6 more months", "About 12 months with surgery"],
["Actinomycetoma regimen", "Merck: sulfonamides ± others", "Hoekstra: co-trimoxazole + amoxicillin-clavulanate; Welsh regimen with amikacin", "Specialist regimen; long course"],
["Sporotrichosis duration", "Merck/CDC: 3–6 months", "IDSA: until 2–4 weeks after resolution, usually 3–6 months", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Mycetoma: painless swelling", "Slowly enlarging, firm, often on the foot (WHO)"],
["Mycetoma: sinuses", "Multiple openings discharging pus with grains (WHO)"],
["Grain colour", "Black — usually fungal (Madurella); red — Actinomadura pelletieri; white/yellow — several organisms (Hoekstra)"],
["Mycetoma: bone", "Late destruction, deformity"],
["Sporotrichosis: first lesion", "Small painless papule or nodule at a scratch that ulcerates (Merck)"],
["Sporotrichosis: spread", "New nodules along the arm's lymphatic channels; no fever (Merck)"],
["Both", "Secondary bacterial infection, pain when infected"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Bacterial osteomyelitis", "Painful, fever, no grains"],
["Tuberculosis of skin / bone", "Granulomas, AFB"],
["Nontuberculous mycobacteria (fish tank)", "Sporotrichoid nodules too — culture (Merck)"],
["Nocardiosis, leishmaniasis, tularaemia", "Sporotrichoid pattern (Merck)"],
["Kaposi sarcoma, soft-tissue tumour", "No sinuses or grains"],
["Chromoblastomycosis", "Warty plaques; pigmented bodies on biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes"], [
["Look at the grains", "Colour, size, consistency guide the organism (Hoekstra; Merck)"],
["KOH, Gram, Ziehl-Neelsen stains of grains", "Fungal vs bacterial (Hoekstra)"],
["Ultrasound-guided FNA cytology", "Sensitivity 97–100% (Hoekstra)"],
["Deep surgical biopsy + culture", "Definitive identification (WHO; Merck)"],
["PCR", "Most reliable but costly (WHO)"],
["X-ray, ultrasound, MRI", "Bone involvement, extent; MRI 'dot-in-circle' (Hoekstra)"],
["Sporotrichosis: culture of tissue", "Definitive (Merck; CDC)"],
["LFTs, pregnancy test", "Before itraconazole (Hussein)"]])}
` },

{ id: "staging", title: "Mycetoma / sporotrichosis plan", html: `
<p>Choose the condition and features; for sporotrichosis in children enter weight for the itraconazole dose (IDSA).</p>
<div class="calc" data-calc="mycetomaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Actinomycetoma (bacterial)</h4>
<ul><li>Antibiotic combinations for months to more than a year: ${dr("cotrimoxazole")} with amoxicillin-clavulanate (Sudan), or co-trimoxazole with amikacin (Welsh regimen, Mexico) for severe or resistant lesions (Hoekstra). Cure up to 90%.${r(3)}</li>
<li>Surgery when needed.</li></ul>
<h4>Eumycetoma (fungal)</h4>
<ul><li>Itraconazole for about 6 months, then surgical excision, then at least 6 more months (Hoekstra); Merck: at least 12 months in total.${r(2)}</li>
<li>Monitor liver tests; avoid in pregnancy unless essential (Hussein).</li>
<li>Amputation may be needed for advanced disease (WHO; Merck).</li></ul>
<h4>Sporotrichosis (IDSA 2007)</h4>
<ul><li>Lymphocutaneous: itraconazole <b>200 mg once daily</b> until 2–4 weeks after all lesions heal — usually 3–6 months.${r(4)}</li>
<li>Poor response: itraconazole 200 mg twice daily, terbinafine 500 mg twice daily, or SSKI (5 drops three times daily, increasing to 40–50 drops three times daily).</li>
<li>${dr("fluconazole")} 400–800 mg daily only if the others are not tolerated.</li>
<li>Bone, joint, lung: itraconazole 200 mg twice daily for at least 12 months; amphotericin B first if severe or disseminated (IDSA; Merck).</li>
<li>Pregnancy: avoid azoles; local heat (hyperthermia) for skin disease; amphotericin if severe (IDSA).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("cotrimoxazole"), "Actinomycetoma", "NEML; long course"],
["Amoxicillin-clavulanate", "Actinomycetoma (with co-trimoxazole)", "Hoekstra"],
["Amikacin", "Severe actinomycetoma", "NEML (MDR-TB only); kidney and hearing toxicity"],
["Itraconazole", "Eumycetoma; sporotrichosis 200 mg daily", "Not on NEML; LFTs"],
["Terbinafine", "Sporotrichosis 500 mg twice daily", "Not on NEML"],
["SSKI (potassium iodide)", "Sporotrichosis", "Not on NEML"],
[dr("fluconazole"), "Sporotrichosis if intolerant", "NEML 100 mg; less effective"],
["Amphotericin B", "Severe / disseminated", "Hospital"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Avoid itraconazole/azoles (IDSA; Hussein); local heat; amphotericin if severe"],
["Children", "Sporotrichosis: itraconazole 6–10 mg/kg/day, max 400 mg (IDSA)"],
["HIV / immunosuppressed", "Disseminated sporotrichosis; may need lifelong itraconazole (Merck; IDSA)"],
["Farmers, barefoot workers", "Footwear and gloves prevent entry"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Farmer with a painless swollen foot and sinuses with black grains", "Eumycetoma — X-ray, biopsy/culture; itraconazole + surgery; referral"],
["Same picture with yellow or red grains", "Likely actinomycetoma — co-trimoxazole-based regimen"],
["Gardener with nodules marching up the arm after a thorn prick", "Sporotrichosis — culture; itraconazole 200 mg daily"],
["Pregnant woman with sporotrichosis", "No azoles; local heat; amphotericin if severe"],
["Mycetoma patient stopped tablets after 2 months, lesion back", "Restart; explain long course; adherence support"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Bone destruction, deformity", "Mycetoma"],
["Amputation", "Advanced eumycetoma (WHO)"],
["Secondary bacterial infection, sepsis", "18–20% (Hoekstra); fatal septicaemia if untreated (WHO)"],
["Relapse", "Short or interrupted courses"],
["Disseminated sporotrichosis", "Immunosuppressed (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular visits through the whole course: clinical response, liver tests on itraconazole, imaging for bone disease. Sporotrichosis: continue 2–4 weeks after healing (IDSA).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Mycetoma of the foot (Madura foot)", src: "images/mycetoma-foot.jpg", mod: "Clinical photograph", ctx: "Adult with chronic foot swelling", loc: "Forefoot and toes", find: "Swollen, deformed foot with multiple nodules and crusted sinus openings", interp: "Advanced mycetoma — painless mass with multiple sinuses (WHO)", by: "Haitham Alfalah", page: "https://commons.wikimedia.org/wiki/File:Madura_foot.jpg", lic: "CC BY-SA 3.0" })}
${fig({ title: "Sporotrichosis of the arm", src: "images/sporotrichosis-arm.jpg", mod: "Clinical photograph (CDC PHIL 3940)", ctx: "Infection with Sporothrix schenckii", loc: "Forearm", find: "Ulcerated, crusted lesions along the forearm", interp: "Cutaneous sporotrichosis involving the arm (Merck: usually one hand and arm)", by: "CDC / Dr Lucille K. Georg", page: "https://commons.wikimedia.org/wiki/File:Sporotrichosis_by_the_fungus_Sporothrix_schenckii_PHIL_3940_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic nodule or swelling after thorn injury", [F.d("Sinuses with grains?"), F.a, F.b([["Yes", F.s("Mycetoma")], ["Nodules up the arm", F.s("Sporotrichosis")]]), F.a, F.e("Grain exam, FNA/biopsy, culture; X-ray"), F.a, F.b([["Bacterial", F.ok("Co-trimoxazole-based combination")], ["Fungal", F.ok("Itraconazole + surgery")], ["Sporothrix", F.ok("Itraconazole 3–6 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling mycetoma a 'tumour' and excising without diagnosis", "Wrong treatment; spread", "Grains, biopsy, culture first"],
["Short courses", "Relapse", "Months to a year or more"],
["Treating eumycetoma with antibiotics alone", "Fungus untouched", "Identify the organism"],
["Itraconazole in pregnancy", "Fetal risk", "Pregnancy test (Hussein)"],
["Missing other sporotrichoid infections", "Wrong drug", "Culture (NTM, Nocardia)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad of mycetoma.", "Painless swelling, multiple sinuses, discharge containing grains.")}
${qa("Intern/MO", "Black grains usually suggest?", "Eumycetoma (fungal), e.g. Madurella.")}
${qa("Intern/MO", "First-line for lymphocutaneous sporotrichosis?", "Itraconazole 200 mg daily for 3–6 months (IDSA).")}
${qa("Specialist", "What is the Welsh regimen?", "Co-trimoxazole plus amikacin for severe actinomycetoma.")}
${qa("Specialist", "Sporotrichosis treatment in pregnancy?", "Avoid azoles; local hyperthermia; amphotericin B if severe.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">World Health Organization. Mycetoma — fact sheet. 14 Jan 2022. <a href="https://www.who.int/news-room/fact-sheets/detail/mycetoma" target="_blank" rel="noopener">who.int</a>. Merck Manual Professional. Mycetoma; Sporotrichosis. Nov 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/fungi/mycetoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Hoekstra M, Lattwein KR, van de Sande WWJ. Mycetoma. PLoS Negl Trop Dis 2026;20(5):e0014291. <a href="https://doi.org/10.1371/journal.pntd.0014291" target="_blank" rel="noopener">doi:10.1371/journal.pntd.0014291</a>. Hussein SME, Saeed AA, Fahal AH. Mycetoma management: therapeutic challenges and the role of pharmacovigilance. PLoS Negl Trop Dis 2025;19(2):e0012827. <a href="https://doi.org/10.1371/journal.pntd.0012827" target="_blank" rel="noopener">doi:10.1371/journal.pntd.0012827</a></li>
<li id="ref-4">Kauffman CA, Bustamante B, Chapman SW, Pappas PG. Clinical practice guidelines for the management of sporotrichosis: 2007 update by the Infectious Diseases Society of America. Clin Infect Dis 2007;45(10):1255–1265. <a href="https://doi.org/10.1086/522765" target="_blank" rel="noopener">doi:10.1086/522765</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; itraconazole not on NEML"],
["WHO + Merck mycetoma", "<span class='pass'>Read directly</span>", "2022; Nov 2025"],
["Hoekstra 2026, Hussein 2025", "<span class='pass'>Read (partly)</span>", "DOIs Crossref-verified"],
["IDSA 2007 sporotrichosis", "<span class='pass'>Executive summary read</span>", "DOI Crossref-verified"],
["Sporotrichosis itraconazole 3–6 months", "<span class='pass'>3 sources</span>", "IDSA + Merck + CDC"],
["Mycetoma drug doses (co-trimoxazole, amikacin, itraconazole mg)", "<span class='unv'>Not read</span>", "Sources give regimens, not doses"],
["Calculator", "<span class='pass'>Tested</span>", "mycetomaplan"]], "qc")}` }
]
});
