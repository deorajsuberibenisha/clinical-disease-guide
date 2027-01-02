OPD_DATA.add("tests", {
 "cbc": {
  "name": "CBC with ESR",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 3.1, p. 11",
  "note": "",
  "sources": ["hss2019"],
  "short": "CBC with ESR"
 },
 "malaria-rdt": {
  "name": "Malaria rapid diagnostic test (RDT)",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "Malaria guideline 2024, sections 1.3 (p. 3) and 2.4 (p. 5)",
  "note": "The guideline says malaria diagnosis is offered at all levels, with RDT where there is no microscopy or laboratory staff. Send every positive RDT for microscopy.",
  "sources": ["malaria2024"],
  "short": "Malaria RDT"
 },
 "malaria-smear": {
  "name": "Malaria blood smear (thick and thin film)",
  "levels": null,
  "where": "Malaria guideline 2024, section 2.3 (p. 5)",
  "note": "Needs a trained microscopist. The guideline gives no facility levels, and HSS 2019 has no malaria smear row (its PBS row, 3.7.5, is for blood cell morphology).",
  "sources": ["malaria2024", "hss2019"],
  "short": "Malaria blood smear"
 },
 "dengue-rapid": {
  "name": "Dengue rapid test",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.30, p. 12",
  "note": "The public health laboratory table (row 3.5, p. 14) lists rapid dengue tests only down to 20-bed hospitals.",
  "sources": ["hss2019"],
  "short": "Dengue rapid test"
 },
 "scrub-igm": {
  "name": "Scrub typhus IgM",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.24 (rickettsial serology, at present scrub typhus only), p. 12",
  "note": "",
  "sources": ["hss2019"],
  "short": "Scrub typhus IgM"
 },
 "lepto-serology": {
  "name": "Leptospira serology",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.25, p. 12",
  "note": "",
  "sources": ["hss2019"],
  "short": "Leptospira serology"
 },
 "blood-culture": {
  "name": "Blood culture and sensitivity",
  "levels": {"PHC": false, "THC": false, "H3": "selected", "H2": "selected", "H1": "selected", "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.1, p. 12",
  "note": "HSS 2019 says \"selected hospitals\" across the three district hospital sizes.",
  "sources": ["hss2019"],
  "short": "Blood culture"
 },
 "urine-re": {
  "name": "Urine routine examination",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, rows 1.2 and 1.5, p. 10",
  "note": "At PHC the laboratory table lists urine sugar and albumin only (row 1.2). The general services table (row 10.2, p. 5) ticks urine routine examination at PHC as well.",
  "sources": ["hss2019"],
  "short": "Urine RE"
 },
 "lft": {
  "name": "Liver function tests (bilirubin, ALT, AST, ALP)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.2, p. 10",
  "note": "Albumin and GGT are in the full panel (row 2.1), which stops at 20-bed hospitals.",
  "sources": ["hss2019"],
  "short": "LFT"
 },
 "rft": {
  "name": "Urea, creatinine and electrolytes",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.2, p. 10",
  "note": "",
  "sources": ["hss2019"],
  "short": "RFT"
 },
 "rbs": {
  "name": "Blood glucose by glucometer",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.3, p. 10",
  "note": "",
  "sources": ["hss2019"],
  "short": "RBS"
 },
 "urine-ketones": {
  "name": "Urine ketones",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "HSS 2019 lists urine sugar and albumin at every level (row 1.2, p. 10) but does not name ketones.",
  "sources": ["hss2019"],
  "short": "Urine ketones"
 },
 "csf": {
  "name": "CSF analysis (cells, glucose, protein)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, rows 2.14 (p. 10) and 3.7.4 (p. 11)",
  "note": "",
  "sources": ["hss2019"],
  "short": "CSF analysis"
 },
 "cxr": {
  "name": "Chest X-ray",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.1 (X-ray services), p. 8",
  "note": "",
  "sources": ["hss2019"],
  "short": "Chest X-ray"
 },
 "hiv-rapid": {
  "name": "HIV rapid test",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Public health laboratory services, row 3.6, p. 15",
  "note": "The clinical laboratory table (row 5.8, p. 12) lists the combined HIV, HBV and HCV rapid tests from THC upwards.",
  "sources": ["hss2019"],
  "short": "HIV rapid test",
  "known": ["hiv positive", "hiv reactive", "plhiv", "known hiv", "on art", "on arv", "stopped art", "defaulted art"]
 },
 "sputum-afb": {
  "name": "Sputum smear for AFB (two samples)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.3, p. 12",
  "note": "The national TB guideline 2024 makes Xpert the first test. Where there is no GeneXpert, do two smears and send sputum to the nearest GeneXpert site.",
  "sources": ["hss2019", "tb2024"],
  "short": "Sputum AFB (2 samples)"
 },
 "xpert": {
  "name": "Xpert MTB/RIF on sputum (GeneXpert)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Public health laboratory services, row 6.4 (screening for MDR-TB by molecular technique), p. 15",
  "note": "GeneXpert sites may have changed since 2019. Ship sputum within 48 hours.",
  "sources": ["hss2019", "tb2024"],
  "short": "Sputum Xpert MTB/RIF"
 },
 "ecg": {
  "name": "ECG",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 11.6 (electrocardiogram), p. 5",
  "note": "",
  "sources": ["hss2019"],
  "short": "ECG"
 },
 "throat-swab": {
  "name": "Throat swab for Gram stain and culture",
  "levels": {"PHC": false, "THC": false, "H3": "selected", "H2": "selected", "H1": "selected", "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.1 (culture of all microbiological samples), p. 12",
  "note": "Seldom needed for an ordinary sore throat: healthy carriers also grow group A strep (Murtagh). Send one when diphtheria is suspected (STG 2024) and tell the laboratory, so it looks for it.",
  "sources": ["hss2019", "stg2024", "murtagh-ch61"],
  "short": "Throat swab culture"
 },
 "fnac": {
  "name": "Fine-needle aspiration cytology (FNAC) of a neck lump",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 4.5, p. 12",
  "note": "Done after ENT referral.",
  "sources": ["hss2019", "guide"],
  "short": "FNAC of a neck lump"
 },
 "crp": {
  "name": "C-reactive protein (CRP)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.1, p. 10",
  "note": "",
  "sources": ["hss2019"],
  "short": "CRP"
 },
 "ct-head": {
  "name": "CT scan of the head",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.5 (CT plain and contrast), p. 8",
  "note": "MRI is at NRH only (row 18.6). Some district hospitals now have CT (this guide's stroke chapter): check locally.",
  "sources": ["hss2019", "guide"],
  "short": "CT head"
 },
 "iop": {
  "name": "Tonometry (intraocular pressure)",
  "levels": {"PHC": false, "THC": false, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 12.2 (general ophthalmology services), p. 6",
  "note": "Measured by the eye team. Without a tonometer, an eye in an acute attack feels stony hard through the closed lid (STG 2024).",
  "sources": ["hss2019", "stg2024"],
  "short": "Tonometry (IOP)"
 },
 "pregnancy-test": {
  "name": "Urine pregnancy test (rapid)",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 10.3",
  "note": "A positive test with pain or bleeding is an ectopic pregnancy until an ultrasound shows a pregnancy in the uterus.",
  "sources": ["hss2019", "guide"],
  "short": "Pregnancy test",
  "who": "fertile",
  "known": ["laterpregnancy", "recentbirth"]
 },
 "stool-re": {
  "name": "Stool routine examination (ova, cysts, blood, pus cells)",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 10.1",
  "note": "",
  "sources": ["hss2019"],
  "short": "Stool RE"
 },
 "stool-occult-blood": {
  "name": "Stool occult blood",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 1.1",
  "note": "",
  "sources": ["hss2019"],
  "short": "Stool occult blood"
 },
 "ultrasound-abdomen": {
  "name": "Ultrasound of the abdomen and pelvis",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.2 (ultrasound services)",
  "note": "Depends on a trained person being there: check locally.",
  "sources": ["hss2019"],
  "short": "Ultrasound abdomen"
 },
 "xray-abdomen": {
  "name": "Abdominal X-ray, erect and supine",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.1 (X-ray services)",
  "note": "",
  "sources": ["hss2019"],
  "short": "Abdominal X-ray"
 },
 "amylase-lipase": {
  "name": "Serum amylase or lipase",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.10",
  "note": "Lipase is preferred.",
  "sources": ["hss2019", "guide"],
  "short": "Amylase or lipase"
 },
 "troponin": {
  "name": "Troponin",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.7",
  "note": "Do not wait for it when the ECG shows an MI.",
  "sources": ["hss2019", "guide"],
  "short": "Troponin"
 },
 "ct-abdomen": {
  "name": "CT scan of the abdomen",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.5 (CT plain and contrast)",
  "note": "Some district hospitals now have CT (this guide's stroke chapter): check locally.",
  "sources": ["hss2019", "guide"],
  "short": "CT abdomen"
 },
 "h-pylori-stool": {
  "name": "H. pylori stool antigen",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "STG 2024 asks for it (4.1.2, 4.1.3), but no HSS row names it: check locally. Omeprazole in the last 2 weeks, or an antibiotic in the last 4, can make it falsely negative.",
  "sources": ["stg2024", "guide"],
  "short": "H. pylori stool antigen"
 },
 "endoscopy": {
  "name": "Upper GI endoscopy, with a rapid urease test for H. pylori",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.19 (rapid urease test)",
  "note": "The national screening programme also offers H. pylori testing and endoscopy from age 40 through district hospitals (this guide's stomach cancer chapter).",
  "sources": ["hss2019", "guide"],
  "short": "Endoscopy"
 },
 "hbsag": {
  "name": "HBsAg (rapid)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Public health laboratory services, row 3.5",
  "note": "",
  "sources": ["hss2019"],
  "short": "HBsAg"
 },
 "inr": {
  "name": "Prothrombin time (INR)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 3.2",
  "note": "",
  "sources": ["hss2019"],
  "short": "PT/INR"
 },
 "stool-culture": {
  "name": "Stool culture and sensitivity",
  "levels": {"PHC": false, "THC": false, "H3": "selected", "H2": "selected", "H1": "selected", "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.1 (culture of all microbiological samples)",
  "note": "HSS 2019 says \"selected hospitals\" across the three district hospital sizes. Suspected cholera or an outbreak: the sample goes to the Royal Centre for Disease Control through the district health officer.",
  "sources": ["hss2019", "guide"],
  "short": "Stool culture"
 },
 "tsh": {
  "name": "TSH (and free T4)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.20.1",
  "note": "",
  "sources": ["hss2019"],
  "short": "TSH"
 },
 "colonoscopy": {
  "name": "Colonoscopy",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At JDWNRH and the regional referral hospitals (this guide's bowel cancer chapter): check locally.",
  "sources": ["guide"],
  "short": "Colonoscopy"
 },
 "c-difficile": {
  "name": "Stool for C. difficile toxin",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Check with the referral laboratory.",
  "sources": ["guide"],
  "short": "C. difficile toxin"
 },
 "coeliac-serology": {
  "name": "Coeliac serology (tTG-IgA with total IgA)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At JDWNRH (this guide's coeliac chapter): check locally. Only counts while the patient still eats wheat or barley.",
  "sources": ["guide"],
  "short": "Coeliac serology (tTG-IgA)"
 },
 "urine-culture": {
  "name": "Urine culture and sensitivity",
  "levels": {"PHC": false, "THC": false, "H3": "selected", "H2": "selected", "H1": "selected", "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.1 (culture of all microbiological samples)",
  "note": "Midstream sample, before the antibiotic. HSS 2019 says \"selected hospitals\" across the three district hospital sizes.",
  "sources": ["hss2019", "stg2024"],
  "short": "Urine culture"
 },
 "urine-afb": {
  "name": "Urine for AFB (3 early-morning samples)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.4",
  "note": "Ask the TB programme about Xpert on the same sample: better than the smear.",
  "sources": ["hss2019", "guide"],
  "short": "Urine AFB (3 mornings)"
 },
 "vaginal-swab": {
  "name": "High vaginal swab (trichomonas, Candida)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.5",
  "note": "Do not wait for it to treat.",
  "sources": ["hss2019", "stg2024"],
  "short": "Vaginal swab",
  "who": "f"
 },
 "syphilis": {
  "name": "Syphilis serology (RPR, TPHA or rapid test)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.19",
  "note": "HSS 2019 does not name it for a PHC; the rapid test may be stocked: check locally. Free.",
  "sources": ["hss2019", "guide"],
  "short": "Syphilis serology"
 },
 "urethral-swab": {
  "name": "Urethral swab, Gram stain",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Check with your laboratory. Do not wait for it to treat.",
  "sources": ["guide"],
  "short": "Urethral swab"
 },
 "psa": {
  "name": "PSA",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.21.3",
  "note": "Not during a UTI, prostatitis or retention: all of them raise it.",
  "sources": ["hss2019", "guide"],
  "short": "PSA",
  "who": "m"
 },
 "hba1c": {
  "name": "HbA1c",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, rows 2.4 and 2.5",
  "note": "",
  "sources": ["hss2019"],
  "short": "HbA1c"
 },
 "ck": {
  "name": "CK (creatine kinase)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": null},
  "where": "HSS 2019, Clinical laboratory services, row 2.1",
  "note": "The JDWNRH cell is blank in HSS 2019: check locally.",
  "sources": ["hss2019"],
  "short": "CK"
 },
 "aso": {
  "name": "ASO titre",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": null},
  "where": "HSS 2019, Clinical laboratory services, row 2.1",
  "note": "The JDWNRH cell is blank in HSS 2019: check locally.",
  "sources": ["hss2019"],
  "short": "ASO titre"
 },
 "cystoscopy": {
  "name": "Cystoscopy",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At JDWNRH and the regional referral hospitals (this guide's haematuria chapter): check locally.",
  "sources": ["guide"],
  "short": "Cystoscopy"
 },
 "xray-spine": {
  "name": "X-ray of the spine, front and side",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.1 (X-ray services)",
  "note": "A normal film does not exclude TB, infection, cancer or cord compression. Not in pregnancy unless it changes what is done today.",
  "sources": ["hss2019", "guide"],
  "short": "Spine X-ray"
 },
 "xray-pelvis": {
  "name": "X-ray of the pelvis (sacroiliac joints)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.1 (X-ray services)",
  "note": "Normal for the first years of ankylosing spondylitis.",
  "sources": ["hss2019", "guide"],
  "short": "Pelvis X-ray"
 },
 "mri-spine": {
  "name": "MRI of the spine",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, General services, row 18.6 (MRI plain and contrast)",
  "note": "JDWNRH only. CT at a regional referral hospital if MRI cannot be reached.",
  "sources": ["hss2019", "guide"],
  "short": "MRI spine"
 },
 "ct-aorta": {
  "name": "CT angiogram of the aorta",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.5 (CT plain and contrast)",
  "note": "HSS 2019 does not name angiography: ring before sending.",
  "sources": ["hss2019", "guide"],
  "short": "CT aortogram"
 },
 "calcium": {
  "name": "Calcium, phosphate and ALP",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": null},
  "where": "HSS 2019, Clinical laboratory services, row 2.1",
  "note": "The JDWNRH cell is blank in HSS 2019: check locally.",
  "sources": ["hss2019"],
  "short": "Calcium and ALP"
 },
 "brucella-serology": {
  "name": "Brucella serology",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Send serum to RCDC (this guide's brucellosis chapter).",
  "sources": ["zoonoses2025", "guide"],
  "short": "Brucella serology"
 },
 "hla-b27": {
  "name": "HLA-B27",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Not needed to start treatment. Check with JDWNRH.",
  "sources": ["guide"],
  "short": "HLA-B27"
 },
 "protein-electrophoresis": {
  "name": "Protein electrophoresis (blood and urine)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Check with JDWNRH.",
  "sources": ["guide"],
  "short": "Protein electrophoresis"
 },
 "dxa": {
  "name": "DXA scan (bone density)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At JDWNRH (this guide's osteoporosis chapter): check first.",
  "sources": ["guide"],
  "short": "DXA scan"
 },
 "joint-fluid": {
  "name": "Synovial fluid: appearance, cell count, Gram stain, culture",
  "levels": {"PHC": false, "THC": false, "H3": "selected", "H2": "selected", "H1": "selected", "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, rows 3.7.4 (body fluid cell count) and 5.1 (culture)",
  "note": "Before the antibiotic, and never through infected skin. Over 50,000 white cells, mostly neutrophils: infected. Crystals need the special microscope at JDWNRH.",
  "sources": ["hss2019", "guide"],
  "short": "Synovial fluid"
 },
 "xray-joint": {
  "name": "X-ray of the joint, two views (both sides for hands, feet and knees)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.1 (X-ray services)",
  "note": "Normal in the first weeks of infection, TB and rheumatoid arthritis. Not in pregnancy unless it changes what is done today.",
  "sources": ["hss2019", "guide"],
  "short": "X-ray of the joint"
 },
 "uric-acid": {
  "name": "Uric acid",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": null},
  "where": "HSS 2019, Clinical laboratory services, row 2.1",
  "note": "Can be normal during an attack: repeat after 2 to 4 weeks. High without gout is common. The JDWNRH cell is blank in HSS 2019: check locally.",
  "sources": ["hss2019", "guide"],
  "short": "Uric acid"
 },
 "rheumatoid-factor": {
  "name": "Rheumatoid factor",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.9",
  "note": "Negative in about a third of rheumatoid arthritis, and positive in some healthy older people.",
  "sources": ["hss2019", "guide"],
  "short": "Rheumatoid factor"
 },
 "anti-ccp": {
  "name": "Anti-CCP antibody",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Check with JDWNRH.",
  "sources": ["guide"],
  "short": "Anti-CCP"
 },
 "ana": {
  "name": "ANA (antinuclear antibody)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.12 (ANA, dsDNA)",
  "note": "Only when lupus looks likely: a weak positive is common in healthy people.",
  "sources": ["hss2019", "guide"],
  "short": "ANA"
 },
 "echo": {
  "name": "Echocardiogram",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 11.7 (echocardiography)",
  "note": "For everyone with possible rheumatic fever: it finds valve disease that cannot be heard.",
  "sources": ["hss2019", "guide"],
  "short": "Echocardiogram"
 },
 "chikungunya-test": {
  "name": "Chikungunya test (RT-PCR in week 1, IgM later)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Ask RCDC.",
  "sources": ["guide"],
  "short": "Chikungunya test"
 },
 "mri-joint": {
  "name": "MRI of the joint",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, General services, row 18.6 (MRI plain and contrast)",
  "note": "JDWNRH only.",
  "sources": ["hss2019", "guide"],
  "short": "MRI of the joint"
 },
 "aptt": {
  "name": "APTT (clotting)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 3.7.2",
  "note": "JDWNRH only. Long with a normal PT: haemophilia.",
  "sources": ["hss2019", "guide"],
  "short": "APTT"
 },
 "d-dimer": {
  "name": "D-dimer",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.17",
  "note": "JDWNRH only. Useful only to rule out PE or DVT that is already unlikely; raised by infection, pregnancy, injury and age.",
  "sources": ["hss2019", "guide"],
  "short": "D-dimer"
 },
 "ct-lungs": {
  "name": "CT pulmonary angiogram (CTPA)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.5 (CT plain and contrast)",
  "note": "HSS 2019 does not name angiography: ring before sending.",
  "sources": ["hss2019", "guide"],
  "short": "CTPA"
 },
 "ct-chest": {
  "name": "CT scan of the chest",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.5 (CT plain and contrast)",
  "note": "",
  "sources": ["hss2019", "guide"],
  "short": "CT chest"
 },
 "leg-ultrasound": {
  "name": "Compression ultrasound (Doppler) of the leg veins",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.3 (advanced sonography)",
  "note": "A DVT is reason enough to treat. Check that someone trained is there.",
  "sources": ["hss2019", "guide"],
  "short": "Doppler of the leg veins"
 },
 "ultrasound-chest": {
  "name": "Ultrasound of the chest",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.2 (ultrasound services)",
  "note": "Shows fluid that the X-ray misses, and marks where to tap. Check that someone trained is there.",
  "sources": ["hss2019", "guide", "stg2024"],
  "short": "Ultrasound chest"
 },
 "pleural-fluid": {
  "name": "Pleural fluid: appearance, protein, LDH, glucose, cells, Gram stain, culture, Xpert, ADA",
  "levels": {"PHC": false, "THC": false, "H3": "selected", "H2": "selected", "H1": "selected", "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, rows 2.14 (sterile fluid), 3.7.4 (cell count) and 5.1 (culture)",
  "note": "Protein or LDH over half to two thirds of the blood level: an exudate. Pus, or a pH of 7.2 or less: drain. ADA at JDWNRH and regional hospitals: check locally.",
  "sources": ["hss2019", "guide", "stg2024"],
  "short": "Pleural fluid analysis"
 },
 "lipids": {
  "name": "Lipid profile (total, HDL and LDL cholesterol, triglycerides)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.2",
  "note": "Do not wait for it before treating.",
  "sources": ["hss2019", "stg2024", "guide"],
  "short": "Lipid profile"
 },
 "ultrasound-breast": {
  "name": "Ultrasound of the breast",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.2 (ultrasound services)",
  "note": "Check that someone trained is there. Mammography: JDWNRH and regional hospitals.",
  "sources": ["hss2019", "guide"],
  "short": "Ultrasound breast"
 },
 "hb": {
  "name": "Haemoglobin (Hb)",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 10.4, and Clinical laboratory services, row 1.4",
  "note": "Can be done at every post. Anaemia: under 12 g/dL in a woman, 13 in a man, 11 in pregnancy; about 1.4 higher at the height of Thimphu or Paro.",
  "sources": ["hss2019", "guide"],
  "short": "Hb"
 },
 "ferritin": {
  "name": "Ferritin (iron stores)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 3.4",
  "note": "Low means iron is short. An infection or inflammation pushes it up. Do not wait for it before giving iron.",
  "sources": ["hss2019", "guide"],
  "short": "Ferritin"
 },
 "blood-film": {
  "name": "Peripheral blood smear",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 3.7.5",
  "note": "",
  "sources": ["hss2019", "guide"],
  "short": "Peripheral smear"
 },
 "bnp": {
  "name": "BNP (natriuretic peptide)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.8",
  "note": "JDWNRH only. A normal result makes heart failure unlikely.",
  "sources": ["hss2019", "guide"],
  "short": "BNP"
 },
 "mri-brain": {
  "name": "MRI of the brain",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, General services, row 18.6 (MRI plain and contrast)",
  "note": "JDWNRH only. The best test for a stroke at the back of the brain, and for a tumour on the vestibulocochlear nerve (with contrast).",
  "sources": ["hss2019", "guide"],
  "short": "MRI brain"
 },
 "audiogram": {
  "name": "Pure tone audiometry",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At the ENT units of the referral hospitals (this guide). Until then: whisper behind each ear, and a tuning fork.",
  "sources": ["guide"],
  "short": "Audiometry"
 },
 "eeg": {
  "name": "Electroencephalogram (EEG)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At JDWNRH (KGUMSB), STG 2024 7.7. A normal EEG does not exclude epilepsy.",
  "sources": ["stg2024", "guide"],
  "short": "EEG"
 },
 "holter": {
  "name": "Holter monitoring (24-hour ECG)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At JDWNRH and the regional referral hospitals (this guide's chapter on syncope).",
  "sources": ["guide"],
  "short": "Holter (24-hour ECG)"
 },
 "skin-scraping": {
  "name": "Skin scraping for fungus (KOH mount)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.7, p. 12 (fungal scraping for microscopy)",
  "note": "Scrape the edge of the patch, or clip the nail, before any cream is used. A normal result does not rule it out.",
  "sources": ["hss2019", "guide"],
  "short": "Skin scraping"
 },
 "measles-igm": {
  "name": "Measles and rubella IgM",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, Public health laboratory, row 3.2 (ELISA for measles and rubella)",
  "note": "Done at the national public health laboratory (RCDC). Take the blood at the first visit and send it through the DHO. In the first 3 days of the rash it can still be negative.",
  "sources": ["hss2019", "guide"],
  "short": "Measles IgM"
 },
 "pus-swab": {
  "name": "Pus culture and sensitivity",
  "levels": {"PHC": false, "THC": false, "H3": "selected", "H2": "selected", "H1": "selected", "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.1, p. 12 (all microbiological samples)",
  "note": "HSS 2019 says \"selected hospitals\" across the three district hospital sizes. For pus that comes back, or does not clear. For possible anthrax ring the laboratory first.",
  "sources": ["hss2019", "guide"],
  "short": "Pus culture"
 },
 "slit-skin-smear": {
  "name": "Slit-skin smear (leprosy, leishmaniasis)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Ask the leprosy or vector-borne disease programme, or dermatology, where it is done.",
  "sources": ["stg2024", "guide"],
  "short": "Slit-skin smear"
 },
 "skin-biopsy": {
  "name": "Skin biopsy",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Done where there is a dermatologist or surgeon and a pathologist: refer.",
  "sources": ["stg2024", "guide"],
  "short": "Skin biopsy"
 },
 "patch-test": {
  "name": "Patch test",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "STG 2024: at JDWNRH dermatology.",
  "sources": ["stg2024"],
  "short": "Patch test"
 },
 "cervical-swab": {
  "name": "Cervical swab, Gram stain (gonorrhoea)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 5.6",
  "note": "Do not wait for it to treat. A clean smear does not rule out gonorrhoea. HSS 2019 names no test for chlamydia: treat for both.",
  "sources": ["hss2019", "stg2024"],
  "who": "f",
  "short": "Cervical swab"
 },
 "cervical-screening": {
  "name": "Cervical screening (HPV test or Pap smear)",
  "levels": null,
  "where": "HSS 2019, Clinical laboratory services, row 4.6 (Pap smear); the HPV test through the national screening programme",
  "note": "From 30, or 25 with HIV, if none in the last 5 years. A clear test does not rule out cancer in a cervix that looks wrong. Check locally.",
  "sources": ["hss2019", "guide"],
  "who": "f",
  "short": "HPV or Pap test"
 },
 "cervix-biopsy": {
  "name": "Biopsy of the cervix, endometrium or vulva",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Taken by a gynaecologist where there is a pathologist: refer.",
  "sources": ["guide"],
  "who": "f",
  "short": "Biopsy (cervix, endometrium, vulva)"
 },
 "clotting-20": {
  "name": "20-minute whole blood clotting test (20WBCT)",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "Not listed in HSS 2019; the national snake bite guideline asks for it at every level that can do it",
  "note": "2 mL of blood in a new or clean, dry, plain glass tube; leave it still for 20 minutes; tip it once. Liquid, or a weak clot that breaks: positive. Not plastic, and not a tube washed with soap. In doubt, run a healthy person's blood beside it. A normal early test does not clear the patient: repeat it every 6 hours.",
  "sources": ["snakebite-bt2024", "who-snake2016", "stg2024"],
  "short": "20WBCT"
 },
 "blood-group": {
  "name": "Blood group and Rh",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 1.6",
  "note": "For every woman who bleeds in pregnancy or bleeds hard. Rh-negative and pregnant: ask the referral hospital the same day. Anti-D is not on the NEML 2025.",
  "sources": ["hss2019", "stg2024"],
  "who": null,
  "short": "Blood group"
 },
 "cross-match": {
  "name": "Cross-match for blood",
  "levels": {"PHC": false, "THC": false, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 6.2.4 (10-bed hospital and up)",
  "note": "Hb under 7 (under 8 with heart disease), or faint or still flooding at any Hb. Send two donors with her.",
  "sources": ["hss2019", "guide"],
  "who": null,
  "short": "Cross-match"
 },
 "fsh-prolactin": {
  "name": "FSH, LH and prolactin",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.20.2",
  "note": "For amenorrhoea after a clear pregnancy test. Not needed for heavy regular periods.",
  "sources": ["hss2019", "guide"],
  "who": "f",
  "short": "FSH, LH and prolactin"
 },
 "hcg-blood": {
  "name": "Serum beta-hCG (quantitative)",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.20.2",
  "note": "Molar pregnancy, and an early pregnancy that the scan does not show. The urine test is enough to say pregnant or not.",
  "sources": ["hss2019", "stg2024"],
  "who": "f",
  "short": "Serum beta-hCG"
 },
 "nasal-endoscopy": {
  "name": "Nasal endoscopy",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "At the ENT units of the referral hospitals (this guide). Until then: a good light and a nasal speculum, or an otoscope with the widest tip.",
  "sources": ["guide"],
  "who": null,
  "short": "Nasal endoscopy"
 },
 "ct-sinuses": {
  "name": "CT scan of the sinuses and orbits",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.5 (CT plain and contrast)",
  "note": "Not for a viral URTI or a simple sinusitis. Contrast when spread to the eye or brain is possible.",
  "sources": ["hss2019", "guide"],
  "who": null,
  "short": "CT sinuses and orbits"
 },
 "slit-lamp": {
  "name": "Slit-lamp examination",
  "levels": {"PHC": false, "THC": false, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 12.2 (general ophthalmology services), p. 6",
  "note": "By the eye team. Until then: a bright torch from the side, magnification and fluorescein.",
  "sources": ["hss2019", "guide"],
  "who": null,
  "short": "Slit lamp"
 },
 "fluorescein": {
  "name": "Fluorescein staining of the cornea",
  "levels": null,
  "where": "Not named in HSS 2019 or the NEML 2025",
  "note": "A wet strip inside the lower lid, one blink, then blue light: a defect shines green. Contact lens out first.",
  "sources": ["guide", "murtagh-ch40"],
  "who": null,
  "short": "Fluorescein stain"
 },
 "refraction": {
  "name": "Refraction",
  "levels": {"PHC": false, "THC": false, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 12.2 (general ophthalmology services), p. 6",
  "note": "Better through a pinhole: refractive error, so glasses. No better: a disease of the eye.",
  "sources": ["hss2019", "guide"],
  "who": null,
  "short": "Refraction"
 },
 "corneal-scraping": {
  "name": "Corneal scraping (Gram stain, KOH, culture)",
  "levels": {"PHC": false, "THC": false, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 12.2 (general ophthalmology services), p. 6",
  "note": "By the eye team, before the drops if that costs no time.",
  "sources": ["hss2019", "guide"],
  "who": null,
  "short": "Corneal scraping"
 },
 "eye-ultrasound": {
  "name": "Ocular ultrasound (B-scan)",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "By the eye team, when blood or a cataract hides the retina. Never on an open globe.",
  "sources": ["guide"],
  "who": null,
  "short": "Ocular ultrasound"
 },
 "xray-orbit": {
  "name": "X-ray of the orbits",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.1 (X-ray services), p. 8",
  "note": "Shows metal in the eye. A normal film does not exclude glass or wood.",
  "sources": ["stg2024", "hss2019"],
  "who": null,
  "short": "X-ray orbits"
 },
 "xray-limb": {
  "name": "X-ray of the injured part, two views",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.1 (X-ray services)",
  "note": "Shows bone, metal, stone and most glass. Thorn, wood and plastic do not show.",
  "sources": ["hss2019", "stg2024", "murtagh-ch122"],
  "who": null,
  "short": "X-ray"
 },
 "xray-jaw": {
  "name": "Dental or jaw X-ray (periapical or panoramic)",
  "levels": {"PHC": false, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019: X-ray from the 10-bedded hospital and THC up; small dental films at a dental unit",
  "note": "Root abscess, impacted tooth, fracture, cyst.",
  "sources": ["hss2019", "stg2024", "guide"],
  "who": null,
  "short": "Dental or jaw X-ray"
 },
 "vitamin-b12": {
  "name": "Vitamin B12 level",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": false, "H1": false, "RRH": false, "NRH": true},
  "where": "HSS 2019, Clinical laboratory services, row 2.18",
  "note": "JDWNRH only: ask whether blood can be sent. Below that, the CBC (MCV) and the blood smear.",
  "sources": ["hss2019", "guide"],
  "short": "Vitamin B12"
 },
 "nerve-conduction": {
  "name": "Nerve conduction study",
  "levels": null,
  "where": "Not named in HSS 2019",
  "note": "Ring the neurologist or physician at JDWNRH. The examination decides; do not wait for it.",
  "sources": ["hss2019", "guide"],
  "short": "Nerve conduction"
 },
 "limb-doppler": {
  "name": "Doppler ultrasound of the limb arteries",
  "levels": {"PHC": false, "THC": false, "H3": false, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "HSS 2019, General services, row 18.3 (advanced sonography)",
  "note": "Needs a trained person: check locally. Never wait for it in a cold limb: feel the pulses and refer.",
  "sources": ["hss2019", "guide"],
  "short": "Doppler of the limb arteries"
 },
 "afp-stool": {
  "name": "Stool for poliovirus: 2 samples, at least 24 hours apart",
  "levels": {"PHC": true, "THC": true, "H3": true, "H2": true, "H1": true, "RRH": true, "NRH": true},
  "where": "This guide's chapter on polio and acute flaccid paralysis (Bhutan surveillance)",
  "note": "8 to 10 g each, within 14 days of the first weakness, in a clean screw-cap bottle, kept cold, sent with the form through the EPI programme, Thimphu.",
  "sources": ["guide", "stg2024"],
  "short": "Stool for poliovirus (2 samples)"
 }
});
