/* Sleep problems in infants and children (night waking, settling difficulties, delayed sleep phase) and safe infant sleep — NEW (batch N-111, 14 Dec 2026).
   Related: parasomnias-child, brue-sids, infant-colic, adenoid-snoring-child, behaviour-problems-child, adhd-autism-child, insomnia-adult.
   Sources read: Merck Manual Professional, Sleep problems in children (bedtime routine — story, comfort object, night light > 3 y; parental
   responses reinforce night waking; gradual reduction of contact; extended crying counterproductive; limit-setting, 'sleep pass'; delayed
   sleep onset — move bedtime earlier, short antihistamine/melatonin; avoid late naps/overstimulation; nightmares diary) and Sleeping behaviors
   in infants and children (day–night pattern 4–6 months; self-settling children resettle; supine for every sleep; room-sharing without
   bed-sharing first 6 months; AAP does not recommend bed-sharing 0–12 months; cultural reasons for bed-sharing). Marked: sleep durations,
   screen advice, Bhutan context (expert/local). No image used. */
registerPage({
id: "sleep-problems-child",
title: "Sleep problems in infants and children",
subtitle: "Night waking and bedtime battles are among the commonest worries of Bhutanese parents. Most are learned patterns — a baby who falls asleep at the breast needs the breast again at 2 am. Gentle routines fix most problems; safe sleep practices protect infants from sudden death.",
age: "0–12 years (adolescents: delayed sleep phase)", specs: ["paeds", "psych"],
keywords: ["sleep problems child", "night waking", "infant sleep", "baby won't sleep", "settling", "bedtime resistance", "sleep onset association", "sleep training", "safe sleep", "bed-sharing", "co-sleeping", "delayed sleep phase", "melatonin child", "behavioural insomnia of childhood"],
related: ["parasomnias-child", "brue-sids", "infant-colic", "adenoid-snoring-child", "behaviour-problems-child", "adhd-autism-child", "insomnia-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Infants settle into a day–night pattern at <b>4–6 months</b>; before that, waking to feed is normal (Merck).${r(2)} Children taught to fall asleep alone resettle after normal night arousals; parental responses can reinforce waking (Merck).${r(1)} <b>Back to sleep</b>, <b>room-share without bed-sharing</b> for 6 months (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Routine</h4><p>Same each night.</p></div>
<div><h4>Drowsy</h4><p>But awake.</p></div>
<div><h4>Withdraw</h4><p>Gradually.</p></div>
<div><h4>Safe sleep</h4><p>On the back.</p></div>
<div><h4>Room-share</h4><p>Not bed-share.</p></div>
<div><h4>Screens</h4><p>Off before bed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bed-sharing with infants is traditional in Bhutan and often practical in cold weather and small houses ${LB.loc()}. Advise at least: baby on the back, firm surface, no heavy quilts over the face, not between two adults, never after alcohol (ara) or with a smoker, and not on sofas ${LB.loc()}. Tea and cola in the evening disturb children's sleep ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Typical sleep needs", html: `
${tbl(["Age", "Total sleep per 24 h", "Source"], [
["Newborn", "14–17 h, waking to feed", LB.exp()],
["4–12 months", "12–16 h incl. naps", LB.exp()],
["1–2 years", "11–14 h", LB.exp()],
["3–5 years", "10–13 h", LB.exp()],
["6–12 years", "9–12 h", LB.exp()],
["Teenagers", "8–10 h", LB.exp()]])}
` },

{ id: "patho", title: "Sleep onset associations", html: `
${F.chart("Night waking (Merck)", [F.e("Child falls asleep while fed/rocked/held"), F.a, F.e("Normal brief arousals at night"), F.a, F.e("Needs same conditions to fall back asleep → cries"), F.a, F.e("Parent responds → pattern reinforced")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Bed-sharing", "AAP: never 0–12 months", "Cultural practice", "Room-share; if bed-sharing, make it safer " + LB.loc()],
["Controlled crying", "Extinction", "Gradual withdrawal", "Gradual (Merck: extended crying counterproductive)"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Sleep diary for 1–2 weeks: bedtime, settling, wakings, naps ${LB.exp()}.</li>
<li>How the child falls asleep; parental responses (Merck) ${r(1)}.</li>
<li>Snoring/apnoeas, itch, reflux, pain, illness; development; family stress.</li>
<li>Screens, caffeine, late naps (Merck).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Obstructive sleep apnoea", "Snoring, pauses (see adenoid-snoring-child)"],
["Night terrors", "Screaming, not remembered (see parasomnias-child)"],
["Eczema, reflux, otitis, teething", "Itch, pain"],
["ADHD/autism", "Persistent insomnia (see adhd-autism-child)"],
["Anxiety", "Fears, separation"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Usually none; sleep diary. Sleep study only if OSA suspected ${LB.exp()}.</p>` },

{ id: "staging", title: "Sleep problem tool", html: `
<p>Enter age and main problem and tick factors: the tool gives targeted advice (Merck).</p>
<div class="calc" data-calc="sleepchild"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul>
<li>Bedtime routine: bath, story, cuddle, comfort object, dim light; same time nightly ${r(1)}.</li>
<li>Put down drowsy but awake; gradually reduce contact (holding → hand → sitting nearby → leaving).</li>
<li>Calm, brief responses to night waking; avoid lights, play, food (after 6–9 months) ${LB.exp()}.</li>
<li>Limit-setting for bedtime resistance; bedtime pass.</li>
<li>Delayed sleep phase: move bedtime earlier gradually; morning light; short melatonin course (specialist) (Merck).</li>
<li>Avoid sedating drugs for infants ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Melatonin", "Delayed sleep phase, ADHD/autism insomnia", "Specialist; not NEML " + LB.exp()],
["Antihistamines (chlorphenamine, promethazine)", "Avoid for sleep in young children", "Paradoxical excitation " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants < 6 months", "Feeding waking normal; safe sleep"],
["Neurodevelopmental disorders", "More persistent problems"],
["Adolescents", "Delayed sleep phase, screens"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["10-month-old breastfed to sleep, wakes 5 times", "Drowsy-but-awake, gradual withdrawal"],
["4-year-old keeps coming out of bed", "Routine, limit-setting, bedtime pass"],
["Mother bed-shares after drinking ara", "Explain high SIDS risk — cot/mat beside bed"]])}
` },

{ id: "complications", title: "Effects of poor sleep", html: `${tbl(["Effect", "Note"], [
["Child behaviour, learning", LB.exp()],
["Maternal depression, family stress", LB.exp()],
["SIDS with unsafe sleep", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review diary in 2–4 weeks ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sleep complaint", [F.s("Safe sleep check"), F.a, F.d("Medical cause (OSA, itch, pain)?"), F.a, F.b([["Yes", F.e("Treat")], ["No", F.e("Diary; routine; self-settling; limits")]]), F.a, F.e("Review 2–4 weeks")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing sedatives", "Ineffective, risky", "Behavioural approach"],
["Ignoring snoring", "Missed OSA", "Ask"],
["Inconsistent responses", "Reinforces waking", "Plan with both parents"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When do infants establish day–night pattern?", "4–6 months (Merck).")}
${qa("Intern/MO", "Recommended sleeping arrangement in first 6 months?", "Room-sharing without bed-sharing (Merck).")}
${qa("Specialist", "Why does night waking persist?", "Sleep-onset associations reinforced by parental responses (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Sleep problems in children. <a href="https://www.merckmanuals.com/professional/pediatrics/behavioral-problems-in-children/sleep-problems-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Sleeping behaviors in infants and children. <a href="https://www.merckmanuals.com/professional/pediatrics/care-of-newborns-and-infants/sleeping-behaviors-in-infants-and-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck sleep problems, sleeping behaviours", "<span class='pass'>Read directly</span>", "Routines, safe sleep"],
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; melatonin not listed"],
["Sleep durations, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "sleepchild"]], "qc")}` }
]
});
