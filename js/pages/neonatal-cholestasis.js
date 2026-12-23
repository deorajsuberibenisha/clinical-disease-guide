/* Neonatal cholestasis (conjugated jaundice in infants) — NEW (batch N-259, 22 Dec 2026). Related: biliary-atresia, neojaundice-child, alpha-1-antitrypsin-deficiency, vitamin-k-deficiency-bleeding, cystic-fibrosis, hepatitis-child, thyroid-child, gilbert-syndrome, neosepsis-child, growth-monitoring. Sources (search summaries): NASPGHAN/ESPGHAN 2017 Guideline for the evaluation of cholestatic jaundice in infants (Fawaz et al., JPGN 2017;64:154–168; full text and summaries): test total and conjugated bilirubin in any infant jaundiced after 2 weeks (3 weeks if breastfed with normal exam and stool/urine colour); conjugated &gt; 1.0 mg/dL (17 µmol/L) pathological; stool pigment visualisation key; BA most common cause (25–40%); HIDA not a stand-alone test. Kasai timing, investigations and management details recalled, marked. Calculator: cholestasiscalc. */
registerPage({
id: "neonatal-cholestasis",
title: "Neonatal cholestasis (conjugated jaundice in infants)",
subtitle: "Prolonged jaundice is common, mostly unconjugated breast-milk jaundice. Conjugated (direct) hyperbilirubinaemia is NEVER physiological and needs urgent evaluation, mainly to find biliary atresia (BA) early. When to test: any jaundiced infant over 2 weeks old (formula-fed), or over 3 weeks if breastfed with a normal examination and normal stool and urine colour. Check total and conjugated bilirubin (NASPGHAN/ESPGHAN 2017). Conjugated bilirubin over 1.0 mg/dL (17 µmol/L) is pathological. (Many UK units use over 25 µmol/L or over 20% of total.) Red flags: pale or acholic stools (use a stool colour card), dark urine, hepatomegaly, splenomegaly, poor growth, bleeding (vitamin K deficiency, give IM vitamin K now). Causes: Biliary atresia: 25–40%. Kasai portoenterostomy outcomes are best before 45–60 days of age; Genetic: alpha-1 antitrypsin deficiency, Alagille syndrome, PFIC, cystic fibrosis; Infections: sepsis, UTI, CMV, TORCH, syphilis; Metabolic: galactosaemia (stop galactose), tyrosinaemia, hypothyroidism, hypopituitarism; Parenteral nutrition-associated; choledochal cyst; idiopathic neonatal hepatitis; Investigations (urgent, same week): LFT with GGT (high in BA), INR, glucose; Fasting abdominal ultrasound (absent or small gallbladder, triangular cord sign, choledochal cyst); Urine culture, TFT, cortisol, alpha-1 antitrypsin phenotype, galactosaemia screen, sweat test or CF genetics, TORCH or CMV PCR; Specialist: hepatobiliary scintigraphy (HIDA; not a stand-alone test), liver biopsy, intraoperative cholangiogram (definitive); Management: Urgent referral to paediatric hepatology; Vitamin K IM; fat-soluble vitamins (A, D, E, K); MCT-containing formula for growth; Ursodeoxycholic acid (for pruritus or bile flow); Treat the specific cause: Kasai for BA; liver transplant if Kasai fails;",
age: "Infants (first 3 months)", specs: ["neo","gi","paeds"],
keywords: ["neonatal cholestasis","conjugated hyperbilirubinaemia infant","prolonged jaundice 2 weeks","pale stools dark urine","stool colour card","biliary atresia Kasai","conjugated bilirubin 17 µmol/L","GGT biliary atresia","alpha-1 antitrypsin infant","Alagille syndrome","galactosaemia jaundice","NASPGHAN ESPGHAN 2017 cholestasis"],
related: ["biliary-atresia","neojaundice-child","alpha-1-antitrypsin-deficiency","vitamin-k-deficiency-bleeding","cystic-fibrosis","hepatitis-child","thyroid-child","gilbert-syndrome","neosepsis-child","growth-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Jaundice beyond 2 weeks (3 weeks if breastfed and well with normal stools) → measure total AND conjugated bilirubin; conjugated &gt; 17 µmol/L is pathological — look at the stools, give IM vitamin K, urgent ultrasound and LFT/GGT, and refer to paediatric hepatology the same week; biliary atresia needs Kasai before ~45–60 days.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>&gt; 2 weeks.</p></div>
<div><h4>Test</h4><p>Conjugated bili.</p></div>
<div><h4>&gt; 17 µmol/L</h4><p>Pathological.</p></div>
<div><h4>Stools</h4><p>Colour card.</p></div>
<div><h4>Give</h4><p>Vitamin K.</p></div>
<div><h4>BA</h4><p>Kasai early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Biliary atresia surgery requires urgent referral abroad — give parents a stool colour card at the newborn check and ask about pale stools at every visit; conjugated bilirubin is available at district hospital labs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time-critical: delayed BA diagnosis means liver failure ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired bile formation or flow; progressive biliary fibrosis in BA.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cut-off (17 µmol/L vs &gt; 20% of total).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Jaundice, pale stools, dark urine, hepatomegaly, bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Breast-milk jaundice (unconjugated), haemolysis, hypothyroidism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Split bilirubin, LFT/GGT, INR, US, cause screen.</li></ul>
` },

{ id: "staging", title: "Cholestasis tool", html: `
<p>Enter age and bilirubin: the tool checks for cholestasis and urgency.</p>
<div class="calc" data-calc="cholestasiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer; vitamins; cause-specific.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("vitamin_k")} IM; ursodeoxycholic acid; fat-soluble vitamins (${dr("cholecalciferol")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm on PN: PN-associated cholestasis.</li><li>Breastfed: still test if &gt; 3 weeks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["5-week-old, jaundiced, pale stools", "Urgent split bilirubin, US, hepatology"],["3-week breastfed, conjugated 8 µmol/L, yellow stools", "Breast-milk jaundice likely"],["Jaundice + bruising, INR 4", "Vitamin K now — cholestasis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Vitamin K bleeding (intracranial), cirrhosis, failure to thrive.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hepatology; growth and vitamins.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Jaundice > 2 weeks", [F.s("Total + conjugated bilirubin"), F.a, F.d("Conjugated > 17 µmol/L?"), F.b([["Yes", F.e("Vit K, US, GGT → hepatology")], ["No", F.e("Unconjugated pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as breast-milk jaundice without split", "Missed BA", "Always split"],["Not looking at stools", "Delay", "Colour card"],["No vitamin K", "Brain bleed", "Give early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Biliary atresia.")}
${qa("Intern/MO", "Threshold?", "Conjugated &gt; 17 µmol/L (1 mg/dL).")}
${qa("Specialist", "Kasai timing?", "Before ~45–60 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fawaz R, et al. NASPGHAN/ESPGHAN cholestatic jaundice guideline (JPGN 2017) (via search summary). <a href="https://papers.ucalgary.ca/paediatrics/assets/neonatal-cholestasis-naspghan-2017.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-2">Guideline summary (via search summary). <a href="https://guidelinecentral.com/guideline/9880" target="_blank" rel="noopener">Guideline Central</a></li>
<li id="ref-3">MSD Manual: neonatal cholestasis (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/neonatal-cholestasis" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Testing threshold, BA frequency", "<span class='warn'>Search summary</span>", "NASPGHAN/ESPGHAN 2017"],["Kasai timing, work-up, treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cholestasiscalc"]], "qc")}
` }
]
});
