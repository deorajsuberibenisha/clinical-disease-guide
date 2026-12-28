/* Bhutan guidelines: Gastric Cancer Screening Programme leaflet, 2 pages, Ministry of Health. Our own summary. */
(function () {
const topics = [
{ id: "why", pg: "1", pdf: 1, t: "Who is at risk, and how to prevent it",
  one: ["Stomach cancer is the **commonest cancer of men** in Bhutan and the second of women, after the cervix. Most of it begins with a germ that can be killed."],
  b: [
    ["tb", "In 100,000 people a year (screening guideline)", ["", "New cases", "Deaths"], [["Men", "16.6", "8.3"], ["Women", "11.7", "5.2"]]],
    ["s", "Risk", ["**H. pylori**", "Much salt, salted food", "Tobacco", "Little fruit, vegetables and fibre", "Stomach cancer in the family"]],
    ["do", "First step: no cancer at all", ["Test and treat H. pylori", "Less salt, more fruit and vegetables", "Stop tobacco"]],
    ["do", "Second step: find it early", ["Look with the endoscope for a thin lining (atrophy), changed lining (metaplasia), dysplasia and early cancer"]]],
  cmp: [["Test and treat everybody?", "Yes, all adults of 18 to 75", "Taipei consensus 2025: treating H. pylori lowers the risk **at every age**, most before the lining has changed; offer it to all infected adults", "The young gain most: do not wait for symptoms", "same", ["taipei25"]],
    ["Does it stay away after treatment?", "Not mentioned", "Study in Dawakha, Bhutan: about 73 in 100 people had met the germ. Of 275 cured people looked at after 5 years, **97 in 100 were still free**", "Treatment is worth it here", "adds", ["dawakha26"]]],
  flag: ["The leaflet calls 8.3 and 5.2 **new cases**. In the <a href=\"#/bt/cascr/scope\">screening guideline</a> these are the **deaths**."] },
{ id: "test", pg: "1–2", pdf: 2, t: "H. pylori: test, treat, prove the cure",
  one: ["**18 to 75 years: stool antigen test**, also without symptoms. Every positive person is treated and tested again after 3 months."],
  b: [
    ["s", "Tests", ["Without endoscope: stool antigen, urea breath test", "From a sample of the lining: rapid urease, microscope, culture"]],
    ["do", "The way", ["Stool antigen positive: **triple treatment, 2 weeks**", "Stool antigen after **3 months**", "Still positive: **bismuth quadruple treatment, 2 weeks**", "Stool antigen after 3 months", "Still positive: **endoscopy**"]],
    ["s", "Before the test", ["Medicines and doses, and how long to stop acid tablets and antibiotics: <a href=\"#/bt/cascr/hp\">H. pylori in the screening guideline</a>"]]],
  cmp: [["First treatment", "Triple, 14 days", "**Bismuth quadruple, 14 days**, when resistance is not known. Clarithromycin only when the germ is known to be sensitive", "Triple failed or clarithromycin taken before: bismuth now", "diff", ["acghp24"]],
    ["Cured in how many?", "No number", "Dawakha study: 78 in 100 of those who took it as told, 61 in 100 of all", "**The second test is not a formality**: 1 in 4 or 5 is not cured", "adds", ["dawakha26"]]] },
{ id: "scope", pg: "1–2", pdf: 2, t: "Endoscopy: who, and what comes next",
  one: ["**40 to 75 years with a high risk.** With alarm signs at any age, and at once."],
  b: [
    ["s", "High risk", ["Atrophic gastritis known", "H. pylori now or before", "Stomach cancer in the family", "Stomach trouble with alarm signs"]],
    ["red", "Alarm signs (added)", ["Weight loss, vomits again and again, black stool, anaemia, food gets stuck, lump"]],
    ["tb", "What the sample shows", ["Result", "Next"], [["Severe atrophy or metaplasia", "Endoscopy after **1 year**"], ["Dysplasia", "After **6 months**"], ["**Cancer**", "Cancer surgeon"], ["Nothing suspicious", "Treat H. pylori if it is there"]]],
    ["s", "The guideline is more exact", ["Mild or moderate atrophy 5 years; severe atrophy or metaplasia 3 years, 1 year with stomach cancer in the family: <a href=\"#/bt/cascr/scope\">what then?</a>"]],
    ["ref", "Ask", ["Health Help Center **112**"]]],
  cmp: [["Dysplasia seen", "Look again after 6 months", "ESGE 2025: a dysplasia that can be **seen** is taken out through the endoscope, not only watched", "Discuss each one with the endoscopist now", "diff", ["esgemaps"]],
    ["Endoscopy for the whole population", "People at high risk", "ESGE 2025: where more than 20 in 100,000 fall ill, every 2 to 3 years; 10 to 20: every 5 years if it pays; fewer: no", "Bhutan’s way, risk first, fits its numbers", "same", ["esgemaps"]]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/gastric.pdf", 0);
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "gastric", title: "Stomach cancer: the screening leaflet", subtitle: "H. pylori test and treatment from 18 years, endoscopy from 40 for those at risk", pdf: PDF, topics,
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["gastric-cancer-adult"], keywords: "gastric cancer stomach cancer H. pylori endoscopy atrophy metaplasia dysplasia",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Two programmes: <b>kill H. pylori in every adult</b>, and <b>look into the stomach of those at risk</b>.</p>
<div class="glance"><div><h4>18–75 years</h4><p>H. pylori test, treat, test again after 3 months.</p></div><div><h4>40–75 years, high risk</h4><p>Endoscopy.</p></div><div><h4>Alarm sign</h4><p>Endoscopy now, at any age.</p></div><div><h4>At home</h4><p>Less salt, no tobacco, more fruit and vegetables.</p></div></div>
${chart("From the stool test to the endoscope", [s("Stool antigen, 18 to 75 years"), a, d("Positive?"), a, b([["No", ok("Finished: salt, tobacco, food")], ["Yes", s("Triple treatment, 14 days"), a, d("Stool antigen after 3 months"), b([["Negative", ok("Cured")], ["Positive", s("Bismuth quadruple, 14 days"), a, d("Again after 3 months"), b([["Negative", ok("Cured")], ["Positive", e("Endoscopy")]])]])]])])}
<p>The full guideline with doses, pictures to take and reports: <a href="#/bt/cascr">Cancer screening</a>.</p>` },
top("why"), top("test"), top("scope"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Bhutan is among the first countries to test every adult. International groups now ask for the same where the cancer is common. The first treatment and the way with dysplasia have changed.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Why test people without pain?", "Most people with H. pylori feel nothing, and the cancer grows from the silent inflammation.")}
${qa("Student", "Can a blood test prove the cure?", "No. Antibodies stay for a long time after the germ is gone. Use stool antigen or breath test.")}
${qa("Intern", "Man of 28, stool antigen positive, well. Endoscopy?", "No. Treat for 14 days, test again after 3 months. Endoscopy for alarm signs or two failed treatments.")}
${qa("Intern", "Two treatments failed. A third course of the same tablets?", "No. Endoscopy with samples, culture if possible, and a specialist chooses the medicines.")}
${qa("Doctor", "Woman of 45, mother had stomach cancer, H. pylori cured last year.", "She stays at higher risk: endoscopy, samples, next visit by the result.")}
${qa("Case", "Man of 58, thin, black stool, Hb 7.9 g/dL.", O(["Not screening: he is ill", "Pressure, pulse, blood group, line; transfuse by need", "Endoscopy as soon as he is stable, several samples", "Cancer: surgeon. Benign ulcer: treat H. pylori and look again"]))}` },
refs("gastric", ["taipei25", "acghp24", "esgemaps", "dawakha26"])
]});
})();
