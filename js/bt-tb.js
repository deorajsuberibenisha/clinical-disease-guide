/* Bhutan guidelines: Integrated National Guidelines for Management of Tuberculosis, 8th edition, 2024 update. Our own summary; pages are the large printed page numbers (PDF page = printed + 11) */
(function () {
const topics = [
{ id: "burden", pg: "1–3", pdf: 12, t: "TB in Bhutan: the numbers and the plan",
  one: ["About **1300 people** fall ill each year and only **864** were found in 2023. Resistance to rifampicin is common even in people **never treated before**: 13 of 100. So every patient needs a resistance test on day one."],
  b: [
    ["tb", "How big is the problem? (WHO estimate, Global TB Report 2023)", ["", "People a year", "Per 100,000"], [
      ["All TB", "1300 (980–1600)", "164"], ["Resistant to rifampicin (RR/MDR)", "170 (120–220)", "22"], ["Deaths", "230 (150–320)", "30"]]],
    ["s", "Found in 2023", ["864 patients, 61 to 63 of them with RR/MDR-TB", "More than 80% from eight districts: Thimphu, Chukha, Mongar, Samtse, Sarpang, Samdrup Jongkhar, Paro, Wangdue Phodrang", "58.5% were 15 to 34 years old", "Outside the lung: 38% in 2022. The guideline thinks this is **too many**: lymph nodes are often called TB without proof", "Children: 3.9% in 2022, though 5 to 15% is expected. Children are missed"]],
    ["tb", "Rifampicin resistance in the national survey", ["Year", "New patients", "Treated before"], [["2019", "14.7%", "9.4%"], ["2020", "11.6%", "22.9%"], ["2021", "11.1%", "8.8%"], ["2022", "10.7%", "10.2%"]]],
    ["s", "What the survey means", ["Resistant TB is **passed from person to person**. It is not only the result of poor treatment"]],
    ["s", "Aims for 2024–2028", ["New TB down 5% every year from 2027; RR/MDR-TB the same", "Deaths halved between 2024 and 2028", "Children more than 5% of all patients found, from 2026", "50% more people on preventive treatment each year", "By 2026, study the gap between estimated and found patients"]],
    ["s", "Infection is not disease", ["**TB infection:** the germ sleeps in the body. No illness, not infectious", "**TB disease:** the person is ill, or has changes on X-ray without feeling ill", "About 1 in 10 infected people falls ill in a lifetime; more with HIV, poor food or other illness"]]],
  cmp: [["The world now", "Quotes 2022 data: 10.6 million ill, 1.3 million deaths", "WHO report 2026: about 10.6 million ill and **1.13 million deaths** in 2025", "Fewer die, but the number who fall ill hardly moves", "adds", ["gtb26"]]],
  flag: ["Table 1.1 has the heading “thousands”, but 170 and 230 are plain numbers of people, not thousands.", "Page 1 gives 63 patients with resistant TB in 2023, page 2 gives 61."],
  rel: [["tb-adult", "Tuberculosis, adults"]] },

{ id: "suspect", pg: "4, 15–18", pdf: 26, t: "Who might have TB? Symptoms and screening",
  one: ["**Cough for 2 weeks, or any cough with fever, night sweats, weight loss, blood or chest pain, or a suspicious X-ray:** send a sample for Xpert. No cough is needed if the X-ray looks like TB."],
  b: [
    ["tb", "Presumptive TB: any one row is enough", ["Sign", "Detail"], [
      ["Cough alone", "2 weeks or longer"], ["Cough of any length", "With fever, night sweats, weight loss, coughing blood **or** chest pain"], ["Chest X-ray", "Changes that suggest TB, even with no symptoms"]]],
    ["s", "TB outside the lung", ["Lymph nodes: swelling", "Joint: pain and swelling. Spine: X-ray changes, with or without weakness", "Meningitis: headache, fever, stiff neck, then confusion; sometimes seizures", "Pleural effusion: fever, chest pain, short of breath", "A physician or specialist should make this diagnosis"]],
    ["s", "Look for TB actively in", ["People at home with a patient, and other close contacts", "People with HIV, **at every visit**", "Workers, past or present, exposed to silica dust", "Prisons; also think of monasteries, nunneries, schools, poor or remote communities, migrants", "People with an old untreated scar on the X-ray"]],
    ["s", "How to screen", ["Questions about symptoms **and** chest X-ray, also with a mobile van and computer (AI) reading", "X-ray or symptoms suggest TB: Xpert. Neither, but strong suspicion: Xpert too", "HIV: a C-reactive protein above 5 mg/L may be used as a screening test", "Screening everybody in the country is **not** advised"]]],
  cmp: [
    ["Adults with HIV", "Symptoms, X-ray, CRP above 5 mg/L", "WHO: the same tools: four symptoms, CRP, X-ray, or a molecular test", "Ask the four questions at every visit: cough, fever, weight loss, night sweats", "same", ["whotb"]],
    ["X-ray read by computer", "Planned for the mobile van", "WHO accepts computer reading for people of **15 and over**", "Do not rely on it in children", "adds", ["whotb"]]],
  rel: [["chronic-cough-adult", "Long cough"], ["haemoptysis-adult", "Coughing blood"]] },

{ id: "algo", pg: "18–20, 37–38", pdf: 29, t: "Making the diagnosis: Xpert first",
  one: ["**Xpert MTB/RIF is the first test for everyone, with a chest X-ray.** It shows TB and rifampicin resistance together. If TB is found, a second test (Xpert MTB/XDR) looks for resistance to isoniazid and the fluoroquinolones."],
  b: [
    ["do", "Hospital with Xpert", ["Xpert on sputum and a chest X-ray.", "TB found, rifampicin works: start **first-line treatment today**. Send a sample for Xpert MTB/XDR.", "TB found, rifampicin resistant: repeat Xpert on a **fresh sample**. Resistant again: start resistant-TB treatment without delay, and send Xpert MTB/XDR.", "Send all positive samples to the national laboratory (RCDC) for culture and drug tests."]],
    ["do", "Hospital without Xpert", ["Chest X-ray and **2 sputum smears**. Ship a sample to the nearest Xpert site.", "Smear positive: start first-line treatment now, and change if Xpert shows resistance.", "Smear negative: wait for Xpert."]],
    ["tb", "Read the Xpert result", ["Result", "What to do"], [
      ["TB not found", "Usually no TB. If you still suspect it strongly, look further: the doctor decides"],
      ["TB, no rifampicin resistance", "First-line treatment. Second test for isoniazid. If isoniazid does not work: change the regimen"],
      ["TB **with** rifampicin resistance", "BPaLM if suitable. Second test for fluoroquinolones: if resistant, leave out moxifloxacin"],
      ["Error or invalid", "Repeat; send culture and wider drug tests at the same time"]]],
    ["s", "Cannot cough up sputum", ["Bronchoscopy with washing (BAL): Xpert and culture", "Children: sputum, stomach fluid, nose-throat fluid **or stool**"]],
    ["s", "Not lung", ["Xpert Ultra on lymph node, pleural, belly, heart sac or joint fluid, or urine", "HIV and TB spread through the body: Xpert Ultra may also be done on blood"]],
    ["red", "Never", ["Do not use Xpert to see whether treatment works. It can stay positive after cure, because it also finds dead germs"]]],
  cmp: [
    ["First test", "Xpert for all", "WHO: a rapid molecular test for all", "Smear alone misses many patients and says nothing about resistance", "same", ["tbdx25"]],
    ["HIV", "Xpert and X-ray; urine LAM is not mentioned", "WHO 2025: test **sputum and urine LF-LAM together** in adults and adolescents with HIV", "Very ill with HIV: if LAM is available, a urine sample can give the answer the same day", "diff", ["tbdx25"]],
    ["Children", "One of several samples", "WHO 2025: test **two kinds together**, for example a respiratory sample and stool", "One negative stool does not exclude TB", "adds", ["tbdx25"]],
    ["No sputum", "Bronchoscopy", "WHO now also accepts **tongue swabs** in adults and adolescents who cannot give sputum. They find fewer patients than sputum", "Not yet Bhutan practice", "adds", ["tbdx25"]]],
  flag: ["Page 20 says smear is not used to make the diagnosis. Page 18 and figure 3.2 still ask for 2 smears in hospitals without Xpert. Follow the figure: smear while waiting, Xpert for every patient."],
  rel: [["tb-adult", "Tuberculosis, adults"], ["tb-child", "Tuberculosis, children"]] },

{ id: "lab", pg: "20–30", pdf: 31, t: "Samples, laboratories and waiting times",
  one: ["Sample to the Xpert site **within 48 hours**; result **within 2 days** after it arrives. Later than 48 hours: freezer below 0 °C. Never later than 3 days."],
  b: [
    ["tb", "How long does it take?", ["Test", "In the laboratory", "In all"], [
      ["Smear", "24–48 hours", "2 days"], ["Xpert MTB/RIF", "24 hours", "48 hours; 5 days if shipped"], ["Xpert MTB/XDR (10-colour)", "24 hours", "48 hours; 5 days if shipped"],
      ["Culture, solid", "2–8 weeks", "9 weeks"], ["Culture, liquid", "8–10 days if smear positive, 2–6 weeks if negative", "2 months"], ["Drug test, solid", "4–6 weeks", "3 months"], ["Drug test, liquid", "2 weeks", "10 weeks"], ["Skin test for infection", "48–72 hours", "72 hours"]]],
    ["s", "Xpert sites", ["Thimphu: national referral hospital, RCDC*, Gidakom*, Lungtenphu", "Phuentsholing*, Gelephu*, Mongar*, Samdrup Jongkhar, Samtse, Wangdue, Trashigang, Nganglam", "Planned: Tsirang, Bumthang, Paro, Yebilaptsa, Pemagatshel", "* has a 10-colour machine for Xpert MTB/XDR"]],
    ["tb", "Three levels of laboratory", ["Level", "Work"], [
      ["District and 10-bed hospitals", "Xpert or smear; ship all positives to RCDC"], ["National and regional referral hospitals", "Xpert, and Xpert MTB/XDR on every positive"], ["National TB Reference Laboratory, RCDC", "Culture, drug tests, quality checks. Second-line tests abroad: Bangkok"]]],
    ["s", "Transport", ["By post, hospital vehicle, ambulance or in person; the hospital arranges it"]],
    ["s", "What Xpert MTB/XDR tests", ["Isoniazid, fluoroquinolones, ethionamide and second-line injections"]],
    ["s", "Biopsies", ["Put the tissue in **normal saline, never formalin**, if you want culture. Send cold to RCDC", "Now done only at the national referral hospital (Xpert) and RCDC (culture)"]],
    ["tb", "Quality targets", ["What", "Target"], [["Cultures done", "Over 90% of samples received"], ["Drug tests done", "Over 80% of positive cultures"], ["Outside quality test passed", "Over 90%"], ["Reports on time", "100%"], ["Samples refused", "Under 1%"], ["Smear positive but culture negative", "10–15%"], ["Xpert tests", "Over 2400 a year"]]],
    ["s", "Outside checks", ["Smear: test panel and visit once a year, slides read again every 3 months", "Xpert: panel once a year. RCDC itself is checked by Nepal and Thailand"]]],
  flag: ["The guideline asks for saline. “Never formalin” is our addition: formalin kills the germ, so culture becomes impossible. Send a second piece in formalin for histology.", "The number of Xpert sites is given as 13 on some pages and 14 on others."] },

{ id: "classify", pg: "4–14", pdf: 15, t: "Naming the case: site, history, resistance",
  one: ["Every patient gets **five labels**: proven or clinical, lung or not lung, new or treated before, resistance, HIV. They decide the treatment."],
  b: [
    ["tb", "Proven or clinical", ["Label", "Means"], [
      ["Bacteriologically confirmed", "Xpert, smear or culture positive. **Report every one**, even before treatment starts"],
      ["Smear-positive lung TB", "2 positive smears, or 1 positive smear and an X-ray that suggests TB"],
      ["Clinically diagnosed", "No proof, but the doctor decides on full treatment: X-ray, histology, picture. Found positive later: change the label"]]],
    ["tb", "Where", ["Label", "Means"], [
      ["Pulmonary (PTB)", "Lung or airways. **Miliary TB counts as lung.** Lung + another site = lung"],
      ["Extrapulmonary (EPTB)", "Only outside the lung. Nodes in the chest or pleural fluid **without** lung changes count here"]]],
    ["red", "Every patient with EPTB", ["Needs a chest X-ray and a sputum test, to find lung TB"]],
    ["tb", "Treated before?", ["Label", "Means"], [
      ["New", "Never treated, or less than 1 month"], ["Relapse", "Cured or completed before, now ill again"], ["After failure", "The last treatment failed"], ["After loss to follow-up", "The last treatment was broken off"], ["Other", "Treated before, result not known"], ["Unknown", "No record and no clear history"]]],
    ["tb", "Resistance", ["Name", "The germ resists"], [
      ["Mono", "One first-line drug, not rifampicin"], ["Poly", "More than one first-line drug, but not isoniazid and rifampicin together"], ["Hr-TB", "Isoniazid; rifampicin still works"], ["RR-TB", "Rifampicin, whatever else"], ["MDR-TB", "Isoniazid **and** rifampicin"], ["Pre-XDR", "Rifampicin **and** a fluoroquinolone (levofloxacin or moxifloxacin)"], ["XDR", "Rifampicin, a fluoroquinolone **and** bedaquiline or linezolid"]]],
    ["tb", "Results of treatment, normal TB", ["Result", "Means"], [
      ["Cured", "Proven lung TB, and smear or culture negative in the last month and once before"], ["Completed", "Finished, but without the tests for “cured”"], ["Failed", "Treatment had to be stopped or changed for good"], ["Died", "Before or during treatment, any cause"], ["Lost to follow-up", "Never started, or a break of 2 months or more"], ["Not evaluated", "No result recorded"]]],
    ["tb", "Results, resistant TB", ["Result", "Means"], [
      ["Cured", "Finished, no failure, and **3 or more cultures in a row negative**, 30 days or more apart (monthly in the short regimen)"], ["Completed", "Finished without failure, but fewer cultures"], ["Failed", "Stopped, or 2 or more drugs changed for good: no conversion, positive again, new resistance or side effects"]]],
    ["s", "Two words", ["**Conversion:** 2 cultures in a row negative, 30 days or more apart. The date is that of the first", "**Reversion:** after conversion, 2 cultures in a row positive, 30 days or more apart"]]],
  cmp: [["Names pre-XDR and XDR", "New meaning, with bedaquiline and linezolid", "The WHO meaning since 2021", "Older books say XDR for resistance to injections. That is out of date", "same", ["whotb"]]] },

{ id: "eptb", pg: "7–10, 25–28", pdf: 36, t: "TB outside the lung, site by site",
  one: ["**Get fluid or tissue, send Xpert and culture, do an X-ray and an HIV test.** Meningitis is the exception: treat on suspicion, do not wait."],
  b: [
    ["tb", "Site, picture and test", ["Site", "Picture", "Test"], [
      ["Lymph node", "Uneven, matted, **more than 1 node**", "Needle: at least 1 mL for Xpert and culture. No answer: take the node out for histology"],
      ["Pleura", "Fever, chest pain, breathless", "**Always tap.** Lymphocytes, exudate by Light, ADA above 40 U/L, Xpert"],
      ["Heart sac", "Chest pain, breathless; better sitting up, worse lying", "Echo: thick sac, strands. X-ray like a water bottle once 200 mL are there. Fluid for Xpert"],
      ["Belly fluid", "Fever, weight loss, ascites, masses", "Lymphocytes, much protein; ADA helps. Sure proof: biopsy by laparoscopy"],
      ["Bowel", "End of the small bowel and caecum: pain, diarrhoea, blockage, mass on the right, doughy belly", "Ultrasound, CT, barium, colonoscopy with biopsy"],
      ["Meninges", "Weeks of low fever, headache, vomiting, change of character; then confusion, stroke, nerve palsies", "CSF at least 0.5 mL for Xpert, 1 mL for culture. MRI: bright base of brain, hydrocephalus"],
      ["Kidney, bladder", "Often urine, pain, blood in urine, or nothing", "**Pus without bacteria.** Xpert on urine; culture of 3 morning urines"],
      ["Womb, tubes", "Infertility, pain, irregular periods", "Curettage: biopsy and culture"],
      ["Epididymis, prostate", "Swelling", "Xpert, biopsy"],
      ["Liver, spleen", "One or more abscesses", "Ultrasound or CT with needle"],
      ["Spine, bone, joint", "Lower chest spine most often (T10); hump, cold abscess down to the groin", "X-ray, better MRI. Pus or bone for Xpert, culture, histology"]]],
    ["s", "Light’s criteria: exudate if any one is true", ["Pleural protein ÷ blood protein over 0.5", "Pleural LDH ÷ blood LDH over 0.6", "Pleural LDH over two thirds of the upper normal blood value"]],
    ["s", "TB of the heart sac is dangerous", ["Without treatment about 85% are dead at 6 months", "Watch for tamponade: low pressure, full neck veins, fast pulse", "Half of these patients have pleural fluid too"]],
    ["s", "TB of the spine (Pott’s disease)", ["Starts at a disc, then eats the front of the two bones beside it. Disc space becomes narrow", "ESR and CRP high, white cells usually normal. MRI is best", "Biopsy with CT: culture positive in 50–75%", "Better after 4–6 weeks of tablets: pain less, ESR and CRP down", "**Operation:** weakness or paralysis, unstable spine, hump of 50–60 degrees or more or likely to grow, resistant TB"]],
    ["s", "Histology of TB", ["Granulomas with a cheesy centre, epithelioid cells and Langhans giant cells"]],
    ["red", "Remember", ["A negative Xpert on fluid does **not** exclude TB outside the lung", "TB meningitis: the neck can be soft and fever absent. Start treatment on suspicion"]]],
  cmp: [
    ["Meningitis: test", "Xpert on at least 0.5 mL CSF", "WHO also puts a molecular test on CSF first. Specialists take **more CSF** (often 6 mL or more in adults) and spin it", "Send as much CSF as is safe. Ultra finds more than the older test", "adds", ["tbm25"]],
    ["Pleural ADA", "Above 40 U/L supports TB", "The same value is widely used", "Pus and lymphoma raise ADA too: look at the cells", "same", []]],
  flag: ["The box on the spine calls blood tests of little use for the diagnosis, but ESR and CRP are good for following treatment."],
  rel: [["tb-lymphadenitis", "TB lymph nodes"], ["tb-pleural-effusion", "TB pleural effusion"], ["tb-pericarditis", "TB pericarditis"], ["abdominal-tuberculosis", "Abdominal TB"], ["tb-meningitis", "TB meningitis"], ["genitourinary-tuberculosis", "Genitourinary TB"], ["spondylodiscitis", "Spine infection"]] },

{ id: "ds", pg: "31–35, 133", pdf: 42, t: "Normal (drug-susceptible) TB: 6 months",
  one: ["**2 months of HRZE, then 4 months of HR, every day.** The same for new patients and for people treated before, if there is no resistance. Weight decides the number of tablets."],
  b: [
    ["s", "Before the first tablet", ["Blood count, sugar, liver, albumin, kidney, uric acid, electrolytes", "Hepatitis B and C; HIV test, and CD4 if positive", "Chest X-ray; culture and drug test", "Pregnancy test in women who can have children", "Other diseases, allergies, **all other medicines**", "Do not let this delay the start"]],
    ["tb", "Combination tablets (FDC) once a day", ["Weight", "First 2 months: 4-in-1", "Next 4 months: 2-in-1"], [
      ["Under 35 kg", "2", "2"], ["35–54 kg", "3", "3"], ["55 kg and over*", "4", "4"]]],
    ["s", "What is in a tablet", ["4-in-1: isoniazid 75, rifampicin 150, pyrazinamide 400, ethambutol 275 mg", "2-in-1: isoniazid 75, rifampicin 150 mg", "Over 70 kg: 400 mg pyrazinamide more may be added in the first 2 months", "**Weigh every month** and change the number when the weight band changes"]],
    ["tb", "Single drugs, mg a day (when a combination is not possible)", ["Drug", "mg/kg", "30–35 kg", "36–45", "46–55", "56–70", "Over 70"], [
      ["Isoniazid (H)", "4–6", "150–200", "300", "300", "300", "300"], ["Rifampicin (R)", "8–12", "300", "450", "450", "600", "600"], ["Pyrazinamide (Z)", "20–30", "1200", "1600", "1600", "1600", "2000"], ["Ethambutol (E)", "15–25", "800", "800", "1200", "1200", "1200"]]],
    ["s", "Why two phases", ["First phase kills the many fast-growing germs. Most patients are no longer infectious after about 2 weeks", "Second phase kills the few that sleep, and prevents relapse"]],
    ["s", "Why combination tablets", ["Fewer mistakes, fewer tablets, no single drug left out", "Drawback: with a severe side effect all must stop, and single drugs are needed"]],
    ["s", "The TB in-charge", ["Fills in card and register the same day", "**Every week** compares the laboratory list with the TB register, and finds every patient who has not started"]]],
  cmp: [
    ["Regimen", "2HRZE/4HR daily", "WHO, ATS/CDC: the same. The old 8-month regimen with streptomycin is gone", "Never add streptomycin to a failing regimen", "same", ["tbrx25", "atstb16"]],
    ["Tablets from 35 to 54 kg", "**3** tablets", "Bhutan’s own child guideline gives **4** adult tablets from 35 to 64 kg, and 5 from 65 kg", "A thin 17-year-old gets a different dose from the two books. Ask the TB programme; do not mix the tables", "diff", ["bhtbped"]],
    ["Children with mild TB", "Not in this guideline", "WHO: 4 months (2HRZE/2HR) from 3 months to 16 years if TB is not severe. The national child guideline agrees", "See the child guideline", "adds", ["tbrx25", "bhtbped"]]],
  flag: ["*The table gives 4 tablets for “over 55 kg” and 3 for “35–54 kg”. **Exactly 55 kg is missing.** We placed it with 4 tablets (rifampicin 10.9 mg/kg, isoniazid 5.5 mg/kg: both in range)."],
  rel: [["tb-adult", "Tuberculosis, adults"]] },

{ id: "four", pg: "33–34", pdf: 44, t: "The 4-month regimen, for chosen patients",
  one: ["Isoniazid, rifapentine, moxifloxacin and pyrazinamide: **8 weeks with all four, then 9 weeks without pyrazinamide**. Lung TB, 12 years or older, 40 kg or more. A specialist decides."],
  b: [
    ["tb", "Who may, who may not", ["May have it", "May not"], [
      ["12 years or older", "Under 12 years"], ["40 kg or more", "Under 40 kg"], ["Lung TB, drugs work", "Severe TB outside the lung: meningitis, miliary, bone, belly"], ["HIV with CD4 of 100 or more", "HIV with CD4 under 100"], ["", "Pregnant, breastfeeding, just after birth"]]],
    ["dose", "Doses, once a day, 7 days a week", [
      ["Rifapentine", [["Dose", "1200 mg, the same for every weight"]]], ["Moxifloxacin", [["Dose", "400 mg. No other fluoroquinolone in its place"]]], ["Isoniazid and pyrazinamide", [["Dose", "By weight; pyrazinamide only the first 8 weeks"]]]]],
    ["s", "Watch", ["The same blood tests as in the 6-month regimen. ECG only if there is a reason", "Sputum at months 2, 3 and 4. Positive at month 2: Xpert MTB/XDR and culture", "Do **not** make it longer than 4 months", "Someone must watch the tablets"]]],
  cmp: [
    ["Place", "A choice in special cases, with a specialist", "WHO: may be used. ATS/CDC 2025: a conditional choice from 12 years", "Rifapentine is short in many countries. The 6-month regimen is fully as good", "same", ["tbrx25", "atstb25"]],
    ["Test first", "Xpert MTB/XDR on every positive", "ATS/CDC: **prove that the fluoroquinolone works** before starting", "Do not start before the moxifloxacin result", "adds", ["atstb25"]]],
  flag: ["Page 33 says “more than 40 kg”; the list of exclusions says “less than 40 kg”. Exactly 40 kg is allowed by WHO."] },

{ id: "tbm", pg: "34–35", pdf: 45, t: "TB meningitis, bone and joint: longer treatment",
  one: ["**Meningitis: 2HRZE then 10HR (12 months), with dexamethasone for 8 weeks.** Bone and joint: 12 to 18 months in all."],
  b: [
    ["tb", "Dexamethasone in TB meningitis", ["Week", "Dose a day", "Way"], [
      ["1", "0.4 mg/kg", "Into the vein"], ["2", "0.3 mg/kg", "Vein"], ["3", "0.2 mg/kg", "Vein"], ["4", "0.1 mg/kg", "Vein"], ["5", "4 mg", "Tablet"], ["6", "3 mg", "Tablet"], ["7", "2 mg", "Tablet"], ["8", "1 mg, then stop", "Tablet"]]],
    ["s", "Example, 50 kg", ["Week 1: 0.4 × 50 = 20 mg a day in the vein", "Week 2: 15 mg. Week 3: 10 mg. Week 4: 5 mg", "Then 4, 3, 2 and 1 mg by mouth, one week each"]],
    ["s", "Bone and joint", ["2 months HRZE, then HR to a total of 12 or 18 months, by how the patient does", "Spine box: 12 months, up to 18 if there is no improvement"]]],
  cmp: [
    ["Steroid by severity", "One scheme for all", "In the trials: **mild (alert, no weakness): start at 0.3 mg/kg, 6 weeks**. Others: 0.4 mg/kg, 8 weeks, as in Bhutan", "WHO: a steroid tapered over 6 to 8 weeks for everybody", "adds", ["acthiv", "tbrx25"]],
    ["Steroid and HIV", "No difference", "A trial in adults with HIV found no clear gain and no clear harm", "WHO still advises it for all", "adds", ["acthiv"]],
    ["Bone and joint", "12–18 months", "WHO: 6 months is the base; may be extended up to 12 months for bone, joint and meninges", "Follow Bhutan’s length; decide the end with the orthopaedic team", "diff", ["tbrx25"]]],
  rel: [["tb-meningitis", "TB meningitis"], ["spondylodiscitis", "Spine infection"]] },

{ id: "interact", pg: "35–36", pdf: 46, t: "Rifampicin weakens other medicines",
  one: ["Ask about **every** other medicine on day one. Rifampicin makes the liver remove them faster. The effect lasts about **2 weeks after the last tablet**: lower the doses again then."],
  b: [
    ["tb", "What to do", ["Medicine", "Do"], [
      ["Warfarin", "INR often; dose usually goes up. Rifabutin instead of rifampicin if possible"],
      ["Contraceptive hormones", "Not reliable. Use another method (copper IUD, condom)"],
      ["Dolutegravir", "50 mg **twice** a day"], ["Protease inhibitors for HIV", "Rifabutin, not rifampicin"],
      ["Sulfonylurea", "Sugar rises: more medicine or insulin"], ["Methadone", "Withdrawal: dose up"], ["Steroids, levothyroxine", "Dose may need to go up"], ["Phenytoin, theophylline, digoxin (weak kidneys), ciclosporin", "Check level and effect"],
      ["Blood pressure and heart: nifedipine, diltiazem, verapamil, propranolol, metoprolol, enalapril, losartan", "Measure the pressure, adjust"], ["Statins (simvastatin, fluvastatin)", "Weaker"], ["Antifungals, erythromycin, clarithromycin, doxycycline, chloramphenicol, mefloquine, atovaquone", "Weaker: choose another"], ["Nortriptyline, haloperidol, quetiapine, diazepam, zolpidem, buspirone", "Weaker"], ["Tamoxifen", "Weaker: ask the cancer team"]]]],
  cmp: [["Direct blood thinners (apixaban, rivaroxaban)", "Not named", "Product advice: avoid with rifampicin, levels fall a lot", "Use warfarin with INR, or heparin", "adds", []]],
  flag: ["The guideline names the medicines; the column “Do” is partly our own practical advice."] },

{ id: "drstart", pg: "37–39", pdf: 48, t: "Resistant TB: the start",
  one: ["Rifampicin resistance twice on Xpert = **start resistant-TB treatment without delay** at Thimphu (Gidakom), Mongar or Gelephu. Then let the second test choose the exact regimen."],
  b: [
    ["s", "How resistance arises", ["**Caught:** the person breathed in a resistant germ. Common in Bhutan", "**Made:** too few drugs, too low a dose, breaks, poor drugs"]],
    ["s", "Five ways to prevent it", ["Find and treat normal TB well", "Find and treat resistant TB early", "Infection control", "A strong health system", "Work on poverty, food, crowding"]],
    ["s", "Before treatment", ["Culture and drug tests, first and second line", "Blood count, sugar, liver, albumin, kidney, uric acid, electrolytes; magnesium and calcium; thyroid", "HIV (CD4), hepatitis B and C, pregnancy test", "**ECG**, eyesight and colour vision, chest X-ray; hearing test if injections are used", "Mind, mood, home and money"]],
    ["tb", "Which regimen?", ["Patient", "Regimen"], [
      ["14 years or older, not pregnant, no meningitis, bone or miliary TB", "**BPaLM, 6 months**"], ["The same, fluoroquinolone resistant", "**BPaL, 6 to 9 months**"], ["BPaLM not possible; fluoroquinolone works; no extensive disease", "**9 months, tablets only.** Pregnant: the linezolid version"], ["Severe TB outside the lung, more resistance, no response, intolerance", "**18 to 20 months**"], ["Only isoniazid resistant", "**6 months R, Z, E + levofloxacin**"]]],
    ["s", "TB outside the lung", ["Xpert on the tissue or fluid shows resistance too"]]],
  cmp: [["Choice of regimen", "BPaLM first, then 9 months, then 18–20 months (WHO 2022)", "WHO 2025 adds **BDLLfxC** (bedaquiline, delamanid, linezolid, levofloxacin, clofazimine), 6 months, for **every age and in pregnancy**, and new 9-month regimens", "Children and pregnant women may now have 6 months. Ask the national TB committee", "diff", ["tbrx25"]],
    ["Later news", "–", "WHO’s second edition brings shorter treatment for pre-XDR-TB by severity, and palliative care", "Check for a new national update", "adds", ["tbrx26"]]],
  rel: [["tb-adult", "Tuberculosis, adults"], ["drug-induced-qt-prolongation", "Long QT"]] },

{ id: "bpalm", pg: "39–43", pdf: 51, t: "BPaLM and BPaL: 6 months",
  one: ["**B**edaquiline, **P**retom**a**nid, **L**inezolid, **M**oxifloxacin for 26 weeks. In the trial 89 of 100 did well, against 52 of 100 with the older regimens."],
  b: [
    ["dose", "Doses, adults and from 14 years", [
      ["Bedaquiline, way 1", [["Weeks 1–8", "200 mg once a day"], ["After", "100 mg once a day"]]],
      ["Bedaquiline, way 2", [["Weeks 1–2", "400 mg once a day"], ["After", "200 mg 3 times a week"]], "Choose one way."],
      ["Pretomanid", [["Dose", "200 mg once a day, swallowed whole"]]],
      ["Linezolid", [["Dose", "600 mg once a day"], ["Side effects", "May go down to 300 mg"]]],
      ["Moxifloxacin", [["Dose", "400 mg once a day. Not levofloxacin"]], "Leave out if the germ resists fluoroquinolones: then it is called BPaL."]]],
    ["s", "Who can have it: all must be true", ["14 years or older; HIV does not matter", "Lung TB, or TB outside the lung **except** brain, bone, joint or miliary", "Never had bedaquiline, linezolid, pretomanid or delamanid for 4 weeks or more, or a test shows they still work", "No XDR-TB, no allergy", "Not pregnant, not breastfeeding, and willing to use good contraception"]],
    ["red", "Think again before the start if", ["QTc over 500 ms, fainting, heart disease or rhythm problem", "Severe nerve damage in the feet; BMI under 17", "Haemoglobin under 8 g/dL, platelets under 75,000, neutrophils under 1000", "ALT over 3 times normal; creatinine over 2 times normal", "Takes zidovudine, stavudine, didanosine, or an MAO inhibitor"]],
    ["s", "Length", ["BPaLM: 26 weeks", "BPaL: 26 weeks; **39 weeks** if a culture is positive between months 4 and 6", "Missed doses are added, but all 26 weeks must be done **within 8 months**"]],
    ["tb", "A drug must stop: what then?", ["Stopped for good", "Do"], [
      ["Bedaquiline or pretomanid", "Stop the **whole** regimen"], ["Linezolid in the first 4 weeks", "Stop the whole regimen"], ["Linezolid after 4 weeks", "Go on with the others"], ["Linezolid harmful early", "Can change to the 9-month regimen with ethionamide, if suitable"]]],
    ["s", "Watch", ["Sputum culture every month. Still positive at or after month 4: think of failure, test bedaquiline and linezolid", "HIV: dolutegravir with two others is best", "Look once more 12 months after the end, with sputum"]]],
  cmp: [["Strength of advice", "First choice", "ATS/CDC 2025: **strong** advice for BPaLM; for BPaL also if fluoroquinolones fail", "All large guidelines agree", "same", ["atstb25", "tbrx25"]],
    ["Pregnancy", "No", "WHO: not BPaLM, because pretomanid is not studied enough. BDLLfxC may be used", "Test for pregnancy before the start", "adds", ["tbrx25"]]],
  flag: ["The guideline first names fluoroquinolone resistance as no obstacle to “BPaLM”, then drops moxifloxacin. Meaning: start BPaLM, and take moxifloxacin out if the test shows resistance."] },

{ id: "nine", pg: "43–49", pdf: 54, t: "The 9-month regimen, tablets only",
  one: ["For patients who cannot have BPaLM, when **fluoroquinolones work** and the disease is **not extensive**. Two versions: with ethionamide (4 months) or with linezolid (2 months)."],
  b: [
    ["tb", "The two versions", ["", "First 4 to 6 months", "Next 5 months"], [
      ["Ethionamide", "Bedaquiline (6 months), levofloxacin or moxifloxacin, clofazimine, pyrazinamide, ethambutol, high-dose isoniazid, **ethionamide**", "Levofloxacin or moxifloxacin, clofazimine, pyrazinamide, ethambutol"],
      ["Linezolid", "The same, but **linezolid 600 mg for the first 2 months** in place of ethionamide", "The same"]]],
    ["s", "Who can have it", ["Rifampicin resistant, fluoroquinolone works", "None of the drugs taken for more than 1 month before (or a test shows that they work)", "No extensive disease: no cavities on both sides, no wide lung damage. Child: no cavities, not both lungs", "No severe TB outside the lung", "HIV or not; children too", "**Pregnant or breastfeeding: only the linezolid version**", "Child or adult without proof, but ill and in contact with a proven patient: use that patient’s drug tests"]],
    ["tb", "Which version? (inhA and katG are the two isoniazid resistance genes)", ["Test shows", "Linezolid possible", "Linezolid not possible"], [
      ["Rifampicin only; fluoroquinolone result not back", "Start linezolid version; may change later", "Start the long regimen; change within 1 month to ethionamide if suitable"],
      ["**inhA** change", "Linezolid version. **Not ethionamide**: it does not work", "Long regimen"],
      ["katG only, fluoroquinolone not back", "Start linezolid version", "Long regimen first, then ethionamide version"],
      ["katG only, fluoroquinolone works", "Either", "Ethionamide version, if not pregnant"]]],
    ["s", "Month 4", ["Smear negative: go to the second phase", "Smear positive: first phase becomes 6 months, bedaquiline up to 9 months, 11 months in all", "Month 6: culture of month 4 or later still positive: think of failure, test the drugs again"]],
    ["s", "What may be changed", ["Prothionamide for ethionamide; moxifloxacin for levofloxacin with close ECG", "Pyrazinamide **or** ethambutol (only one) may be dropped in the second phase", "Linezolid: missed days are added at the end; the dose is not lowered. Not tolerated for 2 months: change version or regimen", "Any other drug stopped: a new regimen, recorded as “failed”", "Fluoroquinolone resistance found later: change, perhaps to BPaL", "From the long regimen you may change to this one in the first month"]],
    ["s", "HIV", ["No efavirenz (lowers bedaquiline), no zidovudine with linezolid (blood). Dolutegravir is fine", "Ritonavir or cobicistat raise bedaquiline: more ECGs"]],
    ["s", "Common harm", ["Low blood count (linezolid), liver, long QT, nausea and vomiting"]]],
  cmp: [["Newer 9-month regimens", "7 drugs at the start", "WHO 2025: **BLMZ** (bedaquiline, linezolid, moxifloxacin, pyrazinamide) first, then BLLfxCZ, then BDLLfxZ. All 9 months, 4 or 5 drugs", "Fewer tablets and no ethionamide. Not yet in the Bhutan book", "diff", ["tbrx25"]]],
  rel: [["drug-induced-qt-prolongation", "Long QT"]] },

{ id: "long", pg: "50–55", pdf: 61, t: "The long regimen, pre-XDR, XDR and isoniazid resistance",
  one: ["Long regimen: **bedaquiline (6 months), levofloxacin, linezolid, clofazimine for 18 to 20 months**, and at least 15 months after the culture turned negative. Only isoniazid resistant: 6 months."],
  b: [
    ["s", "When the long regimen", ["Severe TB outside the lung", "Resistance to other key drugs", "The short regimen did not work, or was not tolerated", "Pregnant or breastfeeding, or child under 14, who cannot have the 9-month regimen"]],
    ["tb", "Building a regimen: the drug groups", ["Group", "Drugs", "Rule"], [
      ["A", "Levofloxacin or moxifloxacin; bedaquiline; linezolid", "Take **all three**"], ["B", "Clofazimine; cycloserine or terizidone", "Add one, or both if a group A drug is missing"], ["C", "Ethambutol, delamanid, pyrazinamide, imipenem or meropenem (with clavulanic acid), amikacin (streptomycin), ethionamide or prothionamide, PAS", "Only to fill up, in this order"]]],
    ["s", "Rules", ["Start with at least 4 drugs that work; 3 must remain when bedaquiline stops", "**No kanamycin, no capreomycin**", "Pyrazinamide counts only if a test shows that it works", "Amikacin only if a test shows that it works and hearing can be tested", "Bedaquiline longer than 6 months: only when the gain is greater than the risk", "Contraception, food, treatment of anaemia, HIV and diabetes before and with the regimen"]],
    ["tb", "More resistance", ["Kind", "Regimen"], [
      ["Pre-XDR, suitable for BPaL", "**BPaL**, 6 (to 9) months"], ["Pre-XDR or XDR, other", "6 months bedaquiline, linezolid, clofazimine, cycloserine, ethambutol, pyrazinamide; then 14 months the same without bedaquiline"]]],
    ["tb", "Rifampicin works, others do not", ["Resistant to", "Regimen", "Length"], [
      ["Isoniazid (Hr-TB)", "**R, Z, E + levofloxacin** (the 4-in-1 tablet + levofloxacin is allowed)", "6 months"], ["Isoniazid, levofloxacin not possible", "R, Z, E (with H in the tablet)", "6 months"], ["Isoniazid and ethambutol", "R, Z + fluoroquinolone", "9–12 months"], ["Isoniazid, ethambutol, pyrazinamide", "R, fluoroquinolone, ethionamide, an injection for 2–3 months", "18 months"], ["Rifampicin, alone or with others", "Treat as MDR-TB", "By regimen"]]],
    ["s", "Smear still positive at month 2 or 3", ["Xpert again, only to look for **new rifampicin resistance**. If found: full MDR treatment"]],
    ["red", "Never", ["Do not add one single drug to a regimen that is failing", "Do not add streptomycin for isoniazid resistance"]]],
  cmp: [["Isoniazid-resistant TB", "6 (H)RZE + levofloxacin", "WHO: the same", "First make sure that rifampicin **and** the fluoroquinolone work", "same", ["tbrx25"]],
    ["Injections", "Kept for isoniazid + ethambutol + pyrazinamide resistance", "WHO: tablets only wherever possible, because injections can make people deaf", "Ask the national TB committee before any injection", "diff", ["tbrx25"]]] },

{ id: "newdrugs", pg: "55–59, 134–140", pdf: 66, t: "Newer drugs and second-line doses",
  one: ["**ECG before the start and at weeks 2, 4, 8, 12 and 24.** Stop bedaquiline and delamanid if QTcF is over 500 ms on a second ECG. Linezolid: blood count, feet and eyes."],
  b: [
    ["dose", "The four drugs", [
      ["Bedaquiline", [["Dose", "See BPaLM"], ["Missed, weeks 1–2", "Do not make it up"], ["Missed, from week 3", "Take it as soon as possible"], ["Harm", "Nausea, joint pain, headache; long QT, liver"], ["Stop", "Bad rhythm, QTcF over 500 ms, severe liver disease"]], "Can be used in pregnancy and in mild or moderate kidney or liver disease."],
      ["Pretomanid", [["Dose", "200 mg, only with bedaquiline and linezolid"], ["Harm", "Nerves, acne, anaemia, nausea, liver, eyes, long QT, lactic acid"], ["Men", "Harmed fertility in male rats; not well studied in men"]]],
      ["Delamanid", [["Adult", "100 mg twice a day, 24 weeks"], ["3–5 years", "25 mg twice a day"], ["6–11 years", "50 mg twice a day"], ["12–17 years", "100 mg twice a day"], ["Stop", "Bad rhythm, QTcF over 500 ms, severe liver disease, albumin under 2.8 g/dL"]], "May be given with bedaquiline."],
      ["Linezolid", [["Dose", "600 mg once a day; 300 mg if harmful"], ["Harm", "Low blood count, numb feet, eyesight, lactic acid"], ["Avoid with", "MAO inhibitor in the last 14 days; SSRI (serotonin syndrome)"]]]]],
    ["s", "Extra ECGs if", ["Other QT drugs (moxifloxacin, clofazimine, ondansetron, haloperidol, fluconazole, erythromycin)", "Low potassium, magnesium or calcium; low thyroid; slow pulse; heart failure; past torsades"]],
    ["tb", "Other second-line drugs, over 14 years, a day", ["Drug", "30–35 kg", "36–45", "46–55", "56–70", "Over 70"], [
      ["Levofloxacin", "750 mg", "750 mg", "1000 mg", "1000 mg", "1000 mg"], ["Moxifloxacin", "400 mg", "400", "400", "400", "400"], ["Clofazimine", "100 mg", "100", "100", "100", "100"], ["Cycloserine", "500 mg", "500", "750", "750", "750"], ["Ethambutol", "800 mg", "800", "1200", "1200", "1200"], ["Pyrazinamide", "1200 mg", "1600", "1600", "1600", "2000"], ["Ethionamide", "500 mg", "500", "750", "750", "1000"], ["Isoniazid, high dose", "450 mg", "450", "600", "600", "600"]]],
    ["tb", "By vein or muscle, and PAS, over 14 years (only when tablets are not enough)", ["Drug", "30–35 kg", "36–45", "46–55", "56–70", "Over 70"], [
      ["Amikacin, 500 mg in 2 mL, once a day", "2.5 mL (625 mg)", "3 mL (750 mg)", "3–4 mL (750–1000 mg)", "4 mL (1000 mg)", "4 mL (1000 mg)"], ["Meropenem", "1 g three times or 2 g twice a day", "The same", "The same", "The same", "The same"], ["Imipenem-cilastatin", "1 g + 1 g twice a day", "The same", "The same", "The same", "The same"], ["PAS, 4 g sachet", "4 g twice a day", "4 g twice", "4 g twice", "4 g twice", "4–6 g twice"]]],
    ["s", "Rules for these drugs", ["Amikacin **15–20 mg/kg**, usually 1 g at most. Streptomycin **12–18 mg/kg**, usually 1 g at most; the volume depends on how it is mixed", "Hearing and kidney tests with both", "**Meropenem and imipenem never alone:** clavulanic acid 125 mg by mouth with **each** dose, 2 or 3 times a day. It comes only inside co-amoxiclav (500/125 tablet)", "PAS 8–12 g a day, in 2 or 3 doses", "Ethionamide may be started in 2 doses a day until it is tolerated"]],
    ["s", "Notes", ["Levofloxacin in 750 mg tablets: 1 tablet to 45 kg, 1½ above", "High-dose isoniazid: always with pyridoxine", "Under 30 kg or under 15 years: use the child table (original pages 137–140) and the child guideline", "Liver tests every month"]],
    ["tb", "Kidneys: creatinine clearance under 30 mL/min or dialysis (give after dialysis)", ["Drug", "Dose"], [
      ["Isoniazid, rifampicin, rifapentine, moxifloxacin, linezolid, clofazimine, ethionamide", "No change"], ["Pyrazinamide", "25–35 mg/kg, 3 times a **week**"], ["Ethambutol", "15–25 mg/kg, 3 times a week"], ["Levofloxacin", "750–1000 mg, 3 times a week"], ["Cycloserine", "250 mg a day, or 500 mg 3 times a week"], ["Amikacin, streptomycin", "12–15 mg/kg, 2 or 3 times a week"], ["Bedaquiline", "Mild or moderate: no change. Severe: careful"], ["Meropenem", "20–40 mL/min: 750 mg every 12 hours. Under 20: 500 mg every 12 hours"]]]],
  cmp: [["Delamanid with bedaquiline", "Allowed", "WHO now combines them in BDLLfxC", "ECGs as planned", "same", ["tbrx25"]]],
  flag: ["Page 51 still repeats an older note that there is too little evidence for the two drugs together; page 58 gives the newer view.", "Imipenem doses are printed for clearance 20–40 and under 20 only."],
  rel: [["drug-induced-qt-prolongation", "Long QT"], ["neuropathy-adult", "Numb feet"]] },
{ id: "hiv", pg: "60–67", pdf: 71, t: "TB and HIV",
  one: ["**Every TB patient: HIV test. Every person with HIV: look for TB.** Both present: TB tablets first, HIV tablets **within 2 weeks**. TB meningitis: wait at least 4 weeks."],
  b: [
    ["s", "Why together", ["Chance of falling ill from a TB infection: about 10% in a **lifetime** without HIV, 50% with HIV", "TB is the first cause of death in people with HIV"]],
    ["tb", "Lung TB looks different", ["", "Early HIV (CD4 over 350)", "Late HIV (CD4 under 350)"], [["Picture", "Like usual adult TB", "Like first infection"], ["Smear", "Often positive", "**Often negative**"], ["X-ray", "Upper lung changes, cavities", "Few cavities; shadows, nodes, pleural fluid"]]],
    ["s", "Tests", ["Xpert and chest X-ray, then culture. Skin test is often falsely negative"]],
    ["tb", "When to start HIV tablets (ART)", ["Patient", "Start"], [
      ["Normal TB, any CD4", "Within **2 weeks** of TB treatment"], ["TB meningitis", "Not before **4 weeks**"], ["Resistant TB", "As soon as TB drugs are tolerated, within **8 weeks**; CD4 under 50: within 2 weeks"], ["Already on ART", "Go on; start TB treatment at once; check the drugs"]]],
    ["dose", "The medicines", [
      ["TB", [["Regimen", "The same as without HIV"]]],
      ["ART, first choice", [["Give", "Tenofovir + lamivudine + dolutegravir"], ["With rifampicin", "Dolutegravir 50 mg **twice** a day"]]],
      ["ART, other choice", [["Give", "Tenofovir + lamivudine + efavirenz 600 mg once a day"]]],
      ["Protease inhibitor", [["Do", "Rifabutin in place of rifampicin"]]],
      ["Co-trimoxazole", [["Dose", "960 mg once a day for **all**, any CD4"], ["Until", "The end of TB treatment, then by CD4"]]]]],
    ["s", "Worse after starting ART: IRIS", ["The immune system wakes up: fever, bigger nodes, more shadows, breathless", "Usually in the first 3 months, more when CD4 was under 50", "First look for resistance, missed tablets and other infections", "Mild: anti-inflammatory tablets. Moderate or severe: steroids", "**Do not stop ART** in most patients"]],
    ["tb", "The same harm from both sides", ["Harm", "HIV drugs", "TB drugs", "Do"], [
      ["Rash", "Abacavir, nevirapine, efavirenz", "H, R, Z, others", "Think of co-trimoxazole. **Abacavir: never again**"],
      ["Numb feet", "Stavudine, didanosine", "Linezolid, cycloserine, H", "Pyridoxine; change the HIV drug"],
      ["Mind, mood", "Efavirenz", "Cycloserine, H, fluoroquinolones", "Efavirenz effects often fade in 2–3 weeks. Severe low mood: change"],
      ["Liver", "Nevirapine, efavirenz, protease inhibitors", "Z, H, R, bedaquiline", "Severe: stop both, restart TB drugs first"],
      ["Blood", "**Zidovudine**", "Linezolid", "Replace zidovudine"],
      ["Kidney", "Tenofovir (rare)", "Injections", "Do not combine; else creatinine every 2 weeks"],
      ["Lactic acid", "Stavudine, didanosine, zidovudine", "Linezolid", "Replace"], ["Pancreas", "Stavudine, didanosine", "Linezolid", "Stop for good"], ["Eye nerve", "Didanosine", "Ethambutol, ethionamide", "Stop for good"], ["Heart, QT", "Some", "Bedaquiline, moxifloxacin, clofazimine", "ECG"]]]],
  cmp: [
    ["ART start", "2 weeks, any CD4; meningitis 4 weeks", "WHO: within 2 weeks at any CD4; TB meningitis 4 to 8 weeks", "The early start saves lives; in the brain it can kill", "same", ["tbrx25"]],
    ["Dolutegravir after TB", "50 mg twice a day with rifampicin", "The same, and go on **2 weeks after** the last rifampicin", "Write the stop date on the card", "adds", ["whotb"]],
    ["Steroid to prevent IRIS", "Not mentioned", "WHO: prednisolone may be used in people with CD4 of 100 or less", "Specialist decision", "adds", ["whotb"]]],
  flag: ["Page 64 says the short MDR regimen is not for TB outside the lung in HIV. Page 41 allows BPaLM in HIV and in most TB outside the lung. Page 41 is the newer text.", "The X-ray row for early HIV is not clear in the original (“often rare cavities”); we wrote what the text means."],
  rel: [["hiv-tb-coinfection", "TB and HIV"], ["iris-hiv-tb", "IRIS"], ["hiv-adult", "HIV"]] },

{ id: "preg", pg: "67–68, 71–72", pdf: 78, t: "Pregnancy, breastfeeding and the newborn",
  one: ["**Treat TB in pregnancy; the 4 first-line drugs are safe.** Pyridoxine 25 mg. The baby keeps the breast, gets preventive treatment for 6 months, and BCG."],
  b: [
    ["s", "Normal TB, mother", ["The usual 2HRZE/4HR. Not the 4-month regimen", "Pyridoxine 25 mg a day with isoniazid, also while breastfeeding", "Surgical mask while feeding, airy room, clean hands"]],
    ["do", "The newborn", ["Look for TB in the baby.", "No TB: preventive treatment for 6 months, and BCG.", "Go on breastfeeding.", "TB found: full treatment."]],
    ["s", "Resistant TB, mother", ["Usually start at once. Very well with little disease: may wait for the 4th month", "9-month regimen **with linezolid**, or a long regimen made for her", "**No BPaLM, no ethionamide**", "Smear positive: family cares for the baby until she is negative, if possible. Together only in fresh air, with mask"]],
    ["s", "Feeding when the mother has resistant TB", ["Page 68: her own expressed milk; formula if she has none", "Page 72: formula is preferred, paid by the hospital", "The two pages differ: decide with the mother"]]],
  cmp: [
    ["BCG for the baby", "Preventive treatment and BCG", "WHO: isoniazid **first**, BCG **after** it is finished, because isoniazid weakens BCG", "Ask the paediatrician about the timing", "diff", ["whotb"]],
    ["Milk and resistant TB", "Formula preferred on one page", "WHO supports breastfeeding with a mask, if there is no other reason against it", "Formula carries its own risk where water is not safe", "diff", ["whotb"]],
    ["Regimen in pregnancy", "9 months with linezolid", "WHO 2025: also BDLLfxC, 6 months", "Ask the national committee", "adds", ["tbrx25"]]],
  rel: [["tb-pregnancy", "TB in pregnancy"]] },

{ id: "liver", pg: "68–70", pdf: 79, t: "The liver: hepatitis from TB drugs, and liver disease",
  one: ["**Stop all liver-harming drugs if ALT or AST is 5 times normal, or 3 times with symptoms or jaundice.** When it is under 2 times: rifampicin + ethambutol, then isoniazid, then think about pyrazinamide."],
  b: [
    ["do", "Bring the drugs back", ["Wait until ALT and AST are **under 2 times** normal.", "Start rifampicin + ethambutol.", "After 3 to 7 days check ALT. Good: add isoniazid. Check again.", "Pyrazinamide is the most harmful. If the hepatitis was long or severe and H and R go well, **leave it out for good** and treat **9 months** in all.", "ALT rises or symptoms return: stop the drug you added last."]],
    ["s", "Hints", ["Itching, high alkaline phosphatase (bile pattern): rifampicin is the likely cause", "Always look for viral hepatitis A, B, C, alcohol and herbal remedies"]],
    ["tb", "Child-Turcotte-Pugh score", ["", "1 point", "2 points", "3 points"], [["Ascites", "None", "Mild", "Moderate or severe"], ["Albumin, g/dL", "Over 3.5", "2.8–3.5", "Under 2.8"], ["Bilirubin, mg/dL", "Under 2", "2–3", "Over 3"], ["Confusion", "None", "Grade 1–2", "Grade 3–4"], ["INR", "Under 1.7", "1.7–2.3", "Over 2.3"]]],
    ["tb", "Known chronic liver disease", ["Liver", "Regimen", "Length"], [
      ["Mild (Child A)", "2 months H, R, E, then 7 months H, R. No pyrazinamide", "9 months"], ["Moderate (Child B)", "**One** harmful drug: R, E, levofloxacin **or** H, E, levofloxacin", "12–18 months"], ["Severe (Child C)", "**None:** ethambutol + levofloxacin, with an injection", "18–24 months"]]],
    ["s", "Blood tests in liver disease", ["ALT and AST every week for 2 months, then every 2 weeks", "Unstable liver: specialist"]]],
  cmp: [
    ["When to stop", "5 times, or 3 times with symptoms", "American (ATS) and other guidelines: the same limits", "Do not wait for the blood result if the patient is yellow", "same", ["atsliver"]],
    ["Severely ill while waiting", "No bridge named for normal TB", "Many experts give ethambutol, levofloxacin and an injection until the liver recovers", "Meningitis or miliary TB cannot wait without drugs: call the specialist", "adds", ["atsliver"]]],
  flag: ["The text puts Child A at 7 points or less, B at 8–10, C at 11 or more. Its own table 7.4 has the usual limits: **A 5–6, B 7–9, C 10–15**. So 7 and 10 points fall in two classes. We advise the more careful regimen for these.", "The table says the injection “can be given for a minimum of 18–24 months”. No guideline gives an injection that long; ask the specialist (usually about 2 months)."],
  rel: [["dili-adult", "Drug-induced liver injury"], ["cirrhosis-adult", "Cirrhosis"]] },

{ id: "special", pg: "70–73", pdf: 81, t: "Kidneys, diabetes, seizures, alcohol",
  one: ["Kidneys under 30 mL/min: pyrazinamide and ethambutol **3 times a week after dialysis**; H and R unchanged. Diabetes: test every TB patient for it, give pyridoxine, expect sugar to rise."],
  b: [
    ["dose", "Weak kidneys or dialysis (clearance under 30 mL/min)", [
      ["Isoniazid, rifampicin", [["Dose", "Normal, every day"]]], ["Pyrazinamide", [["Dose", "25–35 mg/kg, 3 times a week, after dialysis"]]], ["Ethambutol", [["Dose", "15–25 mg/kg, 3 times a week, after dialysis"]]], ["Rifapentine, moxifloxacin", [["Dose", "Normal"]]], ["Pyridoxine", [["Give", "Yes"]]]]],
    ["s", "Also", ["ECG and electrolytes; correct low potassium and magnesium", "The combination tablet is not suitable in the first 2 months: use single drugs"]],
    ["s", "Diabetes", ["The same TB regimen. Check the kidneys. Pyridoxine with isoniazid", "Rifampicin weakens many sugar tablets: raise the dose or use insulin", "Poor response: think of low drug levels", "Resistant TB: ethionamide makes sugar harder to control; potassium and creatinine more often"]],
    ["s", "Liver disease and resistant TB", ["Ethionamide and PAS also harm the liver. Usually no pyrazinamide"]],
    ["s", "Seizures", ["Control them first. No cycloserine in active epilepsy, unless nothing else is possible", "With cycloserine: pyridoxine **25 mg for every 250 mg**. Child: 1–2 mg/kg a day", "A first seizure on treatment can come from a TB drug"]],
    ["s", "Alcohol and drugs", ["Offer treatment. Do not make “no alcohol at all” a condition for TB treatment", "Watched tablets help. Cycloserine causes more seizures", "Many breaks: pause until support is in place"]]],
  cmp: [
    ["Test for diabetes", "Exclude diabetes in TB patients", "WHO: test every TB patient, and look for TB in people with diabetes", "Repeat after 2–3 months: illness itself can raise sugar", "same", ["whotb"]],
    ["Pyridoxine with cycloserine", "25 mg for each 250 mg", "Usual advice in other handbooks: 50 mg for each 250 mg in the older texts; many now give less", "Follow the national dose; go up if nerves or mood suffer (highest 200 mg)", "adds", []]],
  rel: [["tb-diabetes", "TB and diabetes"], ["ckd-adult", "Chronic kidney disease"]] },

{ id: "monitor", pg: "74–78, 155", pdf: 85, t: "Following the treatment",
  one: ["**Sputum at months 2, 4 and 6.** Positive at any time: Xpert, and Xpert MTB/XDR. Still positive at month 5: failure. Weight every month."],
  b: [
    ["tb", "Normal lung TB", ["Month", "6-month regimen", "4-month regimen"], [
      ["2", "Smear. Positive: ask about tablets, find the first culture result, do Xpert, culture and drug test. **Go to the second phase**", "Smear. Positive: Xpert MTB/XDR, culture"], ["3", "–", "Smear"], ["4", "Smear", "Smear, end"], ["5", "Only if month 4 was positive. Still positive: **failure**", "–"], ["6", "Smear, end", "–"]]],
    ["s", "After failure", ["Look for resistance first. None found: start again, or the 4-month regimen with a specialist", "Smear stays positive but no resistance: ask the national committee (TAG). It may be dead germs or another mycobacterium"]],
    ["s", "Outside the lung", ["X-ray at the start; normal: no sputum needed", "Follow how the patient feels and the **weight**. Chest symptoms: sputum"]],
    ["tb", "Resistant TB", ["Test", "How often"], [
      ["Doctor", "Every week in hospital, then every month"], ["Smear and culture", "**Every month to the end**"], ["Weight", "Every month (child: also height)"], ["X-ray", "Start, month 4, then every 6 months, end"], ["ECG", "Every 2 weeks for 6 months"], ["Blood count, liver, kidney, electrolytes", "Every month"], ["Thyroid", "Every 3 months"], ["Hearing", "Every month with injections"], ["Eyesight", "When there is a complaint"]]],
    ["s", "Signs of failure in resistant TB", ["Culture still positive at month 4 or later, or positive again", "Fever or weight loss returns", "X-ray worse"]],
    ["s", "When treatment may be stopped as hopeless (with the national committee)", ["Several together: positive cultures over 8–10 months, wide disease with no operation possible, no 2 drugs left that work, unbearable side effects, getting worse and breathless", "Then: palliative care, never abandonment"]]],
  cmp: [
    ["Positive smear at month 2", "Go to the second phase, look for resistance", "WHO: the same. **Do not** prolong the first phase", "Older practice added a month: no longer", "same", ["tbrx25"]],
    ["Cavity and positive culture at month 2", "No change of length", "ATS/CDC: 7 months of the second phase (9 in all)", "Discuss with the specialist", "diff", ["atstb16"]],
    ["Eyes with linezolid or ethambutol", "When there is a complaint", "Many experts: sight and colour test **every month**", "It takes one minute. Loss can be permanent", "adds", []]],
  flag: ["Page 74 says the patient is cured with a negative smear at the end “or” once before; the definition on page 13 needs **both**.", "The ECG plan is every 2 weeks in annex 5 but weeks 2, 4, 8, 12, 24 in chapter 6."] },

{ id: "break", pg: "75", pdf: 86, t: "The patient stopped the tablets",
  one: ["**Break under 2 weeks: go on.** Longer: it depends on how long treatment had lasted, and on the smear. All **60 doses** of the first phase must be taken."],
  b: [
    ["tb", "New patient who comes back", ["Treated before the break", "Break", "Smear", "Do"], [
      ["Under 1 month", "Under 2 weeks", "Not needed", "Go on"], ["Under 1 month", "2–8 weeks", "Not needed", "**Start again**"], ["Under 1 month", "Over 8 weeks", "Positive", "Xpert; no resistance: start again"], ["Under 1 month", "Over 8 weeks", "Negative", "Go on"],
      ["1–2 months", "Under 2 weeks", "Not needed", "Go on"], ["1–2 months", "2–8 weeks", "Positive", "Xpert; no resistance: **1 extra month** of the first phase"], ["1–2 months", "2–8 weeks", "Negative", "Go on"], ["1–2 months", "Over 8 weeks", "Positive", "Xpert, culture; no resistance: start again"], ["1–2 months", "Over 8 weeks", "Negative", "Go on"],
      ["2 months or more", "Under 2 weeks", "Not needed", "Go on"], ["2 months or more", "2 weeks or longer", "Positive", "Xpert, culture; no resistance: start again"], ["2 months or more", "2 weeks or longer", "Negative", "Go on"]]],
    ["s", "Words", ["**Go on:** count the doses already taken. 30 of 60 done: 30 more, then the second phase", "**Start again:** from day 1, whatever was taken before", "Resistance found: resistant-TB treatment"]],
    ["do", "A missed dose", ["Normal TB: reach the patient within **1 day**. Resistant TB: within 2 days.", "Phone, then visit the home.", "Ask why. Never blame: the health service shares the responsibility.", "Solve the cause: side effects, travel, money, work, alcohol, shame.", "Village health worker or local leader can help."]],
    ["s", "The law", ["Penal Code, section 410: refusing treatment for a disease that threatens others can be punished. This is the **last** step, after all help"]]],
  cmp: [["Break in the first phase", "Under 1 month: start again after 2 weeks. Later it depends on the smear", "ATS/CDC: a break of **14 days or more in the first phase: start again**, whatever the smear", "After a long break with a negative smear, ask the specialist: the American rule is safer", "diff", ["atstb16"]]],
  flag: ["After less than 1 month of tablets a break of 2–8 weeks means start again, but a break of **over 8 weeks** with a negative smear means go on. That is not logical. We would do Xpert and culture and ask the specialist before simply going on."] },

{ id: "side", pg: "79–84", pdf: 90, t: "Side effects of the first-line drugs, and reporting",
  one: ["**Minor: help and go on. Major: stop, liver test, refer.** Teach four alarm signs: yellow eyes, vomiting, bad rash, poor sight."],
  b: [
    ["tb", "Minor: go on with the tablets", ["Problem", "Drug", "Do"], [
      ["No appetite, nausea, belly pain", "R, H, Z", "With a small meal or at bedtime. Not better: **exclude hepatitis**"], ["Joint pain", "Z", "Paracetamol or ibuprofen"], ["Burning, numb hands or feet", "H", "Pyridoxine 50–75 mg a day"], ["Orange urine", "R", "Harmless: tell the patient first"], ["Light rash with itching", "Any", "Cetirizine or promethazine"]]],
    ["tb", "Major: stop and refer", ["Problem", "Drug", "Do"], [
      ["Severe rash", "Any", "Stop all"], ["Vomiting, getting worse, jaundice", "H, R, Z", "Stop all, liver test"], ["Sight worse, colours pale", "E", "Stop ethambutol **for good**"], ["Shock, purple spots, kidney failure, breaking blood cells", "R", "Stop. **Never again**"]]],
    ["s", "Liver tests", ["At the start and every month", "Severe cases go to the regional hospital, which keeps single drugs"]],
    ["s", "Report harm (aDSM)", ["aDSM = active drug-safety monitoring, for every patient on new drugs or resistant-TB regimens", "**Serious:** death, danger to life, hospital, lasting damage, birth defect, or something done to prevent one of these. Always report", "**Of special interest:** nerves, mind and seizures, eye nerve, hearing, low blood count, long QT, lactic acid, hepatitis, low thyroid, low potassium, pancreas, kidney", "Report also any stop or change of a drug", "TB in-charge fills the form, with the pharmacist → pharmacovigilance centre, copy to the TB programme"]]],
  cmp: [
    ["Monthly liver test", "For everyone", "ATS: test all at the start; then every month only with **risk**: HIV, alcohol, liver disease, other harmful drugs, pregnancy", "Teaching the alarm signs matters more than the blood test", "diff", ["atsliver"]],
    ["Pyridoxine at another time of day", "At least 12 hours apart from TB drugs", "We found no international guideline that asks for this; they are usually taken together", "Follow Bhutan if easy. **Never leave pyridoxine out** because of it", "diff", []]],
  flag: ["The table of major side effects jumps from number 2 to 4: number 3 is missing. In older WHO tables this row was hearing loss and dizziness from streptomycin."],
  rel: [["dili-adult", "Drug-induced liver injury"], ["neuropathy-adult", "Nerve damage"]] },

{ id: "drside", pg: "141–152", pdf: 152, t: "Side effects of the second-line drugs",
  one: ["Look for harm **before** the patient complains: blood count, ECG, liver, feet, eyes, mood. Treat harm early, so that the regimen survives."],
  b: [
    ["tb", "What to do", ["Problem", "Likely drug", "Do"], [
      ["Allergy", "Any", "Severe: stop all, treat anaphylaxis. Later one drug at a time, the likely cause last or never"],
      ["Nausea, vomiting", "Ethionamide, PAS, bedaquiline", "Check water, salts, liver. Snack first, dose at night or divided. Metoclopramide 10 mg 30 minutes before; ondansetron 8 mg (**ECG**)"],
      ["Stomach pain", "PAS, ethionamide, clofazimine", "Think of pancreas, liver, lactic acid. Omeprazole 20 mg. **No antacids** with fluoroquinolones"],
      ["Diarrhoea", "PAS, ethionamide", "Drink. Loperamide 4 mg, then 2 mg, highest 10 mg a day. Not with fever or blood"],
      ["Hepatitis", "Z, H, R, ethionamide, PAS", "Over 5 times normal: stop the harmful drugs, keep 3 that spare the liver. ALT every 3 days when bringing back"],
      ["Low thyroid", "Ethionamide, PAS", "Levothyroxine 75–100 mcg in the young, 50 older, 25 with heart disease; TSH every 1–2 months"],
      ["Joint pain", "Z, bedaquiline", "Ibuprofen 400–800 mg 3 times a day"],
      ["Tendon pain", "Fluoroquinolone", "Rest, ibuprofen, think of stopping: the tendon can tear"],
      ["Low potassium, magnesium", "Injections", "Replace both, also calcium. Not together with the fluoroquinolone"],
      ["Kidney", "Injections", "Stop. Creatinine every 1–2 weeks. All doses by clearance"],
      ["Hearing, dizziness", "Injections", "**Stop the injection.** The damage stays"],
      ["Headache", "Bedaquiline, cycloserine", "Exclude meningitis. Paracetamol, water"],
      ["Low mood", "Cycloserine, H, ethionamide", "Ask about suicide. Talk, social help, lower or stop cycloserine"],
      ["Psychosis", "Cycloserine, H", "Stop 1–4 weeks, haloperidol, psychiatrist, pyridoxine up to 200 mg"],
      ["Seizure", "Cycloserine, H, fluoroquinolone", "Hold all three, valproate or phenytoin, electrolytes, pyridoxine up to 200 mg"]]],
    ["tb", "Numb feet: score the worst symptom from 0 to 10", ["Score", "Grade", "Do"], [
      ["1–3", "1", "Stop cycloserine and linezolid. Better: may restart, linezolid lower"], ["4–6", "2", "Stop both. Cycloserine may come back; **linezolid never**. Pain medicine"], ["7–10", "3", "As grade 2"]]],
    ["s", "Ask at every visit", ["Pain or burning, pins and needles, or no feeling in feet or legs: right and left", "Amitriptyline 25 mg at night (**not with bedaquiline or delamanid**), gabapentin 300 mg 3 times a day"]],
    ["tb", "Low blood count from linezolid", ["", "Grade 1", "Grade 2", "Grade 3", "Grade 4"], [
      ["Haemoglobin, g/dL", "9.5–10.5", "8.0–9.4", "6.5–7.9", "Under 6.5"], ["Platelets", "75,000–99,999", "50,000–74,999", "20,000–49,999", "Under 20,000"], ["Neutrophils", "1000–1500", "750–999", "500–749", "Under 500"], ["Do", "Watch, think of a lower dose", "300 mg a day. Neutrophils in this grade: **stop**", "**Stop.** Restart lower when back to grade 1", "**Stop**, blood"]]],
    ["s", "Long QT", ["Repeat the ECG. Potassium, magnesium, calcium, TSH. Look at all medicines", "Over 500 ms and it stays: **stop bedaquiline**"]],
    ["s", "Eyes", ["Linezolid is the most common cause: 18% in trials, mostly after 4 months", "Letters and red-green chart. Worse: stop linezolid and ethambutol, eye doctor"]],
    ["s", "Low thyroid grades", ["Go on with the TB drugs and give levothyroxine. Only a life-threatening state: stop all"]]],
  cmp: [["Antidepressant with linezolid", "Says “should not be given” with linezolid or fluoroquinolones", "The same warning: serotonin syndrome", "Fever, shaking, sweating, stiff: stop both, hospital", "same", []]],
  flag: ["**Dangerous misprint, page 144:** “tricyclic antidepressants and SSRIs should be given together”. It must say **should NOT**. Page 144 itself says so in the row on nerve damage.", "Pages 143–144 advise changing to **capreomycin** when kidneys or hearing suffer. Capreomycin harms both, and the same guideline (page 50) no longer allows it.", "Page 145 offers SSRIs for nerve pain, though linezolid is the usual cause and must not be combined with them.", "The highest loperamide dose is printed as 10 mg a day; other sources allow 16 mg in adults. Stay at 10, because loperamide too can lengthen QT."],
  rel: [["neuropathy-adult", "Nerve damage"], ["drug-induced-qt-prolongation", "Long QT"], ["dili-adult", "Drug-induced liver injury"]] },

{ id: "care", pg: "85–93", pdf: 96, t: "Care that puts the person first",
  one: ["Someone the patient accepts **watches every dose**. Home is as good as hospital. About 2 weeks of self-isolation, then back to work. The job is protected by law."],
  b: [
    ["tb", "Where to treat", ["", "Normal TB", "Resistant TB"], [["Place", "At home", "Hospital **at least 2 months**, then home"], ["Hospital if", "Very ill, collapsed lung, nobody to watch the tablets", "For everyone at the start: tests, side effects, teaching"], ["Back to normal life", "After at least 2 weeks", "When clearly better; if not, after 2 negative cultures"]]],
    ["s", "Treatment supporter", ["Health worker or trained person from the community, close to home, accepted by the patient; name on the card", "Gets tablets for **1 month**. The patient does not keep them", "Video-watched treatment is being explored"]],
    ["s", "Teach at the start", ["What TB is; how long; which side effects to report", "Why every dose is watched; how to protect the family", "HIV test; contacts will be checked; who can help"]],
    ["s", "Job and money", ["Under the Labour Act nobody may lose the job because of TB. Lighter work can be recommended", "Help for travel and food is planned"]],
    ["tb", "Food: measure everyone", ["", "Severe", "Moderate", "Normal"], [["Upper arm, child under 5", "Under 115 mm", "115–125 mm", "Over 125 mm"], ["Upper arm, adult", "Under 210 mm", "210–230 mm", "Over 230 mm"], ["BMI, adult", "–", "Under 18.5 is underweight", "18.5–24.9"]]],
    ["s", "Food advice", ["Protein 1.2–1.5 g/kg a day: eggs, milk, meat, pulses. Fruit and vegetables", "Poor appetite: 5–6 small meals", "BMI is not valid in pregnancy or oedema: use the upper arm", "Every malnourished child: look for TB"]],
    ["s", "Smoking", ["Ask and advise at the start: smokers clear the germ later, relapse and die more often"]],
    ["s", "When cure is not possible", ["Morphine and oxygen for breathlessness; paracetamol, codeine for pain and cough", "Small meals, mouth and skin care, regular visits, N95 for carers", "Respect faith and wishes; home care if the family wants it"]],
    ["s", "Ethics", ["Fair, open, together, with respect for the patient’s choice"]]],
  cmp: [
    ["Hospital for resistant TB", "At least 2 months for all", "WHO: care **at home or near home** is preferred over hospital", "Go home earlier if ECG, blood and support can be arranged there", "diff", ["whotb"]],
    ["Isolation", "At least 2 weeks", "American TB association 2024: often a few days of treatment are enough at home; what counts is that the drugs work", "Bhutan’s 2 weeks is safe. Longer shuts people out without need", "diff", ["ntca24"]],
    ["Food for the family", "Mentions regional studies", "Trial in India: food baskets cut new TB in households by **39 to 48%**. WHO 2025: food help for contacts where food is short", "Ask about food at home at the first visit", "adds", ["rations", "tbnut25"]]],
  rel: [["moderate-acute-malnutrition", "Malnutrition in children"]] },

{ id: "tpt", pg: "94–99", pdf: 105, t: "Preventive treatment (TPT)",
  one: ["First make sure there is **no TB disease**. Then treat the sleeping infection: **people with HIV, children under 5 at home with a patient, and older contacts with a positive test**. 3HP weekly for 12 weeks, or isoniazid for 6 months."],
  b: [
    ["tb", "Who", ["Person", "Test for infection?", "Treat?"], [
      ["HIV, adult or child from 1 year, any CD4, pregnant, on ART, treated for TB before", "No", "**Yes**, if no TB"], ["HIV, baby under 1 year", "No", "Only if a contact"], ["Household contact **under 5 years**", "No", "**Yes**, if no TB"], ["Household contact 5 years or older", "Yes (skin test). Not available: X-ray decides", "Positive and X-ray clear: yes"], ["Anti-TNF drugs, dialysis, before transplant, silicosis", "Yes", "Positive: yes"], ["Diabetes not controlled, alcohol, tobacco, underweight", "Not as a routine", "Case by case"]]],
    ["s", "First look for disease: any one = test for TB", ["**HIV, 10 years or older:** cough, fever, weight loss or night sweats now", "**HIV, under 10 years:** cough, fever, contact, poor weight gain", "**Contact:** cough, fever, night sweats, blood, weight loss, chest pain, breathless, tired", "**Contact under 5:** also not eating, not playing, not growing"]],
    ["s", "The skin test (Cy-Tb)", ["Not disturbed by BCG. 0.1 mL **into** the skin", "Read after 48–72 hours: only the **hard swelling**, across the arm, in mm", "It shows infection, not disease"]],
    ["dose", "Regimens", [
      ["3HP (tablet with rifapentine 300 + isoniazid 300 mg)", [["30 kg or more", "3 tablets **once a week**, 12 weeks (900 mg of each)"], ["20–30 kg and 14 years or older", "2 tablets once a week, 12 weeks"]]],
      ["6H: isoniazid", [["Adult", "5 mg/kg **every day**, 6 months; highest 300 mg"]]],
      ["Pyridoxine", [["Give", "25 mg a day to people at risk: poor food, alcohol, HIV, kidney disease, diabetes, pregnant, breastfeeding"]]]]],
    ["red", "Not now if", ["Hepatitis, acute or chronic", "Nerve damage (for isoniazid)", "Regular heavy alcohol"]],
    ["s", "No reason to refuse", ["Pregnancy; TB treated in the past"]],
    ["s", "Contact of a patient with resistant TB", ["Individual decision with a specialist, for contacts at high risk: children, HIV, weak immunity. Skin test positive", "Levofloxacin every day for 6 months, if the germ of the patient responds to it", "**Watch for 2 years**, with or without treatment"]],
    ["tb", "Levofloxacin a day", ["Weight", "Dose"], [["5–9 kg", "150 mg"], ["10–15 kg", "200–300 mg"], ["16–23 kg", "300–400 mg"], ["24–34 kg", "500–750 mg"], ["Over 14 years, under 46 kg", "750 mg"], ["Over 14 years, 46 kg or more", "1000 mg"]]]],
  cmp: [
    ["Regimens", "3HP or 6H", "WHO: also **3HR** (3 months, daily), 1HP (1 month) and 4R", "Bhutan’s child guideline uses 3HR for children", "adds", ["tbtpt24", "bhtbped"]],
    ["3HP and age", "From 14 years, or 30 kg", "WHO: from **2 years**", "Children: use the child guideline", "diff", ["tbtpt24"]],
    ["Contacts of resistant TB", "Only chosen, high-risk contacts", "WHO 2024: **strong** advice for levofloxacin 6 months as an option for contacts, after two trials", "Offer it more often than the Bhutan text says; first exclude disease", "diff", ["tbtpt24"]],
    ["HIV tablets", "Not discussed here", "3HP: never with protease inhibitors or nevirapine. With dolutegravir it can be used", "Contraceptive pills fail with 3HP too", "adds", ["whotb"]]],
  flag: ["The Bhutan book uses “TBST” for both the old tuberculin test and the new antigen test, and gives **no cut-off in mm** for a positive Cy-Tb. The maker uses 5 mm. Ask the programme.", "The original gives only “HP tablet”; that one tablet has 300 + 300 mg comes from the national child guideline.", "The table for resistant TB contacts has no dose for 35 kg and more under 15 years."],
  rel: [["hiv-tb-coinfection", "TB and HIV"]] },

{ id: "contacts", pg: "100–108", pdf: 111, t: "Finding the contacts",
  one: ["**12 hours: registered. 72 hours: contacts visited. 7 days: report.** Then look again every 3 months in year 1 and every 6 months in year 2."],
  b: [
    ["do", "The clock", ["Laboratory enters the positive result in TbISS within 12 hours. An SMS goes out.", "The TB programme calls the TB in-charge within 12 hours.", "Talk with the patient: who, where, phone numbers. Use the form.", "Start visits within **72 hours**. The programme calls again.", "Results into TbISS and a report to the programme within **7 days**."]],
    ["tb", "Who is a contact? (last 3 months before treatment, or since the cough began)", ["Kind", "Means"], [["Household", "Shared the same closed room for one night or more, or often and long in the day"], ["Close", "Not at home, but long together indoors: work, school, dormitory, monastery, prison, social place"], ["Casual", "Bus, shop: usually not traced"]]],
    ["s", "The stone in the pond", ["Begin with the inner circle: home. Many infected there? Go to the next circle: school, work. Stop when the number is as in the normal population", "First: children under 5, HIV, weak immunity; very infectious patient; long time together"]],
    ["do", "Each contact", ["Ask for symptoms.", "**Chest X-ray for all** where possible; no X-ray: sputum smear at once.", "X-ray not normal or symptoms: smear and Xpert.", "TB found: treat, and this person becomes a new index case.", "No TB: skin test and preventive treatment by the TPT rules.", "Yellow sticker on the ticket: goes straight to the front, away from other patients."]],
    ["s", "Team", ["Normal TB: TB in-charge and laboratory technician; resistant TB: also a medical officer", "Pre-XDR or XDR: national laboratory and TB programme join if needed", "Village health workers help"]],
    ["s", "Count at the end", ["Contacts found, examined, with TB, fit for preventive treatment, and who **finished** it"]]],
  cmp: [
    ["Whom to check", "Contacts of all lung TB", "WHO: household and close contacts systematically", "In studies about 3.5 to 5.5 of 100 contacts already have TB", "same", ["tbtpt24"]],
    ["Follow-up", "3-monthly, then 6-monthly, 2 years", "Few guidelines ask for so many visits", "Most who fall ill do so in the first 2 years, so this is useful", "diff", []]] },

{ id: "ipc", pg: "109–114", pdf: 120, t: "Protecting others: infection control",
  one: ["Three layers, in this order: **1. organise** (find, separate, treat early), **2. air** (open windows), **3. masks** (surgical for the patient, N95 for staff)."],
  b: [
    ["s", "1. Organise: outpatient", ["Ask about cough at the door. Surgical mask, separate airy place, **fast track**", "Sputum outside in fresh air or in a special booth, never in a closed room", "Do not shame the patient"]],
    ["s", "1. Organise: ward", ["As few TB patients in hospital as possible", "Own room, or TB patients together; beds at least 1 metre apart", "Patient stays in the ward; mask when moving", "One person responsible, a written plan, a yearly risk check", "Staff: test every year for TB, with X-ray"]],
    ["s", "2. Air", ["Doors and windows open; fans blow from clean to less clean, and out", "**Staff sit near the fresh air, patient near the way out**", "Ultraviolet lamps high up only: they harm skin and eyes. HEPA filters where air is returned"]],
    ["s", "3. Masks", ["**Patient: surgical mask. Staff: N95**, above all with resistant TB, bronchoscopy, sputum induction, culture", "Check the fit **every time**: breathe out hard, no leak; breathe in, the mask draws in", "One person, one mask, name on it; may be used again if dry, whole and stored clean"]],
    ["s", "Sputum and waste", ["Cup ¼ filled with 0.5% bleach, with lid. When ¾ full: toilet, much water, disinfect", "Masks into the red bin. Spills: 0.5% bleach"]]],
  cmp: [
    ["Order of the layers", "Organise, air, masks", "WHO: the same", "A mask does not replace an open window", "same", ["whoipctb"]],
    ["Respirators", "In special situations", "WHO: respirators for staff wherever the risk of TB is high, with a full programme and fit test", "Fit **test** once at the start and each year; fit **check** every time", "adds", ["whoipctb"]]],
  flag: ["Page 110 has lost a word: “if there is dedicated place sputum collection should be carried out in open space”. It means: if there is **no** such place."] },

{ id: "records", pg: "115–134, 155–166", pdf: 126, t: "Records, reports, medicines and the programme",
  one: ["Card, register and TbISS **the same day**. Report every 3 months by the **14th**. Never run out of drugs."],
  b: [
    ["tb", "Who writes what", ["Paper", "By"], [["Laboratory register (lung and not-lung apart)", "Laboratory technician"], ["Treatment card (stays), patient card (goes along)", "TB in-charge"], ["District TB register; MDR register at every centre", "TB in-charge"], ["Request form for Xpert: upper part, lower part", "Doctor, laboratory"], ["Two samples and form for culture", "Laboratory, to RCDC"], ["Preventive treatment card, contact report", "TB in-charge"], ["Death report, with the real cause", "TB centre with the doctor, at once"]]],
    ["s", "Report dates", ["January–March: 14 April. April–June: 14 July. July–September: 14 October. October–December: 14 January"]],
    ["tb", "Targets", ["What", "Target"], [["Success (cured + completed)", "At least 90%"], ["Success, MDR-TB", "At least 75%"], ["Smear negative after 2 months", "At least 80%"], ["Failure", "Under 5%"], ["Deaths", "Usually 3–5%"], ["HIV patients with TB on ART", "100%"]]],
    ["s", "Medicines and stock", ["Free for every patient. From the Global Drug Facility, WHO-approved", "Buffer 10–15% (laboratory 20%). What expires first goes out first", "Stock report every 3 months; ask before it runs out"]],
    ["s", "Supervision", ["Regional TB officers with a checklist: patients, registers, laboratory, stock, talk with staff **and patients**"]],
    ["tb", "Who does what (annex 8)", ["Who", "Main tasks"], [["Hospital administration", "Fast track for coughing patients, masks, budget for sending samples, isolation, diet"], ["Physician", "Treats by this guideline"], ["Laboratory", "Tests, storage, packing, sending, results back, quality tests"], ["TB in-charge", "Register, counselling, watched treatment, contacts, follow-up sputum, stock, TbISS"], ["Ward staff", "Watch the tablets, ask for side effects, sputum cups, keep coughing patients apart"], ["Infection control person", "Plan, training, fit test"], ["Primary health centre", "Find coughing people, send sputum, watch treatment, trace, teach"], ["District health office", "Awareness, training, transport money, contact visits"]]],
    ["s", "Awareness", ["World TB Day (24 March), schools, monasteries, tshechus, TV and radio, village health workers, cured patients as helpers"]]],
  cmp: [["Success target", "90%", "World result 2024: 90% for normal TB", "Bhutan’s aim is the world’s average", "same", ["gtb26"]]],
  flag: ["The formula printed for the **death rate** (page 126) is a copy of the one for loss to follow-up. It should count the patients who died.", "Two targets for children: at least 10% by 2020 (page 125) and over 5% from 2026 (page 2). The second is the present plan."] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/tb.pdf", 11);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "tb", title: "Tuberculosis: Bhutan national guideline 2024", pdf: PDF, topics,
subtitle: "From the first cough to cure: tests, every regimen, resistant TB, HIV, side effects, prevention and contacts, compared with WHO and American guidance",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["tb-adult", "tb-child", "tb-meningitis", "tb-lymphadenitis", "tb-pleural-effusion", "tb-pericarditis", "abdominal-tuberculosis", "tb-pregnancy", "tb-diabetes", "hiv-tb-coinfection", "dili-adult", "post-tuberculosis-lung-disease"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of TB early, send <b>Xpert first</b>, treat the same day, watch every dose, and check everyone at home.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Cough 2 weeks, or any cough with fever, sweats, weight loss, blood or chest pain.</p></div>
<div><h4>Test</h4><p>Xpert + chest X-ray + HIV test.</p></div>
<div><h4>Treat</h4><p><b>2HRZE, then 4HR</b>, daily. Tablets a day: under 35 kg 2, to 54 kg 3, above 4.</p></div>
<div><h4>Meningitis</h4><p>Start at once. 12 months + ${dr("dexamethasone", "dexamethasone")} 8 weeks.</p></div>
<div><h4>Rifampicin resistant</h4><p>BPaLM, 6 months, from 14 years. Not in pregnancy.</p></div>
<div><h4>Only isoniazid resistant</h4><p>RZE + ${dr("levofloxacin", "levofloxacin")}, 6 months.</p></div>
<div><h4>HIV too</h4><p>ART within 2 weeks; meningitis after 4 weeks.</p></div>
<div><h4>Liver</h4><p>Stop at 5 times normal, or 3 times with symptoms.</p></div>
<div><h4>Sputum</h4><p>Months 2, 4, 6.</p></div>
<div><h4>Contacts</h4><p>Visit within 72 hours. Preventive treatment.</p></div>
</div>
${chart("TB: the whole plan", [s("Cough 2 weeks, or other signs, or suspicious X-ray"), a, s("Mask, fast track, Xpert, chest X-ray, HIV test"), a, d("Xpert?"), a, b([["TB, rifampicin works", ok("2HRZE/4HR today"), s("Second test: isoniazid?")], ["TB, rifampicin resistant", e("Repeat on a fresh sample"), s("Resistant-TB regimen")], ["No TB", d("Still a strong suspicion?"), s("X-ray, culture, other samples, doctor decides")]]), a, s("Register, card, supporter who watches every dose"), a, s("Contacts within 72 hours: treat or prevent"), a, s("Sputum at months 2, 4, 6. Weight and side effects every month"), a, ok("Cured: negative in the last month and once before")])}` },
top("burden"),
top("suspect", chart("Screening people at risk", [s("Contact, HIV, prison, monastery, silica, poor food, remote community"), a, s("Ask for symptoms <b>and</b> do a chest X-ray"), a, d("Suggests TB?"), a, b([["Yes", e("Xpert")], ["No, but strong suspicion", e("Xpert")], ["No", ok("No TB now. Think of preventive treatment")]])])),
top("algo", chart("Xpert, step by step", [d("Xpert machine here?"), a, b([["Yes", s("Xpert now")], ["No", s("2 smears + X-ray; ship a sample"), d("Smear?"), b([["Positive", e("Start 2HRZE; wait for Xpert")], ["Negative", s("Wait for Xpert")]])]]), a, d("Xpert result?"), a, b([["No TB", s("Doctor looks again")], ["TB, rifampicin works", s("2HRZE/4HR + Xpert MTB/XDR"), d("Isoniazid?"), b([["Works", ok("Go on, 6 months")], ["Resistant", e("6 months RZE + levofloxacin")]])], ["TB, rifampicin resistant", s("Fresh sample: resistant again"), e("BPaLM + Xpert MTB/XDR"), d("Fluoroquinolone?"), b([["Works", ok("Go on with BPaLM")], ["Resistant", e("BPaL: no moxifloxacin")]])]]), a, s("All positive samples to RCDC for culture")])),
top("lab"),
top("classify"),
top("eptb", chart("Fluid around the lung", [s("Chest X-ray shows fluid"), a, s("Tap it: protein, LDH, cells, ADA, Xpert"), a, d("Light’s criteria"), a, b([["Transudate", s("Heart failure, cirrhosis, nephrotic syndrome")], ["Exudate", d("Xpert positive, or lymphocytes with ADA above 40?"), b([["Yes", ok("Treat TB. HIV test. Sputum too")], ["No", s("Other infection, cancer, rheumatoid. Biopsy")]])]])]), calc("tbpecalc", "Calculator: pleural fluid, Light and ADA") + calc("tblncalc", "Calculator: lymph node") + calc("tbpercalc", "Calculator: TB of the heart sac") + calc("abtbcalc", "Calculator: ascites") + calc("gutbcalc", "Calculator: urine and genital TB")),
top("ds", chart("Starting normal TB", [ok("Xpert: rifampicin works"), a, s("Blood, HIV, hepatitis, pregnancy test. Do not wait for results if ill"), a, d("Special site?"), a, b([["Lung, node, pleura, belly", s("2HRZE/4HR")], ["Meninges", e("2HRZE/10HR + dexamethasone")], ["Spine, bone, joint", s("2HRZE, then HR to 12–18 months")]]), a, d("Special person?"), a, b([["Pregnant, breastfeeding, HIV", s("Same drugs + pyridoxine")], ["Liver disease", e("See the liver section")], ["Kidney under 30 mL/min", s("Z and E 3 times a week")]]), a, s("Tablets by weight; weigh every month")]), drugs(["isoniazid", "isoniazid"], ["rifampicin", "rifampicin"], ["pyrazinamide", "pyrazinamide"], ["ethambutol", "ethambutol"], ["pyridoxine", "pyridoxine"]) + calc("tbwband", "Calculator: tablets by weight, adult")),
top("four", "", drugs(["rifapentine", "rifapentine"], ["moxifloxacin", "moxifloxacin"])),
top("tbm", chart("Suspected TB meningitis", [e("Weeks of headache and fever, vomiting, change of character, nerve palsy, drowsy"), a, s("Lumbar puncture if safe: Xpert, culture, cells, sugar with blood sugar. HIV test"), a, e("Do not wait: 2HRZE + dexamethasone 0.4 mg/kg today"), a, s("MRI or CT: hydrocephalus? Neurosurgeon"), a, d("HIV positive?"), a, b([["Yes, not on ART", s("ART after at least 4 weeks")], ["No", s("Go on")]]), a, s("Steroid down every week, off after week 8"), a, ok("HR to month 12")]), drugs(["dexamethasone", "dexamethasone"]) + calc("tbmcalc", "Calculator: severity and plan")),
top("interact"),
top("drstart", chart("Rifampicin resistant: which regimen?", [e("Rifampicin resistance on 2 samples"), a, d("Meninges, bone, joint or miliary?"), a, b([["Yes", e("Long regimen, 18–20 months, by the specialist")], ["No", d("14 years or older, not pregnant or breastfeeding, no earlier use of these drugs?"), b([["Yes", ok("BPaLM, 6 months"), d("Fluoroquinolone resistant?"), b([["No", ok("Stay on BPaLM")], ["Yes", s("BPaL, 6–9 months")]])], ["No", d("Fluoroquinolone works, disease not extensive?"), b([["Yes", s("9 months; pregnant: linezolid version")], ["No", e("Long regimen")]])]])]])]), calc("drtbcalc", "Calculator: regimen for resistant TB")),
top("bpalm", "", drugs(["bedaquiline", "bedaquiline"], ["pretomanid", "pretomanid"], ["linezolid", "linezolid"], ["moxifloxacin", "moxifloxacin"])),
top("nine"),
top("long", "", drugs(["levofloxacin", "levofloxacin"], ["clofazimine", "clofazimine"], ["cycloserine", "cycloserine"], ["delamanid", "delamanid"])),
top("newdrugs", "", calc("qtrisk", "Calculator: QT risk") + calc("egfrcalc", "Calculator: kidney function")),
top("hiv", chart("HIV and TB together", [s("TB found: start TB treatment today + co-trimoxazole 960 mg"), a, d("On ART already?"), a, b([["Yes", s("Go on. Dolutegravir twice a day. Protease inhibitor: rifabutin")], ["No", d("Meningitis?"), b([["Yes", e("ART not before 4 weeks")], ["No", ok("ART within 2 weeks, any CD4")]])]]), a, d("Worse after ART began?"), a, b([["Yes", s("Look for resistance, missed tablets, other infection. None: IRIS. Steroid if severe. Go on with ART")], ["No", ok("Go on")]])]), drugs(["dolutegravir", "dolutegravir"], ["cotrimoxazole", "co-trimoxazole"]) + calc("hivtbcalc", "Calculator: HIV and TB plan")),
top("preg", "", calc("tbpreg", "Calculator: pregnancy and newborn")),
top("liver", chart("ALT is high on TB treatment", [e("Vomiting, tired, dark urine, jaundice, or a high ALT"), a, d("How high?"), a, b([["Under 3 times, or 3–5 times and well", s("Go on, ALT every week")], ["3 times or more with symptoms, or jaundice", e("Stop H, R, Z")], ["5 times or more, even if well", e("Stop H, R, Z")]]), a, s("INR, bilirubin, sugar. Hepatitis A, B, C, alcohol, herbs. Drowsy or INR high: refer now"), a, d("ALT under 2 times?"), a, s("Rifampicin + ethambutol"), a, s("After 3–7 days ALT is good: + isoniazid"), a, b([["It was severe or long", ok("No Z. 9 months in all")], ["It was mild", s("Careful try of Z, or leave it out")], ["ALT rises again", e("Stop the last drug: that is the cause")]])]), calc("dilicalc", "Calculator: drug-induced liver injury") + calc("childpugh", "Calculator: Child-Pugh")),
top("special", "", calc("tbdmcalc", "Calculator: TB and diabetes")),
top("monitor", chart("Sputum still positive", [s("Smear positive at month 2"), a, s("Tablets really taken? Xpert, Xpert MTB/XDR, culture. Go to the second phase"), a, d("Resistance?"), a, b([["Yes", e("Change to a resistant-TB regimen")], ["No", s("Smear at month 4"), d("Positive?"), b([["No", ok("Smear at month 6")], ["Yes", s("Smear at month 5"), e("Positive again: failure")]])]])])),
top("break", chart("Back after a break", [d("How long was the break?"), a, b([["Under 2 weeks", ok("Go on, count the doses")], ["2 to 8 weeks", d("Tablets before the break?"), b([["Under 1 month", e("Start again")], ["1–2 months", s("Smear. Positive, no resistance: 1 extra month. Negative: go on")], ["2 months or more", s("Smear. Positive, no resistance: start again. Negative: go on")]])], ["Over 8 weeks", s("Smear, Xpert, culture"), b([["Positive, no resistance", e("Start again")], ["Negative", s("Go on; after less than 1 month of tablets ask the specialist")]])]]), a, s("Find the reason and solve it")])),
top("side"),
top("drside"),
top("care"),
top("tpt", chart("Preventive treatment?", [d("Who?"), a, b([["HIV", d("Cough, fever, weight loss, sweats?"), b([["No", ok("Treat, no skin test needed")], ["Yes", e("Test for TB first")]])], ["Household contact", d("Symptoms?"), b([["Yes", e("Test for TB first")], ["No, under 5 years", ok("Treat, no skin test needed")], ["No, 5 years or older", s("Skin test")]])], ["Silicosis, dialysis, transplant, anti-TNF", s("Skin test")]]), a, d("Skin test?"), a, b([["Negative", s("No treatment. Teach the signs")], ["Positive, or no test available", s("Chest X-ray"), b([["Not normal", e("Test for TB")], ["Normal, or no X-ray", ok("Treat")]])]]), a, d("Hepatitis, nerve damage, heavy alcohol?"), a, b([["Yes", e("Wait")], ["No", ok("3HP, 12 weeks, or 6H, 6 months")]])]), drugs(["rifapentine", "rifapentine"], ["isoniazid", "isoniazid"], ["levofloxacin", "levofloxacin"])),
top("contacts", chart("From result to report", [e("Hour 0: TB proven"), a, s("Within 12 hours: in TbISS; the programme calls"), a, s("Within 72 hours: interview, home visit"), a, s("Every contact: questions, X-ray, sputum if needed"), a, b([["TB", e("Treat; find this person’s contacts")], ["No TB", s("Skin test, preventive treatment")]]), a, s("Day 7: report"), a, ok("Again every 3 months in year 1, every 6 months in year 2")])),
top("ipc"),
top("records"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The Bhutan guideline of 2024 follows WHO up to 2022. The most important news since then: <b>a 6-month regimen for all ages and for pregnancy (BDLLfxC)</b>, new 9-month regimens, <b>levofloxacin for contacts of resistant TB</b>, urine LAM together with Xpert in HIV, and food help for families. In Bhutan follow the national guideline, and ask the TB programme where the two differ.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What is the difference between TB infection and TB disease?", "Infection: the germ sleeps, the person is well and not infectious. Disease: the person is ill or the X-ray is changed. Infection gets preventive treatment, disease gets full treatment. Never mix them up: one or two drugs in a person with disease create resistance.")}
${qa("Student", "What does 2HRZE/4HR mean?", "Two months of isoniazid (H), rifampicin (R), pyrazinamide (Z) and ethambutol (E), then four months of isoniazid and rifampicin. Every day.")}
${qa("Student", "Why four drugs?", "Among many millions of germs a few resist each drug by chance. Several drugs together kill these too. One drug alone lets the resistant ones grow.")}
${qa("Student", "Is miliary TB lung TB?", "Yes. There are lesions in the lungs. Pleural fluid without lung changes is not lung TB.")}
${qa("Student", "Say it short: RR, MDR, pre-XDR, XDR.", "RR: rifampicin. MDR: rifampicin and isoniazid. Pre-XDR: rifampicin and a fluoroquinolone. XDR: these and bedaquiline or linezolid.")}
${qa("Intern", "Smear is negative but the patient coughs for 3 weeks. No TB?", "Smear misses many. Send Xpert and do an X-ray.")}
${qa("Intern", "Can I use Xpert at month 2 to see whether the tablets work?", "No: dead germs keep it positive. Use smear and culture. Use Xpert only when the smear is positive, to look for resistance.")}
${qa("Intern", "How many tablets for 48 kg?", "3 tablets of the 4-in-1 a day for 2 months, then 3 of the 2-in-1 for 4 months. That is isoniazid 225, rifampicin 450, pyrazinamide 1200 and ethambutol 825 mg.")}
${qa("Intern", "The patient calls: “My urine is orange!”", "It is rifampicin, harmless. Tell every patient on day one. Dark brown urine with yellow eyes is different: come today.")}
${qa("Intern", "Burning feet in month 2. Stop isoniazid?", "No. Pyridoxine 50–75 mg a day, and look for diabetes, alcohol, HIV and poor food.")}
${qa("Intern", "Colours look pale. What now?", "Stop ethambutol today and for good. Test sight and colours, send to the eye doctor. Go on with the other drugs; a specialist decides whether another is needed.")}
${qa("Doctor", "A woman on contraceptive pills starts treatment.", "The pill is not reliable with rifampicin, until about 4 weeks after it. Offer a copper IUD, or depot injection by the family planning guideline, and condoms.")}
${qa("Doctor", "When does BPaLM not fit?", "Under 14 years, pregnant or breastfeeding, meningitis, bone, joint or miliary TB, more than 4 weeks of the same drugs before, QTc over 500 ms, severe nerve damage. Be careful with haemoglobin under 8.")}
${qa("Doctor", "Linezolid has to stop in week 3 of BPaLM. Then?", "The whole regimen stops, and a new one is made. After week 4 bedaquiline and pretomanid can go on.")}
${qa("Doctor", "Isoniazid resistant, rifampicin works. Plan?", "Rifampicin, pyrazinamide, ethambutol and levofloxacin, 6 months. First make sure that the fluoroquinolone works. The 4-in-1 tablet with levofloxacin is allowed.")}
${qa("Doctor", "Why does inhA matter?", "This change makes the germ resist ethionamide too. So use the linezolid version of the 9-month regimen.")}
${qa("Doctor", "Smear positive at month 2: one more month of four drugs?", "No longer. Check tablets and resistance and go to the second phase.")}
${qa("Doctor", "A nurse has a positive skin test and is well. Treat?", "First symptoms and an X-ray. If clear: 3HP or 6H, unless there is hepatitis, nerve damage or heavy alcohol.")}
${qa("Doctor", "Pyridoxine at another time than the TB tablets?", "Bhutan asks for 12 hours apart. We found no international guideline that does. Follow it if easy, but never leave pyridoxine out for that reason.")}
${qa("Case", "Farmer of 38, 52 kg, cough for 4 weeks, no Xpert in the hospital. First smear positive. Plan?", O(["Second smear, chest X-ray, HIV test, blood.", "Start 3 tablets of 4-in-1 a day now.", "Ship sputum to the Xpert site within 48 hours.", "Rifampicin works: go on. Resistant: fresh sample, regional hospital, resistant-TB regimen.", "Mask, home 2 weeks, supporter, contacts within 72 hours."]))}
${qa("Case", "Woman of 29, 47 kg, week 5 of treatment: vomits, yellow eyes. ALT 7 times normal. Plan?", O(["Stop all TB tablets now.", "INR, bilirubin, sugar, hepatitis A, B, C; ask for herbs and alcohol. Drowsy or INR high: refer today.", "ALT every few days until under 2 times normal.", "Rifampicin + ethambutol. After 3–7 days with good ALT: isoniazid.", "No pyrazinamide again. 9 months in all.", "Report the side effect."]))}
${qa("Case", "Man of 33 with HIV, CD4 40, not on ART. Headache for 3 weeks, drowsy, lymphocytes in the CSF. Plan?", O(["2HRZE and dexamethasone 0.4 mg/kg in the vein today, before the Xpert result.", "Think of cryptococcus: antigen test in blood and CSF.", "CT or MRI for hydrocephalus. Co-trimoxazole 960 mg.", "ART after 4 weeks, not earlier, with dolutegravir twice a day.", "12 months of TB treatment."]))}
${qa("Case", "Pregnant, 20 weeks, rifampicin resistant twice, fluoroquinolone works, small shadow in one lung. Plan?", O(["No BPaLM (pretomanid), no ethionamide.", "9-month regimen with linezolid for 2 months: also for the inhA change.", "ECG, blood count, liver, eyes, feet. Pyridoxine.", "Ask the national committee about BDLLfxC, which WHO now allows in pregnancy.", "Plan birth and care of the baby early."]))}
${qa("Case", "Mother of three has smear-positive TB. Children 2, 7 and 13 years are well. Plan?", O(["Ask for symptoms, examine, X-ray for all.", "Child of 2, no TB: preventive treatment without skin test.", "7 and 13: skin test. Positive and X-ray clear: preventive treatment.", "Regimen by the child guideline (3 months HR, or 6 months H).", "Look again every 3 months, then every 6 months, for 2 years."]))}
${qa("Case", "Man took 6 weeks of treatment, was away for 5 weeks. Smear now positive. Plan?", O(["Xpert and culture.", "No rifampicin resistance: one extra month of the first phase, then 4 months HR.", "Resistance: resistant-TB regimen.", "Find out why he left, and solve it. New supporter, phone number, visits."]))}
${qa("Case", "Woman of 60 on dialysis, 50 kg, lung TB. Doses?", O(["Isoniazid 300 mg and rifampicin 450 mg every day.", "Pyrazinamide 25–35 mg/kg = 1250–1750 mg: 1600 mg (4 tablets), 3 times a week after dialysis.", "Ethambutol 15–25 mg/kg = 750–1250 mg: 800 mg (2 tablets), 3 times a week after dialysis.", "Pyridoxine. Watch sight. After 2 months only H and R."]))}
${qa("Case", "Month 5 of BPaLM: QTcF 515 ms, no complaint. Plan?", O(["Repeat the ECG now. Potassium, magnesium, calcium, TSH.", "Stop ondansetron, antifungal or antibiotic that lengthens QT.", "Still over 500: stop. If bedaquiline goes, the whole regimen goes. Monitor the heart.", "Call the national TB committee for the next step. Report."]))}` },
refs("tb", ["gtb26", "tbdx25", "tbrx25", "tbrx26", "tbtpt24", "tbnut25", "whotb", "whoipctb", "atstb25", "atstb16", "atsliver", "ntca24", "tbm25", "acthiv", "rations", "bhtbped"])
]});
})();
