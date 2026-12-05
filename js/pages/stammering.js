/* Stammering (stuttering; childhood-onset fluency disorder). NEW disease (batch N-40 part 2, 5 Dec 2026).
   Sources read directly: Baxter et al., Int J Lang Commun Disord 2015 (systematic review of non-pharmacological interventions, full text
   PMC4755200: about 5% of children stutter in early years, about 75% recover; features — repetitions and prolongations of sounds,
   syllables, words or phrases, silent pauses or blocks; Lidcombe Program the most evaluated intervention for young children, superior
   to spontaneous recovery in trials; other behavioural (fluency) programmes, CBT for anxiety, electronic altered-feedback devices with
   variable results). Maguire et al., Front Neurosci 2020 (full text PMC7118465: DSM-5 childhood-onset fluency disorder; repetitions,
   prolongations, broken words, blocks, circumlocutions, physical tension; accompanying eye blinks, tics, head jerks; avoidance and
   social anxiety often the most disabling; onset 2–7 years, 80–90% by age 6; about 5% of children, lifetime incidence up to 10%;
   65–85% recover by 16, < 1% of adults; male:female 4:1; dopamine/basal ganglia; worse with anxiety; no FDA-approved medicine;
   dopamine antagonists studied). Merck has no stuttering chapter. Bhutan: STG 2024 no section; NEML has no medicine for this use. */
