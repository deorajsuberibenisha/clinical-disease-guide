/* Bhutan guidelines: Guideline for screening gastric cancer, cervical cancer and breast cancer, Health Flagship Project (final revision August 2021), with the gastric cancer leaflet. Our own summary; pages are printed page numbers (PDF page = printed page) */
(function () {
const LEAF = "<a href=\"pdf/bt/gastric.pdf\" target=\"_blank\" rel=\"noopener\">leaflet on gastric cancer</a>";
const topics = [
{ id: "why", pg: "4–6", pdf: 4, t: "Why these three cancers?",
  one: ["Stomach, cervix and breast: **common in Bhutan, and curable if found early**. Stomach and cervix can even be prevented."],
  b: [
    ["tb", "Cancer in Bhutan (registry 2014–2018)", ["What", "Men", "Women"], [["New cases per 100,000", "64", "90"], ["Danger of any cancer in life", "1 in 11", "1 in 9"], ["Most common", "Stomach, oesophagus, liver, lung, rectum", "Cervix, stomach, breast, thyroid, ovary"], ["Deaths per 100,000", "31", "32"], ["Most deaths", "Stomach, oesophagus, liver, lung, gallbladder", "Cervix, stomach, lung, ovary, liver"]]],
    ["s", "Where", ["Stomach: Paro, Wangdue Phodrang, Punakha, Trashigang, Haa", "Cervix: Trashigang, Mongar, Wangdue Phodrang, Chhukha, Samtse", "62% were sent abroad"]],
    ["s", "Goals of the flagship project", ["Everybody 18–75 tested for H. pylori, all positive treated", "High risk: endoscopy", "All women in the target group screened for cervix and breast, all positive treated"]]] },

{ id: "hp", pg: "7–9", pdf: 7, t: "H. pylori: test, treat, test again",
  one: ["**18 to 75 years: stool antigen test.** Positive: treat 14 days, **test again after 3 months**."],
  b: [
    ["s", "Why", ["H. pylori lives in the stomach of 66–82 of 100 Bhutanese, and the types here are dangerous", "Other causes: salt and salted food, tobacco, alcohol, little fibre, family"]],
    ["s", "Tests", ["**Stool antigen** (used for the programme)", "Urea breath test, urease test on a biopsy, histology, culture"]],
    ["dose", "First treatment, 14 days (CAP)", [
      ["Clarithromycin", [["Dose", "500 mg twice a day"]]], ["Amoxicillin", [["Dose", "1 g twice a day"]], "Penicillin allergy: **tinidazole 500 mg twice a day** instead."], ["Pantoprazole", [["Dose", "40 mg twice a day"]], "Half an hour before food (added)."]]],
    ["dose", "Still positive: second treatment, 14 days", [
      ["Tetracycline", [["Dose", "500 mg **4 times** a day"]], "Not in pregnancy, breastfeeding (added)."], ["Bismuth", [["Subsalicylate", "520 mg 4 times a day"], ["or subcitrate", "120 mg, 1 tablet 4 times a day"]], "Black stool is harmless (added)."], ["Tinidazole", [["Dose", "500 mg twice a day"]], "No alcohol (added)."], ["Pantoprazole", [["Dose", "40 mg twice a day"]]]]],
    ["s", "Still positive after both", ["Endoscopy, biopsy, **culture and resistance test**"]],
    ["s", "Before you start", ["**Ask about penicillin allergy.** Rash, swelling, hard to breathe: stop, call 112", "Added: pregnancy: wait until after birth and breastfeeding", "Added: clarithromycin and simvastatin, colchicine or QT medicines: dangerous together", "Added: before the control test **no pantoprazole for 2 weeks, no antibiotic for 4 weeks**, otherwise falsely negative"]]],
  cmp: [["First treatment", "Clarithromycin triple", "ACG 2024: **bismuth quadruple first**; clarithromycin only if a test shows that it works", "Where clarithromycin resistance is common, more fail. Never treat without the control test", "diff", ["acghp24"]],
    ["Control", "After 3 months", "ACG: at least 4 weeks after the end", "Both correct", "same", ["acghp24"]],
    ["Mass treatment", "All from 18 to 75", "IARC: test and treat in countries with much gastric cancer, as an organised programme", "Bhutan belongs to the first countries doing it", "same", ["iarchp"]]],
  rel: [["functional-dyspepsia", "Dyspepsia"]] },

{ id: "scope", pg: "9–13", pdf: 9, t: "Stomach: who needs an endoscopy, and what then?",
  one: ["**40 to 75 years with a risk.** At any age with alarm signs or if H. pylori resists two treatments. 22 pictures, at least 3 biopsies of a suspicious place."],
  b: [
    ["s", "Risk (40–75 years)", ["H. pylori now or earlier", "Atrophic gastritis known", "Stomach cancer in the family", "Dyspepsia **with alarm signs** (added: weight loss, vomiting, black stool, anaemia, cannot swallow, lump)", "Tobacco, alcohol"]],
    ["s", "On the day", ["Consent; HIV, hepatitis B and C test before", "Whole stomach in a fixed order, **22 places**, picture of each", "Suspicious: 3 biopsies or more", "Number from DHIS-2 on the sample"]],
    ["tb", "Result, next endoscopy", ["Biopsy", "Do"], [
      ["Mild or moderate atrophy", "Again in **5 years**"], ["Severe atrophy or intestinal metaplasia", "**3 years**; with stomach cancer in the family **1 year**"], ["Low-grade dysplasia", "1 year"], ["High-grade dysplasia", "6 months; **see the warning**"], ["High-grade dysplasia and it looks like cancer", "Surgeon"], ["Cancer", "CT of the abdomen, cancer surgeon"]]],
    ["tb", "What the report must say", ["Place", "Words"], [["Oesophagus", "Normal, growth, polyp, Barrett"], ["Stomach", "Normal, gastritis, erosion, ulcer, atrophy, suspicious, polyp, growth"], ["Duodenum", "Normal, deformed, duodenitis, ulcer; second part: polyp, growth"], ["Biopsy", "Erosion, ulcer, inflammation, H. pylori, **atrophy (grade), metaplasia (complete or not), dysplasia (low, high)**, cancer (in the mucosa, invasive)"]]]],
  flag: ["**High-grade dysplasia: do not simply wait 6 months.** It often is an early cancer already. Today: second look at once by an expert, and removal through the endoscope.",
    "The " + LEAF + " differs from the guideline: metaplasia always 1 year, any dysplasia 6 months. The guideline is more exact.",
    "The same leaflet calls 8.3 and 5.2 per 100,000 the number of **new cases**. In the guideline these are the **deaths**; new cases are 16.6 in men and 11.7 in women.",
    "Page 10 prints the line on metaplasia with family history twice."],
  cmp: [["Dysplasia", "Low grade 1 year, high grade 6 months", "ESGE 2025: a visible place with dysplasia, low or high grade, should be **removed** (endoscopic dissection)", "Refer both to a centre", "diff", ["esgemaps"]],
    ["Severe atrophy, metaplasia", "3 years; 1 year with family", "ESGE 2025: extensive changes every **3 years**; mild ones only in the antrum: no control needed", "Mild atrophy: 5 years or none", "same", ["esgemaps"]]],
  rel: [["gastric-cancer-adult", "Stomach cancer"]] },

{ id: "breast", pg: "16–19", pdf: 16, t: "Breast: risk, signs, examination",
  one: ["**A lump is cancer until shown otherwise.** Breast cancer is third in Bhutanese women: 6.8 per 100,000."],
  b: [
    ["s", "Risk", ["Family with breast, ovary or womb cancer; BRCA1, BRCA2, p53", "No child by 40, first child late, early first and late last period", "Pill or hormones over 10 years; radiation of the chest", "Alcohol, overweight, little movement, tobacco", "**Most women with breast cancer have none of these**"]],
    ["s", "Protects", ["Pregnancy before 30, breastfeeding"]],
    ["red", "Signs", ["Lump in breast or armpit", "Nipple: drawn in, discharge (added: bloody), eczema", "Skin thick, red, like orange peel; shape changed", "Pain (seldom cancer alone, added)"]],
    ["s", "Self-examination", ["Good to know the own breast. **Not a screening test**"]],
    ["s", "Examination by a doctor", ["For every woman **with a sign**. Not for screening of healthy women at normal risk"]]],
  flag: ["Page 16 says that examination by hand could be used for screening where money is short; page 19 says not to use it. Page 19 is the rule of the programme."],
  rel: [["breast-cancer-adult", "Breast cancer"], ["benign-breast", "Harmless breast changes"], ["hereditary-breast-ovarian-cancer", "Inherited breast and ovarian cancer"]] },

{ id: "mammo", pg: "20–24", pdf: 20, t: "Mammography: whom, and what does BI-RADS mean?",
  one: ["Women **40–65 with a risk**, over 40 with a sign, from 45 if they want. Always together with ultrasound."],
  b: [
    ["tb", "BI-RADS", ["Number", "Means", "Do"], [
      ["0", "Not complete", "More pictures, old pictures"], ["1", "Normal", "Next screening"], ["2", "Harmless", "Next screening"], ["3", "Probably harmless, up to 2% cancer", "Booklet: again in 12 months. **See the warning**"], ["**4**", "Suspicious, 2–95%", "**Biopsy**"], ["**5**", "Over 95%", "**Biopsy**, armpit"], ["6", "Cancer proved", "Surgeon"]]],
    ["s", "Chalk spots (microcalcifications)", ["Harmless: next mammography", "Suspicious: core needle biopsy, guided", "Cancer: wire or isotope into the place, operation, then yearly control"]],
    ["tb", "Other pictures", ["Test", "For"], [["Ultrasound", "Lump that is felt; cyst or solid; dense breast; needle guide"], ["MRI", "Dense breast in the young, unclear mammography, other breast"], ["CT", "Staging, after the biopsy"]]],
    ["s", "Biopsy", ["Fine needle, **core needle**, open. Consent in writing", "Armpit: node cancer → take out the nodes; no node cancer → sentinel node"]],
    ["s", "Tell her before", ["Low X-ray dose, short pressure", "It may find something harmless, or miss a cancer. **New lump: come at once, whatever the last picture said**"]],
    ["s", "Treatment when early", ["Lump out with an edge, sentinel node, radiation, hormones; or whole breast"]]],
  flag: ["**BI-RADS 3 after 12 months is too late.** Usual: diagnostic pictures again after **6 months**, then 12 and 24.",
    "Figure 2 begins only with chalk spots. A mass, a distorted place or a big node without chalk needs a biopsy as well.",
    "Page 20 explains “over-diagnosed” as “false positive”. False positive = alarm without cancer. Over-diagnosis = real cancer that would never have harmed her.",
    "Page 24: taking out the lump alone is seldom enough; radiation and the nodes belong to it."],
  cmp: [["Age", "40–65 with risk; from 45 if wanted", "USPSTF 2024: all women **40–74, every 2 years**", "Bhutan has few machines: signs and risk first", "diff", ["uspstfbr24"]]],
  rel: [["breast-imaging-interpretation", "Reading breast pictures"]] },

{ id: "cervix", pg: "25–27", pdf: 25, t: "Cervix: why HPV test instead of Pap smear?",
  one: ["Most common cancer of Bhutanese women: 20.5 per 100,000, mostly at 40–49 years. The HPV test finds over **90%** of the dangerous changes, the Pap smear about **50%**."],
  b: [
    ["s", "How it comes", ["HPV is common after the first sexual contacts; the body clears it in 2–3 years", "In 10–20 of 100 it stays; after many years pre-cancer, then cancer", "More danger: first sex or birth early, many partners, many births, **tobacco, HIV**, pill for long"]],
    ["red", "Signs (late)", ["Bleeding **after sex, between periods, after menopause**", "Bad-smelling discharge", "Pelvis or leg pain, swollen legs, urine or stool from the vagina, kidney failure", "**With signs: look with the speculum and biopsy now**, no screening test (added)"]],
    ["tb", "Goal of WHO by 2030", ["Number", "What"], [["90%", "Girls vaccinated against HPV (Bhutan: over 90%)"], ["70%", "Women tested with a good test"], ["90%", "Ill women treated"]]],
    ["tb", "Two tests", ["HPV DNA", "Cytology in fluid (LBC)"], [["Finds more, misses few", "Tells who among the HPV positives is in danger"], ["Not under 30: too many harmless infections", "Better slides than the old smear"], ["Again only after 5 years", "The same sample serves both"], ["**She may take the sample herself**", ""]]]],
  flag: ["Page 25 prints deaths as 5.3 “per 1000,000”. It must be per **100,000**."],
  rel: [["cervical-cancer-adult", "Cancer of the cervix"]] },

{ id: "hpv", pg: "26–29, 33", pdf: 28, t: "Cervix: the way from the test to the treatment",
  one: ["Women **30 to 65**: HPV test every **5 years**. HPV **16 or 18: colposcopy** at once. Other types: cytology decides."],
  b: [
    ["tb", "Result", ["HPV", "Do"], [["Negative", "Again in 5 years"], ["**16 or 18**", "Colposcopy"], ["Other high-risk type, cytology **not** normal", "Colposcopy"], ["Other type, cytology normal", "Both tests in **12 months**: one of them positive → colposcopy; both negative → 5 years"]]],
    ["tb", "Special", ["Woman", "Do"], [["**HIV, immunity medicine**", "From **25 years, every 3 years**"], ["Under 30", "Only if already in screening or treated for pre-cancer"], ["Menstruation", "Wait"], ["Pregnant", "6 weeks after birth or miscarriage"], ["Womb removed for another reason", "No test, if the histology showed no pre-cancer"], ["Does not want the examination", "Takes the sample herself"], ["Vaccinated", "Screening **stays necessary**"]]],
    ["tb", "Treatment of pre-cancer", ["Way", "What"], [["Destroy", "Cold (cryotherapy), heat (thermocoagulation)"], ["Cut out", "**LEEP**, knife cone"], ["Womb out", "Only if nothing else is possible"]]],
    ["s", "Reports", ["Cytology: Bethesda. Colposcopy: Swede score. Biopsy: CAP; **result in 2 weeks**, one person follows it up", "Enter into DHIS-2"]]],
  cmp: [["Interval", "5 years", "WHO 2021: every 5–10 years, from 30", "Same", "same", ["whocx21"]],
    ["HIV", "From 25, every 3 years", "WHO: from 25, every 3–5 years, always with a second test before treatment", "Same", "same", ["whocx21"]],
    ["Second test", "Type 16/18, then cytology", "WHO 2024 also allows **dual-stain cytology**", "Not in the Bhutan programme", "adds", ["whocx24"]]],
  rel: [["cervical-screening-results", "Results of cervical screening"]] },

{ id: "things", pg: "13, 15, 24, 30–34", pdf: 30, t: "Staff, equipment, telling people",
  one: ["Lists for the hospital that plans a programme."],
  b: [
    ["tb", "Need", ["For", "People", "Things"], [
      ["Stomach", "Endoscopist, nurse, pathologist, technicians", "Endoscope, stool kits, pathology"],
      ["Breast", "Radiologist, surgeon, pathologist, radiographer, nurse", "Digital mammography with stereotactic biopsy, ultrasound, gamma probe, X-ray for the specimen"],
      ["Cervix", "Gynaecologist, nurse, pathologist, cytology and histology technicians", "HPV machine, brushes, medium, LBC machine, stains"]]],
    ["tb", "Cervix: trays", ["For", "Things"], [
      ["Colposcopy", "Speculum, small biopsy forceps, saline, acetic acid, Lugol, Monsel, formalin"],
      ["Cold", "Gun, probes, CO₂ or N₂O, 5% acetic acid, gel, clock"],
      ["Heat", "Thermocoagulator, probes"],
      ["LEEP", "Cautery, speculum with smoke pipe, loops, ball, Monsel, local anaesthetic, long 23–24G needle"],
      ["Knife cone", "Sims speculum, blade 11, curette, long needle holder, suture, adrenaline, Monsel"]]],
    ["s", "Tell people", ["Train health workers; TV, events, local talks", "Less salt, no tobacco, fruit and vegetables, HPV vaccine"]]],
  flag: ["Page 31 lists “5% acetic acid **or Monsel’s** solution” for LEEP. For finding the place it must be acetic acid or **Lugol’s iodine**; Monsel’s stops bleeding."] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/cascr.pdf", 0);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}, <a href="#/fdb/pantoprazole">pantoprazole</a>, <a href="#/fdb/tinidazole">tinidazole</a>.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "cascr", title: "Screening for stomach, cervix and breast cancer: Bhutan guideline 2021", pdf: PDF, topics,
subtitle: "H. pylori test and treatment, endoscopy, mammography, HPV test; with the leaflet on gastric cancer",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["gastric-cancer-adult", "breast-cancer-adult", "cervical-cancer-adult", "cervical-screening-results", "cancer-screening-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Guideline of the Health Flagship Project, final revision August 2021. The ${`<a href="pdf/bt/gastric.pdf" target="_blank" rel="noopener">leaflet on gastric cancer</a>`} is included here. Screening is for people <b>without signs</b>. Whoever has signs needs an examination now. Lines with “Added” are not in the guideline.</p>
<div class="glance">
<div><h4>18–75 years</h4><p>H. pylori stool test.</p></div>
<div><h4>Positive</h4><p>14 days, test again after 3 months.</p></div>
<div><h4>40–75 with risk</h4><p>Endoscopy.</p></div>
<div><h4>Women 30–65</h4><p>HPV test every 5 years.</p></div>
<div><h4>HPV 16, 18</h4><p>Colposcopy.</p></div>
<div><h4>HIV</h4><p>HPV test from 25, every 3 years.</p></div>
<div><h4>Women 40–65 with risk</h4><p>Mammography.</p></div>
<div><h4>BI-RADS 4, 5</h4><p>Biopsy.</p></div>
</div>
${chart("What does this person need?", [d("Any sign? Lump, bleeding, weight loss, black stool"), a, b([["Yes", e("Examine now, no screening")], ["No", s("By age and sex")]]), a, b([["Everybody 18–75", s("H. pylori stool test")], ["40–75 with risk", s("Endoscopy")], ["Women 30–65", s("HPV test")], ["Women 40–65 with risk", s("Mammography")]]), a, ok("Write into DHIS-2, tell her or him the next date")])}` },
top("why"),
top("hp", chart("H. pylori", [s("Stool antigen, 18–75 years"), a, b([["Negative", ok("Finished")], ["Positive", s("Triple treatment 14 days. From 40 years also endoscopy"), a, s("Test again after 3 months"), b([["Negative", ok("Cured")], ["Positive", s("Bismuth treatment 14 days, test after 3 months"), b([["Negative", ok("Cured")], ["Positive", e("Endoscopy, biopsy, culture")]])]])]])]), drugs(["clarithromycin", "clarithromycin"], ["amoxicillin", "amoxicillin"], ["omeprazole", "omeprazole"], ["tetracycline", "tetracycline"], ["metronidazole", "metronidazole"])),
top("scope", chart("After the endoscopy", [d("Biopsy?"), a, b([["Mild, moderate atrophy", s("5 years")], ["Severe atrophy, metaplasia", d("Stomach cancer in the family?"), b([["Yes", s("1 year")], ["No", s("3 years")]])], ["Low-grade dysplasia", s("1 year; today rather expert centre")], ["High-grade dysplasia", e("Expert at once, remove (booklet: 6 months)")], ["Cancer", e("CT, surgeon")]])])),
top("breast"),
top("mammo", chart("Breast: from the picture to the treatment", [s("Mammography with ultrasound"), a, b([["1, 2", ok("Next screening")], ["0", s("More pictures")], ["3", s("Again in 6 months (booklet: 12)")], ["4, 5, or a suspicious lump", e("Core needle biopsy"), b([["Harmless", s("Does it fit the picture? Then control")], ["Cancer", s("Mark with wire, look at the armpit"), b([["Node positive", e("Operation + take out nodes")], ["Node negative", s("Operation + sentinel node")]])]])]])])),
top("cervix"),
top("hpv", chart("HPV test", [s("Woman 30–65 (HIV: from 25)"), a, d("High-risk HPV?"), b([["No", ok("5 years (HIV: 3)")], ["Yes", d("Which type?"), b([["16 or 18", e("Colposcopy")], ["Other", d("Cytology?"), b([["Not normal", e("Colposcopy")], ["Normal", s("HPV and cytology after 1 year"), b([["Both negative", ok("5 years")], ["One positive", e("Colposcopy")]])]])]])]]), a, s("Colposcopy: treat the pre-cancer")])),
top("things"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The way for the cervix fits WHO. For the stomach the first treatment of H. pylori and the waiting time in dysplasia have changed since. For the breast others invite all women, Bhutan those at risk.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Which germ causes stomach cancer?", "Helicobacter pylori.")}
${qa("Student", "Which virus causes cancer of the cervix?", "HPV, above all types 16 and 18.")}
${qa("Student", "Does every HPV infection become cancer?", "No. In 80 to 90 of 100 women it goes away.")}
${qa("Student", "Why no HPV test under 30?", "Many have it for a short time and lose it. She would be frightened and treated for nothing.")}
${qa("Student", "BI-RADS 4?", "Suspicious: biopsy.")}
${qa("Student", "Self-examination: is it screening?", "No. It helps to notice a change early.")}
${qa("Student", "She is vaccinated against HPV. Test?", "Yes, from 30. The vaccine does not cover all types.")}
${qa("Intern", "H. pylori positive, allergy to penicillin.", "Tinidazole 500 mg twice a day in place of amoxicillin.")}
${qa("Intern", "He took pantoprazole until yesterday, control test negative.", "Not reliable. Stop for 2 weeks and test again.")}
${qa("Intern", "Stool black on the second treatment.", "Bismuth. Well, normal pulse, not sticky and smelly: harmless. Otherwise blood count.")}
${qa("Intern", "She has her period on the screening day.", "Give a new date.")}
${qa("Intern", "HPV other type, cytology normal.", "Both tests again in 12 months.")}
${qa("Doctor", "High-grade dysplasia in the antrum. Again in 6 months?", "No. Expert endoscopy now, removal. It may already be cancer.")}
${qa("Doctor", "BI-RADS 3. The booklet says 12 months.", "Usual is 6 months, then 12 and 24. If she cannot come reliably, biopsy.")}
${qa("Doctor", "Lump clearly felt, mammography normal.", "Ultrasound and biopsy. A normal picture does not exclude cancer.")}
${qa("Doctor", "Metaplasia, sister had stomach cancer.", "Endoscopy again in 1 year, H. pylori out, tobacco and salt.")}
${qa("Case", "Man, 52 years, Paro, no pain, brother had stomach cancer, stool test positive.", O(["Allergy? Other medicines?", "Triple treatment 14 days", "Endoscopy: 22 places, biopsies", "Severe atrophy: again in 1 year, because of his brother", "Stool test after 3 months, 2 weeks without pantoprazole", "Family tested too; salt, tobacco"]))}
${qa("Case", "Woman, 34 years, HIV, last test never.", O(["HPV test now, she may take it herself", "HPV 16: colposcopy", "Pre-cancer: treat, LEEP or destroy", "Again after 12 months, then every 3 years", "HIV treatment well taken"]))}
${qa("Case", "Woman, 45 years, bleeding after sex for 3 months. Asks for an HPV test.", O(["Not screening: speculum today", "A growth: biopsy, not a smear", "Haemoglobin, kidney, HIV", "Gynaecologist this week"]))}
${qa("Case", "Woman, 48 years, bloody discharge from one nipple, no lump.", O(["Examine both breasts and armpits", "Mammography and ultrasound", "Refer to the breast surgeon, also if the pictures are normal", "Think of papilloma, ductal cancer"]))}` },
refs("cascr", ["acghp24", "iarchp", "esgemaps", "uspstfbr24", "whocx21", "whocx24"])
]});
})();
