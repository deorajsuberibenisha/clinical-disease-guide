/* HIV post-exposure (PEP) and pre-exposure prophylaxis (PrEP) — NEW (batch N-141, 22 Dec 2026). Related: hiv-adult, occupational-blood-exposure, assault-medicolegal, sti-adult, hepatitis-adult, hiv-child. Sources (search summaries): WHO Guidelines for HIV post-exposure prophylaxis, July 2024 (ISBN 9789240095137): start ideally &lt; 24 h, no later than 72 h; TDF + 3TC/FTC preferred backbone + DTG preferred third drug (adults/adolescents); alternatives ATV/r, DRV/r, LPV/r, RAL; 28-day prescription; children &lt; 30 kg ABC + 3TC + DTG; community delivery; HBV not a contraindication. PrEP details (daily oral TDF/FTC or TDF/3TC; event-driven 2-1-1 for men who have sex with men) from WHO consolidated guidance — not re-read this session (marked). Calculator: pepcheck. */
registerPage({
id: "hiv-pep-prep",
title: "HIV post-exposure (PEP) and pre-exposure prophylaxis (PrEP)",
subtitle: "Start PEP as soon as possible — ideally within 24 hours and no later than 72 hours — with tenofovir + lamivudine (or emtricitabine) + dolutegravir for 28 days. PrEP with oral tenofovir-based tablets protects people at ongoing high risk.",
age: "Adults and adolescents", specs: ["id","medicine"],
keywords: ["HIV PEP","post-exposure prophylaxis","PrEP","pre-exposure prophylaxis","needlestick HIV","sexual assault HIV prophylaxis","TLD PEP"],
related:["hiv-adult","occupational-blood-exposure","assault-medicolegal","sti-adult","hepatitis-adult","hiv-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PEP works best <b>as early as possible</b> — ideally within 24 h, not after 72 h; TDF + 3TC (or FTC) + DTG for 28 days.${r(1)}</p>
<div class="glance">
<div><h4>&lt; 72 h</h4><p>Ideally &lt; 24 h.</p></div>
<div><h4>TLD</h4><p>28 days.</p></div>
<div><h4>Test</h4><p>HIV baseline.</p></div>
<div><h4>HBV</h4><p>Not a bar.</p></div>
<div><h4>Children</h4><p>ABC+3TC+DTG.</p></div>
<div><h4>PrEP</h4><p>Ongoing risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>PEP is provided at hospitals through the National HIV/AIDS &amp; STI Control Programme; TLD (tenofovir/lamivudine/dolutegravir) fixed-dose tablets are the national first-line ART ${LB.loc()}. PrEP availability is limited — check with the programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Exposures", html: `
${tbl(["Exposure", "PEP?"], [["Needlestick from HIV+ or unknown-status source", "Yes"],["Receptive anal or vaginal sex without condom", "Yes"],["Sexual assault", "Yes"],["Mucous membrane splash with blood", "Yes"],["Intact skin contact, saliva, urine without blood", "No"],["&gt; 72 h after exposure", "No — test and follow up"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Antiretrovirals given early stop local viral replication before systemic infection is established.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>WHO 2024 recommends community delivery of PEP;${r(1)} national programmes may require hospital dispensing ${LB.loc()}. Event-driven PrEP is recommended mainly for men who have sex with men ${LB.exp("NOT RE-READ")}.</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Time, type of exposure, source HIV/HBV/HCV status (test source with consent).</li><li>Exposed person: baseline HIV test (rapid), HBsAg/HBV vaccination status, HCV, pregnancy test, creatinine if available.</li><li>Sexual exposure: STI screen, emergency contraception.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Already HIV-positive at baseline → start full ART instead of PEP (see hiv-adult).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HIV test at baseline, 6 weeks and 3 months ${LB.exp()}.</li><li>HBV, HCV, syphilis per exposure.</li></ul>
` },

{ id: "staging", title: "PEP check", html: `
<p>Enter exposure details: the tool says whether PEP is indicated and which regimen (WHO 2024).</p>
<div class="calc" data-calc="pepcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>First aid: wash wound with soap and water; flush mucosa.</li><li>Give first dose immediately — do not wait for source results.</li><li>28-day regimen; adherence counselling; side-effect review.</li><li>HBV vaccine/immunoglobulin as indicated; emergency contraception.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("tenofovir_hbv", "Tenofovir (TDF)")} + lamivudine (or emtricitabine) + ${dr("dolutegravir")} — usually as TLD fixed-dose tablet once daily for 28 days.${r(1)} Children &lt; 30 kg: abacavir + lamivudine + dolutegravir.${r(1)}</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/breastfeeding: TLD is used; DTG preferred.</li><li>HBV-infected person: TDF/3TC fine; monitor for flare when stopping.${r(1)}</li><li>Sexual assault: also STI prophylaxis, emergency contraception, counselling (see assault-medicolegal).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Nurse, needlestick from patient of unknown status, 2 h ago", "Start TLD now; test source"],["Woman, condom burst with partner on ART with undetectable viral load", "PEP usually not needed (U=U) — discuss"],["Man presents 96 h after exposure", "No PEP; test now and at 6 weeks/3 months"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Nausea, headache; PEP failure (late start, poor adherence, continued exposure).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 2 weeks (adherence, side effects) and HIV tests at 6 weeks and 3 months; offer PrEP if ongoing risk ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Possible HIV exposure", [F.s("Exposure significant? &lt; 72 h?"), F.a, F.d("Yes to both"), F.b([["Yes", F.e("Baseline HIV test; first TLD dose now; 28 days")], ["No", F.e("No PEP; testing and counselling")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for source results", "Delay reduces efficacy", "Start first dose"],["No baseline HIV test", "Missed prior infection", "Test at start"],["Forgetting HBV", "Preventable infection", "HBV vaccine/HBIG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Latest time to start PEP?", "72 hours.")}
${qa("Intern/MO", "Preferred regimen?", "TDF + 3TC (or FTC) + DTG for 28 days.")}
${qa("Specialist", "Children &lt; 30 kg?", "ABC + 3TC + DTG.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Guidelines for HIV post-exposure prophylaxis. Geneva: WHO; July 2024 (via search summary). <a href="https://www.who.int/news/item/22-07-2024-who-updates-guidelines-to-enhance-access-to-hiv-post-exposure-prophylaxis" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-2">WHO consolidated guidelines on HIV prevention (PrEP) — not re-read this session.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO PEP 2024", "<span class='warn'>Search summary</span>", "Timing, regimen"],["PrEP details", "<span class='warn'>Not re-read</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pepcheck"]], "qc")}
` }
]
});
