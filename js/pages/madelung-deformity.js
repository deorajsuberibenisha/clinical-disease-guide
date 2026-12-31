/* Madelung deformity — NEW (batch N-414, 22 Dec 2026). Related: short-stature, puberty-disorders, wrist-fractures, hand-pain-approach, congenital-hand-differences, fractures-child, tall-stature, achondroplasia, premature-ovarian-insufficiency, hand-injuries. Sources (search summaries): PubMed 26341718 (Madelung deformity review — female, adolescence); PMC10408536 (2023 — bilateral, LWD); PMC4125598 (SHOX 50–90% in LWD, physeal fusion); Thieme J Wrist Surg (Vickers ligament, dome osteotomy); Springer chapters; AJTR 2023 (surgical options); PubMed 25191158; Wikipedia (flagged unreliable). Causes (Turner, trauma, dysplasia), clinical signs, X-ray features, MRI, observation, height/karyotype, growth hormone recalled, marked. Calculator: madcalc. */
registerPage({
id: "madelung-deformity",
title: "Madelung deformity",
subtitle: "Reviews (via search summary): premature fusion of volar-ulnar distal radial physis; SHOX deficiency most characteristic association (Leri–Weill dyschondrosteosis; SHOX abnormalities in 50–90% of LWD); predominantly females, apparent in adolescence, mostly bilateral; Vickers ligament tethers volar-ulnar radial physis (some consider it secondary) and distinguishes true Madelung from Madelung-like deformities; young child with growth remaining and progression — Vickers ligament release and radial physiolysis ± ulnar epiphysiodesis; severe/mature — soft-tissue release, distal radius (dome) osteotomy often combined with Vickers release/physiolysis, ulnar shortening, distal ulnar resection, DRUJ fusion. Recalled: idiopathic, genetic (LWD — mesomelic short stature, SHOX on X/Y pseudoautosomal), Turner syndrome (SHOX haploinsufficiency), post-traumatic/infective physeal arrest, skeletal dysplasias (Madelung-like); signs — prominent ulnar head dorsally (\"bayonet\"), volar translation of hand, reduced forearm rotation and wrist extension, wrist pain with activity; X-ray — increased radial inclination and volar tilt, triangular carpus with lunate wedged (\"V\" carpus), dorsally subluxed ulna, short radius, positive ulnar variance; MRI shows Vickers ligament; many asymptomatic need only observation; check height, karyotype (girls), SHOX testing; growth hormone in SHOX deficiency/Turner.",
age: "Adolescent girls (8–14 years at presentation)", specs: ["ortho","paeds","endo"],
keywords: ["madelung deformity","madelungs deformity","leri weill dyschondrosteosis","shox deficiency wrist","vickers ligament","bayonet wrist","prominent ulna adolescent girl","wrist deformity short stature","reverse madelung"],
related: ["short-stature","puberty-disorders","wrist-fractures","hand-pain-approach","congenital-hand-differences","fractures-child","tall-stature","achondroplasia","premature-ovarian-insufficiency","hand-injuries"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adolescent girl with a prominent wrist "bump" (ulnar head), a bayonet-shaped wrist, reduced forearm rotation and activity-related wrist pain — often both sides, and sometimes with short forearms and short stature — has Madelung deformity from early closure of part of the radial growth plate; X-ray shows a V-shaped carpus; check height, consider SHOX deficiency (Leri–Weill) or Turner syndrome, observe painless cases, and refer progressive or painful ones for Vickers ligament release/physiolysis or osteotomy.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Teen girls.</p></div>
<div><h4>Sign</h4><p>Prominent ulna.</p></div>
<div><h4>X-ray</h4><p>V carpus.</p></div>
<div><h4>Gene</h4><p>SHOX.</p></div>
<div><h4>Check</h4><p>Height, karyotype.</p></div>
<div><h4>Surgery</h4><p>If pain/progressive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a girl with bilateral wrist deformity and short stature should have growth assessment and karyotype for Turner syndrome via paediatrics at JDWNRH; wrist surgery and SHOX testing may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; under 2% of hand differences (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Growth arrest at the volar-ulnar radial physis (tethered by the Vickers ligament) while the rest grows, causing radial bowing and inclination, and ulnar dorsal subluxation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of Vickers ligament (cause vs effect) and best operation vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Visible deformity, prominent ulnar head.</li><li>Wrist pain, reduced supination and extension.</li><li>Short stature, mesomelia (LWD), Turner features.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Post-traumatic physeal arrest", "Prior fracture, unilateral"],["Multiple hereditary exostoses", "Osteochondromas"],["Turner syndrome", "Short stature, karyotype 45X"],["Ollier disease", "Enchondromas"],["Reverse Madelung", "Dorsal radial physeal arrest"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bilateral wrist/forearm X-rays.</li><li>MRI for Vickers ligament (surgical planning).</li><li>Height, sitting height, karyotype (girls), SHOX testing.</li></ul>
` },

{ id: "staging", title: "Madelung tool", html: `
<p>Enter age and findings: the tool suggests evaluation and treatment.</p>
<div class="calc" data-calc="madcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic: observe, activity modification, splint for flares.${r(1,2)}</li><li>Growth remaining, progressive: Vickers ligament release + physiolysis ± ulnar epiphysiodesis.</li><li>Mature, painful: dome osteotomy ± ulnar shortening/resection.</li><li>Endocrine: growth hormone for SHOX deficiency/Turner.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia (${dr("paracetamol")}, ${dr("ibuprofen")}) for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Turner syndrome: cardiac and renal screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral deformity, short girl", "Karyotype, SHOX"],["Painless cosmetic concern", "Observe, counsel"],["Rapid progression at age 10", "Early physiolysis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic wrist pain, DRUJ arthritis, extensor tendon rupture (attrition).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 6–12 months during growth.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adolescent with wrist deformity", [F.s("X-rays, height, karyotype"), F.a, F.d("Painful/progressive?"), F.b([["Yes", F.e("Physiolysis or osteotomy")], ["No", F.e("Observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring stature", "Missed Turner/SHOX", "Measure height"],["Operating on painless wrists", "Unneeded surgery", "Observe"],["Late referral", "Lost growth for physiolysis", "Refer early if progressive"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene associated?", "SHOX.")}
${qa("Intern/MO", "Ligament involved?", "Vickers ligament.")}
${qa("Specialist", "Syndrome with mesomelic short stature?", "Leri–Weill dyschondrosteosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Madelung deformity review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26341718/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Madelung deformity and SHOX (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4125598" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SHOX/LWD, Vickers ligament, surgical options", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, X-ray, Turner, growth hormone", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "madcalc"]], "qc")}
` }
]
});
