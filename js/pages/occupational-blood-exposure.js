/* Occupational blood and body-fluid exposure (needlestick injury) — HIV, hepatitis B and C post-exposure management — NEW (batch N-104, 14 Dec 2026).
   Related: hiv-adult, hepatitis-adult, occupational-health, assault-medicolegal, wounds, infection-control? (not present).
   Sources read: Bhutan STG 2024 — no needlestick section (searched 'needle', 'post exposure'); NEML 2025 (dolutegravir, TLD
   combinations, hepatitis B vaccine listed). Merck Manual Professional, HIV infection — post-exposure prophylaxis (indications:
   penetrating injuries with infected blood, heavy mucous membrane exposure to semen, vaginal fluid, bloody fluids; start ideally within
   24–36 h, later needs expert advice, do not delay for consultation or resistance testing; 28-day regimens of 2 NRTIs + integrase
   inhibitor (tenofovir/emtricitabine + raltegravir or dolutegravir); same in pregnancy; document type and source; cites 2025 US PHS
   occupational guideline and WHO PEP guideline). Marked: first aid, 72-h limit, hepatitis B algorithm by vaccine response, HBIG dose,
   HCV follow-up, baseline tests, Bhutan TLD regimen and reporting (expert/local). No image used. */
registerPage({
id: "occupational-blood-exposure",
title: "Needlestick and blood exposure (post-exposure prophylaxis)",
subtitle: "Health workers, cleaners and waste handlers are exposed to blood through needlesticks, cuts and splashes. The risk of HIV, hepatitis B and hepatitis C is small but real. Immediate first aid, rapid assessment of the source, HIV post-exposure prophylaxis started within hours, and hepatitis B protection prevent most infections.",
age: "Adults (health and sanitation workers); also community needle injuries", specs: ["id", "emerg", "medicine", "ph"],
keywords: ["needlestick injury", "sharps injury", "occupational exposure", "blood exposure", "splash exposure", "post-exposure prophylaxis", "PEP", "HIV PEP", "TLD", "hepatitis B exposure", "HBIG", "hepatitis C exposure", "health worker safety", "sharps safety"],
related: ["hiv-adult", "hepatitis-adult", "occupational-health", "assault-medicolegal", "wounds"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Wash at once; report; assess the exposure and source. <b>Start HIV PEP as soon as possible</b> — ideally within hours, within 24–36 h, and not after 72 h — for 28 days with two NRTIs plus an integrase inhibitor (Merck).${r(1)} Give hepatitis B vaccine ± HBIG by your immunity; there is no PEP for hepatitis C, only testing ${LB.exp()}.</p>
<div class="glance">
<div><h4>First aid</h4><p>Soap and water; flush eyes.</p></div>
<div><h4>PEP</h4><p>Within 72 h; best &lt; 2 h.</p></div>
<div><h4>Regimen</h4><p>TLD × 28 days.</p></div>
<div><h4>Hep B</h4><p>Vaccine ± HBIG.</p></div>
<div><h4>Hep C</h4><p>Test and follow up.</p></div>
<div><h4>Prevent</h4><p>No recapping; sharps box.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no needlestick section ${r(2)}. PEP follows the National HIV guidelines; the NEML lists ${dr("tld")} (tenofovir + lamivudine + dolutegravir), ${dr("dolutegravir")} and ${dr("hepb_vaccine")} ${r(2)}. Each hospital has an infection-control focal person; report every exposure and keep a register ${LB.loc()}. Health workers should be fully vaccinated against hepatitis B with a post-vaccination anti-HBs check ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk by exposure", html: `
${tbl(["Exposure", "Approximate risk per exposure (source infected)"], [
["HIV — needlestick", "~0.3% " + LB.exp()],
["HIV — mucous membrane", "~0.1% " + LB.exp()],
["Hepatitis B — needlestick, HBeAg-positive source, unvaccinated", "Up to 30% " + LB.exp()],
["Hepatitis C — needlestick", "~1–2% " + LB.exp()]])}
<p>Higher risk: deep injury, visible blood on the device, needle in a vein or artery, hollow-bore needle, source with high viral load ${LB.exp()}.</p>
` },

{ id: "patho", title: "Why PEP works", html: `
${F.chart("HIV after exposure", [F.e("Virus infects local dendritic cells"), F.a, F.e("Spreads to lymph nodes over 24–72 h"), F.a, F.e("Early antiretrovirals can stop establishment"), F.a, F.e("Hence: start within hours (Merck)")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck / US PHS 2025", "WHO / Bhutan", "This guide"], [
["Third drug", "Raltegravir or dolutegravir", "Dolutegravir (TLD)", "TLD " + LB.loc()],
["Time limit", "Ideally 24–36 h; later needs expert advice", "Up to 72 h", "Start up to 72 h"],
["Source unknown", "Case-by-case", "Offer PEP if exposure significant", "Start; stop if source negative"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Type of exposure: percutaneous, mucous membrane, non-intact skin; device; depth; visible blood (Merck) ${r(1)}.</li>
<li>Fluid: blood and bloody fluids, semen, vaginal fluid, CSF, pleural, peritoneal, pericardial, amniotic fluid are infectious; urine, saliva, vomit, faeces without blood are not.</li>
<li>Source: consent and rapid HIV test, HBsAg, anti-HCV; known HIV viral load/ART.</li>
<li>Exposed person: hepatitis B vaccination and anti-HBs response, pregnancy, breastfeeding, medicines (interactions).</li>
</ul>
` },

{ id: "ddx", title: "Not a significant exposure", html: `
${tbl(["Situation", "PEP?"], [
["Blood on intact skin", "No (Merck)"],
["Urine, saliva, vomit without visible blood", "No (Merck)"],
["Needle from an unused, sterile package", "No"],
["Discarded needle in the community", "Hepatitis B vaccine; HIV PEP rarely needed " + LB.exp()]])}
` },

{ id: "invest", title: "Tests", html: `
${tbl(["Who", "Baseline", "Follow-up"], [
["Source", "Rapid HIV, HBsAg, anti-HCV (consent)", "—"],
["Exposed", "HIV, HBsAg, anti-HBs, anti-HCV, creatinine, pregnancy test", "HIV at 6 weeks and 3 months; HCV RNA 3–6 weeks and anti-HCV 4–6 months if source HCV+ " + LB.exp()]])}
` },

{ id: "staging", title: "Exposure tool", html: `
<p>Choose the exposure, fluid, time and source/your vaccine status: the tool advises HIV PEP, hepatitis B and C actions (Merck; US PHS 2025). Hepatitis B and C steps are expert practice ${LB.exp()}.</p>
<div class="calc" data-calc="nsipep"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Immediately</h4>
<ul><li>Wash wounds with soap and water; let bleed freely, do not squeeze or use bleach; flush mucous membranes with water/saline ${LB.exp()}.</li>
<li>Report to the supervisor/infection control; document (Merck).</li></ul>
<h4>HIV PEP (Merck)</h4>
<ul>
<li>Start as soon as possible — do not wait for source results or expert consultation ${r(1)}.</li>
<li>${dr("tld")} one tablet daily for 28 days (or tenofovir/emtricitabine + raltegravir/dolutegravir) (Merck; Bhutan).</li>
<li>Same regimen in pregnancy (Merck).</li>
<li>Stop if the source tests HIV-negative (and no window-period risk).</li>
</ul>
<h4>Hepatitis B ${LB.exp()}</h4>
<ul><li>Known responder (anti-HBs ≥ 10): nothing. Unvaccinated + HBsAg-positive/unknown high-risk source: ${dr("hbig")} 0.06 mL/kg within 24 h + start ${dr("hepb_vaccine")}. Vaccinated with unknown response: check anti-HBs; booster ± HBIG.</li></ul>
<h4>Hepatitis C</h4>
<ul><li>No PEP; test and treat early infection with direct-acting antivirals if it occurs ${LB.exp()}.</li></ul>
<h4>Support</h4>
<ul><li>Counselling, adherence support (side effects: nausea, headache), safer sex and no blood donation until follow-up negative.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("tld"), "1 tablet daily × 28 days", "First-line PEP " + LB.loc()],
[dr("dolutegravir"), "50 mg daily", "With tenofovir/lamivudine if TLD unavailable"],
[dr("hepb_vaccine"), "Standard schedule/booster", "Health workers"],
[dr("hbig"), "0.06 mL/kg IM", "Within 24 h, up to 7 days " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnant health workers", "Same PEP (Merck)"],
["Students and cleaners", "Often unvaccinated; include in vaccination programmes"],
["Waste handlers", "Community sharps; hepatitis B vaccination " + LB.exp()],
["Children with community needle injuries", "Hepatitis B vaccine catch-up; PEP rarely"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Nurse pricked by IV cannula needle from unknown patient at night", "Wash, report, start TLD, test source in the morning"],
["Blood splash in the eye from HIV-positive patient on ART with suppressed load", "Flush; PEP still recommended; discuss " + LB.exp()],
["Exposure 4 days ago", "Too late for PEP; test and follow up"],
["Unvaccinated cleaner, HBsAg-positive source", "HBIG + vaccine + HIV assessment"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["HIV, hepatitis B or C infection", "Merck"],
["PEP side effects; poor adherence", LB.exp()],
["Anxiety", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 72 h (source results, side effects), at 6 weeks and 3 months (HIV) ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Needlestick or splash", [F.s("Wash/flush; report"), F.a, F.d("Significant exposure?"), F.a, F.b([["Yes", F.e("Test source; start TLD (≤ 72 h); hepatitis B per immunity")], ["No", F.e("Reassure; check hepatitis B vaccination")]]), F.a, F.e("Follow-up tests 6 weeks, 3 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for source results to start PEP", "Lost hours", "Start, then stop if negative"],
["Not reporting", "No PEP, no system change", "No-blame reporting"],
["Recapping needles", "Most common cause", "Sharps box at point of use"],
["Unvaccinated staff", "Hepatitis B infection", "Vaccinate and check anti-HBs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which fluids are not considered infectious unless bloody?", "Urine, saliva, vomit, faeces (Merck).")}
${qa("Intern/MO", "How long is HIV PEP given?", "28 days (Merck).")}
${qa("Intern/MO", "Latest time to start PEP?", "Within 72 h; ideally within hours (Merck: 24–36 h).")}
${qa("Specialist", "Hepatitis B management for unvaccinated person exposed to HBsAg-positive blood?", "HBIG plus hepatitis B vaccine series.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Human immunodeficiency virus (HIV) infection — post-exposure prophylaxis (cites US PHS 2025 occupational guideline). <a href="https://www.merckmanuals.com/professional/infectious-diseases/human-immunodeficiency-virus-hiv-infection/human-immunodeficiency-virus-hiv-infection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No section; TLD and HBV vaccine listed"],
["Merck HIV PEP", "<span class='pass'>Read directly</span>", "Indications, timing, regimens"],
["Risk figures, hepatitis B/C algorithm, follow-up, Bhutan reporting", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "nsipep"]], "qc")}` }
]
});
