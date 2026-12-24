/* Chondrodermatitis nodularis helicis — NEW (batch N-340, 22 Dec 2026). Related: pinna-perichondritis, skin-cancer, actinic-keratosis, gout-adult, ear-pain-approach, auricular-haematoma, benign-skin-growths, lumps-lipoma-cyst, venous-lake, digital-myxoid-cyst. Sources (search summaries): StatPearls NBK482507 (pressure offloading first line; surgery last resort; steroids ineffective without offloading; prosthesis 13/15 healed at 1 month); 2016 review (PMC4748103 — options incl. surgery, laser, curettage, steroids, pressure relief; early surgery due to non-surgical recurrence; CO2/PDT similar recurrence); review (PubMed 27723195 — wedge/cartilage excision ~10% recurrence; wedge after conservative failure); PMC5969795 (simple technique, lower recurrence); Aberdeen teaching (differential BCC, AK, SCC, tophi, keratoacanthoma). Sun/cold/phone, clinical features recalled, marked. Calculator: cnhcalc. */
registerPage({
id: "chondrodermatitis-nodularis-helicis",
title: "Chondrodermatitis nodularis helicis",
subtitle: "A painful inflamed nodule on the helix or antihelix caused by pressure, usually in older men who sleep on that side (via search summary). Via search summary: First-line treatment is pressure offloading (special pillow or prosthesis), healing up to 87% within a month; Steroids are ineffective without offloading; High recurrence after non-surgical care; surgery (wedge or cartilage excision) has about 10% recurrence; Differentials: BCC, SCC, actinic keratosis, gouty tophi, keratoacanthoma; biopsy if atypical or persistent; Recalled: Associated with sun damage, cold and headsets/phones; Central crust or scale; exquisitely tender at night;",
age: "Middle-aged and older adults (men > women)", specs: ["derm","ent"],
keywords: ["chondrodermatitis nodularis helicis","painful ear nodule","helix nodule sleep pain","pressure ear lesion","CNH ear","ear pillow offloading","wedge excision ear","basal cell carcinoma ear differential","squamous cell carcinoma ear","gouty tophus ear","actinic keratosis ear","night ear pain"],
related: ["pinna-perichondritis","skin-cancer","actinic-keratosis","gout-adult","ear-pain-approach","auricular-haematoma","benign-skin-growths","lumps-lipoma-cyst","venous-lake","digital-myxoid-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small, very tender, crusted nodule on the rim of the ear that stops an older person sleeping on that side is chondrodermatitis nodularis helicis: offload pressure (ear-hole pillow or foam ring) for several weeks, biopsy anything atypical or not settling (basal or squamous cell carcinoma look similar), and refer for excision if it persists.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Tender crusted nodule.</p></div>
<div><h4>Site</h4><p>Helix rim.</p></div>
<div><h4>Clue</h4><p>Pain sleeping.</p></div>
<div><h4>First</h4><p>Offload pressure.</p></div>
<div><h4>Exclude</h4><p>BCC/SCC.</p></div>
<div><h4>Then</h4><p>Excision.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, high-altitude sun exposure and cold increase both CNH and ear skin cancers — biopsy persistent ear lesions ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in older men (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pressure ischaemia of thin skin over cartilage → necrosis and inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Early surgery vs conservative.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>2–10 mm nodule with central crust, very tender.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>BCC, SCC, AK, keratoacanthoma, gouty tophus, chilblain.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; biopsy if atypical.</li></ul>
` },

{ id: "staging", title: "CNH tool", html: `
<p>Enter details: the tool suggests next step.</p>
<div class="calc" data-calc="cnhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Offload; biopsy if doubt; excision.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical/intralesional steroid only with offloading; analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Phone/headset users: change habits.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rapid growth, ulcer", "Biopsy for SCC/KA"],["Chalky white material", "Gouty tophus"],["Recurs after 3 months offloading", "Wedge excision"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrence, scarring.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–8 weeks after offloading.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful helix nodule", [F.s("Typical CNH?"), F.a, F.d("Atypical?"), F.b([["No", F.e("Offload 6–8 weeks")], ["Yes", F.e("Biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroid cream alone", "Fails", "Offload"],["No biopsy of atypical", "Missed cancer", "Biopsy"],["Cryotherapy blindly", "Missed SCC", "Diagnose first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cause?", "Pressure.")}
${qa("Intern/MO", "First-line?", "Pressure-relief pillow.")}
${qa("Specialist", "Surgical recurrence?", "~10%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls CNH (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK482507" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">CNH review 2016 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4748103/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CNH management review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27723195" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, recurrence", "<span class='warn'>Search summary</span>", "Reviews"],["Risk factors", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cnhcalc"]], "qc")}
` }
]
});
