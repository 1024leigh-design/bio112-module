/* =====================================================================
   EXAM FOCUS SWITCH (shared by every game)

   on: false  = the general deck (everything at its normal weight)
   on: true   = exam focus: what's on the exam comes up first and most often,
                what's NOT on the exam becomes rare, and Microbe Collector
                adds the exam-style question sets below.

   To switch, change the one word after "on:" below and push. That's it.
   (To test without changing the file: add ?exam=on or ?exam=off to a game's URL.)

   Everything below "on" is the content for Exam 4 (Ch. 11, 13 & 14).
   Lists name what is NOT on the exam; everything else counts as on the exam.
   ===================================================================== */
(function(){
"use strict";
var EXAM = {
  on: true,
  title: "Exam 4",

  /* Tour ids, shared by Microbe Collector, Transmission, and Body Map (bacteria + viruses) */
  skipMicrobes: ["banthracis", "bsubtilis", "proteus", "enterobacter", "bactero", "fuso", "cyano", "planct", "sgriseus", "nasteroides", "mphlei", "mroseus", "cpneumoniae", "salmonella",
                 "variola", "adeno", "hcv", "rsv", "yf", "zika", "wnv"],

  /* Transmission quiz: the 8 microbes in the exam's transmission matching (picked 3x as often) */
  transmissionFocus: ["ngon", "polio", "nmen", "dengue", "hsv1", "vcholerae", "bburgdorferi", "hpv"],
  /* Body Map quiz: normal flora of this site is picked 3x as often (exam: normal skin microbiota) */
  bodyMapFocusSite: "skin",

  /* Microbe Match ids (its own id list) */
  skipMatch: ["planct", "cyano", "strmy", "myco", "banth", "fuso", "pmir",
              "variola", "pox", "adeno", "hcv", "rsv",
              /* vocab */
              "v1", "v2", "v3", "v7", "v9", "v15", "v16", "v18", "v19", "v20", "v21", "v25", "v29", "v31", "v32", "v33", "v37",
              "v38", "v39", "v40", "v41", "v42", "v47", "v48", "v61", "v63", "v64", "v65", "v69", "v70", "v72", "v73", "v74",
              "v79", "v81", "v87", "v88", "v90", "v91", "v92", "v95", "v97", "v98", "v105", "v106"],

  /* Mystery Microbe (full names) */
  skipMystery: ["Bacillus subtilis", "Bacillus megaterium", "Proteus mirabilis", "Micrococcus roseus"],

  /* Disease Typing (the disease exactly as the game shows it) */
  skipDiseases: ["Anthrax", "Periodontal (gum) disease", "Toxic shock syndrome", "Scalded skin syndrome", "Impetigo", "Osteomyelitis",
                 "Smallpox", "Pink eye, or a cold- or pneumonia-like illness", "Hepatitis C", "Yellow fever", "Zika", "West Nile",
                 "Pneumonia-like illness in infants (the #1 viral cause)"],

  /* Microbe Collector: exam-style question sets, keyed by tour id. Same format as the game's own sets:
     each set is a list of [question, [correct answer, wrong, wrong, wrong]]. They come first on repeat catches. */
  collectorQs: {
    tpallidum: [
      [["How do spirochetes like <i>Treponema</i> move?", ["axial filaments: wave-like motion with corkscrew rotation", "a single polar flagellum pushes the cell", "fimbriae pull the cell along surfaces", "they are non-motile"]],
       ["Which disease is NOT caused by a species of <i>Treponema</i>?", ["Lyme disease", "syphilis", "yaws", "pinta"]]],
      [["<i>Treponema pallidum</i> causes...", ["syphilis", "Lyme disease", "relapsing fever", "Rocky Mountain spotted fever"]],
       ["How does <i>T. pallidum</i> mainly spread?", ["sexual contact", "fecal-oral", "tick bites", "respiratory droplets"]]]
    ],
    bburgdorferi: [
      [["A hiker in Northern California pulls a tick off her knee. A week later: bull's-eye rash, fever, joint aches. How did she get <i>B. burgdorferi</i>?", ["a tick bite (the tick is the vector)", "contaminated water", "respiratory droplets", "sexual contact"]],
       ["The red bull's-eye rash of Lyme disease is called...", ["erythema migrans", "a chancre", "a slapped-cheek rash", "a petechial rash"]]],
      [["Which microbe is correctly paired with its animal reservoir or vector?", ["<i>Borrelia burgdorferi</i>: ticks", "<i>Salmonella</i>: bats", "rabies virus: field mice", "<i>Mycobacterium tuberculosis</i>: reptiles"]],
       ["How do spirochetes like <i>Borrelia</i> move?", ["axial filaments: wave-like motion with corkscrew rotation", "a single polar flagellum pushes the cell", "peritrichous flagella (run and tumble)", "they are non-motile"]]]
    ],
    brf: [
      [["Why does the fever in relapsing fever keep coming back?", ["<i>Borrelia</i> changes its surface proteins (antigenic variation)", "the patient is bitten by the same tick again", "<i>Borrelia</i> forms endospores that germinate", "<i>Borrelia</i> hides in granulomas in the lungs"]],
       ["How do spirochetes like <i>Borrelia</i> move?", ["axial filaments: wave-like motion with corkscrew rotation", "fimbriae pull the cell along surfaces", "a single polar flagellum pushes the cell", "they are non-motile"]]]
    ],
    saureus: [
      [["Why is MRSA resistant to methicillin?", ["the <i>mecA</i> gene changes the drug's target, so it can't bind", "it lacks a cell wall", "it makes beta-lactamase, which destroys methicillin", "it has an extra outer membrane"]],
       ["Bed-sheet isolate: gram + cocci, catalase +, light yellow colonies. Which result points to <i>S. aureus</i>?", ["coagulase +", "coagulase −", "oxidase +", "acid-fast +"]]]
    ],
    cjejuni: [
      [["<i>Campylobacter jejuni</i> is the #1 cause worldwide of...", ["bacterial food poisoning (gastroenteritis)", "stomach ulcers", "cholera", "typhoid fever"]],
       ["<i>C. jejuni</i> needs low O₂ to grow. It is...", ["microaerophilic", "an obligate aerobe", "an obligate anaerobe", "a facultative anaerobe"]]]
    ],
    mtb: [
      [["A patient has a positive TB skin test. What's the next step to check for active TB?", ["a chest X-ray", "a stool antigen test", "a throat culture on chocolate agar", "no further testing is needed"]],
       ["What is the standard treatment for tuberculosis?", ["rifampin, isoniazid, pyrazinamide, and ethambutol for 6+ months", "penicillin G for 2 weeks", "azithromycin for 5 days", "vancomycin and clindamycin"]]],
      [["A hospital patient has active TB. Which precautions?", ["airborne precautions", "droplet precautions", "contact precautions", "standard precautions only"]],
       ["Where does <i>M. tuberculosis</i> hide when it's latent?", ["inside macrophages, in granulomas (tubercles)", "the sacral nerve ganglia", "memory T cells", "the kidneys"]]]
    ],
    ctrachomatis: [
      [["Which statement about <i>Chlamydia trachomatis</i> is TRUE?", ["it's the most common bacterial STI; the elementary body is the infectious form", "it's the most common bacterial STI; the reticulate body is the infectious form", "its elementary body reproduces inside the host cell", "it's spread by ticks and causes relapsing fever"]],
       ["Which <i>Chlamydia</i> form reproduces inside the host cell?", ["the reticulate body (RB)", "the elementary body (EB)", "the endospore", "the cyst"]]]
    ],
    bcereus: [
      [["Vomiting a few hours after fried rice left out overnight. The isolate is a gram +, spore-forming rod. Which result points to <i>Bacillus</i>, not <i>Clostridium</i>?", ["catalase +", "forms endospores", "gram +", "rod-shaped"]],
       ["The classic food source of <i>B. cereus</i> food poisoning is...", ["rice left out at room temperature", "home-canned vegetables", "unpasteurized soft cheese", "raw oysters"]]]
    ],
    sepi: [
      [["<i>S. epidermidis</i> lives on your skin. It benefits and you are unaffected. This is...", ["commensalism", "mutualism", "parasitism", "microbial antagonism"]],
       ["Which genus is NOT a common member of the normal skin microbiota?", ["<i>Vibrio</i>", "<i>Staphylococcus</i>", "<i>Corynebacterium</i>", "<i>Cutibacterium</i>"]]]
    ],
    cacnes: [
      [["Which genus is NOT a common member of the normal skin microbiota?", ["<i>Vibrio</i>", "<i>Cutibacterium</i>", "<i>Micrococcus</i>", "<i>Staphylococcus</i>"]],
       ["<i>Cutibacterium</i> (formerly <i>Propionibacterium</i>) is normal flora of the...", ["skin", "stomach", "bladder", "blood"]]]
    ],
    mluteus: [
      [["Mouth isolate: gram + cocci in tetrads, aerobic, catalase +, oxidase +, coagulase −, bright yellow colonies. What's its G+C content?", ["about 70% (high G+C)", "about 35% (low G+C)", "about 20%", "about 10%"]],
       ["Which clue separates <i>Micrococcus</i> from <i>Staphylococcus</i>?", ["tetrads and oxidase +", "catalase +", "gram +", "cocci"]]]
    ],
    cdiff: [
      [["A patient gets <i>C. difficile</i> diarrhea after a long course of broad-spectrum antibiotics. Best explanation?", ["the antibiotics killed normal microbiota that usually block it (microbial antagonism)", "it's a zoonosis from hospital food", "the antibiotics turned <i>E. coli</i> into <i>C. difficile</i>", "it only becomes harmful at high temperatures"]],
       ["<i>Clostridioides difficile</i> causes...", ["antibiotic-associated diarrhea and colitis", "gas gangrene", "tetanus", "botulism"]]]
    ],
    ecoli: [
      [["<i>E. coli</i> lives harmlessly in the large intestine but causes a UTI if it reaches the bladder. This makes it a(n)...", ["opportunistic pathogen", "obligate pathogen", "zoonotic pathogen", "carrier"]],
       ["Which diarrhea does <i>E. coli</i> cause?", ["traveler's diarrhea", "cholera", "typhoid fever", "shigellosis (bacillary dysentery)"]]]
    ],
    enterococcus: [
      [["Five days after admission, a patient with a urinary catheter gets an <i>Enterococcus</i> UTI. This is a(n)...", ["healthcare-associated (nosocomial) infection", "zoonosis", "congenital infection", "vector-borne infection"]],
       ["<i>Enterococcus</i> is normal flora of the...", ["intestines", "lungs", "blood", "brain"]]]
    ],
    bpertussis: [
      [["A vaccinated adult with no symptoms spreads <i>B. pertussis</i> to an infant. The adult is acting as a...", ["carrier", "vector", "fomite", "convalescent patient"]],
       ["<i>Bordetella pertussis</i> causes...", ["whooping cough", "diphtheria", "strep throat", "Legionnaires' disease"]]]
    ],
    spneumoniae: [
      [["A patient with HIV develops <i>S. pneumoniae</i> pneumonia. The pneumonia is a...", ["secondary infection", "primary infection", "subclinical infection", "focal infection"]],
       ["How does <i>S. pneumoniae</i> mainly spread?", ["respiratory droplets", "fecal-oral", "tick bites", "sexual contact"]]]
    ],
    ngon: [
      [["A 3-day-old has red, swollen eyes with pus: gram − diplococci on chocolate agar + CO₂. Which sugar result points to <i>N. gonorrhoeae</i>?", ["ferments glucose but NOT maltose", "ferments glucose AND maltose", "ferments lactose", "ferments no sugars"]],
       ["What is the PRIMARY way <i>N. gonorrhoeae</i> spreads?", ["sexual contact", "respiratory droplets or saliva", "fecal-oral", "vector or animal bite"]]]
    ],
    nmen: [
      [["What is the PRIMARY way <i>N. meningitidis</i> spreads?", ["respiratory droplets or saliva", "sexual contact", "fecal-oral", "vector or animal bite"]],
       ["Which sugar result fits <i>N. meningitidis</i>?", ["ferments glucose AND maltose", "ferments glucose but NOT maltose", "ferments lactose", "ferments no sugars"]]]
    ],
    vcholerae: [
      [["What is the PRIMARY way <i>Vibrio cholerae</i> spreads?", ["fecal-oral (contaminated water)", "respiratory droplets or saliva", "sexual contact", "vector or animal bite"]],
       ["<i>Vibrio cholerae</i> causes...", ["cholera", "typhoid fever", "traveler's diarrhea", "stomach ulcers"]]]
    ],
    styphi: [
      [["Feces isolate from a 12-year-old with high fever: gram − motile rod, lactose Durham tube stays red with no bubble, black in the Kligler's iron deep. Its IMViC is...", ["− + − −", "+ + − −", "− − + +", "− + − +"]],
       ["The black precipitate in a Kligler's iron deep means...", ["H₂S +", "lactose +", "gas +", "citrate +"]]]
    ],
    smarcescens: [
      [["Catheter UTI: gram − motile rod, lactose −, IMViC − − + +. Which clue makes it <i>Serratia marcescens</i>?", ["bright red colonies at room temperature", "green, pearly colonies", "swarming growth with a strong odor", "yellow colonies"]],
       ["<i>Serratia</i> and <i>Klebsiella</i> share IMViC − − + +. Which test tells them apart?", ["motility: <i>Serratia</i> moves, <i>Klebsiella</i> doesn't", "the Gram stain", "catalase", "cell shape"]]]
    ],
    kpneumoniae: [
      [["ICU ventilator patient with aspiration pneumonia: gram − rod, lactose + with gas, IMViC − − + +. Which clue is unique to <i>Klebsiella</i> among the coliforms?", ["non-motile", "lactose +", "gram −", "rod-shaped"]],
       ["<i>Klebsiella pneumoniae</i> commonly causes...", ["aspiration pneumonia (often hospital-acquired)", "whooping cough", "Legionnaires' disease", "strep throat"]]]
    ],
    shigella: [
      [["Daycare outbreak of bloody diarrhea: gram − rod, lactose −, MR +, VP −, citrate −. Which results help tell <i>Shigella</i> from <i>Salmonella</i>?", ["non-motile and H₂S −", "lactose +", "gram +", "oxidase +"]],
       ["How does <i>Shigella</i> mainly spread?", ["fecal-oral", "tick bites", "respiratory droplets", "sexual contact"]]]
    ],
    lmono: [
      [["A pregnant woman gets fever and muscle aches after eating unpasteurized soft cheese. Which clues fit <i>Listeria</i>?", ["grows at fridge temperatures; tumbling motility at room temperature", "forms endospores", "catalase −", "acid-fast rods"]],
       ["Why is <i>Listeria</i> so dangerous in pregnancy?", ["it can cross the placenta", "it causes lockjaw", "it's spread by ticks", "it causes stomach ulcers"]]]
    ],
    paeruginosa: [
      [["Burn-unit wound infection: gram − motile rod, lactose −. Which colony clue fits <i>Pseudomonas aeruginosa</i>?", ["round, pearlescent, greenish colonies", "bright red colonies", "black colonies", "swarming growth"]],
       ["<i>P. aeruginosa</i>'s oxygen needs?", ["obligate aerobe", "obligate anaerobe", "microaerophilic", "facultative anaerobe"]]]
    ],
    ssapro: [
      [["UTI in a sexually active 20-year-old: grape-like clusters, catalase +, white colonies. Which result separates <i>S. saprophyticus</i> from <i>S. aureus</i>?", ["coagulase −", "catalase +", "gram +", "grape-like clusters"]],
       ["<i>S. saprophyticus</i> is the #2 cause of...", ["UTIs", "pneumonia", "food poisoning", "meningitis"]]]
    ],
    lactobacillus: [
      [["Stool isolate from a man who takes probiotics: gram + rods, no spores. Which other clues fit <i>Lactobacillus</i>?", ["catalase −; turns sugars into lactic acid", "catalase +; forms endospores", "acid-fast", "oxidase +; green colonies"]],
       ["<i>Lactobacillus</i> belongs to which group?", ["Lactobacillales (catalase −)", "Bacillales (catalase +)", "Actinobacteria", "Proteobacteria"]]]
    ],
    lpneumophila: [
      [["A summer pneumonia cluster starts when a building's AC and cooling towers run on high. Where did the <i>Legionella</i> come from?", ["the building's water systems (cooling towers)", "person-to-person coughing", "tick bites", "undercooked chicken"]],
       ["<i>Legionella</i> is a...", ["gammaproteobacterium", "betaproteobacterium", "spirochete", "Firmicute"]]]
    ],
    cbotulinum: [
      [["An infant in the mountains, eating home-canned food all winter, has partial paralysis from a toxin. Which gram + bacterium?", ["<i>Clostridium botulinum</i>", "<i>Clostridium tetani</i>", "<i>Listeria monocytogenes</i>", "<i>Bacillus cereus</i>"]],
       ["<i>C. botulinum</i> grows only without O₂. It is an...", ["obligate anaerobe", "obligate aerobe", "microaerophile", "facultative anaerobe"]]]
    ],
    cdiphtheriae: [
      [["Which shape and arrangement fits <i>Corynebacterium</i>?", ["club-shaped rods in \"Chinese letters\"", "cocci in tetrads", "grape-like clusters", "spirals"]],
       ["<i>Corynebacterium diphtheriae</i> causes...", ["diphtheria", "whooping cough", "strep throat", "tetanus"]]]
    ],
    cjeikeium: [
      [["Skin isolate from an 81-year-old: gram +, club-shaped rods in \"Chinese letter\" arrangements. What genus?", ["<i>Corynebacterium</i>", "<i>Micrococcus</i>", "<i>Listeria</i>", "<i>Bacillus</i>"]],
       ["Which genus is NOT a common member of the normal skin microbiota?", ["<i>Vibrio</i>", "<i>Corynebacterium</i>", "<i>Micrococcus</i>", "<i>Staphylococcus</i>"]]]
    ],
    ctetani: [
      [["<i>Clostridium tetani</i> causes...", ["tetanus (lockjaw)", "gas gangrene", "botulism", "diphtheria"]],
       ["How does <i>C. tetani</i> get into the body?", ["spores from soil in deep puncture wounds", "tick bites", "respiratory droplets", "contaminated water"]]]
    ],
    cperfringens: [
      [["<i>Clostridium perfringens</i> causes...", ["gas gangrene", "tetanus (lockjaw)", "botulism", "whooping cough"]],
       ["How does <i>C. perfringens</i> usually get in?", ["spores from soil in wounds", "tick bites", "respiratory droplets", "sexual contact"]]]
    ],
    aisraelii: [
      [["<i>Actinomyces israelii</i> causes...", ["lumpy jaw (actinomycosis)", "leprosy", "diphtheria", "tuberculosis"]],
       ["<i>Actinomyces</i> grows as...", ["branching filaments", "cocci in chains", "spirals", "comma-shaped rods"]]]
    ],
    hpylori: [
      [["<i>Helicobacter pylori</i> causes...", ["stomach ulcers", "cholera", "traveler's diarrhea", "typhoid fever"]],
       ["Which enzyme helps <i>H. pylori</i> survive stomach acid?", ["urease", "coagulase", "beta-lactamase", "DNase"]]]
    ],
    ypestis: [
      [["<i>Yersinia pestis</i> causes...", ["the bubonic plague", "typhoid fever", "Lyme disease", "cholera"]],
       ["How does bubonic plague mainly spread?", ["flea bites (vector)", "fecal-oral", "sexual contact", "home-canned food"]]]
    ],
    mleprae: [
      [["<i>Mycobacterium leprae</i> causes...", ["leprosy", "tuberculosis", "diphtheria", "lumpy jaw"]],
       ["Which animal can spread leprosy in the US?", ["armadillos", "bats", "raccoons", "field mice"]]]
    ],
    spyogenes: [
      [["<i>Streptococcus pyogenes</i> causes...", ["strep throat and scarlet fever", "whooping cough", "lumpy jaw", "Lyme disease"]],
       ["How does <i>S. pyogenes</i> mainly spread?", ["respiratory droplets", "fecal-oral", "tick bites", "contaminated canned food"]]]
    ],
    rrickettsii: [
      [["<i>Rickettsia rickettsii</i> causes...", ["Rocky Mountain spotted fever", "Lyme disease", "relapsing fever", "the bubonic plague"]],
       ["How does <i>R. rickettsii</i> spread?", ["tick bites (vector)", "fecal-oral", "respiratory droplets", "sexual contact"]]]
    ]
  }
};

/* ?exam=on / ?exam=off in the URL overrides the switch (handy for checking both modes) */
try {
  var m = /[?&]exam=(on|off)\b/.exec(location.search);
  if (m) EXAM.on = m[1] === "on";
} catch (e) {}

/* helpers the games use */
EXAM.has = function(list, x){ return EXAM.on && (EXAM[list] || []).indexOf(x) >= 0; };
/* pick one item at random, with weight w(item) */
EXAM.pick = function(items, w){
  var tot = 0, i; for (i = 0; i < items.length; i++) tot += w(items[i]);
  var r = Math.random() * tot;
  for (i = 0; i < items.length; i++){ r -= w(items[i]); if (r < 0) return items[i]; }
  return items[items.length - 1];
};
window.BIO112_EXAM = EXAM;
})();
