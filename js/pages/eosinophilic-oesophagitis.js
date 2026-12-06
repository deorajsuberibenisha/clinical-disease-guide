/* Eosinophilic oesophagitis (EoE). NEW disease (batch N-58, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — no EoE section (GERD/dyspepsia sections use omeprazole); NEML 2025 (omeprazole 20 mg capsule,
   40 mg injection; budesonide only as nasal spray; fluticasone only as nasal spray — swallowed steroid forms NOT listed).
   Merck Manual Professional, Eosinophilic Esophagitis (Feb 2026: infancy to young adulthood, males; immune response to food antigens;
   children: food refusal, vomiting, weight loss, pain; adults: food impaction and dysphagia, reflux symptoms; atopy; consider when
   reflux fails acid suppression or with food impaction; endoscopy with biopsy ≥ 15 eos/hpf, separate proximal/mid and distal samples;
   furrows, rings, strictures, exudates, may look normal; barium, impedance planimetry; allergy testing of minimal benefit; treatment
   PPI, topical glucocorticoids — fluticasone MDI swallowed, budesonide 1–2 mg viscous slurry 30 min after breakfast and dinner,
   ≥ 8 weeks, continued if remission; dupilumab ≥ 1 year and ≥ 15 kg; elimination diets; elemental diet; careful progressive
   dilation). NICE TA708 (budesonide orodispersible tablet recommended for inducing remission in adults; induction up to 12 weeks;
   no standard care; fluticasone hard to use; 6-food elimination diet — milk, eggs, nuts, wheat, soy, seafood). BSG 2022 (Gut 403) and
   ACG 2025 (paywall) NOT read — PPI doses therefore marked Not read. */