registerPage({
id: "stammering",
title: "Stammering (Stuttering)",
subtitle: "Repeating or stretching sounds, or getting stuck (blocks) at the start of words, usually beginning between 2 and 7 years. About 1 in 20 young children stammer and most recover, but risk of persistence is higher in boys and when it lasts. Refer early to speech-language therapy — the Lidcombe Program for young children has the best evidence. There is no approved medicine. Look after confidence, anxiety and teasing",
age: "Children (onset 2–7 years); adolescents and adults who still stammer", specs: ["paeds", "ent", "psych"],
keywords: ["stammering", "stuttering", "stammer", "stutter", "childhood-onset fluency disorder", "speech fluency", "dysfluency", "disfluency", "speech blocks", "repeating sounds", "Lidcombe Program", "speech therapy stammer", "child speech problem", "cluttering"],
related: ["tic-disorders", "learning-disorders", "adhd-autism-child", "hearing-loss", "anxiety-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Stammering is a disorder of the <b>flow and timing of speech</b>: the person knows what to say but the words get repeated, stretched or stuck (Maguire).${r(2)}</p>
<div class="glance">
<div><h4>How common</h4><p>About 5% of young children; most recover; under 1% of adults (Baxter; Maguire).</p></div>
<div><h4>Onset</h4><p>2–7 years; 80–90% have started by age 6.</p></div>
<div><h4>Signs</h4><p>Repetitions ("b-b-ball"), prolongations ("sssun"), blocks, tension, eye blinks, avoiding words.</p></div>
<div><h4>Who persists</h4><p>Boys more (about 4 : 1); some do not recover — 65–85% recover by 16.</p></div>
<div><h4>Treat</h4><p>Speech-language therapy; <b>Lidcombe Program</b> for preschool children.</p></div>
<div><h4>Medicine</h4><p>None approved; not first-line (Maguire).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no stammering section and the NEML has no medicine for it. Refer children to a speech-language therapist where one is available; meanwhile give parents the advice below. Teachers can help a great deal by giving time to speak and stopping teasing. Stammering is not caused by bad parenting, fright or weak intelligence. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Features"], [
["Developmental (childhood-onset)", "Starts age 2–7 while language is growing; most common (Maguire)"],
["Persistent", "Continues into adolescence and adult life; less than 1% of adults (Maguire)"],
["Acquired (adult-onset)", "New stammer after stroke, head injury, medicines or stress — investigate the cause"]])}
<p>Developmental stammering is a neurological speech-motor timing disorder with a strong genetic component; basal ganglia and dopamine pathways are involved, and it shares features with tic disorders (onset in childhood, male predominance, worsening with anxiety) (Maguire).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Stammering", [F.s("Inherited speech-motor timing difference (basal ganglia circuits)"), F.a, F.e("Child's language grows quickly (age 2–7)"), F.a, F.e("Repetitions, prolongations, blocks"), F.a, F.d("Recovery?"), F.a, F.b([["Most", F.ok("Fluent by adolescence")], ["Some", F.e("Persistent: tension, avoidance, social anxiety")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Baxter 2015", "Maguire 2020", "This guide"], [
["Recovery", "About 75% of young children recover", "65–85% recover by 16", "Most recover, but do not just wait — refer early"],
["Medicines", "Not reviewed (non-drug review)", "No approved drug; dopamine antagonists studied", "Not routine; specialist research setting only"],
["Electronic devices", "Variable, individual results", "—", "Not first-line"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Examples"], [
["Repetitions", "Sounds, syllables, whole short words: \"I-I-I want\" (Baxter; Maguire)"],
["Prolongations", "\"Mmmmmummy\""],
["Blocks", "Silent stuck moments with tension"],
["Accompanying movements", "Eye blinking, head jerks, facial tension, breathing changes (Maguire)"],
["Avoidance", "Swapping words, talking round words, refusing to speak, social anxiety — often the most disabling part (Maguire)"]])}
<p>Normal childhood dysfluency (occasional easy whole-word or phrase repetitions without tension or distress) is common during language growth; tension, blocks, part-word repetitions and distress point to stammering.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Normal dysfluency", "Relaxed whole-word or phrase repetitions; child unaware"],
["Cluttering", "Fast, irregular speech with collapsed syllables"],
["Tic disorder", "Vocal or motor tics outside speech; may coexist (Maguire)"],
["Hearing loss, language disorder", "Delayed or unclear speech and understanding"],
["Acquired neurogenic stammer", "New in an adult after stroke, head injury or medicine"],
["Selective mutism, anxiety", "Silent in some settings, fluent at home"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>No tests are needed for typical childhood stammering. Check <b>hearing</b> if speech or language is delayed. An adult with a new stammer needs neurological assessment (and brain imaging if other signs). Speech-language therapists measure severity (e.g. percentage of syllables stuttered) and its impact.</p>` },

{ id: "staging", title: "Stammering referral tool", html: `
<p>Answer about the child; the tool suggests whether to refer now and what parents can do meanwhile.</p>
<div class="calc" data-calc="stamplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Refer to speech-language therapy</h4>
<ul>
<li><b>Preschool children</b>: the <b>Lidcombe Program</b> is the most studied treatment and did better than waiting for natural recovery in trials (Baxter).${r(1)}</li>
<li><b>School-age children, teenagers and adults</b>: behavioural fluency programmes; cognitive behavioural therapy for speaking anxiety (Baxter).</li>
<li>Electronic altered-feedback devices help some people, with variable results (Baxter).</li>
</ul>
<h4>Advice for parents and teachers</h4>
<ul>
<li>Listen to <b>what</b> the child says, not how; give time; do not finish words or tell them to "slow down" or "take a breath".</li>
<li>Keep eye contact and a calm, unhurried conversation; reduce time pressure.</li>
<li>Stop teasing and bullying; let the child choose whether to read aloud.</li>
<li>Praise and reassure; it is nobody's fault.</li>
</ul>
<h4>Medicine</h4>
<p>No medicine is approved for stammering; dopamine-blocking drugs have been studied but have side effects (Maguire). Not used routinely.${r(2)}</p>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Status", "Notes"], [
["None approved", "Speech therapy is the treatment (Baxter; Maguire)", "—"],
["Dopamine antagonists (e.g. risperidone, olanzapine)", "Studied; not approved (Maguire)", "Weight gain, sedation, movement effects — specialist research use only"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preschool children", "Most recover; Lidcombe Program if referral is possible"],
["Boys, family history, stammering lasting longer", "Higher risk of persistence — refer earlier"],
["Teenagers", "Avoidance and anxiety prominent; CBT and fluency work"],
["Adults with new stammer", "Look for neurological or medicine cause"],
["Children with tics, ADHD or autism", "Overlap is common; assess together"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["3-year-old repeats sounds for 2 months; parents worried", "Explain natural course; advice; refer to speech therapy, especially if tension or distress"],
["10-year-old refuses to speak in class", "Speech therapy with anxiety work; talk to teachers about teasing"],
["Adult develops stammer after a stroke", "Acquired neurogenic stammer — neurology and speech therapy"],
["Parents ask for a tablet", "No approved medicine; explain therapy"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Teasing, bullying, low self-esteem</li><li>Social anxiety and avoidance of speaking (Maguire)</li><li>Lower school and work participation</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review progress with the speech-language therapist and parents. Re-refer if stammering returns or anxiety grows in adolescence.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Basal ganglia and related structures", src: "images/basal-ganglia.svg", mod: "Diagram", ctx: "Side view of the brain", loc: "Deep brain nuclei", find: "Globus pallidus, thalamus, substantia nigra and cerebellum", interp: "Basal ganglia–dopamine circuits that time speech movements are implicated in stammering (Maguire)", by: "John Henkel (FDA); Leevanjackson", page: "https://commons.wikimedia.org/wiki/File:Basal_Ganglia_and_Related_Structures.svg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child who stammers", [F.d("New stammer in an adult, or other neurological signs?"), F.a, F.b([["Yes", F.e("Neurological assessment")], ["No", F.s("Developmental stammering")]]), F.a, F.ok("Parent and teacher advice + speech-language therapy (Lidcombe for preschool)"), F.a, F.d("Anxiety, avoidance, teasing?"), F.a, F.b([["Yes", F.e("CBT, school support")], ["No", F.ok("Review progress")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["\"Just wait, they'll grow out of it\" for every child", "Some persist; early therapy works best", "Refer if tension, distress or persistence"],
["Telling the child to slow down", "Adds pressure", "Model calm speech; give time"],
["Blaming parents", "Not the cause", "Explain neurological basis"],
["Prescribing medicine", "None approved", "Speech therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three core features of stammering?", "Repetitions, prolongations and blocks.")}
${qa("Intern/MO", "Usual age of onset?", "2–7 years; most by age 6.")}
${qa("Intern/MO", "Best-studied treatment for preschool children?", "The Lidcombe Program (speech-language therapy).")}
${qa("Specialist", "Which brain system is implicated?", "Basal ganglia–dopamine circuits.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Baxter S, Johnson M, Blank L, et al. The state of the art in non-pharmacological interventions for developmental stuttering. Part 1: a systematic review of effectiveness. Int J Lang Commun Disord 2015;50(5):676-718. <a href="https://doi.org/10.1111/1460-6984.12171" target="_blank" rel="noopener">doi:10.1111/1460-6984.12171</a></li>
<li id="ref-2">Maguire GA, Nguyen DL, Simonson KC, Kurz TL. The pharmacologic treatment of stuttering and its neuropharmacologic basis. Front Neurosci 2020;14:158. <a href="https://doi.org/10.3389/fnins.2020.00158" target="_blank" rel="noopener">doi:10.3389/fnins.2020.00158</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Baxter 2015", "<span class='pass'>Read directly</span>", "Full text PMC4755200"],
["Maguire 2020", "<span class='pass'>Read directly</span>", "Full text PMC7118465"],
["Prevalence about 5% and recovery", "<span class='pass'>2 sources</span>", "Baxter + Maguire"],
["Merck", "<span class='unv'>Not read</span>", "No Merck stuttering chapter"],
["Parent and teacher advice", "<span class='unv'>Not read</span>", "Common practice; not from the two sources"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "stamplan"]], "qc")}` }
]
});
