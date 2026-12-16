/* Jet lag (circadian rhythm sleep disorder, jet lag type) — NEW (batch N-122, 16 Dec 2026).
   Related: insomnia-adult, altitude-adult, motion-sickness, sleep-problems-child, dm-adult.
   Sources read: Merck Manual Professional, Circadian rhythm sleep disorders: rapid travel across > 2 time zones; eastward (advancing) worse than
   westward; counterclockwise shifts hardest; symptoms resolve over days, or weeks in older people; light is the strongest synchroniser —
   bright light after desired wake time, sunglasses before desired bedtime; melatonin before bedtime may help; shift sleep schedule before travel,
   maximise morning daylight and darkness before bed at destination; short-acting hypnotics and/or wake-promoting drugs (modafinil) briefly;
   misuse of alcohol, hypnotics and stimulants common. NHS Jet lag: cannot be prevented; rest before travel, shift bedtimes; during flight —
   water, walk/stretch, sleep if night at destination, eye mask/earplugs, limit caffeine/alcohol; on arrival — adopt local schedule, alarm,
   daylight, no daytime sleep; short trips (2–3 days) — keep home schedule; medicines usually not needed; short-term sleeping tablets if severe;
   NHS does not recommend melatonin (insufficient evidence); symptoms — sleep difficulty, fatigue, daytime sleepiness, poor concentration,
   GI upset, mild anxiety. Marked: ~1 day per time zone recovery, melatonin dose 0.5–5 mg, diabetes insulin timing, DVT advice (expert);
   Bhutan travel routes (local). */
