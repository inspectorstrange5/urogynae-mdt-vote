/* Criteria from the v4 draft pro-forma. ORDER IS FIXED: votes are encoded by position.
   To add items, append to the end of a new version and bump CRITERIA_VERSION. */
const CRITERIA_VERSION = '1';
const CRITERIA = [
  ['Referral', [
    ['Referral date'], ['Referring consultant'], ['Completed by (name, role)'],
    ['Local vs regional MDT'], ['Question for the MDT'],
  ]],
  ['Background', [
    ['BMI'], ['Parity'], ['Key comorbidities / medication'],
    ['Wants future children'], ['Postmenopausal'], ['Cognitive impairment'], ['Frail / high anaesthetic risk'],
    ['Sexually active (yes / no / not asked)'],
    ['Previous continence surgery'], ['Previous prolapse surgery'], ['Same-site prolapse recurrence'], ['Mesh implant'],
    ['Previous hysterectomy'], ['Type of hysterectomy (TAH, TLH, subtotal, VH)'], ['BSO'],
    ['Other previous surgery (free text)'],
  ]],
  ['Assessment', [
    ['Bladder diary ≥3 days'], ['Urine dipstick'], ['Post-void residual (bladder scan)'], ['Digital pelvic floor assessment'],
    ['SUI demonstrated on examination'], ['Pelvic mass excluded'],
    ['ICIQ-UI SF score'], ['ICIQ-OAB score'], ['ICIQ-FLUTS score'], ['ICIQ-VS score'], ['ICIQ-LUTSqol score'], ['Other questionnaire score (free text)'],
    ['POP-Q values (9-point grid, stage calculated)'], ['Date of POP-Q examination'],
    ['Urodynamics done'], ['Video urodynamics done'], ['Urodynamics date'],
    ['Filling cystometry (first desire, strong desire, capacity)'],
    ['Voiding cystometry (voided volume, Qmax, Pdet@Qmax, PVR)'],
    ['Urodynamic findings (USI, DO, low compliance, obstruction, underactivity…)'],
    ['Open bladder neck / ISD (video UDS)'],
    ['Free flowmetry (voided volume, Qmax, Qave, PVR, curve)'],
    ['Flexible cystoscopy'], ['Rigid cystoscopy'], ['Cystoscopy date & findings'],
  ]],
  ['Diagnosis', [
    ['Stress UI'], ['Mixed UI – stress predominant'], ['Mixed UI – urge / unclear'], ['OAB / urgency UI'],
    ['Interstitial cystitis / bladder pain syndrome'], ['Prolapse'], ['Voiding dysfunction'], ['Recurrent UTI'],
    ['Mesh complication'], ['Bowel problem needing colorectal input'], ['Brief history & key findings (free text)'],
  ]],
  ['Non-surgical treatment tried', [
    ['Healthy bladder drinks / caffeine reduction'], ['Fluid intake advice'], ['Weight loss advice'], ['IC diet'], ['D-mannose'],
    ['Stool softener / bowel advice'], ['Smoking cessation'],
    ['Supervised PFMT ≥3 months'], ['Supervised PFMT ≥16 weeks (prolapse)'], ['Bladder training ≥6 weeks'],
    ['Vaginal ring pessary'], ['Other pessary'], ['1 OAB medicine'], ['≥2 OAB medicines / beta-3 agonist'], ['Vaginal oestrogen'],
    ['Containment products'], ['Vaginal / urethral continence device'], ['Declined non-surgical options'],
    ['Other treatment tried (free text)'],
  ]],
  ['Proposal', [
    ['Colposuspension'], ['Autologous fascial sling'], ['Bulking agent'],
    ['Botulinum toxin'], ['TTNS'], ['PTNS'], ['Sacral nerve stimulation'],
    ['Anterior repair'], ['Posterior repair'], ['Vaginal hysterectomy'], ['Sacrospinous fixation'], ['Manchester repair'],
    ['Sacrohysteropexy'], ['Sacrocolpopexy'], ['Colpocleisis'],
    ['Mesh removal'], ['Non-surgical / advice'], ['Further investigation'], ['Plan / notes (free text)'],
  ]],
  ['Counselling', [
    ['NICE decision aid used'], ['All options discussed, incl. not available locally'], ['Effect on urinary, bowel & sexual function'],
    ['Mesh permanence & implant information'], ['CISC discussed (botox)'], ['Registry consent asked'], ['Patient preference (free text)'],
  ]],
  ['MDT outcome', [
    ['MDT date'], ['Consultants present'], ['Nurses, physios & others present'],
    ['Discussion (separate box)'], ['MDT outcome & recommendation'], ['Actions & who is responsible'],
  ]],
  ['Form features', [
    ['NICE NG123 checks panel'], ['Separate MDT outcome note'], ['Save file / reopen at MDT'],
    ['No patient identifiers on the form'],
  ]],
];
const FLAT = CRITERIA.flatMap(([s, items]) => items.map(([label]) => ({section: s, label})));
