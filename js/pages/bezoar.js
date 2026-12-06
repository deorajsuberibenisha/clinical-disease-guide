/* Bezoars. NEW disease (batch N-65, 6 Dec 2026).
   Sources read: Merck Manual Professional, Bezoars (Zubair Malik, full review Apr 2025: phytobezoar (commonest), trichobezoar (children 2–6,
   young women with hair-chewing), pharmacobezoar (sucralfate, aluminium hydroxide), diospyrobezoar (persimmon), lactobezoar (milk-fed infants);
   after gastric bypass or partial gastrectomy with vagotomy; delayed emptying (diabetes, opioids, cannabis), hypochlorhydria, poor chewing,
   older adults; usually asymptomatic; fullness, pain, nausea, vomiting, anorexia, weight loss; complications outlet obstruction, bleeding,
   obstruction, perforation, intussusception; imaging mass may mimic tumour; endoscopy confirms; cola or cellulase dissolution, metoclopramide
   or erythromycin adjunct; papain avoided; nasogastric cola or sodium bicarbonate; endoscopic fragmentation; surgery if failed, complicated
   or intestinal). MedlinePlus 001582 Bezoar (hair or fuzzy material, plastic; intellectual disability; females 10–19; lump, barium, EGD). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "bezoar",
title: "Bezoars",
subtitle: "A ball of undigested plant fibre, hair or tablets in the stomach — in people with slow stomach emptying, after gastric surgery, or in girls who chew hair. Many dissolve with cola; others need endoscopy or surgery.",
age: "Children (hair), adolescent girls, older adults, diabetics", specs: ["gi", "surg", "paeds", "psych"],
keywords: ["bezoar", "trichobezoar", "phytobezoar", "hair ball stomach", "Rapunzel syndrome", "gastric bezoar", "persimmon bezoar", "cola dissolution"],
related: ["gastric-outlet-obstruction", "acute-abdomen-adult", "dm-adult", "hair-loss", "intuss-child"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A bezoar is a tightly packed mass of partly digested or undigested material, usually in the stomach ${r(1)}.</p>
<div class="glance"><div><h4>Types</h4><p>Phyto- (plant fibre, commonest), tricho- (hair), pharmaco- (tablets), lacto- (milk) ${r(1)}.</p></div><div><h4>Risk</h4><p>Slow gastric emptying, gastric surgery, hair chewing, poor chewing ${r(1)}.</p></div><div><h4>Confirm</h4><p>Endoscopy ${r(1)}.</p></div><div><h4>Treat</h4><p>Cola dissolution; endoscopic fragmentation; surgery if needed ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>High-fibre foods (unripe fruit skins, seeds, fibrous vegetables) in people with diabetic gastroparesis or previous gastric surgery are typical. Trichobezoar in a girl calls for a mental-health assessment (trichotillomania).</p>${LB.loc()}`)}` },
{ id: "overview", title: "Types and risks", html: `${tbl(["Type", "Who"], [["Phytobezoar", "After gastric bypass/partial gastrectomy; delayed emptying (diabetes, opioids, cannabis) " + r(1)], ["Diospyrobezoar", "Excess persimmon " + r(1)], ["Trichobezoar", "Children 2–6; adolescent/young women who chew hair; intellectual disability " + r(1, 2)], ["Pharmacobezoar", "Sucralfate, aluminium hydroxide gel " + r(1)], ["Lactobezoar", "Milk-fed infants " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Bezoar", [F.s("Indigestible material + poor emptying"), F.a, F.e("Mass in stomach → fullness, vomiting, ulcer, obstruction")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>No randomised trials compare treatments; cola is successful first-line for most phytobezoars with poor motility ${r(1)}. Papain is no longer used (adverse events) ${r(1)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Often", "No symptoms " + r(1)], ["Symptoms", "Early fullness, pain, nausea, vomiting, anorexia, weight loss " + r(1)], ["Exam", "Upper abdominal mass " + r(2)], ["Complications", "Outlet obstruction, bleeding ulcer, small-bowel obstruction, perforation, intussusception " + r(1)]])}<h3>The typical patient</h3><p>A 60-year-old with long-standing diabetes and early satiety has a 'mass' on CT; endoscopy shows a phytobezoar. Give cola dissolution with metoclopramide, improve glucose control, then endoscopic fragmentation if it persists ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Gastric cancer", "Imaging mass can mimic tumour — endoscopy " + r(1)], ["Gastric outlet obstruction from ulcer", "Ulcer history, succussion splash"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Imaging (X-ray, ultrasound, CT) may show a mottled mass ${r(1)}.</li><li>Upper endoscopy confirms; biopsy shows hair or plant matter ${r(1)}.</li></ul>` },
{ id: "staging", title: "Plan", html: `<div class="calc" data-calc="bezoarplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Mild symptoms: chemical dissolution with cola (or cellulase), orally or by nasogastric tube; sodium bicarbonate via NG tube is an option ${r(1)}.</li><li>Prokinetic adjunct: ${D("metoclopramide", "metoclopramide")} orally or ${D("erythromycin", "erythromycin")} ${r(1)}.</li><li>Fail to dissolve or large with moderate–severe symptoms: endoscopic fragmentation and removal ${r(1)}.</li><li>Surgery: failure of the above, complications, or intestinal bezoars ${r(1)}.</li><li>Prevent recurrence: chew well, limit very fibrous foods, treat gastroparesis; address hair chewing ${r(1, 2)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("metoclopramide", "Metoclopramide")}, ${D("erythromycin", "erythromycin")} — NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Children and adolescent girls: trichobezoar (Rapunzel syndrome when it extends into the bowel) — surgical removal and psychiatric support ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Teenage girl with patchy hair loss and an epigastric mass", "Trichobezoar: endoscopy, surgery, mental health"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Obstruction, bleeding, perforation ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Address the cause to prevent recurrence.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Bezoar", [F.d("Obstruction, bleeding or perforation?"), F.a, F.b([["Yes", F.e("Surgery")], ["No", F.ok("Cola ± prokinetic → endoscopy if persistent")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Calling the CT mass a tumour without endoscopy", "Endoscopy confirms"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Most common type of bezoar?", "Phytobezoar (plant material).")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Malik Z. Bezoars. Merck Manual Professional Version, full review April 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/bezoars-and-foreign-bodies/bezoars" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Bezoar (article 001582). <a href="https://medlineplus.gov/ency/article/001582.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"]], "qc")}` }
]
});
})();
