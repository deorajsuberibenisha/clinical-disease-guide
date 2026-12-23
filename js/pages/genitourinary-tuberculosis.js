/* Genitourinary tuberculosis — NEW (batch N-194, 22 Dec 2026). Related: tb-adult, abdominal-tuberculosis, uti-adult, epididymo-orchitis, infertility-adult, pid-adult, hiv-adult, ckd-adult, prostatitis, iris-hiv-tb. Sources (search summaries): Muneer A, et al. Urogenital tuberculosis — epidemiology, pathogenesis and clinical features (Nat Rev Urol 2019; s41585-019-0228-9; PubMed 31548730); Nat Rev Urol 2011 nrurol.2011.172; Urogenital TB narrative review and recommendations (IBJU 2025; PMC11884631): suspicion with persistent haematuria/pollakiuria with sterile pyuria, urinary tract stenosis/thickening, chronic prostatitis or epididymitis; PMC8614939; CMAJ 2022 194:E310; PMC3926384: sterile pyuria, haematuria, irritative symptoms, pelvic pain/infertility in women; insidious; advanced disease — scarring, calyceal distortion, ureteric strictures, hydronephrosis, renal failure, reduced bladder capacity; urine Xpert meta-analysis (Chen 2020 IJID) sensitivity 89%/specificity 95% (citing article); female genital TB — composite reference standards (histology, molecular, laparoscopy), prolonged ATT debate, MDT for infertility. Three early-morning urine samples, CT urography findings, 6-month regimen (WHO), early DJ stent for stricture with reassessment, nephrectomy for non-functioning kidney, augmentation cystoplasty, prednisolone for ureteric oedema contested recalled, marked. Calculator: gutbcalc. */
registerPage({
id: "genitourinary-tuberculosis",
title: "Genitourinary tuberculosis",
subtitle: "Genitourinary (urogenital) TB is among the commonest forms of extrapulmonary TB in endemic regions. It arises from haematogenous spread years after primary infection to the kidneys, then down the ureters and bladder, and to the genital organs (epididymis, prostate, fallopian tubes, endometrium). Suspect it with persistent sterile pyuria, microscopic haematuria, irritative voiding symptoms, a chronic draining scrotal sinus or epididymitis unresponsive to antibiotics, or infertility or menstrual disturbance in women. Diagnose with 3 early-morning urine samples for AFB culture and Xpert (sensitivity ~89%), plus CT urography showing calyceal distortion, strictures and a contracted bladder. For female genital TB, use endometrial biopsy and laparoscopy. Treat with the standard 6-month regimen. Delay causes ureteric stricture, hydronephrosis, renal loss and a thimble bladder, so early stenting or surgery may be needed. Infertility is often permanent.",
age: "Adults 20–50", specs: ["id","uro","obg","neph"],
keywords: ["genitourinary tuberculosis","renal tuberculosis","urogenital TB","sterile pyuria","early morning urine AFB","Xpert urine","ureteric stricture TB","thimble bladder","tuberculous epididymitis","female genital tuberculosis","tubal infertility TB","putty kidney"],
related: ["tb-adult","abdominal-tuberculosis","uti-adult","infertility-adult","pid-adult","hiv-adult","ckd-adult","iris-hiv-tb"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect with persistent sterile pyuria/haematuria, strictures, chronic epididymitis;${r(1,2)} urine Xpert sensitivity ~89%;${r(2)} delay causes strictures, hydronephrosis and renal failure.${r(3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Sterile pyuria.</p></div>
<div><h4>Urine</h4><p>3 EMU AFB/Xpert.</p></div>
<div><h4>Image</h4><p>CT urography.</p></div>
<div><h4>Women</h4><p>Infertility.</p></div>
<div><h4>Treat</h4><p>6-month ATT.</p></div>
<div><h4>Watch</h4><p>Ureteric stricture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Persistent "UTI" with sterile urine cultures should prompt early-morning urine Xpert/culture and an ultrasound for hydronephrosis ${LB.loc()}. Consider genital TB in women with tubal infertility; treat through the National TB Programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Long latency (5–40 years after primary infection); concurrent pulmonary TB in a minority ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Haematogenous seeding of renal cortex → papillary necrosis, cavitation → descending infection with fibrosis and strictures; genital spread via blood or contiguity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration of ATT for female genital TB; role of steroids and early stenting.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Frequency, dysuria, haematuria, flank pain, sterile pyuria; scrotal mass/sinus, beaded vas; women — infertility, amenorrhoea, pelvic pain; systemic symptoms often absent.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Recurrent bacterial UTI, chlamydia/gonorrhoea, interstitial cystitis, urothelial carcinoma, schistosomiasis, chronic prostatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Three early-morning urine samples: AFB smear, culture, Xpert.${r(2)}</li><li>Urinalysis (sterile pyuria, haematuria), creatinine, HIV test, CXR.</li><li>Ultrasound/CT urography (calyceal irregularity, strictures, calcification, small bladder).</li><li>Women: endometrial biopsy (histology, Xpert, culture), HSG/laparoscopy.</li></ul>
` },

{ id: "staging", title: "GU TB tool", html: `
<p>Tick features: the tool estimates suspicion and next steps.</p>
<div class="calc" data-calc="gutbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Standard 6-month ATT (2HRZE/4HR) with pyridoxine.</li><li>Ureteric stricture: early DJ stent/nephrostomy; re-image during treatment (strictures may worsen with healing).</li><li>Surgery: nephrectomy for non-functioning painful kidney, reconstruction, augmentation cystoplasty for contracted bladder.</li><li>Infertility: counselling; IVF for tubal damage after treatment.</li><li>Dose-adjust in renal impairment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("pyridoxine")}; ${dr("prednisolone")} (selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: ethambutol/pyrazinamide dose interval adjustment.</li><li>HIV: ART timing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Recurrent dysuria, sterile pyuria, haematuria", "3 EMU Xpert/culture, CT urography"],["Hydronephrosis at 2 months of ATT", "Stent/nephrostomy; continue ATT"],["Infertile woman, tubal blockage, endemic area", "Endometrial biopsy for TB"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ureteric stricture, hydronephrosis, renal loss, contracted bladder, infertility, sinus formation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urine culture at end of treatment; imaging at 3 months and at completion for strictures.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sterile pyuria / chronic epididymitis", [F.s("3 EMU AFB/Xpert, CT urography"), F.a, F.d("GU TB?"), F.b([["Yes", F.e("6-month ATT + stent/surgery if obstruction")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics for sterile pyuria", "Delay", "Think TB"],["No imaging during ATT", "Silent stricture", "Re-image"],["Fluoroquinolone trials", "Masks TB, resistance", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic urine finding?", "Sterile pyuria.")}
${qa("Intern/MO", "Urine sampling?", "Three early-morning urine samples.")}
${qa("Specialist", "Complication during treatment?", "Ureteric stricture from fibrosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Muneer A, et al. Urogenital tuberculosis (Nat Rev Urol 2019) (via search summary). <a href="https://www.nature.com/articles/s41585-019-0228-9.pdf" target="_blank" rel="noopener">Nature</a></li>
<li id="ref-2">Urogenital tuberculosis: narrative review and recommendations (PMC11884631) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11884631/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Genitourinary TB review (PMC8614939) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8614939" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Suspicion features, Xpert accuracy, complications", "<span class='warn'>Search summary</span>", "Reviews"],["Sampling, stenting, surgery", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gutbcalc"]], "qc")}
` }
]
});
