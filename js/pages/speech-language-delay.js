/* Speech and language delay in children — NEW (batch N-119, 16 Dec 2026).
   Related: devdelay-child, hearing-loss, adhd-autism-child, stammering, cleft-child, ankyloglossia, growth-monitoring.
   Sources read: Merck Manual Professional, Childhood development (Apr 2025) — milestones table and Language and speech development: understanding
   precedes speaking; expressive delay usually not accompanied by other delays, but excessive delay needs evaluation for other delays;
   receptive + expressive delay more often has additional problems; evaluation starts with hearing; most children with speech delay have normal
   intelligence; "Mama/Dada" specifically by 12 months, several words by 18 months (~10 words), 2–3-word phrases by 2 years, conversation at 3,
   simple stories at 4, vocabulary of several thousand words at 5; milestones highly variable. Marked: red-flag ages (e.g. no babble 12 months,
   no words 16 months, no 2-word phrases 24 months, any regression — commonly used screening thresholds), bilingual development, tongue-tie
   myth, Bhutan service availability. */
registerPage({
id: "speech-language-delay",
title: "Speech and language delay in children",
subtitle: "Parents often worry that a toddler 'is not talking yet'. Many late talkers catch up, but a hearing problem, autism or wider developmental delay must be found early. Check hearing first, test understanding as well as speech, and refer when a child misses the red-flag milestones or loses words.",
age: "Children 0–6 years", specs: ["paeds", "ent", "psych"],
keywords: ["speech delay", "language delay", "late talker", "not talking", "expressive language delay", "receptive language delay", "speech milestones", "toddler not speaking", "speech therapy", "bilingual child speech"],
related: ["devdelay-child", "hearing-loss", "adhd-autism-child", "stammering", "cleft-child", "ankyloglossia", "growth-monitoring"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Children understand before they speak (Merck).${r(1)} Most say "Mama/Dada" meaningfully by 12 months, about 10 words by 18 months, 2–3-word phrases by 2 years and hold a conversation by 3 years (Merck).${r(1)} <b>Evaluation of any delay starts with a hearing test</b>; children with both receptive and expressive delay more often have other developmental problems (Merck).${r(1)}</p>
<div class="glance">
<div><h4>12 mo</h4><p>Mama/Dada.</p></div>
<div><h4>18 mo</h4><p>~10 words.</p></div>
<div><h4>2 y</h4><p>2–3-word phrases.</p></div>
<div><h4>3 y</h4><p>Conversation.</p></div>
<div><h4>First test</h4><p>Hearing.</p></div>
<div><h4>Red flag</h4><p>Lost words.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Speech therapy is available mainly at JDWNRH and a few regional centres; audiology at referral hospitals ${LB.loc()}. Many Bhutanese children grow up with Dzongkha, Sharchop, Lhotshamkha and English — learning two or more languages does not cause delay, though early vocabulary in each may be smaller ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [
["Late talker (isolated expressive)", "Normal understanding, play and hearing; many catch up " + LB.exp()],
["Hearing loss", "Congenital, glue ear (otitis media with effusion) " + LB.exp()],
["Autism spectrum disorder", "Poor joint attention, no pointing, regression " + LB.exp()],
["Global developmental delay / intellectual disability", "Delays in other domains (Merck)"],
["Structural", "Cleft palate; tongue-tie rarely affects speech " + LB.exp()],
["Environmental", "Low stimulation, screen-heavy days, neglect " + LB.exp()],
["Speech-sound/motor", "Unclear speech, apraxia " + LB.exp()]])}
` },

{ id: "patho", title: "Language development", html: `<p>Speech progresses from cooing to babbling (consonant syllables) to words and phrases; understanding precedes expression and milestones are highly variable (Merck).${r(1)} Reading to children, nurturing relationships and stimulating experiences have a major impact (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Late talker at 2 years", "Wait and see", "Refer early", "Refer if understanding or other domains affected; otherwise early-language advice + review in 3 months " + LB.exp()],
["Tongue-tie release for speech", "Sometimes done", "Rarely indicated", "Not for speech delay alone " + LB.exp()]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Milestones in receptive (understanding, following commands), expressive (words, phrases), social (pointing, eye contact, response to name) domains (Merck; social items expert).</li>
<li>Hearing concerns, ear infections, family history, birth history, languages at home, screen time (expert).</li>
<li>Examine: ears, palate, face, head circumference, motor skills, play (expert).</li>
</ul>
${tbl(["Age", "Milestone (Merck)"], [
["7 months", "Responds to name; babbles consonant–vowel"],
["12 months", "Mama/Dada to the right person; several words"],
["18 months", "About 10 words"],
["2 years", "2–3-word phrases"],
["3 years", "Conversation"],
["4 years", "Simple stories"],
["5 years", "Several thousand words"]])}
` },

{ id: "ddx", title: "Patterns", html: `
${tbl(["Pattern", "Think of"], [
["Good understanding, gestures, play; few words", "Late talker"],
["Poor response to sounds, recurrent ear infections", "Hearing loss / glue ear"],
["No pointing, poor eye contact, repetitive play, lost words", "Autism"],
["Delays in motor and play too", "Global developmental delay (Merck)"],
["Nasal speech, feeding problems", "Cleft / velopharyngeal insufficiency"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [
["Formal hearing test (OAE/ABR in infants, audiometry older)", "Always first (Merck)"],
["Tympanometry", "Glue ear " + LB.exp()],
["Developmental and autism screen (e.g. M-CHAT-R at 18–24 months)", LB.exp()],
["Speech-language assessment", LB.exp()],
["Genetic/metabolic tests", "If global delay (see developmental delay) " + LB.exp()]])}` },

{ id: "staging", title: "Speech milestone checker", html: `
<p>Enter the child's age and tick what they can do: the tool flags delay and the next step (Merck milestones; red-flag thresholds expert).</p>
<div class="calc" data-calc="speechchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat hearing loss (grommets, hearing aids) (expert).</li>
<li>Speech and language therapy; parent-delivered language stimulation — talk, name, read, sing; limit screens ${LB.exp()}.</li>
<li>Autism or global delay: multidisciplinary care (see linked chapters) ${LB.exp()}.</li>
<li>Late talker: advice and review in 3 months; refer if no progress ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No medicine treats speech delay; treat underlying conditions (e.g. otitis media) as indicated ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Bilingual/multilingual", "Normal pace overall; count words in all languages " + LB.exp()],
["Preterm infants", "Use corrected age to 2 years " + LB.exp()],
["Children with cleft palate", "Early speech therapy " + LB.exp()],
["Neglect/low stimulation", "Social support, early childhood programmes " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2-year-old with 5 words but follows commands and plays well", "Likely late talker — hearing test, advice, review"],
["18-month-old who stopped saying words", "Regression — urgent developmental/autism assessment"],
["Grandparents say 'boys talk late'", "Still check hearing and development"]])}
` },

{ id: "complications", title: "Outcomes", html: `${tbl(["Issue", "Note"], [
["Later reading/learning problems", "Language skills underpin reading (Merck)"],
["Behaviour problems, frustration", LB.exp()],
["Missed hearing loss", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review every 3–6 months until milestones are met; refer if progress stalls ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child not talking", [F.s("Hearing test"), F.a, F.d("Understanding, social and motor normal?"), F.a, F.b([["Yes", F.e("Late talker — stimulate, review 3 mo")], ["No", F.e("Developmental/autism assessment, SLT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["'Wait until 3'", "Lost therapy window", "Refer on red flags"],
["No hearing test", "Deafness missed", "Hearing first (Merck)"],
["Blaming bilingualism", "Delay missed", "Assess all languages"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Words expected at 18 months?", "About 10 (Merck).")}
${qa("Intern/MO", "First investigation for speech delay?", "Hearing assessment (Merck).")}
${qa("Specialist", "Which delay pattern predicts wider problems?", "Combined receptive and expressive delay (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Childhood development — milestones; language and speech development (Apr 2025). <a href="https://www.merckmanuals.com/professional/pediatrics/growth-and-development/childhood-development" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck childhood development", "<span class='pass'>Read directly</span>", "Milestones"],
["Red-flag thresholds", "<span class='warn'>Expert</span>", "Common screening ages"],
["Calculator", "<span class='pass'>Tested</span>", "speechchk"]], "qc")}` }
]
});
