/* Suprascapular neuropathy (suprascapular nerve entrapment) — NEW (batch N-421, 22 Dec 2026). Related: rotator-cuff-disorders, shoulder-adult, brachial-plexopathy, quadrilateral-space-syndrome, sciatica-radiculopathy, neckpain-adult, shoulder-dislocation, hemiplegic-shoulder-pain, sports-concussion, lumps-lipoma-cyst. Sources (search summaries): PMC5366386, PMC7465639, PMC3501891 (volleyball 20–45%, ganglion cyst, one-way valve, MRI); Radiopaedia rID-83110; PMC8567757, PMC10426469 (≤ 3 months conservative with atrophy/lesion, US aspiration); Suprascapular neuropathy review (PubMed 19880677 — surgical outcomes); PMC11411363, PMC8515636; spinoglenoid ganglion case report (PMC10280040). Anatomy, notch vs spinoglenoid patterns, causes, EMG, differential, conservative programme, nerve block recalled, marked. Calculator: suprascalc. */
registerPage({
id: "suprascapular-neuropathy",
title: "Suprascapular neuropathy (suprascapular nerve entrapment)",
subtitle: "Reviews (via search summary): infraspinatus impairment/atrophy in 20–45% of volleyball athletes, about a third asymptomatic; compression at the spinoglenoid notch most often from a paralabral ganglion cyst associated with labral/capsular tears (one-way valve); MRI main diagnostic tool — cyst T2/STIR hyperintense, muscle oedema (acute) or atrophy/fatty infiltration (chronic); ultrasound for diagnosis and guided aspiration; treating cause (cyst) relieves pressure; non-operative care limited to ~3 months if space-occupying lesion or visible atrophy; ultrasound-guided aspiration plus physiotherapy popular; surgery for refractory cases, space-occupying lesions, severe atrophy; open and arthroscopic decompression give reliable pain relief, strength/bulk recovery less predictable; sparse evidence. Recalled: suprascapular nerve (C5–C6, upper trunk) passes suprascapular notch under transverse scapular ligament (supplies supraspinatus and infraspinatus) then spinoglenoid notch (infraspinatus only); notch compression — both muscles weak (abduction initiation and external rotation), deep posterolateral shoulder pain; spinoglenoid — painless isolated infraspinatus wasting and ER weakness; causes — overhead sports (volleyball, baseball, tennis), traction, massive rotator cuff tears (retraction), fractures, iatrogenic, brachial neuritis (Parsonage–Turner); EMG/NCS confirms denervation; differential — rotator cuff tear (ultrasound/MRI), C5–6 radiculopathy (neck pain, biceps reflex, sensory), Parsonage–Turner (acute severe pain then weakness), quadrilateral space syndrome; conservative — activity modification, scapular stabilisation/rotator cuff strengthening, NSAIDs; suprascapular nerve block for pain.",
age: "Adolescents and adults (overhead athletes)", specs: ["ortho","neuro","rehab"],
keywords: ["suprascapular neuropathy","suprascapular nerve entrapment","infraspinatus wasting","spinoglenoid notch cyst","paralabral cyst shoulder","volleyball shoulder weakness","external rotation weakness shoulder","suprascapular notch"],
related: ["rotator-cuff-disorders","shoulder-adult","brachial-plexopathy","quadrilateral-space-syndrome","sciatica-radiculopathy","neckpain-adult","shoulder-dislocation","hemiplegic-shoulder-pain","sports-concussion","lumps-lipoma-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Wasting below the spine of the scapula with weak external rotation — often painless in volleyball or other overhead athletes — suggests suprascapular nerve entrapment; examine for supraspinatus involvement (compression at the suprascapular notch) versus isolated infraspinatus (spinoglenoid notch, usually a paralabral ganglion cyst), get MRI and EMG, try ≤ 3 months of rehabilitation (aspirate a cyst under ultrasound) and refer for decompression/cyst excision if a lesion persists, wasting is marked, or there is no improvement — pain improves reliably, strength less so.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Infraspinatus wasting.</p></div>
<div><h4>Weak</h4><p>Ext rotation.</p></div>
<div><h4>Cause</h4><p>Ganglion cyst.</p></div>
<div><h4>Test</h4><p>MRI, EMG.</p></div>
<div><h4>Rehab</h4><p>≤ 3 months.</p></div>
<div><h4>Surgery</h4><p>Decompression.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, archers and volleyball players with shoulder wasting should be examined for infraspinatus atrophy; ultrasound at district/JDWNRH can detect a cyst; MRI/EMG and decompression at JDWNRH or referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon cause of shoulder pain (1–2%) but frequent in overhead athletes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The nerve is tethered at two notches; traction from repetitive overhead motion or compression by a ganglion/ligament causes neuropraxia and denervation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration of conservative care; arthroscopic vs open decompression.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Deep posterolateral shoulder ache (notch) or painless weakness (spinoglenoid).</li><li>Wasting of infraspinatus ± supraspinatus fossa.</li><li>Weak external rotation; ± abduction weakness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Rotator cuff tear", "Tendon tear on US/MRI, painful arc"],["C5–6 radiculopathy", "Neck pain, dermatomal sensory loss, reflex"],["Parsonage–Turner syndrome", "Acute severe pain, then patchy weakness"],["Quadrilateral space syndrome", "Deltoid/teres minor, axillary nerve"],["Long thoracic nerve palsy", "Scapular winging"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI shoulder (cyst, labral tear, muscle signal).</li><li>Ultrasound; EMG/NCS.</li><li>Cervical spine MRI if radicular features.</li></ul>
` },

{ id: "staging", title: "Suprascapular tool", html: `
<p>Enter months of symptoms and findings: the tool suggests management.</p>
<div class="calc" data-calc="suprascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activity modification, scapular and cuff rehab, ${dr("ibuprofen")}.${r(1,2)}</li><li>Cyst: ultrasound-guided aspiration ± labral repair.</li><li>Failed ≤ 3 months or marked atrophy: arthroscopic/open decompression, ligament release.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short NSAID courses; nerve block for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elite athletes: asymptomatic atrophy often compatible with play.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painless atrophy in athlete", "MRI for cyst; may monitor"],["Cyst recurs after aspiration", "Arthroscopic excision + labral repair"],["Massive cuff tear with nerve palsy", "Cuff repair ± release"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent weakness, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess strength and EMG at 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infraspinatus wasting", [F.s("MRI, EMG"), F.a, F.d("Space-occupying cyst?"), F.b([["Yes", F.e("Aspirate/excise ± labral repair")], ["No", F.e("Rehab ≤ 3 months, then decompress")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it cuff tendinopathy", "Missed denervation", "Inspect scapular fossae"],["Prolonged rehab with cyst", "Irreversible atrophy", "Treat lesion early"],["No neck exam", "Radiculopathy missed", "Cervical exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Muscles supplied?", "Supraspinatus and infraspinatus.")}
${qa("Intern/MO", "Commonest compressive lesion?", "Paralabral ganglion cyst at spinoglenoid notch.")}
${qa("Specialist", "Isolated infraspinatus wasting localises to?", "Spinoglenoid notch.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Suprascapular neuropathy review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19880677/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Suprascapular nerve entrapment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5366386" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Volleyball prevalence, cyst, MRI, treatment timing", "<span class='warn'>Search summary</span>", "Reviews"],["Anatomy, causes, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "suprascalc"]], "qc")}
` }
]
});