registerPage({
id: "eosinophilic-oesophagitis",
title: "Eosinophilic Oesophagitis (EoE)",
subtitle: "An allergic-type inflammation of the gullet, driven mostly by foods. Adults and teenagers present with food sticking or a bolus that will not go down; children with vomiting, food refusal or poor growth. The oesophagus may look normal, so biopsies are essential. Acid-suppressing tablets, swallowed steroids or a food-elimination diet usually control it.",
age: "Children and young adults (mostly male); any age", specs: ["gi", "paeds", "medicine"],
keywords: ["eosinophilic oesophagitis", "eosinophilic esophagitis", "EoE", "food stuck in throat", "food bolus impaction", "dysphagia young man", "oesophageal rings furrows", "trachealisation", "reflux not responding to PPI", "swallowed budesonide", "six food elimination diet", "dupilumab"],
related: ["achalasia-dysphagia", "gerd-adult", "asthma-adult", "allergic-rhinitis", "eczema", "oesophageal-cancer-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">EoE is a chronic immune-mediated disease with eosinophil-predominant oesophageal inflammation that can cause reflux-like symptoms, dysphagia and food impaction (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children to young adults, more often male, often atopic.</p></div>
<div><h4>Adults</h4><p>Solid-food dysphagia and food bolus impaction.</p></div>
<div><h4>Children</h4><p>Food refusal, vomiting, weight loss, abdominal or chest pain.</p></div>
<div><h4>Diagnose</h4><p>Endoscopy + biopsies: ≥ 15 eosinophils per high-power field.</p></div>
<div><h4>Treat</h4><p>${dr("omeprazole")}, swallowed budesonide/fluticasone, or elimination diet; dilation for strictures.</p></div>
<div><h4>Emergency</h4><p>Bolus impaction with drooling → urgent endoscopy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. ${dr("omeprazole")} 20 mg is on the NEML; swallowed steroid formulations are not (budesonide and fluticasone are listed only as nasal sprays). A practical local option is to puff a fluticasone or budesonide inhaler into the mouth and swallow (Merck technique) where an inhaler is available. Think of EoE in a young man with repeated food sticking or a food-bolus endoscopy.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; NICE)"], [
["Age", "Infancy to young adulthood; occasionally older adults"],
["Sex", "More common in males"],
["Cause", "Immune response to dietary antigens in genetically susceptible people; environmental allergens may contribute"],
["Atopy", "Asthma, eczema, allergic rhinitis common"],
["Natural history", "Untreated inflammation → narrowing and strictures"],
["Standard care", "No single standard; PPI, topical steroid, diet (NICE TA708)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("EoE", [F.s("Genetic susceptibility + food antigens"), F.a, F.e("Th2 / IL-4 / IL-13 inflammation; eosinophils in oesophageal lining"), F.a, F.e("Oedema, furrows, exudates"), F.a, F.e("Fibrosis → rings, strictures, narrow oesophagus"), F.a, F.e("Dysphagia, food impaction")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["First line in children", "PPI often preferred if diet fails (Merck)", "Diet first in many centres", "Discuss both; dietitian"],
["Topical steroid form", "Budesonide slurry or fluticasone MDI swallowed (Merck)", "Budesonide orodispersible tablet (NICE TA708)", "Use what is available"],
["Allergy testing", "Often done", "Minimal benefit — not IgE-mediated (Merck)", "Do not guide diet by skin tests alone"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Group", "Features (Merck)"], [
["Infants / children", "Food refusal, vomiting, weight loss, abdominal pain, chest pain"],
["Adolescents / adults", "Dysphagia for solids, food impaction, heartburn, non-cardiac chest pain"],
["Behaviours", "Eating slowly, chewing long, drinking with meals, avoiding meat/bread"],
["Associated", "Asthma, eczema, allergic rhinitis"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["GERD", "Eosinophils mainly distal; responds to PPI"],
["Achalasia", "Dysphagia to liquids and solids; manometry"],
["Peptic stricture / cancer", "Older; weight loss; biopsy"],
["Pill oesophagitis", "Drug history (doxycycline, NSAIDs)"],
["Crohn disease", "Other GI disease"],
["Other eosinophilic GI disease, parasites, drug reaction", "Stomach/duodenum involvement; stool tests"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding (Merck)"], [
["Upper endoscopy", "Linear furrows, stacked rings, strictures, white exudates, loss of vascular markings — may be normal"],
["Biopsies (proximal/mid and distal, separate pots)", "≥ 15 eosinophils per high-power field"],
["Barium swallow", "Rings, furrows, narrow-calibre oesophagus, strictures"],
["Impedance planimetry", "Subtle strictures (specialist)"],
["Allergy tests", "Minimal benefit"],
["Repeat endoscopy after 8–12 weeks of treatment", "Confirms histological remission"]])}
` },

{ id: "staging", title: "Diagnosis and treatment helper", html: `
<p>Enter the biopsy count and tick features.</p>
<div class="calc" data-calc="eoecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Food bolus impaction</h4>
<ul><li>Cannot swallow saliva: urgent endoscopic removal; biopsy to confirm EoE (Merck).</li></ul>
<h4>Induction (choose with the patient) — Merck; NICE TA708</h4>
<ul><li><b>Proton pump inhibitor</b> (${dr("omeprazole")}) for 8 weeks, then re-biopsy. Dose not given in the sources read — use the local high-dose regimen and record it.</li>
<li><b>Swallowed topical steroid</b>: budesonide 1–2 mg viscous slurry 30 minutes after breakfast and after dinner; or a fluticasone inhaler puffed into the mouth and swallowed (not inhaled); at least 8 weeks (Merck). Budesonide orodispersible tablet for adults (NICE TA708). Nothing to eat or drink for 30 minutes afterwards.</li>
<li><b>Elimination diet</b>: e.g. 6-food elimination (milk, eggs, nuts, wheat, soy, seafood) with dietitian support; elemental diet works but is hard for adults (NICE; Merck).</li>
<li><b>Dupilumab</b> (weekly subcutaneous; age ≥ 1 year and ≥ 15 kg) if other medicines fail (Merck).</li></ul>
<h4>Strictures</h4>
<ul><li>Careful, progressive balloon or bougie dilation; chest pain after dilation is common; perforation risk (Merck).</li></ul>
<h4>Maintenance</h4>
<ul><li>If remission, the effective therapy is often continued long-term; maintenance doses not well established (Merck).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("omeprazole"), "Not read — local high-dose PPI regimen", "NEML 20 mg"],
["Budesonide viscous slurry", "1–2 mg after breakfast and dinner, ≥ 8 weeks (Merck)", "Not on NEML in oral form"],
["Budesonide orodispersible tablet", "Per product (1 mg tablets)", "Adults (NICE TA708)"],
["Fluticasone inhaler, swallowed", "Dose not given in Merck", "Puff into mouth, swallow"],
["Dupilumab", "Weekly SC", "Specialist; ≥ 1 year, ≥ 15 kg"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Feeding problems, growth failure; dietitian; PPI if diet fails (Merck)"],
["Atopic patients", "Treat asthma, eczema, rhinitis"],
["Adults with first food impaction", "Biopsy for EoE (Merck)"],
["Older adults", "Occasional — exclude cancer and peptic stricture"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["22-year-old man, meat stuck for 4 hours, drooling", "Urgent endoscopy, remove bolus, biopsy"],
["Teen with asthma, slow eating, 'reflux' not better on PPI", "Endoscopy with biopsies"],
["Biopsy 40 eos/hpf, wants to avoid steroids", "PPI 8 weeks or elimination diet, then re-biopsy"],
["Recurrent impaction despite treatment; narrow oesophagus", "Serial dilation + continue anti-inflammatory therapy"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Food bolus impaction", "Commonest adult emergency"],
["Stricture, narrow-calibre oesophagus", "Untreated inflammation (Merck)"],
["Perforation", "Spontaneous or after dilation"],
["Oesophageal candidiasis", "Swallowed steroids"],
["Poor growth, feeding aversion", "Children"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat endoscopy with biopsies after 8–12 weeks of any new therapy to confirm remission. Then review symptoms and nutrition; repeat endoscopy if symptoms return.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Endoscopic signs (Merck)", [F.s("Linear furrows"), F.a, F.e("Stacked circular rings ('trachealisation')"), F.a, F.e("White exudates"), F.a, F.e("Loss of vascular pattern; strictures")])}
<p>No licensed endoscopic photographs were added; the oesophagus can look normal, so biopsy every suspected case.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Solid dysphagia / food impaction / refractory reflux", [F.d("Bolus impacted now?"), F.a, F.b([["Yes", F.e("Urgent endoscopy")], ["No", F.e("Elective endoscopy + biopsies")]]), F.a, F.d("≥ 15 eos/hpf?"), F.a, F.ok("PPI or swallowed steroid or diet × 8–12 weeks"), F.a, F.e("Re-biopsy; dilate strictures")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not biopsying a normal-looking oesophagus", "Missed diagnosis", "Take biopsies (Merck)"],
["Inhaling the fluticasone instead of swallowing", "No oesophageal effect", "Puff into mouth and swallow; no food/drink 30 min"],
["Treating only by symptoms", "Silent ongoing fibrosis", "Histological reassessment"],
["Aggressive single-step dilation", "Perforation", "Gradual dilation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Histological threshold for EoE?", "≥ 15 eosinophils per high-power field.")}
${qa("Student", "Typical adult presentation?", "Solid-food dysphagia and food bolus impaction.")}
${qa("Intern/MO", "How is swallowed budesonide given?", "1–2 mg viscous slurry 30 min after breakfast and dinner for ≥ 8 weeks (Merck).")}
${qa("Specialist", "Six foods in the 6-food elimination diet?", "Milk, eggs, nuts, wheat, soy, seafood.")}
${qa("Specialist", "Biologic for refractory EoE?", "Dupilumab (IL-4 receptor α antagonist).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Eosinophilic Esophagitis. Feb 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/eosinophilic-esophagitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NICE. Budesonide orodispersible tablet for inducing remission of eosinophilic oesophagitis. Technology appraisal TA708, 2021. <a href="https://www.nice.org.uk/guidance/ta708" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; omeprazole only"],
["Merck EoE", "<span class='pass'>Read directly</span>", "Feb 2026"],
["NICE TA708", "<span class='pass'>Read directly</span>", "Budesonide ODT; 6-food diet"],
["Budesonide slurry dose", "<span class='unv'>1 source</span>", "Merck"],
["PPI dose", "<span class='unv'>Not read</span>", "BSG 2022 403; ACG 2025 paywall"],
["Calculator", "<span class='pass'>Tested</span>", "eoecheck"]], "qc")}` }
]
});
