/* Hepatitis B in pregnancy (prevention of mother-to-child transmission) — NEW (batch N-125, 16 Dec 2026).
   Related: hepatitis-adult, hepatitis-child, immunisation-schedule, antenatal-care, cirrhosis-adult, hiv-adult.
   Sources (search summaries): WHO 2020 guidelines on antiviral prophylaxis in pregnancy for PMTCT of HBV (NBK561120 — tenofovir disoproxil
   fumarate from 28 weeks until at least birth for HBV DNA ≥ 5.3 log10 (≥ 200,000) IU/mL; HBeAg testing where DNA unavailable; in addition to
   three-dose infant vaccination with timely birth dose; HBIG used where available); WHO Q&A on PMTCT of HBV; 2024 WHO chronic hepatitis B
   guideline noted (content not checked). Merck Infectious disease in pregnancy (neonatal hepatitis B among congenital/neonatal infections).
   This guide's immunisation-schedule (Bhutan EPI birth dose). Marked: timing details, infant testing, breastfeeding (expert). No image used. */
registerPage({
id: "hepatitis-b-pregnancy",
title: "Hepatitis B in pregnancy",
subtitle: "Most children who carry hepatitis B for life caught it from their mother at birth. Test every pregnant woman for HBsAg. Babies of positive mothers need the vaccine within hours of birth (plus immunoglobulin where available), and mothers with a high viral load or positive HBeAg take tenofovir from 28 weeks.",
age: "Pregnant women and newborns", specs: ["obg", "id", "neo"],
keywords: ["hepatitis B in pregnancy", "HBsAg positive mother", "PMTCT hepatitis B", "tenofovir pregnancy", "HBV birth dose", "HBIG newborn", "vertical transmission hepatitis B"],
related: ["hepatitis-adult", "hepatitis-child", "immunisation-schedule", "antenatal-care", "cirrhosis-adult", "hiv-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">All infants get hepatitis B vaccine with a <b>timely birth dose</b>; mothers with HBV DNA ≥ 200,000 IU/mL (or HBeAg positive if DNA unavailable) take <b>tenofovir from 28 weeks until at least birth</b> (WHO 2020).${r(1)} HBIG adds protection where available (WHO).${r(1)}</p>
<div class="glance">
<div><h4>Screen</h4><p>HBsAg all.</p></div>
<div><h4>Load</h4><p>DNA / HBeAg.</p></div>
<div><h4>Tenofovir</h4><p>From 28 wk.</p></div>
<div><h4>Baby</h4><p>Vaccine &lt; 24 h.</p></div>
<div><h4>HBIG</h4><p>If available.</p></div>
<div><h4>Breastfeed</h4><p>Yes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's EPI gives the hepatitis B birth dose (see immunisation-schedule) ${LB.loc()}. ${dr("tenofovir_hbv")}, ${dr("hepb_vaccine")} and ${dr("hbig")} are listed in this guide's drug library ${LB.loc()}. HBV DNA testing is done at the national laboratory — send early so results are back by 28 weeks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Transmission", html: `<p>Mostly at birth; risk highest with high viral load/HBeAg positive (WHO); infection in infancy usually becomes chronic ${LB.exp()}.</p>` },

{ id: "patho", title: "Why tenofovir works", html: `<p>Lowering maternal viral load before delivery reduces transmission despite vaccine (WHO via summary).</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "WHO 2020", "Other", "This guide"], [["Threshold", "≥ 200,000 IU/mL", "Some lower (2024 update)", "WHO 2020; check 2024 guideline " + LB.exp()]])}` },

{ id: "presentation", title: "Antenatal care", html: `<ul><li>HBsAg at booking; if positive: LFT, HBV DNA/HBeAg, HIV/HCV, liver ultrasound if indicated; partner and children tested and vaccinated ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Raised ALT in pregnancy", html: `${tbl(["Cause", "Clue"], [["HBV flare", "HBsAg+"],["HELLP / AFLP", "Late, BP"],["Hepatitis E", "Severe in pregnancy " + LB.exp()],["Cholestasis of pregnancy", "Itch"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [["HBsAg", "Booking"],["HBV DNA or HBeAg", "By 24–28 weeks " + LB.exp()],["ALT", "Each trimester " + LB.exp()],["Infant HBsAg/anti-HBs", "9–12 months " + LB.exp()]])}` },

{ id: "staging", title: "Hepatitis B-pregnancy tool", html: `
<p>Enter weeks and viral markers: the tool advises tenofovir and newborn steps (WHO 2020).</p>
<div class="calc" data-calc="hbvpreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>${dr("tenofovir_hbv")} 300 mg daily from 28 weeks if high load (WHO).</li>
<li>Baby: ${dr("hepb_vaccine")} birth dose + ${dr("hbig")} where available; complete schedule (WHO).</li>
<li>Mothers with active disease continue tenofovir long term ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("tenofovir_hbv"), "Safe in pregnancy and breastfeeding (WHO via summary)"],[dr("hepb_vaccine"), "Birth dose"],[dr("hbig"), "Where available"]])}` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [["HIV co-infection", "Tenofovir-based ART " + LB.exp()],["Cirrhosis", "Specialist"]])}` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["HBsAg+ at 34 weeks, no DNA", "HBeAg; tenofovir if positive"],["Home birth, baby 3 days old", "Vaccine now"],["Mother stops tenofovir postpartum", "ALT monitoring for flare " + LB.exp()]])}` },

{ id: "complications", title: "Complications", html: `<p>Chronic infant infection, cirrhosis and liver cancer later; postpartum flare ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Mother: ALT 1–3 months postpartum; child testing at 9–12 months ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("HBsAg-positive pregnant woman", [F.s("HBV DNA / HBeAg"), F.a, F.b([["High", F.e("Tenofovir from 28 weeks")], ["Low", F.e("No prophylaxis")]]), F.a, F.e("Baby: birth-dose vaccine ± HBIG")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Delayed birth dose", "Transmission", "First hours"],["Stopping breastfeeding", "Unnecessary", "Continue"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When to start tenofovir?", "28 weeks (WHO).")}
${qa("Intern/MO", "Threshold?", "HBV DNA ≥ 200,000 IU/mL or HBeAg+ (WHO).")}
${qa("Specialist", "Breastfeeding on tenofovir?", "Safe (WHO via summary).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">WHO. Prevention of mother-to-child transmission of hepatitis B virus: guidelines on antiviral prophylaxis in pregnancy (2020), NBK561120, and WHO Q&A — via search summaries.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["WHO 2020", "<span class='warn'>Search summary</span>", "Thresholds"],["Timing details", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hbvpreg"]], "qc")}` }
]
});
