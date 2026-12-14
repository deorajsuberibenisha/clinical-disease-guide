/* Vulvovaginitis in prepubertal girls — NEW (batch N-104, 14 Dec 2026).
   Related: worms-child, child-abuse, lichen-sclerosus, seb-napkin-dermatitis, uti-child?, tonsillopharyngitis, ge-child, adolescent-health.
   Sources read: Bhutan STG 2024 — no paediatric vulvovaginitis section (searched). Merck Manual Professional, Vaginitis in children
   (causes: local irritation/allergy from bubble baths, soaps, diapers, toilet paper, detergents; foreign body — blood-tinged
   discharge, examination under anaesthesia/vaginoscopy; pinworm; GI/respiratory flora — group A strep, Shigella with purulent discharge;
   culture results warranting treatment; STI testing if sexual abuse suspected; neonatal oestrogen withdrawal bleeding; physiological
   discharge before menarche; management: hygiene education, remove irritants/foreign body, antimicrobials for specific infections).
   Marked: sitz baths, barrier creams, albendazole dosing, candida rarity, lichen sclerosus treatment, Bhutan context (expert/local).
   No image used. */
registerPage({
id: "vulvovaginitis-child",
title: "Vulvovaginitis in young girls",
subtitle: "Itching, soreness, redness or discharge of the vulva in girls before puberty. It is common because the skin is thin and unoestrogenised and close to the anus. Most cases are due to irritation and hygiene and settle with simple measures; threadworms, streptococcal infection, foreign bodies, lichen sclerosus and sexual abuse must not be missed.",
age: "Girls 2–10 years", specs: ["paeds", "obg"],
keywords: ["vulvovaginitis child", "vaginal discharge in a girl", "vulval itching child", "prepubertal vaginitis", "non-specific vulvovaginitis", "pinworm vulvitis", "threadworm", "group A strep vaginitis", "vaginal foreign body", "lichen sclerosus child", "physiological leucorrhoea"],
related: ["worms-child", "child-abuse", "lichen-sclerosus", "seb-napkin-dermatitis", "tonsillopharyngitis", "ge-child", "adolescent-health"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most vulvovaginitis in young girls is <b>non-specific</b>, from irritants (soaps, bubble baths), poor hygiene or wiping back to front — treat with plain-water washing and hygiene advice (Merck).${r(1)} Night itching → threadworms; purulent discharge after a sore throat → group A strep; <b>bloody, smelly discharge → foreign body</b>; STI → consider sexual abuse (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Irritation, hygiene.</p></div>
<div><h4>Itch at night</h4><p>Pinworm.</p></div>
<div><h4>Pus</h4><p>Strep, Shigella.</p></div>
<div><h4>Blood + smell</h4><p>Foreign body.</p></div>
<div><h4>White skin</h4><p>Lichen sclerosus.</p></div>
<div><h4>STI</h4><p>Child protection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers paediatric vulvovaginitis ${r(2)}. ${dr("albendazole")} for threadworm and ${dr("amoxicillin")} are on the NEML ${r(2)}. Cold winters mean less frequent bathing and layered synthetic clothes — practical hygiene advice helps ${LB.loc()}. Suspected sexual abuse should be handled with the One-Stop Crisis Centre and police Women and Child Protection Unit (see child-abuse) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Clue (Merck)"], [
["Non-specific (irritants, hygiene)", "Redness, soreness, mild discharge; soaps, bubble baths, tight clothing"],
["Pinworm (Enterobius)", "Night itching, perianal itch"],
["Group A strep, Shigella, other bacteria", "Purulent discharge; recent sore throat or diarrhoea"],
["Foreign body (toilet paper)", "Persistent bloody, foul discharge"],
["Lichen sclerosus", "White, thin, crinkly skin around vulva and anus " + LB.exp()],
["Sexual abuse / STI", "Gonorrhoea, chlamydia, trichomonas, genital warts"],
["Physiological", "Newborn oestrogen effect; clear discharge before menarche"]])}
` },

{ id: "patho", title: "Why girls are prone", html: `
${F.chart("Prepubertal vulva (Merck; expert)", [F.e("No oestrogen: thin mucosa, neutral pH, no protective lactobacilli"), F.a, F.e("Close to anus; small labia"), F.a, F.e("Irritants and faecal bacteria cause inflammation easily")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Common practice", "Merck / expert", "This guide"], [
["Antifungal cream", "Often given", "Candida uncommon in toilet-trained girls", "Avoid unless risk factors " + LB.exp()],
["Routine swabs", "Often", "Culture when discharge persistent/purulent", "Swab if purulent or persistent"],
["Internal exam", "—", "Under anaesthesia if foreign body/severe", "Never forced in clinic"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Itching, soreness, burning on passing urine, redness, discharge, staining of underwear.</li>
<li>Ask: hygiene habits, soaps, bubble baths, clothing, recent infections, worms in family, behaviour change, who cares for the child.</li>
<li>Examine in frog-leg or knee-chest position with the parent present: skin colour and texture, discharge, perianal area, injuries (Merck) ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Urinary tract infection", "Fever, frequency — urine culture"],
["Napkin dermatitis/candida", "Infant in nappies (see seb-napkin-dermatitis)"],
["Urethral prolapse", "Red doughnut-shaped mass, bleeding " + LB.exp()],
["Labial adhesions", "Fused labia; usually harmless " + LB.exp()],
["Precocious puberty", "Breast development before 8 years"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Sticky-tape test", "Night itching (pinworm)"],
["Vaginal swab culture (from introitus)", "Purulent or persistent discharge (Merck)"],
["STI NAAT/culture", "Any concern of sexual abuse (Merck)"],
["Urine test", "Dysuria"],
["Examination under anaesthesia/vaginoscopy", "Suspected foreign body, persistent bleeding (Merck)"]])}
` },

{ id: "staging", title: "Vulvovaginitis tool", html: `
<p>Enter age and discharge type and tick findings: the tool suggests the likely cause and management (Merck).</p>
<div class="calc" data-calc="vvchild"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Non-specific (Merck)</h4>
<ul><li>Wash with plain warm water; no soap, bubble bath or antiseptics; wipe front to back; cotton underwear, loose clothing; sitz baths; barrier cream (zinc/petroleum) ${LB.exp()}; pee with knees apart ${LB.exp()}.</li></ul>
<h4>Specific</h4>
<ul>
<li>Pinworm: ${dr("albendazole")} 400 mg single dose for the child and family, repeat in 2 weeks; hand hygiene, short nails ${LB.exp("dosing")}.</li>
<li>Group A strep: ${dr("amoxicillin")} 10 days ${LB.exp()}; Shigella per sensitivity.</li>
<li>Foreign body: warm saline irrigation or removal under anaesthesia (Merck).</li>
<li>Lichen sclerosus: potent topical steroid; refer (see lichen-sclerosus).</li>
<li>STI: treat and refer for child protection (see child-abuse).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Use"], [
[dr("albendazole"), "400 mg once, repeat in 2 weeks (≥ 2 y; 200 mg 1–2 y)", "Pinworm " + LB.exp()],
[dr("amoxicillin"), "25 mg/kg twice daily × 10 days", "Group A strep " + LB.exp()],
["Zinc oxide / petroleum jelly", "Barrier after washing", "Non-specific " + LB.exp()],
[dr("clotrimazole"), "Cream twice daily", "Only if candida likely"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns", "White discharge or small bleed from maternal oestrogen is normal (Merck)"],
["Girls approaching puberty", "Clear/white physiological discharge (Merck)"],
["Children with disability", "Higher abuse risk; hygiene needs"],
["Diabetic girls", "Candida possible"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["5-year-old, sore red vulva, uses bubble baths", "Hygiene advice, barrier cream; review 2 weeks"],
["Bloody smelly discharge for a month", "Foreign body — refer for vaginoscopy"],
["Gonorrhoea on swab in a 6-year-old", "Sexual abuse — child protection, police"],
["White shiny skin with itching", "Lichen sclerosus — steroid, refer"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Recurrence", LB.exp()],
["Labial adhesions", LB.exp()],
["Missed abuse or foreign body", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review in 2–4 weeks; persistent symptoms → swab, consider foreign body or lichen sclerosus ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Girl with vulval symptoms", [F.s("History, gentle external exam"), F.a, F.d("Red flags (STI, injury, bloody discharge)?"), F.a, F.b([["Yes", F.e("Abuse assessment / foreign body referral")], ["No", F.e("Hygiene measures; treat pinworm/strep if present")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antifungal for every itch", "Wrong treatment", "Think irritants, pinworm"],
["Forcing an internal exam", "Trauma", "External exam; EUA if needed"],
["Missing abuse", "Ongoing harm", "Ask, look, test when indicated"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common cause of vulvovaginitis in young girls?", "Non-specific irritation/poor hygiene (Merck).")}
${qa("Intern/MO", "Persistent blood-stained discharge suggests?", "Vaginal foreign body (Merck).")}
${qa("Specialist", "When should STI testing be done in a child?", "When sexual abuse is suspected (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Vaginitis in children. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/vaginitis-cervicitis-and-pelvic-inflammatory-disease/vaginitis-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No section; drugs listed"],
["Merck vaginitis in children", "<span class='pass'>Read directly</span>", "Causes, tests, management"],
["Doses, barrier creams, lichen sclerosus, Bhutan context", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "vvchild"]], "qc")}` }
]
});
