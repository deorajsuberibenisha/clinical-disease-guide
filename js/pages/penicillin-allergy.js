/* Penicillin allergy label (assessment and de-labelling) — NEW (batch N-130, 16 Dec 2026). Related: adverse-drug-reactions, anaphylaxis-adult, sjs-adult, amr-stewardship, syphilis, urticaria. Sources read: NICE CG183 Drug allergy (document allergy status — drug allergy / none known / unable to ascertain; record drug, reaction, severity, date; tryptase after anaphylaxis; refer after anaphylaxis or severe non-immediate cutaneous reaction (DRESS, SJS/TEN); refer suspected beta-lactam allergy if beta-lactam needed or frequent future need; consider referral if unable to take beta-lactams and another class; immediate vs non-immediate patterns). Search summaries: PEN-FAST (Trubiano 2020 — five or fewer years 2, anaphylaxis/angioedema or SCAR 2, treatment required 1; < 3 low risk, NPV 96.3%; later validations 84.9–98.4%), PALACE trial (direct oral challenge safe in low risk). Marked: cephalosporin cross-reactivity, challenge protocol, alternatives (expert). No image used. */
registerPage({
id: "penicillin-allergy",
title: "Penicillin allergy label",
subtitle: "Many people labelled 'penicillin allergic' are not — they had vomiting, a viral rash or a family story. The label pushes doctors to broader, costlier and less effective antibiotics. Take a careful history, score the risk, record it accurately, and refer or challenge low-risk patients where possible.",
age: "All ages", specs: ["medicine","id"],
keywords: ["penicillin allergy","beta-lactam allergy","PEN-FAST","drug allergy label","amoxicillin allergy","de-labelling","oral challenge","cephalosporin cross-reactivity"],
related: ["adverse-drug-reactions","anaphylaxis-adult","sjs-adult","amr-stewardship","urticaria"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Record allergy status and reaction details (NICE).${r(1)} PEN-FAST &lt; 3 = low risk (~96% tolerate); a direct oral challenge can remove the label (PEN-FAST; PALACE).${r(2)} Refer after anaphylaxis, severe skin reactions, or when a beta-lactam is needed (NICE).${r(1)}</p>
<div class="glance">
<div><h4>Ask</h4><p>What happened?</p></div>
<div><h4>GI upset</h4><p>Not allergy.</p></div>
<div><h4>Score</h4><p>PEN-FAST.</p></div>
<div><h4>< 3</h4><p>Low risk.</p></div>
<div><h4>SJS/DRESS</h4><p>Never again.</p></div>
<div><h4>Record</h4><p>Card + notes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Benzathine penicillin is essential in Bhutan for rheumatic fever prophylaxis and syphilis — a wrong allergy label can deprive a patient of the only effective drug ${LB.loc()}. Formal allergy testing is not available; specialist-led challenge at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Reaction types (NICE)", html: `
${tbl(["Type", "Timing"], [["Anaphylaxis, urticaria, angioedema", "Minutes–1 h"],["Maculopapular rash", "Days"],["SJS/TEN, DRESS", "Days–weeks; severe"],["GI upset", "Intolerance"]])}
` },

{ id: "patho", title: "Why labels are often wrong", html: `
<p>Childhood viral rashes, intolerance and family history are mislabelled as allergy ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Cross-reactivity", html: `
<p>Cephalosporin cross-reactivity is low and mainly side-chain related; specialist advice after anaphylaxis ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History", html: `
<ul><li>Drug, age, timing, symptoms, treatment needed, later exposures (NICE; PEN-FAST).</li></ul>
` },

{ id: "ddx", title: "Not allergy", html: `
${tbl(["Feature", "Meaning"], [["Nausea, diarrhoea", "Intolerance"],["Rash with viral illness in child", "Often viral"],["Family history only", "Not allergy"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Mast cell tryptase after suspected anaphylaxis (NICE); skin testing/challenge by specialist.</p>
` },

{ id: "staging", title: "PEN-FAST tool", html: `
<p>Choose timing and reaction: the tool scores risk and advises (PEN-FAST; NICE).</p>
<div class="calc" data-calc="penfast"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Document accurately (NICE).</li><li>Low risk: supervised oral ${dr("amoxicillin")} challenge where possible (PALACE).</li><li>True allergy: alternatives — ${dr("azithromycin")}, ${dr("doxycycline")}, ${dr("cotrimoxazole")} ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("benzylpenicillin"), "Essential — avoid wrong labels"],[dr("adrenaline_im"), "Anaphylaxis"]])}
` },

{ id: "populations", title: "Pregnancy", html: `
<p>Syphilis in pregnancy needs penicillin — specialist desensitisation if truly allergic ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["'Allergic' — vomited amoxicillin as child", "Intolerance; remove label"],
["Hives 2 years ago, needed antihistamine", "PEN-FAST 3 — avoid, refer"],
["SJS after amoxicillin", "Never rechallenge"]])}
` },

{ id: "complications", title: "Harms of wrong labels", html: `
<p>Broader antibiotics, resistance, C. difficile, worse outcomes ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Update records after testing (NICE).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Penicillin allergy label", [F.s("Detailed history"), F.a, F.e("PEN-FAST"), F.a, F.b([["< 3", F.e("Challenge/de-label")], ["≥ 3 / SCAR", F.e("Avoid; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Accepting label without history", "Wrong antibiotic", "Ask"],
["Rechallenging SJS", "Death", "Never"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PEN-FAST low-risk score?", "< 3.")}
${qa("Intern/MO", "Test after anaphylaxis?", "Mast cell tryptase (NICE).")}
${qa("Specialist", "When refer?", "Anaphylaxis, SCAR, beta-lactam needed (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG183. Drug allergy: diagnosis and management. <a href="https://www.nice.org.uk/guidance/cg183/chapter/1-Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Trubiano JA et al. PEN-FAST, JAMA Intern Med 2020 (PMC7076536); PALACE trial — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE CG183", "<span class='pass'>Read directly</span>", "Documentation, referral"],
["PEN-FAST", "<span class='warn'>Search summary</span>", "Score"],
["Calculator", "<span class='pass'>Tested</span>", "penfast"]], "qc")}
` }
]
});
