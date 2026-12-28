/* Bhutan guidelines: National Immunization Policy and Strategic Guidelines 2011. Our own summary; pages are printed page numbers (PDF page = printed) */
(function () {
const topics = [
{ id: "policy", pg: "3–9, 36", pdf: 5, t: "Goal, principles and rules",
  one: ["**Every child living in Bhutan** is vaccinated free of charge, whatever the nationality or place of residence. Coverage always above **90%**."],
  b: [
    ["p", "Goal", "Make the diseases that vaccines prevent so rare that they are no public health danger any more."],
    ["tb", "Five principles", ["Principle", "Meaning"], [
      ["Reach all", "100% of the target group"],
      ["Fair", "Residence and nationality do not matter"],
      ["Good and safe", "First do no harm; world and national safety rules"],
      ["Lasting", "Pay for it ourselves, less help from donors"],
      ["Well managed", "Look at results, use evidence"]]],
    ["tb", "The rules in short", ["Subject", "Rule"], [
      ["Schedule", "Renewed when research, a new vaccine or a new pattern of disease calls for it"],
      ["School", "The **mother and child handbook** is needed for entry to primary school, as proof of vaccination"],
      ["Pregnancy", "Every pregnant woman gets tetanus vaccine"],
      ["Quality", "Only vaccines prequalified by WHO and registered with the Drug Regulatory Authority (DRA)"],
      ["Side effects", "All staff watch, report, investigate, treat; parents and public hear the result after the investigation"],
      ["New vaccine", "National committee (NCIP) recommends, DRA allows; public informed before"],
      ["Epidemic", "Vaccinate the groups at risk, together with the world and region"],
      ["Stop of a vaccine", "DRA, on advice of NCIP or WHO"],
      ["Injection", "**Auto-disable syringe for every one**, safe disposal"],
      ["Review", "Once in each five-year plan; coverage, side effects and dropout are the measures"],
      ["Money", "Government pays for old and new vaccines"]]],
    ["s", "National Assembly, February 1988 (page 36)", ["Every child: 1 BCG, 3 DPT, 3 OPV, 1 measles within the first year", "Every pregnant woman: 2 tetanus doses, then one booster in later pregnancies", "Health card needed for primary school"]]],
  flag: ["This policy is of **2011**. For the vaccines to give today use <a href=\"#/bt/epi\">the EPI manual 2022</a>. The basic rules above help to understand the programme."] },

{ id: "sched", pg: "9–11", pdf: 10, t: "Schedule of 2011 and what has changed",
  one: ["**Do not vaccinate from this table.** It shows what a person born around 2011 should have received."],
  b: [
    ["tb", "2011 and now", ["Age", "2011", "Manual 2022"], [
      ["Birth", "BCG, OPV-0, hepatitis B within 24 hours", "Same"],
      ["6, 10, 14 weeks", "OPV, penta (DPT, hepatitis B, Hib)", "**+ PCV** at 6 and 10 weeks, **+ IPV** at 14 weeks"],
      ["8 months", "–", "**IPV-2**"],
      ["9 months", "MR-1", "**MMR-1**, PCV-3"],
      ["24 months", "MR-2, DTP", "**MMR-2**, DTP"],
      ["6 years", "Td", "Td"],
      ["12 years", "Td; HPV for **girls**, 3 doses at 0, 2, 6 months", "HPV for **girls and boys**; Td at 13 years"],
      ["Health workers, high risk", "Hepatitis B at 0, 1, **2** months, no booster", "0, 1, **6** months"]]],
    ["dose", "Vitamin A, every 6 months up to 5 years", [["Vitamin A", [["6–11 months", "100,000 IU"], ["From 1 year", "200,000 IU"]]]]],
    ["s", "Target groups", ["0–12 months; 12–24 months; 6 years; 12 years; women of childbearing age", "In outbreaks and before travel: others at risk"]],
    ["s", "At each visit", ["**Look at the vaccination card of every child**, also in the outpatient department, and vaccinate if something is missing", "Child who comes late: follow the EPI manual"]]],
  cmp: [
    ["HPV", "3 doses, girls of 12", "WHO 2022: 1 or 2 doses from 9 to 20 years", "Bhutan today: see <a href=\"#/bt/epi/schedule\">the schedule</a>", "diff", ["whohpv22", "btnis25"]],
    ["Polio", "Only drops", "WHO: at least one, better two doses of IPV with the drops", "Bhutan now gives IPV twice", "diff", ["whopolio", "whovaxtab"]],
    ["Hepatitis B at birth", "Within 24 hours", "WHO: the same, for every baby", "Late is still better than never", "same", ["whovaxtab"]]],
  flag: ["Pages 11, 12 and 20 speak of 12 years for the school dose, but the group for planning is “12–15 years”."],
  rel: [["immunisation-schedule", "Immunisation schedule"]] },

{ id: "td", pg: "10–11, 19–20", pdf: 10, t: "Tetanus: women and adults",
  one: ["**Five doses** protect for the whole childbearing age. Look for proof of the childhood vaccines first."],
  b: [
    ["tb", "No proof of childhood vaccination: 0.5 ml into the muscle", ["Dose", "When"], [
      ["Td 1", "First contact, as early as possible in pregnancy"],
      ["Td 2", "At least **4 weeks** later"],
      ["Td 3", "**6 months** later, or next pregnancy"],
      ["Td 4", "**1 year** later, or next pregnancy"],
      ["Td 5", "**1 year** later, or next pregnancy"]]],
    ["tb", "With proof", ["Proof of", "Still needed"], [
      ["3 doses in infancy", "2 doses, at least 1 month apart; third in the next pregnancy"],
      ["3 in infancy + boosters at 6 **and** 12 years", "1 dose at first contact or in the first pregnancy"],
      ["Between these (3 in infancy + one booster)", "1 dose at first contact; second after 6 months or in the next pregnancy"]]],
    ["s", "Keep newborn tetanus away", ["Clean birth and birth in a health centre; at that time only about half of the births were clean", "School doses at 6 and 12 years; another way for children out of school", "**A baby who died in the first month**: ask the family about the signs (page 20, verbal autopsy)", "In each village one person who reports suspected cases"]]],
  cmp: [["Number of doses", "5 in childhood and one in the first pregnancy", "WHO: **6 doses** of tetanus vaccine from infancy to adolescence; then no more needed in pregnancy", "Without proof: at least 2 doses in this pregnancy, the second 2 weeks or more before birth", "same", ["whovaxtab"]]],
  flag: ["Table 3, row 2 is printed unclearly (“2 doses … 3rd dose DTP booster at 6 years and 12 years”). We read it as: infancy and one booster. Same answer in <a href=\"#/bt/epi\">the EPI manual, Td in pregnancy</a>."],
  rel: [["vaccines-in-pregnancy", "Vaccines in pregnancy"], ["tetanus-adult", "Tetanus"]] },

{ id: "contra", pg: "6, 9–10", pdf: 9, t: "Who must not be vaccinated; HIV",
  one: ["Only **five rare** situations. HIV without signs of AIDS: all vaccines, and **measles three times**."],
  b: [
    ["tb", "The five situations", ["Situation", "What"], [
      ["Anaphylaxis or severe allergy after an earlier dose", "Not this vaccine again"],
      ["Known allergy to a part of the vaccine", "Not this vaccine"],
      ["Infant with signs of **AIDS**", "No BCG"],
      ["**Convulsion** after DTP", "No further DTP"],
      ["Sick infant, parents refuse", "Come back when the child is well"]]],
    ["s", "Child with HIV, child of a mother with HIV", ["The normal schedule", "**Measles vaccine at 6, 9 and 24 months** when the child has HIV", "Signs of AIDS: everything but BCG"]],
    ["s", "Serious but not deadly reaction after the combined vaccine", ["Go on with Td and single hepatitis B vaccine"]]],
  cmp: [
    ["Convulsion after DTP", "Stop DTP", "WHO: a fever fit is **no** reason to stop; only anaphylaxis is", "Give the next dose with advice on fever; ask the paediatrician when there is a brain disease that gets worse", "diff", ["whovaxtab"]],
    ["BCG and HIV", "Forbidden only with signs of AIDS", "WHO: **not** for a child known to have HIV, until well on HIV treatment with good CD4 count; a baby of unknown state without signs: vaccinate", "Mother has HIV: test the baby early, ask the HIV clinic", "diff", ["whovaxtab"]],
    ["Measles and HIV", "6, 9, 24 months", "WHO: extra dose from 6 months, then the usual two", "Not in very weak immunity", "same", ["whomeas"]]],
  flag: ["Td for an infant after a reaction to the combined vaccine (note under Table 1): Td has **less** diphtheria vaccine and is made for older children, from about 4 to 7 years on. **Ask the paediatrician.**"],
  rel: [["vaccine-hesitancy", "Parents in doubt"]] },

{ id: "cold", pg: "7–8, 12–15", pdf: 12, t: "Fridge, open vials, syringes, waste",
  one: ["Fridge **only for vaccines**. Open liquid vials up to **28 days** in a fixed clinic; mixed vaccine **6 hours**."],
  b: [
    ["s", "Cold chain", ["Equipment without CFC gas; vaccine shipments with a temperature monitor", "Replaced after **10 years**, unless an expert finds it still good", "Fridge broken: use that of the nearest health centre, follow the EPI manual, tell the programme", "Written working rules in every store; enough room before a new vaccine comes", "Fridge temperature on the chart **every day** (health assistant)"]],
    ["tb", "Open vials", ["Vaccine", "Rule"], [
      ["OPV, Td, DTP-hepatitis B in multi-dose vials", "Next sessions, up to **28 days**, in **fixed** clinics only"],
      ["Vaccines that are mixed (BCG, MR)", "Throw away **6 hours** after mixing"],
      ["One child, one vial", "Open a vial even for one child; plan the days well to waste less"]]],
    ["s", "Vaccine vial monitor (VVM)", ["Too much heat: throw away, write number and reason, report each quarter"]],
    ["s", "Safe injections", ["Vaccine, diluent, auto-disable syringe, mixing syringe and safety box are always sent **together** (bundling)", "Waste goes into the safety box; bring it back from the outreach clinic, dispose by the infection control guideline"]],
    ["s", "Quality", ["DRA releases each lot on arrival"]]],
  cmp: [["Open vials in outreach clinics", "Only fixed clinics", "WHO: also from outreach, when kept cold, clean, VVM good and the vaccine is approved for it", "Follow the EPI manual of your country", "diff", ["whomdvp"]]],
  flag: ["Modern details, also for PCV and IPV: <a href=\"#/bt/epi\">EPI manual, opened vials</a>."] },

{ id: "aefi", pg: "15, 33", pdf: 15, t: "Side effects; talking to parents",
  one: ["Report also **zero**. And tell every parent four things."],
  b: [
    ["s", "Side effects (AEFI)", ["Report on the form, also when there was none", "Serious case: the national committee meets, investigates, advises", "Report goes to the national pharmacovigilance centre (DRA)", "The ministry speaks with the media", "How to treat: <a href=\"#/bt/aefi\">AEFI guideline</a>"]],
    ["do", "Four messages (page 33)", ["**What** was given and what it prevents", "**When** to come next", "**Which small side effects** may come and what to do", "**Keep the card** and bring it"]]],
  cmp: [["Messages", "Four", "WHO teaches much the same", "Add a fifth: signs that mean “come back at once”", "adds", ["whovaxtab"]]] },

{ id: "surv", pg: "15–20", pdf: 16, t: "Polio, measles, rubella, tetanus: watch and report",
  one: ["One case is enough to act. **Weak limbs, rash with fever, newborn tetanus: report at once.** Monthly report also when zero."],
  b: [
    ["tb", "What to do", ["Disease", "Rule in 2011"], [
      ["**Sudden weak limb** (AFP), under 15 years", "Investigate within **48 hours**; stool within **2 weeks**; look again after **60 days**"],
      ["Goals for AFP", "At least **2 per 100,000** children under 15 a year; two good stool samples in over **80%**; all tested in a WHO laboratory"],
      ["**Rash with fever**", "Every suspected case reported at once; blood to the Public Health Laboratory"],
      ["Rubella in an outbreak", "Follow the pregnant women to the end of the pregnancy"],
      ["**Rubella damage of babies**", "Ask eye, ear and heart clinics; report"],
      ["Newborn tetanus", "Report at once; hospitals search their records once a year"]]],
    ["s", "Signs that measles is eliminated", ["Few cases, good search, high coverage with two doses", "Outbreaks after import stop by themselves", "No home strain, high immunity"]],
    ["s", "World free of wild polio", ["No case for 3 years under good search, and all laboratories safe"]]],
  cmp: [
    ["Stool samples", "Two, within 2 weeks", "WHO: two, **24 hours apart**, within 14 days", "Send cold", "same", ["whopolio"]],
    ["Where Bhutan stands", "Goal: elimination", "Measles elimination was verified in 2017, rubella control in 2018", "Every single case now counts. New rule: investigation within 72 hours, see <a href=\"#/bt/epi/surv\">report these diseases</a>", "adds", ["btmr"]]],
  rel: [["polio-afp", "Polio and weak limbs"], ["measles-child", "Measles"], ["rubella", "Rubella"]] },

{ id: "emerg", pg: "31–33", pdf: 31, t: "Disaster, outbreak, travel",
  one: ["Camp or disaster: **measles vaccine and vitamin A first**, for all from 6 months to 5 years, whatever the card says."],
  b: [
    ["s", "Measles in an emergency", ["Vaccinate as soon as possible; cases in the camp are **no** reason to wait", "Vaccine within **3 days** of contact may protect or make the illness milder", "Treat cases, give vitamin A", "Do not isolate, do not take the child out of a feeding programme"]],
    ["s", "Polio, one case", ["Emergency: investigation within **48 hours**", "**3 or more** rounds from house to house", "At least 2 full rounds after the last virus is found"]],
    ["s", "Travellers", ["See a health worker **4–6 weeks** before", "To a polio country: one dose of OPV (2 drops) one month before", "Yellow fever: by the International Health Regulations", "Vaccines outside the essential list: at own cost"]],
    ["s", "Pandemic flu", ["See the national plan"]]],
  cmp: [
    ["Measles: age in emergencies", "6 months to 5 years", "WHO: 6 months to **15 years** where possible", "A dose before 9 months does not count: give the two normal doses later", "diff", ["whomeas"]],
    ["Isolation", "Not needed", "Measles spreads through the air: in a **hospital** separate the child, up to 4 days after the rash began", "In the camp: do not stop food or care", "diff", ["whomeas"]],
    ["Travel to a polio country", "One OPV dose", "WHO: full course; one more dose 4 weeks to 12 months before travel **out of** an infected country", "Write it on the yellow card", "adds", ["whopolio"]]] },

{ id: "future", pg: "20–21, 32, 42–45", pdf: 42, t: "New vaccines: 2011 and today",
  one: ["PCV has come since. **The texts on rotavirus, Japanese encephalitis, meningitis, typhoid and cholera are out of date.**"],
  b: [
    ["tb", "Then and now", ["Vaccine", "Policy 2011", "Today (added)"], [
      ["Pneumococcus (PCV)", "Priority, 3 doses in infancy", "In the Bhutan schedule: 6 weeks, 10 weeks, 9 months"],
      ["Rotavirus", "First dose 6–15 weeks, last by 32 weeks", "WHO: from 6 weeks, no strict upper limit any more; not needed after 24 months"],
      ["Japanese encephalitis", "Mouse brain vaccine: 2 doses 1–2 weeks apart, third after a month, boosters", "This vaccine is no longer advised; live vaccine **one dose**, or a cell-culture vaccine"],
      ["Meningococcus", "Sugar vaccines, not for small children", "**Conjugate** vaccines work from infancy"],
      ["Typhoid", "Ty21a by mouth; Vi: 72% at 17 months, 55% after 5 years; not under 2 years", "**Conjugate vaccine, one dose from 6 months**"],
      ["Cholera", "Injection is useless (50%, 3–6 months)", "**Oral** killed vaccine, 2 doses 2 weeks apart; one dose in an outbreak"]]],
    ["do", "Before a new vaccine starts", ["How much disease do we have?", "WHO paper, advice of NCIP and DRA", "Money for many years", "Train staff, space in the fridge, new forms", "Tell the public", "Coverage as high as for the other vaccines **within 5 years**; watch the disease"]]],
  cmp: [["All vaccines", "As above", "WHO summary tables, renewed each year", "Look there before you advise a traveller", "diff", ["whovaxtab"]]],
  flag: ["Page 44: meningitis epidemic from 15 cases per 100,000 “averaged over 2 weeks”. WHO now uses other limits, by week and size of the population."] },

{ id: "manage", pg: "12, 21–30, 34–39", pdf: 37, t: "Who does what; planning and checking",
  one: ["Health assistant: **sessions, stock, daily temperature, reports**. District: quarterly meeting. Programme: plan, vaccines, training."],
  b: [
    ["tb", "Tasks", ["Who", "Tasks"], [
      ["**Health assistant**", "Session plan; stock of vaccine, syringes, boxes, cards; fridge chart daily; every outreach clinic held; measles and rubella: case form and blood; monthly report"],
      ["**District health officer**", "District plan; meeting each quarter; weak limb: stool to the programme; measles: blood to the laboratory; supervision; stock and wastage; monthly report"],
      ["**National programme**", "Five-year and yearly plan, donors, committees, yearly order of vaccines, equipment list, training; answer to the districts each quarter"]]],
    ["s", "Reach every district", ["Count the people yourself, draw a map with the places that are hard to reach", "Reach everybody **at least 4 times a year**, also migrants", "Look for those who missed a dose"]],
    ["tb", "What a health centre checks", ["How often", "What"], [
      ["Daily", "Fridge temperature"],
      ["Monthly", "Stock count, coverage chart, coverage report, outreach clinics"],
      ["Quarterly", "Issue papers, wastage by cause"],
      ["Yearly", "Vaccine forecast, coverage by village, dropout, plan to improve, safe injections"],
      ["When it happens", "Side effects"]]],
    ["tb", "What the country checks", ["How often", "What"], [
      ["Yearly", "Coverage and dropout by gewog; share given with auto-disable syringe; staff trained in the last 3 years; numbers of AFP, measles, tetanus"],
      ["Every 3–5 years", "Programme review, coverage survey, cold chain"],
      ["Every 5 years", "Data quality, money, staff, training needs"]]],
    ["s", "Questions for research", ["How much disease, which vial size, migrants, second measles dose, vaccines outside the cold chain, waste burners"]]] },

{ id: "history", pg: "3, 39–42, 45", pdf: 40, t: "History and numbers",
  one: ["Start **1979**, universal vaccination **1991**, last polio **1986**, last newborn tetanus **2006**."],
  b: [
    ["tb", "Milestones", ["Year", "What"], [
      ["1979", "Programme starts: DPT, OPV, BCG, measles"],
      ["1986", "Last compatible polio case"],
      ["1988", "National Assembly: all children and pregnant women"],
      ["1991", "Universal child immunisation"],
      ["1995–2002", "National polio days"],
      ["2003", "DTP-hepatitis B; auto-disable syringes"],
      ["2004", "First policy"],
      ["2006", "Measles-rubella campaign, 98%; MR at 9 and 24 months"],
      ["2009, again June 2011", "Penta"],
      ["2010", "HPV campaign, girls 12–18 years, **98%**; routine from 2011"],
      ["2011", "Hepatitis B at birth"]]],
    ["tb", "Numbers used in 2011", ["Measure", "Value"], [
      ["People", "672,425; births 13,344 a year"],
      ["Deaths under 1 month / 1 year / 5 years", "30 / 40.1 / 61.6 per 1000 live births"],
      ["Deaths of mothers", "255 per 100,000 live births"]]],
    ["s", "Figure 2: cases a year", ["Measles 418 (2000), 756 (2001), then few after the vaccine campaigns", "Rubella 350 in 2003"]]],
  flag: ["These are figures of 2000 to 2005. Do not use them for a plan today.", "In the list of milestones the year in front and the year in the text often differ (for example “1983 … in 1984”); 1976 stands before “selected districts in 1984”.", "Figure 1 has no readable years, and “DPT” stands twice."] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/immpol.pdf", 0);
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "immpol", title: "Immunisation policy: Bhutan 2011", pdf: PDF, topics,
subtitle: "Rules of the programme, schedule of 2011 and today, tetanus doses, outbreak, tasks",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["immunisation-schedule", "catch-up-immunisation", "adult-immunisation", "vaccines-in-pregnancy"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Second edition of the national policy, 2011. Its principles are still a good base; its schedule is replaced. For daily work: <a href="#/bt/epi">EPI manual 2022</a> and <a href="#/bt/aefi">side effects after vaccines</a>. Columns marked “added” are ours.</p>
<div class="glance">
<div><h4>Everybody</h4><p>All children living in Bhutan, free, any nationality.</p></div>
<div><h4>Card</h4><p>Look at it at every contact.</p></div>
<div><h4>Never again</h4><p>Only after anaphylaxis to this vaccine.</p></div>
<div><h4>Tetanus</h4><p>5 doses: 0, 4 weeks, 6 months, 1 year, 1 year.</p></div>
<div><h4>Weak limb</h4><p>Report; 2 stools within 2 weeks.</p></div>
<div><h4>Disaster</h4><p>Measles vaccine and vitamin A first.</p></div>
</div>
${chart("A child comes, for any reason", [d("Vaccination card here?"), b([["Complete", ok("Praise, next date")], ["Something missing", d("Anaphylaxis to this vaccine before?"), b([["No", s("Vaccinate today by the 2022 schedule")], ["Yes", e("Not this one; ask the paediatrician")]])], ["No card", s("Ask, look in the register; late-child rules of the EPI manual")]]), a, s("Four messages, write the card, watch for 30 minutes (added)")])}` },
top("policy"),
top("sched", "", drugs(["vitamin_a", "vitamin A"], ["hepb_vaccine", "hepatitis B vaccine"])),
top("td", chart("Td for a pregnant woman", [d("Written proof of childhood vaccines?"), b([["None", s("Td 1 now, Td 2 after 4 weeks; 3, 4, 5 later")], ["3 in infancy", s("2 doses a month apart, third next pregnancy")], ["Infancy + one booster", s("1 now, 1 after 6 months or next pregnancy")], ["Infancy + 6 + 12 years", ok("1 dose in the first pregnancy")]])])),
top("contra", chart("May I vaccinate? (with today’s rules)", [d("Anaphylaxis to this vaccine or a part of it?"), b([["Yes", e("Do not give")], ["No", d("Live vaccine and very weak immunity or pregnancy?"), b([["Yes", e("No BCG, no MMR; weak immunity: no OPV either")], ["No", d("Seriously ill now?"), b([["Yes", s("Treat; vaccinate before going home")], ["No", ok("Vaccinate. Cold, mild fever, diarrhoea are no reason to wait")]])]])]])])),
top("cold"),
top("aefi"),
top("surv", chart("Child under 15 with a suddenly weak limb", [s("Report the same day"), a, s("Investigate within 48 hours"), a, s("Two stools, 24 hours apart, within 14 days, sent cold"), a, s("Treat, watch the breathing"), a, d("After 60 days"), b([["Still weak", e("Report: expert committee")], ["Well", ok("Report, close")]])])),
top("emerg", chart("Measles in a camp", [s("Vaccine and vitamin A for all from 6 months; WHO: up to 15 years where possible"), a, b([["Ill", s("Vitamin A, food, fluid; treat complications")], ["Contact within 3 days", s("Vaccinate now")], ["Vaccinated before 9 months", s("Two more doses at the normal ages")]]), a, s("Keep feeding programme open, search for new cases")])),
top("future"),
top("manage"),
top("history"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Fifteen years lie between this policy and the WHO texts; most differences come from that, and Bhutan has closed many of them.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "A child of foreign workers lives here for three months. Vaccinate?", "Yes, free, like every other child.")}
${qa("Student", "How long may an open OPV vial be used?", "28 days in a fixed clinic, when cold and the monitor is good. Mixed BCG or MMR: 6 hours.")}
${qa("Student", "What are the four messages?", "What was given, when to return, small side effects, keep the card.")}
${qa("Student", "Gaps between the five Td doses?", "4 weeks, 6 months, 1 year, 1 year.")}
${qa("Student", "Why “one child, one vial”?", "No child is sent home because a vial would be wasted.")}
${qa("Intern", "A child had a fever fit the evening after penta. The policy says no more DTP. And today?", "A single fever fit is no true reason to stop, by WHO. Explain fever care, vaccinate; ask the paediatrician if fits go on or there is a brain disease.")}
${qa("Intern", "A mother with HIV brings her newborn. BCG?", "WHO allows it for a baby without signs whose state is not known; the IMNCI booklet of Bhutan gives none to children with HIV. Test early and decide with the HIV clinic.")}
${qa("Intern", "Woman of 22, card shows 3 infant doses and Td at 6 and 12 years. First pregnancy.", "One dose.")}
${qa("Intern", "Girl vaccinated against HPV with three doses in 2012. More now?", "No.")}
${qa("Doctor", "Measles case in class. What about a pupil without vaccine who sat beside the case yesterday?", "MMR now: within 3 days of contact it can still protect. Report the case at once.")}
${qa("Doctor", "Is AFP reporting still needed when I am sure it is Guillain–Barré?", "Yes. The search works only when every weak limb under 15 is reported.")}
${qa("Doctor", "A trekker asks for typhoid vaccine and quotes “not under 2 years” for the child.", "True for the old Vi vaccine. The conjugate vaccine can be given from 6 months, if you can get it.")}
${qa("Case", "Flood, 400 people in a school, one child with rash, fever, red eyes.", O(["Report now, blood sample, vitamin A", "Measles vaccine for all from 6 months", "Vitamin A for the children, clean water, food", "Separate the ill child in the health post, but go on feeding", "Second round, list of those vaccinated before 9 months"]))}
${qa("Case", "The fridge of the health centre broke in the night.", O(["Keep it closed, write time and temperature", "Move the vaccine in cold boxes to the nearest centre", "Read the monitors, shake test where frozen", "Tell district and programme", "Details in the EPI manual: temperature alarm and power cut"]))}` },
refs("immpol", ["whovaxtab", "whohpv22", "whopolio", "whomeas", "whomdvp", "btnis25", "btmr"])
]});
})();
