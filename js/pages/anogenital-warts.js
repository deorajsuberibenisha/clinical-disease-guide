/* Anogenital warts (condylomata acuminata) — NEW (batch N-204, 22 Dec 2026). Related: sti-adult, genital-herpes, cervical-cancer-adult, anal-cancer, hiv-adult, syphilis, immunisation-schedule, child-abuse, vulval-cancer, viral-skin. Sources (search summaries): Patel H, et al. BASHH 2024 UK national guideline for anogenital warts (bashh.org resources 96 and PDF): ~90% caused by HPV 6/11; podophyllotoxin 0.15% cream for external perianal warts off-licence (1B); imiquimod — switch if &lt; 50% reduction in volume at 8 weeks (2B). BASHH 2015: cryotherapy weekly for 4 weeks; podophyllotoxin and 5-FU teratogenic, imiquimod not approved in pregnancy, cryotherapy/excision/ablation safer in pregnancy. CDC STI treatment guidelines (podofilox 0.5%, imiquimod 3.75%/5%); Canadian guide (avoid imiquimod in pregnancy); NHS Borders and Dumfries &amp; Galloway (avoid inadvertent exposure of pregnant partners); IUSTI-Europe 2019/2020 (UCL discovery); 2012 European guideline. Spontaneous clearance, recurrence ~30%, biopsy indications, HPV vaccine impact (Australia), children/abuse recalled, marked. Calculator: wartscalc. */
registerPage({
id: "anogenital-warts",
title: "Anogenital warts (condylomata acuminata)",
subtitle: "Anogenital warts are benign epithelial growths caused by HPV, about 90% by low-risk types 6 and 11 (BASHH 2024). They are the commonest viral STI presentation and are diagnosed clinically. Biopsy if lesions are atypical, pigmented, ulcerated, indurated or not responding, especially in immunosuppressed or older patients (to exclude intraepithelial neoplasia or cancer). Offer a full STI screen. Treatment is cosmetic and symptomatic: about a third clear spontaneously, and recurrence is common (about 30%) whatever the treatment. Choices are patient-applied podophyllotoxin (soft, non-keratinised warts; teratogenic) or imiquimod (switch if < 50% reduction by 8 weeks), or clinician-applied cryotherapy, excision, electrocautery or laser (keratinised warts; safe in pregnancy). Avoid podophyllotoxin and imiquimod in pregnancy. HPV vaccination (quadrivalent or 9-valent covering types 6/11) before sexual debut has caused dramatic falls in warts. Condoms reduce but do not eliminate transmission. In children, consider non-sexual transmission but assess for abuse.",
age: "Adolescents and adults", specs: ["derm","id"],
keywords: ["anogenital warts","genital warts","condylomata acuminata","HPV 6 11","podophyllotoxin","imiquimod","cryotherapy warts","HPV vaccine","perianal warts","warts in pregnancy","Buschke-Lowenstein","sexually transmitted infection warts"],
related: ["sti-adult","genital-herpes","cervical-cancer-adult","anal-cancer","hiv-adult","immunisation-schedule","child-abuse","vulval-cancer","viral-skin"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">~90% due to HPV 6/11;${r(1)} podophyllotoxin or imiquimod (switch if &lt; 50% response at 8 weeks);${r(1)} in pregnancy avoid podophyllotoxin/imiquimod — use cryotherapy or ablation.${r(2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>HPV 6/11.</p></div>
<div><h4>Diagnose</h4><p>Clinical.</p></div>
<div><h4>Soft</h4><p>Podophyllotoxin.</p></div>
<div><h4>Keratinised</h4><p>Cryotherapy.</p></div>
<div><h4>Pregnancy</h4><p>Cryo/ablation.</p></div>
<div><h4>Prevent</h4><p>HPV vaccine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's HPV vaccination programme (girls since 2010, boys since 2021) should reduce warts and cervical cancer ${LB.loc()}. Cryotherapy is available at dermatology and sexual health clinics in referral hospitals; podophyllin preparations may be the only topical option ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Warts fell sharply in countries with high HPV vaccine coverage ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HPV infects basal keratinocytes through microabrasions; latent infection explains recurrence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Imiquimod in pregnancy; podophyllotoxin concentration.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless papules (soft or keratinised), itch, bleeding; perianal, penile, vulval, cervical, urethral meatus.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Molluscum, pearly penile papules, vestibular papillomatosis, condylomata lata (secondary syphilis), seborrhoeic keratosis, VIN/PIN, skin tags.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; biopsy if atypical or refractory.</li><li>STI screen including HIV and syphilis.</li></ul>
` },

{ id: "staging", title: "Warts tool", html: `
<p>Tick features: the tool suggests treatment.</p>
<div class="calc" data-calc="wartscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Soft, non-keratinised: podophyllotoxin (cycles) or imiquimod.${r(1)}</li><li>Keratinised: cryotherapy weekly, excision, electrocautery.${r(2)}</li><li>Switch if &lt; 50% reduction at 8 weeks (imiquimod) or after 4 sessions.${r(1)}</li><li>Pregnancy: cryotherapy/excision; warts may grow then regress.${r(2)}</li><li>Offer HPV vaccination if eligible.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Podophyllotoxin, imiquimod, trichloroacetic acid (plain text); ${dr("lignocaine_gel")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: larger, refractory warts; biopsy low threshold.</li><li>Children: assess for abuse; vertical/autoinoculation possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pregnant with warts", "Cryotherapy; no podophyllotoxin"],["Pigmented, indurated lesion", "Biopsy"],["Large mass (Buschke-Löwenstein)", "Surgical excision, biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, psychological distress, giant condyloma, rare juvenile respiratory papillomatosis in infants.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at end of treatment course.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anogenital warts", [F.s("STI screen; typical?"), F.a, F.d("Keratinised?"), F.b([["No", F.e("Podophyllotoxin / imiquimod")], ["Yes", F.e("Cryotherapy / excision")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Podophyllotoxin in pregnancy", "Teratogenic", "Check pregnancy"],["Treating syphilis lesions as warts", "Missed syphilis", "Serology"],["No biopsy in atypical lesion", "Missed cancer", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main HPV types?", "6 and 11.")}
${qa("Intern/MO", "Pregnancy-safe treatment?", "Cryotherapy.")}
${qa("Specialist", "When to switch imiquimod?", "&lt; 50% reduction at 8 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BASHH. Anogenital warts 2024 (via search summary). <a href="https://www.bashh.org/_userfiles/pages/files/resources/agw_2024.pdf" target="_blank" rel="noopener">BASHH</a></li>
<li id="ref-2">BASHH. Anogenital warts 2015 (via search summary). <a href="https://www.bashh.org/resources/36/anogenital_warts_2015" target="_blank" rel="noopener">BASHH</a></li>
<li id="ref-3">CDC STI treatment guidelines: anogenital warts (via search summary). <a href="https://www.cdc.gov/std/treatment-guidelines/anogenital-warts.htm" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-4">Canadian guide: anogenital warts treatment (via search summary). <a href="https://www.canada.ca/en/public-health/services/infectious-diseases/sexual-health-sexually-transmitted-infections/canadian-guidelines/anogenital-warts/treatment-follow-up.html" target="_blank" rel="noopener">PHAC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HPV 6/11, podophyllotoxin, imiquimod rule, pregnancy", "<span class='warn'>Search summary</span>", "BASHH/CDC/PHAC"],["Recurrence, vaccine impact", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "wartscalc"]], "qc")}
` }
]
});
