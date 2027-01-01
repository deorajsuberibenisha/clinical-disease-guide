/* Recurrent corneal erosion — NEW (batch N-460, 22 Dec 2026). Related: corneal-abrasion, keratitis, dry-eye, corneal-transplant-care, posner-schlossman-syndrome, uveitis, cataract, glaucoma, septic-abortion, insulin-autoimmune-syndrome. Sources (search summaries): PMC6376883 and AAO EyeNet review (medical therapy before surgery; night-time ointment, moisture chamber goggles, punctal plugs and eyelid surgery; soft bandage lenses helpful in multiple recurrent erosions, continued 8 to 26 weeks to allow basement membrane repair; temporary collagen plugs dissolving over days with permanent silicone occlusion for chronic erosion); EyeWiki Recurrent Corneal Erosion; Cochrane review (poorly reported studies, only one at low risk of bias, need for well-designed masked randomised trials). Material on hypertonic saline, debridement and phototherapeutic keratectomy was not returned. The diagnostic timing of pain on waking and its mechanism, the remote sharp injury and the basement membrane dystrophy alternative with examination of the fellow eye, the normal cornea between attacks and the case against patching, the months of night-time ointment as the true preventive and the commonest reason for recurrence, doxycycline with steroid, and the stepped surgical options with the visual-axis caveat recalled, marked. Calculator: rcecalc. */
registerPage({
id: "recurrent-corneal-erosion",
title: "Recurrent corneal erosion",
subtitle: "Reviews and a systematic review (via search summary): medical therapy comes first and surgery is reserved for cases that do not respond, one review stating that medical treatment options should be explored before resorting to more invasive surgical alternatives; lubrication measures listed include night-time ophthalmic ointment, moisture chamber goggles, punctal plugs and eyelid surgery; soft contact lenses can be helpful in some cases of multiple recurrent erosions, and bandage lens treatment must be continued for up to 8 to 26 weeks to facilitate repair of the corneal epithelial basement membrane; temporary collagen punctal plugs dissolve over several days and for chronic erosion permanent occlusion with silicone plugs is recommended; a Cochrane review found that the studies were poorly reported, judging only one study at low risk of bias on all domains, and concluded that well-designed, masked, randomised controlled trials using standardised methods are needed; the search did not return material on hypertonic saline, debridement or phototherapeutic keratectomy, so those specifics could not be confirmed. Recalled: the detail that identifies this condition from the history alone, before any examination, is the TIMING — pain that strikes on WAKING or on first opening the eyes in the early morning, because the lid sticks to an abnormally adherent epithelium overnight and peels it off on opening, and a patient who describes sudden severe pain, watering and photophobia on waking has this diagnosis even when the cornea looks entirely normal hours later in clinic; the second historical detail that clinches it is a REMOTE SHARP INJURY, classically a fingernail, a paper edge or a plant leaf, often months or years earlier and long forgotten, so the question must be asked directly, while the alternative background is an epithelial basement membrane dystrophy, which means the fellow eye should be examined with retroillumination for the fingerprint, map and dot changes that reveal the underlying condition and predict bilateral disease; the examination point worth emphasising is that between attacks the eye is usually normal, so a normal cornea does not refute the history and the patient should not be dismissed, while during an attack there is a loose epithelial sheet with negative staining at its edges, and the temptation to patch the eye should be resisted since patching delays healing and risks infection; the treatment that actually prevents recurrence is not the drops given during an attack but the NIGHT-TIME OINTMENT continued for months after the eye has healed, which patients almost always stop as soon as they feel better and which is the commonest reason for recurrence, so the duration must be stated explicitly; oral doxycycline with a short course of topical steroid is used to suppress the matrix metalloproteinases that weaken the basement membrane; and where recurrences continue the stepped surgical options are epithelial debridement, anterior stromal puncture for localised peripheral lesions away from the visual axis, and phototherapeutic keratectomy, which is preferred for lesions in the visual axis because puncture leaves scars.",
age: "Adults", specs: ["eye"],
keywords: ["recurrent corneal erosion","pain on waking","remote fingernail or paper injury","normal cornea between attacks","night-time ointment for months","examine the fellow eye","doxycycline and steroid","phototherapeutic keratectomy"],
related: ["corneal-abrasion","keratitis","dry-eye","corneal-transplant-care","posner-schlossman-syndrome","uveitis","cataract","glaucoma","septic-abortion","insulin-autoimmune-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The diagnosis is in the TIMING: severe pain, watering and photophobia on WAKING, because the lid peels off an abnormally adherent epithelium. Ask directly about a remote fingernail or paper injury, and examine the FELLOW eye for map-dot-fingerprint change. A normal cornea in clinic does not refute the history — and the cure is night-time ointment for MONTHS after healing, not the drops given during the attack.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>On waking.</p></div>
<div><h4>Ask</h4><p>Old scratch?</p></div>
<div><h4>Look</h4><p>Other eye.</p></div>
<div><h4>Between</h4><p>Normal.</p></div>
<div><h4>Key</h4><p>Ointment, months.</p></div>
<div><h4>Never</h4><p>Patch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a patient with sudden eye pain on waking and a normal cornea by the time they are seen should not be dismissed. Ask about a fingernail, paper or plant injury months or years earlier, and examine the fellow eye. Prescribe night-time ointment and state explicitly that it must continue for MONTHS after the eye feels better — stopping early is the commonest reason for recurrence. Do not patch the eye ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Repeated breakdown of an abnormally adherent corneal epithelium ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective hemidesmosomal attachment after injury or in basement membrane dystrophy; matrix metalloproteinases weaken the basement membrane, and the lid peels the epithelium on waking.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>A Cochrane review found the trials poorly reported and called for properly designed studies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden severe pain, watering and photophobia on WAKING or first opening the eyes.</li><li>Remote sharp injury — fingernail, paper, plant leaf — often months or years earlier and forgotten.</li><li>Normal cornea between attacks; during an attack a loose epithelial sheet with negative staining at its edges; map, dot and fingerprint changes in either eye.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Acute corneal abrasion", "Recent injury, single episode"],["Microbial keratitis", "Infiltrate, discharge, contact lens wear"],["Herpes simplex keratitis", "Dendritic ulcer, reduced sensation"],["Dry eye disease", "Symptoms worse through the day, not on waking"],["Exposure keratopathy", "Incomplete lid closure, inferior staining"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit lamp with fluorescein during an attack; look for negative staining and a loose epithelial sheet.</li><li>Retroillumination of BOTH eyes for map-dot-fingerprint dystrophy, which predicts bilateral disease.</li><li>Corneal sensation and lid assessment; culture if infection is suspected.</li></ul>
` },

{ id: "staging", title: "Erosion tool", html: `
<p>Enter episode frequency and time since injury and note the findings: the tool sets the treatment step.</p>
<div class="calc" data-calc="rcecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NIGHT-TIME OINTMENT continued for months after healing — state the duration explicitly, since stopping early is the commonest reason for recurrence.${r(1,2)}</li><li>Lubricants by day, moisture chamber goggles, and punctal occlusion, temporary collagen plugs or permanent silicone plugs for chronic disease.</li><li>${dr("doxycycline")} orally with a short course of topical corticosteroid to suppress matrix metalloproteinases.</li><li>Bandage contact lens for multiple recurrences, continued 8 to 26 weeks; then epithelial debridement, anterior stromal puncture for peripheral lesions away from the visual axis, or phototherapeutic keratectomy for lesions in the visual axis, since puncture leaves scars.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Do not patch the eye: patching delays healing and risks infection. ${dr("chloramphenicol_eye")} where infection is a concern.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients with basement membrane dystrophy: expect bilateral disease and counsel accordingly.</li><li>Patients in the visual axis: prefer phototherapeutic keratectomy to stromal puncture.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal cornea in clinic", "The history makes the diagnosis"],["Recurrence after stopping ointment", "Restart and state the duration again"],["Recurrences despite medical treatment", "Step to debridement, puncture or keratectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Repeated pain and time off work, scarring and irregular astigmatism, secondary infection, reduced vision.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review while on ointment and confirm adherence to the duration; reassess after surgical treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden eye pain on waking", [F.s("Ask about a remote sharp injury; slit lamp with fluorescein; examine BOTH eyes by retroillumination"), F.a, F.d("Recurrent episodes on waking with a normal cornea between?"), F.b([["Yes", F.e("Recurrent erosion: night-time ointment for months, doxycycline and steroid, bandage lens or surgery if it continues")], ["No", F.e("Consider keratitis, dry eye or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Dismissing a normal cornea", "Diagnosis missed", "The history on waking is diagnostic"],["Stopping ointment when better", "Recurrence", "State the duration in months explicitly"],["Patching the eye", "Delays healing, risks infection", "Use a bandage lens instead"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does the pain occur?", "On waking or first opening the eyes.")}
${qa("Intern/MO", "What prevents recurrence?", "Night-time ointment continued for months after healing.")}
${qa("Specialist", "Why prefer keratectomy in the visual axis?", "Anterior stromal puncture leaves scars.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Treatment of recurrent corneal erosions (via search summary). <a href="https://aao.org/eyenet/article/treatment-of-recurrent-corneal-erosions" target="_blank" rel="noopener">AAO EyeNet</a></li>
<li id="ref-2">Recurrent corneal erosion (via search summary). <a href="https://eyewiki.aao.org/Recurrent_Corneal_Erosion" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Medical before surgical sequencing, lubrication and punctal options, bandage lens duration of 8 to 26 weeks, plug types, Cochrane assessment of the evidence", "<span class='warn'>Search summary</span>", "Reviews/Cochrane"],["Pain on waking and its mechanism, remote injury and dystrophy with fellow-eye examination, normal cornea between attacks and the case against patching, months of ointment as the true preventive, doxycycline and steroid, stepped surgery with the visual-axis caveat", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rcecalc"]], "qc")}
` }
]
});
