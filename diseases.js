const diseases = [
  {
    "name": "Common Cold",
    "department": "General Medicine",
    "symptoms": "Runny nose, sneezing, sore throat",
    "home_care": "Rest, fluids, saline nasal spray; seek care for breathing difficulty or persistent high fever.",
    "treatment": "A clinician can advise symptom relief; antibiotics do not treat viral colds.",
    "status": "starter"
  },
  {
    "name": "Cough",
    "department": "General Medicine",
    "symptoms": "Dry or productive cough, throat irritation",
    "home_care": "Fluids and avoiding smoke may help. Seek urgent care for breathlessness or blood in sputum.",
    "treatment": "Treatment depends on the cause; do not self-start antibiotics or cough medicines.",
    "status": "starter"
  },
  {
    "name": "Fever",
    "department": "General Medicine",
    "symptoms": "Raised body temperature, chills, body aches",
    "home_care": "Rest and drink fluids. Seek medical care for very high, persistent fever or severe symptoms.",
    "treatment": "Fever medicine choice depends on age, pregnancy, liver/kidney conditions and other medicines.",
    "status": "starter"
  },
  {
    "name": "Influenza (Flu)",
    "department": "General Medicine",
    "symptoms": "Fever, cough, body aches, fatigue",
    "home_care": "Rest, fluids and avoid close contact with others. High-risk patients should contact a doctor early.",
    "treatment": "Antiviral treatment may be appropriate for some patients when prescribed early.",
    "status": "starter"
  },
  {
    "name": "Dengue",
    "department": "Infectious Diseases",
    "symptoms": "Fever, severe body aches, headache, rash",
    "home_care": "Drink fluids and seek medical assessment. Avoid aspirin/ibuprofen unless a doctor advises; urgent care for bleeding, severe abdominal pain or repeated vomiting.",
    "treatment": "No specific self-prescribed medicine; clinician monitoring is important.",
    "status": "starter"
  },
  {
    "name": "Malaria",
    "department": "Infectious Diseases",
    "symptoms": "Fever with chills, sweating, headache",
    "home_care": "Get tested promptly if suspected, especially after mosquito exposure or travel.",
    "treatment": "Requires prescription antimalarial treatment based on test and local guidance.",
    "status": "starter"
  },
  {
    "name": "Tuberculosis (TB)",
    "department": "Respiratory",
    "symptoms": "Persistent cough, fever, night sweats, weight loss",
    "home_care": "Get evaluated and tested; cover cough and follow public-health advice.",
    "treatment": "Requires a full prescribed multi-drug course; never stop early.",
    "status": "starter"
  },
  {
    "name": "Asthma",
    "department": "Respiratory",
    "symptoms": "Wheezing, chest tightness, cough, breathlessness",
    "home_care": "Avoid known triggers and follow a clinician-provided asthma action plan.",
    "treatment": "Inhalers are selected and taught by a healthcare professional.",
    "status": "starter"
  },
  {
    "name": "Pneumonia",
    "department": "Respiratory",
    "symptoms": "Cough, fever, chest pain, breathlessness",
    "home_care": "Seek medical assessment; urgent help for difficulty breathing, confusion or blue lips.",
    "treatment": "Treatment depends on cause and severity; may require urgent hospital care.",
    "status": "starter"
  },
  {
    "name": "Allergic Rhinitis",
    "department": "ENT & Allergy",
    "symptoms": "Sneezing, itchy nose, watery eyes, congestion",
    "home_care": "Reduce exposure to triggers; saline rinse may help.",
    "treatment": "Allergy medicines or nasal sprays should be selected with a pharmacist/clinician.",
    "status": "starter"
  },
  {
    "name": "Sore Throat",
    "department": "ENT & Allergy",
    "symptoms": "Throat pain, painful swallowing, fever",
    "home_care": "Warm fluids and salt-water gargles may soothe symptoms. Seek care for difficulty swallowing/breathing.",
    "treatment": "Cause may be viral or bacterial; antibiotics only when indicated.",
    "status": "starter"
  },
  {
    "name": "Acidity / GERD",
    "department": "Digestive Health",
    "symptoms": "Heartburn, sour taste, upper abdominal discomfort",
    "home_care": "Smaller meals; avoid lying down soon after meals and personal trigger foods.",
    "treatment": "Persistent symptoms need assessment; medicine choice depends on history.",
    "status": "starter"
  },
  {
    "name": "Constipation",
    "department": "Digestive Health",
    "symptoms": "Hard stools, straining, infrequent bowel movements",
    "home_care": "Gradually increase fibre, fluids and activity. Seek care for severe pain, vomiting or blood.",
    "treatment": "Laxatives are not suitable for everyone; ask a clinician/pharmacist.",
    "status": "starter"
  },
  {
    "name": "Diarrhoea",
    "department": "Digestive Health",
    "symptoms": "Loose stools, cramps, nausea",
    "home_care": "Use oral rehydration solution and fluids. Seek care for dehydration, blood, high fever or in infants.",
    "treatment": "Treatment depends on cause; avoid self-medicating with antibiotics.",
    "status": "starter"
  },
  {
    "name": "Peptic Ulcer",
    "department": "Digestive Health",
    "symptoms": "Burning upper abdominal pain, nausea",
    "home_care": "Arrange medical assessment, especially with black stools or vomiting blood.",
    "treatment": "Treatment may include prescribed acid-reducing medicine and treatment for H. pylori.",
    "status": "starter"
  },
  {
    "name": "Fatty Liver Disease",
    "department": "Liver & Gallbladder",
    "symptoms": "Often no symptoms; sometimes fatigue or discomfort",
    "home_care": "Discuss evaluation with a clinician; balanced diet, activity and limiting alcohol can help.",
    "treatment": "Management depends on cause and liver assessment.",
    "status": "starter"
  },
  {
    "name": "Gallstones",
    "department": "Liver & Gallbladder",
    "symptoms": "Upper-right abdominal pain, nausea after meals",
    "home_care": "Seek assessment; urgent care for fever, jaundice or severe persistent pain.",
    "treatment": "Treatment depends on symptoms and complications; do not use home remedies to dissolve stones.",
    "status": "starter"
  },
  {
    "name": "Urinary Tract Infection (UTI)",
    "department": "Kidney & Urinary",
    "symptoms": "Burning urination, frequent urge, lower abdominal pain",
    "home_care": "Drink fluids if able and arrange a urine assessment. Fever or back pain needs prompt care.",
    "treatment": "Antibiotics may be needed after clinical assessment; pregnancy requires prompt advice.",
    "status": "starter"
  },
  {
    "name": "Kidney Stones",
    "department": "Kidney & Urinary",
    "symptoms": "Severe side/back pain, blood in urine, nausea",
    "home_care": "Seek medical assessment; urgent care for fever, inability to pass urine or uncontrolled pain.",
    "treatment": "Treatment depends on stone size/location and kidney function.",
    "status": "starter"
  },
  {
    "name": "Chronic Kidney Disease",
    "department": "Kidney & Urinary",
    "symptoms": "Often no early symptoms; swelling, fatigue later",
    "home_care": "Regular medical follow-up, blood pressure and diabetes control are important.",
    "treatment": "Medicines and diet must be individualized to kidney function.",
    "status": "starter"
  },
  {
    "name": "Hypertension",
    "department": "Heart & Blood Vessels",
    "symptoms": "Often no symptoms; sometimes headache",
    "home_care": "Check blood pressure correctly; reduce excess salt and stay active. Emergency symptoms need immediate help.",
    "treatment": "Do not start, stop or change blood-pressure medicine without a clinician.",
    "status": "starter"
  },
  {
    "name": "Heart Attack",
    "department": "Heart & Blood Vessels",
    "symptoms": "Chest pressure, breathlessness, sweating, nausea, arm/jaw pain",
    "home_care": "Call emergency services immediately; do not drive yourself.",
    "treatment": "Time-critical emergency requiring hospital treatment.",
    "status": "starter"
  },
  {
    "name": "Heart Failure",
    "department": "Heart & Blood Vessels",
    "symptoms": "Breathlessness, leg swelling, fatigue",
    "home_care": "Seek medical review; urgent help for severe breathlessness or fainting.",
    "treatment": "Treatment is individualized and requires regular monitoring.",
    "status": "starter"
  },
  {
    "name": "Stroke",
    "department": "Brain & Nerves",
    "symptoms": "Face drooping, arm weakness, speech difficulty, sudden vision/balance changes",
    "home_care": "Call emergency services immediately; note when symptoms began.",
    "treatment": "Time-critical emergency; do not wait for symptoms to pass.",
    "status": "starter"
  },
  {
    "name": "Migraine",
    "department": "Brain & Nerves",
    "symptoms": "Throbbing headache, nausea, light/sound sensitivity",
    "home_care": "Rest in a quiet dark room and note triggers. New sudden severe headache needs emergency care.",
    "treatment": "A clinician can advise acute and preventive treatments.",
    "status": "starter"
  },
  {
    "name": "Epilepsy",
    "department": "Brain & Nerves",
    "symptoms": "Repeated seizures; symptoms vary",
    "home_care": "During a seizure, protect from injury, turn on side when possible, do not restrain or put anything in mouth. Seek emergency help for prolonged/repeated seizure.",
    "treatment": "Anti-seizure medicines require clinician supervision; never stop suddenly.",
    "status": "starter"
  },
  {
    "name": "Parkinson's Disease",
    "department": "Brain & Nerves",
    "symptoms": "Tremor, stiffness, slow movement, balance problems",
    "home_care": "Assessment by a neurologist and supportive exercise/therapy may help.",
    "treatment": "Medicines and therapy are individualized.",
    "status": "starter"
  },
  {
    "name": "Depression",
    "department": "Mental Health",
    "symptoms": "Low mood, loss of interest, sleep/appetite changes",
    "home_care": "Talk to a trusted person and seek professional support. If at risk of self-harm, seek immediate emergency help.",
    "treatment": "Treatment may include therapy and/or prescribed medicines.",
    "status": "starter"
  },
  {
    "name": "Anxiety Disorder",
    "department": "Mental Health",
    "symptoms": "Excessive worry, restlessness, palpitations, sleep problems",
    "home_care": "Breathing exercises and regular routine may support wellbeing; seek professional assessment.",
    "treatment": "Therapy and sometimes prescribed medicines can help.",
    "status": "starter"
  },
  {
    "name": "Diabetes Type 2",
    "department": "Hormone & Metabolic",
    "symptoms": "Thirst, frequent urination, fatigue; sometimes no symptoms",
    "home_care": "Regular testing, balanced meals, activity and follow-up are important.",
    "treatment": "Diabetes medicines must be individualized; monitor glucose as advised.",
    "status": "starter"
  },
  {
    "name": "Hypothyroidism",
    "department": "Hormone & Metabolic",
    "symptoms": "Fatigue, cold sensitivity, weight changes, constipation",
    "home_care": "Arrange thyroid testing if suspected.",
    "treatment": "Thyroid hormone treatment requires testing and dose monitoring.",
    "status": "starter"
  },
  {
    "name": "Hyperthyroidism",
    "department": "Hormone & Metabolic",
    "symptoms": "Palpitations, tremor, heat intolerance, weight loss",
    "home_care": "Seek medical assessment, especially with rapid heartbeat or chest pain.",
    "treatment": "Treatment depends on cause and requires monitoring.",
    "status": "starter"
  },
  {
    "name": "Arthritis",
    "department": "Bones & Joints",
    "symptoms": "Joint pain, stiffness, swelling",
    "home_care": "Gentle movement and clinician-guided activity may help; new hot swollen joint needs prompt care.",
    "treatment": "Pain medicines may have risks; treatment depends on arthritis type.",
    "status": "starter"
  },
  {
    "name": "Osteoporosis",
    "department": "Bones & Joints",
    "symptoms": "Often silent until fracture; height loss or back pain",
    "home_care": "Discuss bone-health assessment, nutrition, safe exercise and fall prevention.",
    "treatment": "Prescription treatment depends on fracture risk and test results.",
    "status": "starter"
  },
  {
    "name": "Back Pain",
    "department": "Bones & Joints",
    "symptoms": "Lower or upper back pain, stiffness",
    "home_care": "Gentle activity may help. Emergency care for new leg weakness, saddle numbness or bladder/bowel changes.",
    "treatment": "Cause-specific care; avoid prolonged self-medication.",
    "status": "starter"
  },
  {
    "name": "Eczema",
    "department": "Skin",
    "symptoms": "Dry, itchy, inflamed patches",
    "home_care": "Use fragrance-free moisturizer and avoid known irritants.",
    "treatment": "Creams may be prescribed depending on severity and infection.",
    "status": "starter"
  },
  {
    "name": "Psoriasis",
    "department": "Skin",
    "symptoms": "Thick, scaly, inflamed skin patches",
    "home_care": "Moisturize and seek dermatology advice.",
    "treatment": "Treatment varies by severity; do not use strong steroid creams without advice.",
    "status": "starter"
  },
  {
    "name": "Acne",
    "department": "Skin",
    "symptoms": "Pimples, blackheads, inflamed spots",
    "home_care": "Use gentle cleanser; avoid picking and harsh scrubs.",
    "treatment": "Treatment depends on type and severity; some medicines are unsafe in pregnancy.",
    "status": "starter"
  },
  {
    "name": "Conjunctivitis",
    "department": "Eye",
    "symptoms": "Red eye, discharge, irritation",
    "home_care": "Wash hands and avoid sharing towels; urgent review for eye pain, light sensitivity or vision change.",
    "treatment": "Cause may be viral, bacterial or allergic; drops depend on diagnosis.",
    "status": "starter"
  },
  {
    "name": "Cataract",
    "department": "Eye",
    "symptoms": "Blurred/cloudy vision, glare",
    "home_care": "Arrange an eye examination; avoid driving if vision is unsafe.",
    "treatment": "Surgery is the effective treatment when vision is significantly affected.",
    "status": "starter"
  },
  {
    "name": "Ear Infection",
    "department": "ENT & Allergy",
    "symptoms": "Ear pain, fever, reduced hearing or discharge",
    "home_care": "Keep ear dry and arrange assessment, especially for children or severe symptoms.",
    "treatment": "Treatment depends on age, exam and cause.",
    "status": "starter"
  },
  {
    "name": "Sinusitis",
    "department": "ENT & Allergy",
    "symptoms": "Facial pressure, blocked nose, thick nasal discharge",
    "home_care": "Fluids, rest and saline nasal rinse may help.",
    "treatment": "Most cases do not need antibiotics; persistent/severe cases need assessment.",
    "status": "starter"
  },
  {
    "name": "Anaemia",
    "department": "Blood Disorders",
    "symptoms": "Fatigue, weakness, pale skin, breathlessness",
    "home_care": "Seek blood testing to identify the cause; iron tablets should not be taken without confirmation.",
    "treatment": "Treatment depends on the type and cause of anaemia.",
    "status": "starter"
  },
  {
    "name": "Breast Cancer",
    "department": "Cancer Care",
    "symptoms": "New lump, skin/nipple changes, unusual discharge; may have no symptoms",
    "home_care": "Arrange prompt clinical evaluation for new breast changes; screening advice depends on age/risk.",
    "treatment": "Treatment is planned by an oncology team based on tests and stage.",
    "status": "starter"
  },
  {
    "name": "Lung Cancer",
    "department": "Cancer Care",
    "symptoms": "Persistent cough, coughing blood, chest pain, breathlessness, weight loss",
    "home_care": "Prompt medical assessment for persistent or concerning symptoms.",
    "treatment": "Treatment is specialist-led and depends on cancer type and stage.",
    "status": "starter"
  },
  {
    "name": "Blood Cancer (Leukaemia)",
    "department": "Cancer Care",
    "symptoms": "Unusual bruising/bleeding, fatigue, frequent infections, fever",
    "home_care": "Seek prompt medical assessment for unexplained persistent symptoms.",
    "treatment": "Requires specialist diagnosis and treatment planning.",
    "status": "starter"
  },
  {
    "name": "Prostate Cancer",
    "department": "Cancer Care",
    "symptoms": "Urinary changes; often no early symptoms",
    "home_care": "Discuss age- and risk-appropriate assessment with a doctor.",
    "treatment": "Treatment depends on risk, stage and patient factors.",
    "status": "starter"
  },
  {
    "name": "Cervical Cancer",
    "department": "Cancer Care",
    "symptoms": "Often no early symptoms; unusual bleeding or discharge",
    "home_care": "Attend recommended cervical screening and seek assessment for unusual bleeding.",
    "treatment": "Treatment depends on test results and stage.",
    "status": "starter"
  },
  {
    "name": "Obesity",
    "department": "Hormone & Metabolic",
    "symptoms": "Excess body fat; may affect mobility and health",
    "home_care": "Sustainable nutrition, activity, sleep and non-judgmental support can help.",
    "treatment": "Medical options require individual assessment.",
    "status": "starter"
  },
  {
    "name": "Varicose Veins",
    "department": "Heart & Blood Vessels",
    "symptoms": "Bulging veins, aching, heaviness, swelling",
    "home_care": "Leg movement and elevation may ease symptoms; sudden painful swelling needs urgent assessment.",
    "treatment": "Compression or procedures may be considered after assessment.",
    "status": "starter"
  },
  {
    "name": "Food Poisoning",
    "department": "Infectious Diseases",
    "symptoms": "Vomiting, diarrhoea, cramps, fever",
    "home_care": "Oral rehydration and fluids; seek care for dehydration, blood or severe symptoms.",
    "treatment": "Treatment depends on cause; antibiotics are not routinely needed.",
    "status": "starter"
  },
  {
    "name": "Chickenpox",
    "department": "Infectious Diseases",
    "symptoms": "Itchy blister-like rash, fever",
    "home_care": "Avoid scratching and limit contact with vulnerable people; seek advice for pregnancy or immune problems.",
    "treatment": "Antiviral treatment may be considered for some people by a doctor.",
    "status": "starter"
  },
  {
    "name": "Measles",
    "department": "Infectious Diseases",
    "symptoms": "Fever, cough, runny nose, red eyes, rash",
    "home_care": "Call ahead before attending a clinic to reduce spread; seek prompt care.",
    "treatment": "Supportive and complication care; vaccination prevents measles.",
    "status": "starter"
  },
  {
    "name": "Hepatitis B",
    "department": "Liver & Gallbladder",
    "symptoms": "May have no symptoms; fatigue, nausea, jaundice",
    "home_care": "Testing and medical follow-up are important; avoid sharing razors/needles.",
    "treatment": "Monitoring and antiviral treatment may be needed under specialist care.",
    "status": "starter"
  },
  {
    "name": "Hepatitis C",
    "department": "Liver & Gallbladder",
    "symptoms": "Often no symptoms; fatigue, jaundice later",
    "home_care": "Get tested if at risk; avoid sharing needles or personal items with blood exposure.",
    "treatment": "Highly effective prescription antivirals are available through clinicians.",
    "status": "starter"
  },
  {
    "name": "Endometriosis",
    "department": "Women's Health",
    "symptoms": "Pelvic pain, painful periods, pain during sex, fertility issues",
    "home_care": "Track symptoms and seek gynecology assessment for ongoing pain.",
    "treatment": "Treatment is individualized; self-medication may delay diagnosis.",
    "status": "starter"
  },
  {
    "name": "PCOS",
    "department": "Women's Health",
    "symptoms": "Irregular periods, acne, excess hair growth, fertility concerns",
    "home_care": "Discuss symptoms with a clinician; sustainable lifestyle support may help.",
    "treatment": "Treatment depends on symptoms and pregnancy goals.",
    "status": "starter"
  },
  {
    "name": "Menstrual Cramps",
    "department": "Women's Health",
    "symptoms": "Lower abdominal cramps around periods",
    "home_care": "Heat pack and gentle movement may help; severe/new pain needs assessment.",
    "treatment": "Pain relief options depend on medical history and pregnancy possibility.",
    "status": "starter"
  },
  {
    "name": "Pregnancy-related concerns",
    "department": "Women's Health",
    "symptoms": "Symptoms vary; bleeding, severe pain, severe headache are warning signs",
    "home_care": "Contact maternity care promptly for warning signs; emergency care for heavy bleeding or severe symptoms.",
    "treatment": "Pregnancy medicines must be checked with a qualified clinician.",
    "status": "starter"
  },
  {
    "name": "Childhood Fever",
    "department": "Child Health",
    "symptoms": "Raised temperature, irritability, reduced activity",
    "home_care": "Offer fluids and monitor. Babies under 3 months with fever need urgent medical assessment.",
    "treatment": "Medicine and dose depend on exact age/weight; never guess a dose.",
    "status": "starter"
  },
  {
    "name": "Childhood Diarrhoea",
    "department": "Child Health",
    "symptoms": "Loose stools, vomiting, fewer wet nappies",
    "home_care": "Oral rehydration solution; urgent care for lethargy, no urine, blood or dehydration.",
    "treatment": "Treatment depends on age and cause; avoid unsupervised medicines.",
    "status": "starter"
  },
  {
    "name": "Autism Spectrum Disorder",
    "department": "Child Health",
    "symptoms": "Differences in communication, interaction and behaviour",
    "home_care": "Early developmental assessment and supportive services can help.",
    "treatment": "No single medicine treats autism; care is individualized.",
    "status": "starter"
  },
  {
    "name": "ADHD",
    "department": "Child Health",
    "symptoms": "Inattention, hyperactivity, impulsivity affecting daily life",
    "home_care": "Structured routines and school/family support may help.",
    "treatment": "Assessment and treatment plans are made by qualified professionals.",
    "status": "starter"
  },
  {
    "name": "Dental Caries",
    "department": "Dental Health",
    "symptoms": "Toothache, sensitivity, visible holes",
    "home_care": "Brush with fluoride toothpaste and limit frequent sugary snacks; dental visit needed.",
    "treatment": "Treatment may include fillings or other dental procedures.",
    "status": "starter"
  },
  {
    "name": "Gum Disease",
    "department": "Dental Health",
    "symptoms": "Bleeding gums, swelling, bad breath",
    "home_care": "Brush gently, clean between teeth and arrange dental cleaning.",
    "treatment": "Dental treatment depends on severity.",
    "status": "starter"
  },
  {
    "name": "Glaucoma",
    "department": "Eye",
    "symptoms": "Often no early symptoms; gradual vision loss",
    "home_care": "Regular eye checks are important; sudden painful red eye is an emergency.",
    "treatment": "Eye drops or procedures require ophthalmologist care.",
    "status": "starter"
  },
  {
    "name": "Sleep Apnoea",
    "department": "Respiratory",
    "symptoms": "Loud snoring, pauses in breathing, daytime sleepiness",
    "home_care": "Seek assessment; avoid alcohol/sedatives near bedtime unless prescribed.",
    "treatment": "Treatment may include CPAP or other clinician-guided options.",
    "status": "starter"
  },
  {
    "name": "Gout",
    "department": "Bones & Joints",
    "symptoms": "Sudden severe joint pain, redness, swelling",
    "home_care": "Seek assessment for a first attack or fever with a hot joint.",
    "treatment": "Flare and prevention medicines require clinician guidance.",
    "status": "starter"
  },
  {
    "name": "Burns",
    "department": "Emergency Care",
    "symptoms": "Pain, redness, blistering or damaged skin",
    "home_care": "Cool under cool running water for 20 minutes; do not apply toothpaste/oil/ice. Serious burns need emergency care.",
    "treatment": "Do not apply home remedies; urgent assessment for large, deep, face/hand/genital or chemical/electrical burns.",
    "status": "starter"
  },
  {
    "name": "Heat Stroke",
    "department": "Emergency Care",
    "symptoms": "Confusion, very high body temperature, collapse",
    "home_care": "Medical emergency: call emergency services, move to cool area and cool the person while help arrives.",
    "treatment": "Immediate emergency treatment is essential.",
    "status": "starter"
  },
  {
    "name": "Sepsis",
    "department": "Emergency Care",
    "symptoms": "Confusion, fast breathing, extreme illness, fever or low temperature",
    "home_care": "Medical emergency: seek immediate emergency care.",
    "treatment": "Requires urgent hospital treatment.",
    "status": "starter"
  },
  {
    "name": "Anaphylaxis",
    "department": "Emergency Care",
    "symptoms": "Sudden breathing difficulty, throat/tongue swelling, faintness, widespread hives",
    "home_care": "Medical emergency: use prescribed adrenaline auto-injector if available and call emergency services.",
    "treatment": "Emergency treatment; do not wait for symptoms to improve.",
    "status": "starter"
  },
  {
    "name": "Cancer (general information)",
    "department": "Cancer Care",
    "symptoms": "Symptoms vary by cancer type; unexplained lumps, bleeding or weight loss need assessment",
    "home_care": "Seek timely medical evaluation; screening depends on age and risk.",
    "treatment": "Treatment is determined by cancer type, stage and specialist tests.",
    "status": "starter"
  }
];
