/* IgA nephropathy — NEW (batch N-187, 22 Dec 2026). Related: glomerular-adult, haematuria-adult, haematuria-child, ckd-adult, htn-adult, hsp-child, agn-child, anca-associated-vasculitis, kidney-transplant-adult, nephrotic-child. Sources (search summaries): KDIGO 2025 Clinical Practice Guideline for management of IgAN and IgAV (Kidney Int Sept 2025; KDIGO guideline PDF, key takeaways, executive summary, AZNSN slides; HCPLive; NephJC; HMP): more liberal kidney biopsy policy; stricter proteinuria target &lt; 0.5 g/day, ideally &lt; 0.3 g/day, with stable eGFR; dual strategy — reduce pathogenic IgA/immune complexes and manage nephron loss; optimised ACEi/ARB for all; targeted-release budesonide (Nefecon, 9 months) for those at risk of progression; sparsentan replaces (not added to) RASi; SGLT2i (dapagliflozin/empagliflozin) add-on; evidence to Aug 2024. Oxford MEST-C classification, International IgAN Prediction Tool, systemic glucocorticoid caution (TESTING trial, infections), BP targets &lt; 120 systolic, lifestyle, crescentic RPGN management, transplant recurrence recalled, marked. Calculator: igancalc. */
registerPage({
id: "iga-nephropathy",
title: "IgA nephropathy",
subtitle: "IgA nephropathy is the commonest primary glomerulonephritis worldwide, particularly in East Asia. It presents with visible haematuria 1–3 days after a respiratory infection (\"synpharyngitic\"), persistent microscopic haematuria with proteinuria, hypertension, or progressive CKD, and up to 30–40% reach kidney failure in 20 years. Diagnosis needs a kidney biopsy, which KDIGO 2025 encourages liberally. The KDIGO 2025 target is proteinuria under 0.5 g/day (ideally under 0.3). Optimise ACEi/ARB, add an SGLT2 inhibitor, and use therapies against pathogenic IgA (targeted-release budesonide) in those at risk. Sparsentan replaces, rather than adds to, RAS blockade.",
age: "Teens to 40s; male predominance in West", specs: ["neph","medicine","paeds"],
keywords: ["IgA nephropathy","IgAN","Berger disease","synpharyngitic haematuria","visible haematuria after URTI","primary glomerulonephritis","proteinuria target","KDIGO 2025 IgAN","targeted-release budesonide","Nefecon","sparsentan","SGLT2 inhibitor kidney","kidney biopsy haematuria","IgA vasculitis nephritis"],
related: ["glomerular-adult","haematuria-adult","haematuria-child","ckd-adult","htn-adult","hsp-child","agn-child","anca-associated-vasculitis","kidney-transplant-adult","nephrotic-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Target proteinuria &lt; 0.5 g/day (ideally &lt; 0.3);${r(1)} optimised ACEi/ARB for all, SGLT2i add-on, targeted-release budesonide if at risk;${r(2)} sparsentan replaces RASi.${r(2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Haematuria with URTI.</p></div>
<div><h4>Test</h4><p>uPCR, eGFR.</p></div>
<div><h4>Confirm</h4><p>Biopsy.</p></div>
<div><h4>Base</h4><p>ACEi/ARB.</p></div>
<div><h4>Add</h4><p>SGLT2i.</p></div>
<div><h4>Target</h4><p>&lt; 0.5 g/day.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Persistent microscopic haematuria with proteinuria or hypertension in a young adult needs uPCR, eGFR and nephrology referral to JDWNRH for biopsy ${LB.loc()}. ACE inhibitors/ARBs and dapagliflozin are available and are the foundation of care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common cause of kidney failure in young adults; prognosis driven by proteinuria, eGFR, BP and biopsy features ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Galactose-deficient IgA1 → autoantibodies → immune complexes deposited in mesangium → inflammation and fibrosis ("multi-hit").</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of systemic glucocorticoids (infection risk) vs targeted-release budesonide; access to newer agents.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Recurrent visible haematuria with mucosal infections, asymptomatic microscopic haematuria ± proteinuria, hypertension, nephrotic syndrome (rare), AKI (crescentic or haematuria-associated).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Post-streptococcal GN (latent 1–3 weeks, low C3), thin basement membrane/Alport, IgA vasculitis, lupus nephritis, ANCA GN, urological causes of haematuria.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinalysis/microscopy (dysmorphic RBC), uPCR or 24 h protein, eGFR, BP.</li><li>Complement, ANA, ANCA, hepatitis B/C, HIV.</li><li>Kidney biopsy (mesangial IgA, MEST-C score).${r(1)}</li></ul>
` },

{ id: "staging", title: "IgAN tool", html: `
<p>Enter values: the tool checks targets and treatment steps.</p>
<div class="calc" data-calc="igancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All: maximally tolerated ACEi or ARB, BP control, salt restriction, stop smoking, weight control.${r(2)}</li><li>Add SGLT2 inhibitor (dapagliflozin/empagliflozin).${r(2)}</li><li>Proteinuria ≥ 0.5 g/day despite optimised care (risk of progression): targeted-release budesonide 9 months; consider sparsentan (instead of ACEi/ARB).${r(1,2)}</li><li>Systemic steroids only in selected patients after risk discussion; rapidly progressive crescentic IgAN treated like ANCA GN.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("losartan")}; ${dr("dapagliflozin")}; ${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("cyclophosphamide")}; budesonide (targeted-release), sparsentan (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: stop ACEi/ARB/SGLT2i before conception; preconception counselling.</li><li>Children: generally better prognosis; paediatric nephrology.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Visible haematuria 2 days after sore throat", "IgAN likely; uPCR, eGFR, BP, refer"],["uPCR 1.2 g/day on max ARB", "Add SGLT2i; budesonide/sparsentan specialist"],["Rapid rise in creatinine with crescents", "Treat as RPGN — steroids + cyclophosphamide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD and kidney failure, hypertension, AKI, recurrence after transplant.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>uPCR, eGFR, BP every 3–6 months; risk prediction tool to guide therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haematuria + proteinuria", [F.s("uPCR, eGFR, BP; biopsy"), F.a, F.d("IgAN, proteinuria ≥ 0.5 g/day despite RASi?"), F.b([["Yes", F.e("SGLT2i + budesonide/sparsentan")], ["No", F.e("Continue RASi, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating haematuria as UTI repeatedly", "Missed GN", "Dip for protein, microscopy"],["Sub-maximal ACEi dose", "Progression", "Titrate"],["Adding sparsentan to ARB", "Harm", "Replace RASi"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical timing of haematuria?", "1–3 days after URTI.")}
${qa("Intern/MO", "Proteinuria target?", "&lt; 0.5 g/day (ideally &lt; 0.3).")}
${qa("Specialist", "Agent targeting pathogenic IgA?", "Targeted-release budesonide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2025 Clinical Practice Guideline for IgAN and IgAV (via search summary). <a href="https://kdigo.org/wp-content/uploads/2024/08/KDIGO-2025-IgAN-IgAV-Guideline.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">KDIGO 2025 IgAN key takeaways (via search summary). <a href="https://kdigo.org/wp-content/uploads/2024/08/KDIGO-2025-IgAN-IgAV-Guideline-Key-Takeaways_IgAN.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-3">KDIGO 2025 IgAN executive summary (via search summary). <a href="https://kdigo.org/wp-content/uploads/2025/09/KDIGO-2025-IgAN-IgAV-Guideline-Executive-Summary.pdf" target="_blank" rel="noopener">KDIGO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Proteinuria target, biopsy, RASi/SGLT2i/budesonide/sparsentan", "<span class='warn'>Search summary</span>", "KDIGO 2025"],["Steroid role, MEST-C, crescentic", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "igancalc"]], "qc")}
` }
]
});