registerPage({
id: "jet-lag",
title: "Jet lag",
subtitle: "Flying across several time zones leaves the body clock out of step with local day and night: poor sleep, daytime sleepiness, poor concentration and upset stomach for a few days. Eastward flights are worse. Timed daylight, shifting sleep, sensible caffeine and, for some, short-term melatonin or hypnotics help.",
age: "Adults and children who travel", specs: ["medicine", "neuro"],
keywords: ["jet lag", "jetlag", "time zone change", "circadian rhythm disorder", "travel sleep", "melatonin jet lag", "eastward travel", "flight fatigue", "shift work sleep"],
related: ["insomnia-adult", "altitude-adult", "motion-sickness", "sleep-problems-child", "dm-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Jet lag follows rapid travel across <b>more than 2 time zones</b>; eastward travel causes more severe symptoms than westward (Merck).${r(1)} Light is the strongest synchroniser — <b>morning daylight</b> at the destination and darkness before bed speed adjustment (Merck).${r(1)} Most recover within a few days (NHS).${r(2)} Melatonin may help (Merck), though the NHS does not recommend it because evidence is limited.${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>> 2 time zones.</p></div>
<div><h4>Worse</h4><p>Flying east.</p></div>
<div><h4>Key</h4><p>Timed light.</p></div>
<div><h4>Arrive</h4><p>Local schedule.</p></div>
<div><h4>Avoid</h4><p>Alcohol, long naps.</p></div>
<div><h4>Optional</h4><p>Melatonin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan is UTC+6; flights to Europe/North America cross 5–12 time zones, and Bhutanese students and workers in Australia (+4–5 h) and the Gulf (−2 h) commonly travel; Paro flights often involve overnight connections ${LB.loc()}. Melatonin is not on the NEML ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Symptoms", html: `
${tbl(["Symptom", "Source"], [
["Difficulty sleeping at bedtime, waking early or late", "NHS"],
["Daytime sleepiness, fatigue", "NHS"],
["Poor concentration and memory", "NHS"],
["Indigestion, nausea, constipation, appetite change", "NHS"],
["Mild anxiety, irritability", "NHS"]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>The internal circadian clock (suprachiasmatic nucleus) is entrained mainly by light; it shifts only about 1–1.5 hours per day, so after a large shift internal time lags local time ${LB.exp()}. Eastward travel requires advancing the clock, which is harder than delaying it (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "NHS", "This guide"], [
["Melatonin", "May help before bedtime", "Not recommended — insufficient evidence", "Optional, short-term, adults " + LB.exp()],
["Hypnotics", "Short-acting, brief", "Short term only if severe", "Short term only"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Direction and number of time zones, trip length, sleep before travel (Merck; NHS).</li>
<li>Medicines with fixed timing (insulin, contraceptive pill, anticonvulsants, immunosuppressants) ${LB.exp()}.</li>
<li>Underlying sleep disorder, depression, alcohol use (Merck: misuse common).</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Travel fatigue", "No time-zone change " + LB.exp()],
["Altitude illness", "Headache, arrival at altitude (see altitude)"],
["Traveller's infections (malaria, dengue)", "Fever"],
["Insomnia disorder", "Persists > 2–3 weeks"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>None needed (NHS: improves within days).${r(2)} Investigate if symptoms persist more than 2–3 weeks or fever develops ${LB.exp()}.</p>` },

{ id: "staging", title: "Jet lag planner", html: `
<p>Enter time zones and direction: the tool gives light, sleep and medicine timing (Merck; NHS; timing rules expert).</p>
<div class="calc" data-calc="jetlagplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Before travel: shift bed and wake times towards the destination (earlier for east, later for west) for a few days (Merck; NHS).</li>
<li>In flight: water, walk/stretch, sleep if it is night at the destination, eye mask/earplugs; limit caffeine and alcohol (NHS).</li>
<li>On arrival: adopt local times at once, alarm to avoid oversleeping, outdoor daylight, no long daytime naps (NHS); morning light after eastward flights, evening light after westward ${LB.exp()}.</li>
<li>Short trips (2–3 days): consider staying on home time (NHS).</li>
<li>Short-term hypnotic for severe insomnia; wake-promoting drugs only in specific cases (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Melatonin 0.5–5 mg", "At local bedtime for 2–5 nights", "Merck may help; NHS not recommended " + LB.exp()],
["Short-acting hypnotic (e.g. zolpidem)", "1–3 nights if severe", "Merck; NHS — dependence risk"],
["Caffeine", "Morning alertness", "Avoid after midday " + LB.exp()],
["Insulin", "Adjust timing with team", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Slower adjustment — weeks (Merck)"],
["Diabetes on insulin", "Plan doses by local time with glucose checks " + LB.exp()],
["Children", "Light and routine; avoid hypnotics " + LB.exp()],
["Pilots, crew, shift workers", "See circadian disorders (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Student flying Paro → London (west 5 h)", "Evening light, stay up to local bedtime"],
["Delegate flying to Japan for 2 days", "Stay on home time (NHS short-trip)"],
["Type 1 diabetic flying east 10 h", "Insulin plan with team, frequent glucose checks"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Issue", "Note"], [
["Accidents from sleepiness", LB.exp()],
["Alcohol/hypnotic misuse", "Merck"],
["Hypo/hyperglycaemia", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Symptoms should settle within days (older people weeks) (Merck; NHS); review if persisting beyond 2–3 weeks ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Long-haul flight", [F.d("Trip ≤ 3 days?"), F.a, F.b([["Yes", F.e("Stay on home time")], ["No", F.e("Shift before, local schedule + timed light on arrival")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long afternoon nap on arrival", "Delays adjustment", "Short nap ≤ 20 min if needed"],
["Alcohol to sleep", "Poor sleep", "Avoid (NHS)"],
["Wrong light timing", "Shifts clock wrong way", "Use the planner"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which direction is worse?", "Eastward (Merck).")}
${qa("Intern/MO", "Strongest synchroniser?", "Light (Merck).")}
${qa("Specialist", "NHS position on melatonin for jet lag?", "Not recommended — insufficient evidence (NHS).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Circadian rhythm sleep disorders. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/sleep-and-wakefulness-disorders/circadian-rhythm-sleep-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NHS. Jet lag. Reviewed May 2023. <a href="https://www.nhs.uk/conditions/jet-lag/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck circadian disorders", "<span class='pass'>Read directly</span>", "Mechanism, light, drugs"],
["NHS jet lag", "<span class='pass'>Read directly</span>", "Practical advice"],
["Light-timing rules", "<span class='warn'>Expert</span>", "Simplified"],
["Calculator", "<span class='pass'>Tested</span>", "jetlagplan"]], "qc")}` }
]
});
