/* =====================================================================
   SYLLABUS DATA (yahan se syllabus badlo)
   - subjects: har subject = ["Subject ka naam", [lines]]. Line jo "# " se shuru ho wo unit ka heading hai
     (tick nahi hota), baaki har line ek topic hai jise user tick kar sakta hai.
   - branches: kis branch ke kis semester me kaun se subject dikhenge.
   Naya branch/semester add karna ho to branches me ek line jodo.
   User app me topics khud edit bhi kar sakta hai (Syllabus > Edit syllabus).
   ===================================================================== */
const U = s => s.split("|").map((t,i)=>"Unit "+(i+1)+": "+t);
window.SYLLABUS = {
  pdf: "https://mdu.ac.in/UpFiles/UpPdfFiles/2025/Oct/4_10-23-2025_18-37-55_B.Tech.%201st%20Year%20as%20per%20NEP%20(H-SCHEME)%20w.e.f.%20the%20session%202025-26.pdf",
  subjects: {
    maths1: ["Maths-I: Calculus and Linear Algebra",["# Unit 1: Calculus","Indeterminate forms & L'Hôpital's rule","Maxima and minima","Rolle's mean value theorem","Lagrange's mean value theorem","Cauchy's mean value theorem","Taylor's theorem and series","Maclaurin's theorem and series","Curvature, evolutes and involutes","Beta and Gamma functions","Definite integrals and their applications","Surface area and volume of solids of revolution","# Unit 2: Matrices","Matrix operations and determinants","Elementary transformations","Echelon form and normal form","Inverse of a matrix","Rank of a matrix","System of linear equations and consistency","Linear independence","Cramer's rule","Gauss elimination method","Gauss-Jordan method","# Unit 3: Vector Spaces and Linear Transformations","Vector spaces and subspaces","Linear combination and span","Linear dependence and independence","Basis and dimension","Linear transformations","Kernel, range and image","Rank and nullity","Rank-Nullity theorem","Matrix representation of linear transformations","Composition and inverse of linear transformations","# Unit 4: Eigenvalues and Inner Product Spaces","Eigenvalues and eigenvectors","Characteristic equation","Symmetric and skew-symmetric matrices","Orthogonal matrices","Diagonalization","Eigenspace and eigenbasis","Inner product spaces","Orthogonal vectors","Orthogonal complement","Orthonormal basis","Gram-Schmidt orthogonalization"]],
    physics: ["Semiconductor Physics",["# Unit 1: Quantum Mechanics","Limitations of classical mechanics","Blackbody radiation and Planck's law","Photoelectric effect","Compton effect","Wave-particle duality","de Broglie hypothesis and matter waves","Heisenberg uncertainty principle","Wave function and its significance","Schrödinger wave equations","Particle in a one-dimensional box","# Unit 2: Electronic Materials","Drude model and electrical conductivity","Energy band theory","Conductors, insulators and semiconductors","Density of states","Fermi energy and Fermi level","Fermi occupation probability","Effective mass of electrons","Kronig-Penney model","E–k diagram","Direct and indirect band gaps","Phonons","# Unit 3: Semiconductors","Intrinsic and extrinsic semiconductors","P-type and N-type semiconductors","Charge carrier transport","Carrier concentration","Temperature dependence of Fermi level","P-N junction and depletion region","Semiconductor and optoelectronic devices","Heterojunctions","Ohmic and Schottky contacts","Photoconductivity","Photovoltaic effect","# Unit 4: Lasers","Spontaneous and stimulated emission","Einstein coefficients","Population inversion","Pumping mechanism","Two-, three- and four-level laser systems","Ruby laser","He-Ne laser","Semiconductor laser","Characteristics and applications of lasers"]],
    beee: ["Basic Electrical and Electronics Engineering (BEEE)",["# Unit 1: Electric Circuits","Voltage, current and resistance","Resistors, inductors and capacitors","Independent and dependent sources","Ohm's law","Kirchhoff's current law (KCL)","Kirchhoff's voltage law (KVL)","Series and parallel circuits","Nodal and loop analysis","Superposition theorem","Thevenin's theorem","Norton's theorem","Sinusoidal waveforms","Peak, average and RMS values","Frequency and phasors","Single-phase AC circuits","Active, reactive and apparent power","Power factor","Balanced three-phase circuits","Star and delta connections","# Unit 2: Transformers","Construction and working principle","Ideal and practical transformers","EMF equation","Transformation ratio","Equivalent circuit","Phasor diagrams","Transformer losses","Transformer tests","Transformer efficiency","# Unit 3: Electronic Devices","Semiconductor fundamentals","P-N junction diode","Forward and reverse bias","V-I characteristics","Rectifiers","Light Emitting Diode (LED)","Bipolar Junction Transistor (BJT)","NPN and PNP transistors","CB, CE and CC configurations","Transistor as a switch","MOSFET fundamentals","# Unit 4: Digital Electronics","Number systems","Number system conversions","Binary arithmetic","1's and 2's complement","Boolean algebra","Boolean expression simplification","SOP and POS","Logic gates","Universal gates"]],
    chem: ["Engineering Chemistry",["# Unit 1: Atomic and Molecular Structure","Atomic structure","Quantum numbers","Electronic configuration","Effective nuclear charge","Atomic radii and periodic properties","Oxidation states","Molecular Orbital Theory (MOT)","Bonding and antibonding orbitals","Homonuclear and heteronuclear molecular orbital diagrams","Molecular orbitals of butadiene and benzene","Crystal Field Theory (CFT)","Crystal field splitting","Band theory","Doping and point defects","# Unit 2: Stereochemistry and Organic Reactions","Representation of molecules","Structural isomerism","Stereoisomerism","Molecular configuration and symmetry","Chirality","Optical activity","R/S configuration","Conformational analysis of ethane, propane and butane","Substitution reactions","Addition reactions","Elimination reactions","Oxidation and reduction","Cyclization reactions","Chemistry of aspirin and paracetamol","# Unit 3: Intermolecular Forces, Water and Corrosion","Ionic interactions","Dipole-dipole interactions","Van der Waals forces","Hydrogen bonding","Real gases and equations of state","Critical phenomena","Hardness of water","EDTA method","Lime-soda process","Zeolite process","Demineralisation","Dry and wet corrosion","Electrochemical corrosion","Factors affecting corrosion","Corrosion prevention and protective coatings","# Unit 4: Spectroscopic Techniques","Electromagnetic radiation","Interaction of radiation with matter","UV-Visible spectroscopy","Infrared spectroscopy","Molecular vibrations","NMR spectroscopy","Chemical shift","MRI","Flame photometry","Applications of spectroscopy"]],
    wt: ["Workshop Technology (WT)",["# Unit 1: Manufacturing Processes and Safety","Introduction to manufacturing","Classification of manufacturing processes","Conventional manufacturing","Non-conventional manufacturing","Additive manufacturing","Industrial safety","Industrial accidents and prevention","First aid","Plant layout and its types","# Unit 2: Forming, Carpentry and Fitting","Hot and cold working","Rolling","Extrusion","Forging","Drawing","Sheet metal operations","Timber and its properties","Carpentry tools and operations","Fitting tools and operations","Measurement tools","Glass cutting","# Unit 3: Casting and Machine Tools","Casting processes","Patterns and pattern allowances","Moulding sand and its properties","Mould preparation","Gating system and risers","Cupola furnace","Casting defects and remedies","Plastic moulding","Lathe machine","Turning and facing","Taper and thread cutting","CNC machines","Shaper and planer machines","# Unit 4: Joining and Welding","Classification of welding","Welding equipment","Gas welding","Arc welding","Resistance welding","Spot and seam welding","TIG welding","MIG welding","Welding defects","Soldering","Brazing"]],
    uhv: ["Universal Human Values (UHV)",["# Unit 1: Value Education and Human Aspirations","Meaning and need of value education","Guidelines for value education","Self-exploration","Natural acceptance","Experiential validation","Basic human aspirations","Continuous happiness and prosperity","Human goals and priorities","Right understanding","# Unit 2: Harmony in the Human Being","Coexistence of Self and Body","Needs of Self and Body","Activities of Self","Harmony between Self and Body","Self-regulation (Sanyam)","Health (Swasthya)","Programme for self-regulation and health","# Unit 3: Harmony in Family and Society","Harmony in family","Trust","Respect","Affection","Care","Guidance","Reverence","Glory","Gratitude","Love","Justice in human relationships","Harmony in society","Undivided society","Universal human order","# Unit 4: Harmony in Nature and Existence + Module V (Professional Ethics)","Harmony in nature","Four orders of nature","Material order","Plant order","Animal order","Human order","Interconnectedness","Mutual fulfilment","Coexistence","Module V: Ethical human conduct","Professional ethics","Professional competence","Holistic development","Humanistic education","Humanistic constitution","Universal human order","Holistic technologies","Transition towards a value-based life"]],
    pps: ["Programming for Problem Solving (PPS)",["# Unit 1: Computer Fundamentals","Introduction and characteristics of computers","Classification of computers","Block diagram of a computer","Central Processing Unit (CPU)","Arithmetic Logic Unit (ALU)","Control Unit","Input and output devices","Primary and secondary memory","RAM and ROM","Memory hierarchy","Memory units","System software","Application software","Operating systems","Number systems and conversions","Binary arithmetic","ASCII","BCD","EBCDIC","Excess-3 code","Gray code","# Unit 2: Problem-Solving Techniques","Logical and numerical problem-solving","Algorithms","Flowcharts and symbols","Pseudocode","Machine language","Assembly language","High-level languages","Compiler","Interpreter","Assembler","Program execution","Syntax errors","Logical errors","Runtime errors","Debugging","Structure of a C program","# Unit 3: C Programming Fundamentals","History and features of C","Character set and tokens","Keywords and identifiers","Variables and constants","Data types","Format specifiers","Type conversion and type casting","Arithmetic operators","Relational and logical operators","Assignment operators","Bitwise operators","Conditional operators","Operator precedence and associativity","Input and output statements","If and if-else statements","Nested if and else-if ladder","Switch statement","For loop","While loop","Do-while loop","Nested loops","Break and continue","One-dimensional arrays","Multidimensional arrays","Strings and string handling functions","Linear search","Binary search","Bubble sort","# Unit 4: Advanced C Programming","Functions","Function declaration and definition","Function calling","Call by value","Reference-style operations using pointers","Recursion","Factorial and Fibonacci using recursion","Preprocessor directives","Macros","Storage classes","Structures","Unions","Pointers","Pointer declaration and initialization","Pointer arithmetic","Pointers with arrays and functions","Generic pointers","Self-referential structures","Linked lists","File handling","Dynamic memory allocation","malloc(), calloc(), realloc() and free()","Time and space complexity"]],
    iot: ["Introduction to Internet of Things (IoT)",["# Unit 1: Networking and IoT Sensing","Introduction to computer networks","LAN, MAN and WAN","Network topologies","OSI model","TCP/IP model","Introduction to IoT","Evolution of IoT","Characteristics of IoT","IoT architecture","IoT enabling technologies","IoT networking components","Sensors and their types","Characteristics of sensors","Sensor selection","Sensing considerations","Measurement errors","Actuators and their types","Characteristics of actuators","# Unit 2: IoT Processing and Device Design","IoT data formats","Data collection","Data processing","Importance of processing","Processing topologies","Edge computing","Fog computing","Cloud processing","IoT device design","Hardware and software components","Device selection considerations","Processing offloading","# Unit 3: Cloud Computing and Sensor-Cloud","Introduction to cloud computing","Cloud computing architecture","Public cloud","Private cloud","Hybrid cloud","Community cloud","Infrastructure as a Service (IaaS)","Platform as a Service (PaaS)","Software as a Service (SaaS)","Virtualization","Virtual machines","Cloud implementation","Service Level Agreement (SLA)","Sensor-cloud architecture","Sensors-as-a-Service","# Unit 4: IoT Applications and Analytics","IoT in agriculture","Smart agriculture","Smart irrigation","Vehicular IoT","Connected vehicles","Vehicle monitoring","IoT in healthcare","Remote patient monitoring","Wearable devices","IoT data analytics","Data collection and analysis","IoT application case studies"]],
    english: ["English",["# Unit 1: Writing Skills and Common Errors","English grammar","Sentence construction","Sentence structure","Nouns","Pronouns","Verbs","Adjectives","Adverbs","Prepositions","Subject-verb agreement","Noun-pronoun agreement","Verb patterns","Common grammatical errors","# Unit 2: Vocabulary and Grammatical Cohesion","Vocabulary development","Word formation","One-word substitution","Idioms and phrases","Present tense","Past tense","Future tense","Active and passive voice","Direct and indirect speech","Grammatical cohesion","Sentence correction","Correct word usage","# Unit 3: Oral Communication and Phonetics","Introduction to communication","Verbal communication","Non-verbal communication","Oral communication","Barriers to communication","Introduction to phonetics","Speech sounds","Vowels and consonants","Phonemes","Syllables","Phonetic transcription","Word stress","Sentence stress","Intonation","Pronunciation","# Unit 4: Reading and Official Writing","Reading comprehension","Reading techniques","Identification of main ideas","Supporting details","The Secret of Work – Swami Vivekananda","Patriotism Beyond Politics and Religion","Official letter writing","Formal correspondence","Academic writing","Social communication"]],
    dsa: ["Data Structures and Algorithms (DSA)",["# Unit 1: Foundations & Searching", "Data structure: concept, classification and selection", "Common operations: traversal, insertion, deletion and searching", "Arrays, multidimensional arrays and sparse matrices", "Algorithm design and development", "Time and space complexity; best, average and worst cases", "Asymptotic analysis and algorithm selection", "Linear search and its complexity", "Binary search and its complexity", "# Unit 2: Stacks & Queues", "Stack concept, operations and array implementation", "Stack operation algorithms and complexity", "Applications, expression conversion and evaluation", "Queue concept, operations and array implementation", "Queue complexity and empty/full conditions", "Simple, circular and priority queues", "Priority queue operations and representation", "Priority queue use cases and implementation strategies", "# Unit 3: Linked Lists & Trees", "Singly linked lists and memory representation", "Traversal, searching, insertion and deletion; complexity", "Linked representation of stacks and queues", "Header linked lists", "Doubly linked lists", "Circular linked lists", "Tree terminology and binary tree representations", "Inorder, preorder and postorder traversals", "Binary search tree operations and complexity", "AVL trees and balancing; applications", "M-way search trees", "B-trees: operations and analysis", "B+ trees: operations and analysis", "# Unit 4: Sorting, Hashing & Graphs", "Sorting objectives, properties and complexity comparisons", "Selection sort and insertion sort", "Bubble sort", "Quick sort", "Merge sort", "Heap sort", "Hashing", "Graph terminology and matrix/list representations", "Graph search and traversal; complexity", "Spanning tree and minimum spanning tree", "Kruskal’s algorithm", "Prim’s algorithm"]],
    maths2: ["Maths II: Probability and Statistics", U("Probability, Bayes rule, discrete distributions|Continuous and bivariate distributions|Moments, correlation, regression, curve fitting|Tests of significance, chi-square")]
  },
  branches: (() => {
    const SET_DS = ["maths1","chem","beee","wt","uhv"];            // Data Science, AI/ML
    const SET_CS = ["maths1","physics","pps","iot","english"];     // CSE Core, CST, IT
    return {
      "B.Tech CSE (Data Science)": {1: SET_DS, 2: ["maths2"], 3: ["dsa"]},
      "B.Tech CSE (AI/ML)":        {1: SET_DS, 2: ["maths2"], 3: ["dsa"]},
      "B.Tech CSE (Core)":         {1: SET_CS, 2: ["maths2"], 3: ["dsa"]},
      "B.Tech CST":                {1: SET_CS, 2: ["maths2"]},
      "B.Tech IT":                 {1: SET_CS, 2: ["maths2"]}
    };
  })()
};



// Stable IDs from the existing DSA revision checklist.
window.SYLLABUS.dsaTopicIds = {
  "Data structure: concept, classification and selection": "s1-1-1",
  "Common operations: traversal, insertion, deletion and searching": "s1-1-2",
  "Arrays, multidimensional arrays and sparse matrices": "s1-1-3",
  "Algorithm design and development": "s1-2-1",
  "Time and space complexity; best, average and worst cases": "s1-2-2",
  "Asymptotic analysis and algorithm selection": "s1-2-3",
  "Linear search and its complexity": "s1-3-1",
  "Binary search and its complexity": "s1-3-2",
  "Stack concept, operations and array implementation": "s2-1-1",
  "Stack operation algorithms and complexity": "s2-1-2",
  "Applications, expression conversion and evaluation": "s2-1-3",
  "Queue concept, operations and array implementation": "s2-2-1",
  "Queue complexity and empty/full conditions": "s2-2-2",
  "Simple, circular and priority queues": "s2-2-3",
  "Priority queue operations and representation": "s2-3-1",
  "Priority queue use cases and implementation strategies": "s2-3-2",
  "Singly linked lists and memory representation": "s3-1-1",
  "Traversal, searching, insertion and deletion; complexity": "s3-1-2",
  "Linked representation of stacks and queues": "s3-1-3",
  "Header linked lists": "s3-1-4",
  "Doubly linked lists": "s3-1-5",
  "Circular linked lists": "s3-1-6",
  "Tree terminology and binary tree representations": "s3-2-1",
  "Inorder, preorder and postorder traversals": "s3-2-2",
  "Binary search tree operations and complexity": "s3-2-3",
  "AVL trees and balancing; applications": "s3-2-4",
  "M-way search trees": "s3-3-1",
  "B-trees: operations and analysis": "s3-3-2",
  "B+ trees: operations and analysis": "s3-3-3",
  "Sorting objectives, properties and complexity comparisons": "s4-1-1",
  "Selection sort and insertion sort": "s4-1-2",
  "Bubble sort": "s4-1-3",
  "Quick sort": "s4-1-4",
  "Merge sort": "s4-1-5",
  "Heap sort": "s4-1-6",
  "Hashing": "s4-1-7",
  "Graph terminology and matrix/list representations": "s4-2-1",
  "Graph search and traversal; complexity": "s4-2-2",
  "Spanning tree and minimum spanning tree": "s4-2-3",
  "Kruskal’s algorithm": "s4-2-4",
  "Prim’s algorithm": "s4-2-5"
};


// Kumaun B.Sc. Sem I — NEP 2025-onward; MBPG admission 2026–27.
// Paper titles and dates transcribed from the 21 Nov 2026 supplied exam notice.
(function(s){
 const papers = {
  "ku_math_dsc": {
    "title": "Fundamental Mathematics-I",
    "role": "DSC",
    "discipline": "Mathematics",
    "date": "2027-01-05",
    "source": "/notes/assets/kumaun/fundamental-mathematics-i.pdf",
    "status": "learner-supplied revision",
    "topics": [
      "# Unit 1: Theory of Equations",
      "Polynomials, roots and multiplicity",
      "Vieta's relations: quadratic and cubic",
      "Symmetric expressions and quartic roots",
      "Transforming equations",
      "Descartes' rule of signs",
      "Reducing a cubic to depressed form",
      "Cardano's solution of a cubic",
      "Biquadratic and general quartic equations",
      "# Unit 2: Matrices",
      "Matrices and matrix types",
      "Matrix arithmetic and multiplication",
      "Transpose, trace and special identities",
      "Determinants and cofactors",
      "Elementary operations and determinant rules",
      "Row echelon and reduced echelon form",
      "Rank and normal form",
      "Adjugate and inverse",
      "Gauss-Jordan inverse",
      "Linear systems and consistency",
      "Matrix methods and Cramer's rule",
      "Characteristic equation and eigenvalues",
      "Eigenvectors and eigenspaces",
      "Cayley-Hamilton theorem and applications",
      "# Unit 3: Trigonometry",
      "Complex numbers and their geometry",
      "Polar form and arguments",
      "De Moivre's theorem and roots",
      "Complex exponential and Euler's formula",
      "Complex circular functions",
      "Hyperbolic functions",
      "Complex logarithms and branches",
      "Inverse circular and hyperbolic functions",
      "Gregory's series",
      "Summing trigonometric series",
      "# Unit 4: Elements of Number Theory",
      "Number systems and their relationships",
      "Divisibility and its basic properties",
      "The division algorithm",
      "Greatest common divisor and LCM",
      "Euclidean algorithm for GCD",
      "Bézout identity and extended Euclid",
      "Prime and composite numbers",
      "Euclid's lemma and infinitely many primes",
      "Fundamental Theorem of Arithmetic",
      "Applications of unique factorization"
    ],
    "note": "Updated book uses Elements of Number Theory in Unit IV. The published common outline differs; confirm the revised unit with your college."
  },
  "ku_physics_dsc": {
    "title": "Mechanics & Theory of Oscillations",
    "role": "DSC",
    "discipline": "Physics",
    "date": "2026-12-15",
    "source": "https://assets.sdsuv.ac.in/uploads/9eedd76a-cc09-4d8f-a14a-36a0be38f645-Physics.pdf",
    "status": "outline",
    "topics": [
      "# Unit 1: Vector algebra",
      "Dot and cross products",
      "Triple products",
      "Vector differentiation and integrals",
      "Gradient, divergence, curl",
      "Gauss, Green and Stokes theorems",
      "# Unit 2: Gravitation",
      "Fields, potentials and energy",
      "Fields of rings, disks and spheres",
      "Gravitational self-energy and masses",
      "Inverse square law and Kepler laws",
      "# Unit 3: Motion and conservation",
      "Reference frames",
      "Work-energy and conservative forces",
      "Centre of mass",
      "Translation and rotation",
      "Torque, momentum and conservation laws",
      "# Unit 4: Rigid bodies and properties of matter",
      "Moments of inertia and axis theorems",
      "Rotational kinetic energy",
      "Elasticity, moduli and bending",
      "Viscosity and fluid continuity",
      "Bernoulli, Poiseuille and Stokes laws",
      "Surface tension",
      "# Unit 5: Oscillations",
      "Simple harmonic motion and energy",
      "Lissajous figures",
      "Damped oscillations, relaxation and quality factor",
      "Simple and compound pendulums",
      "Driven oscillations and resonance"
    ]
  },
  "ku_cs_dsc": {
    "title": "Computer Fundamentals & Problem Solving Using C++",
    "role": "DSC",
    "discipline": "Computer Science",
    "date": "2026-12-19",
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Computer%20Science/bsc_msc_cs%20_updated%20final1.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Computer systems",
      "History and generations",
      "Types and architecture",
      "Input and output devices",
      "# Unit 2: Memory",
      "Registers, cache and memory hierarchy",
      "RAM, ROM and firmware",
      "Secondary storage",
      "# Unit 3: Software and networking",
      "System and application software",
      "Operating system categories and functions",
      "Languages and translators",
      "Network types, flows and topology",
      "# Unit 4: C++ fundamentals",
      "Types, variables and constants",
      "Operators and precedence",
      "Selection and loops",
      "Functions and reference arguments",
      "Arrays",
      "# Unit 5: Object-oriented programming",
      "Classes and instances",
      "Members and visibility",
      "Constructors, destructors and exceptions",
      "# Unit 6: Overloading and memory",
      "Function and operator overloading",
      "Pointer-based dynamic objects",
      "New and delete",
      "Object pointers",
      "# Unit 7: Inheritance and STL",
      "Inheritance and virtual functions",
      "Templates and containers",
      "Iterators and sorting",
      "File handling"
    ]
  },
  "ku_chem_dsc": {
    "title": "Fundamentals of Chemistry-I",
    "role": "DSC",
    "discipline": "Chemistry",
    "date": "2026-12-19",
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Chemistry/Chemistry_NEP_2020_syllabus_including_DSC__DSE_and_GE_Final_3_May_2025.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Atoms and periodicity",
      "Orbitals and quantum numbers",
      "Electron configurations and filling rules",
      "Effective nuclear charge",
      "Periodic trends",
      "# Unit 2: Chemical bonding",
      "VSEPR and molecular shape",
      "Valence bond model and hybridisation",
      "# Unit 3: Organic chemistry",
      "Reagents and electronic effects",
      "Reaction classes and intermediates",
      "Optical, geometric and configurational isomerism",
      "R/S, D/L and E/Z notation",
      "# Unit 4: States of matter",
      "Crystal lattices, Miller indices and diffraction",
      "Gas theory and real gas equations",
      "Liquid viscosity and surface tension",
      "Colloid properties and stability"
    ]
  },
  "ku_zoo_dsc": {
    "title": "Non Chordata",
    "role": "DSC",
    "discipline": "Zoology",
    "date": "2026-12-15",
    "source": "https://assets.sdsuv.ac.in/uploads/cb185681-1690-495c-b791-ead5a36d4e6e-Zoology.pdf",
    "status": "outline",
    "topics": [
      "# Unit 1: Protozoans and sponges",
      "Non-chordate features and classification",
      "Paramecium: movement, feeding, regulation and reproduction",
      "Sycon structure and development",
      "Sponge canal systems",
      "# Unit 2: Coelenterates, helminths and annelids",
      "Aurelia and polymorphism",
      "Corals and reef formation",
      "Fasciola life cycle and adaptations",
      "Nereis anatomy and reproduction",
      "Metamerism and trochophore larvae",
      "# Unit 3: Arthropods, molluscs and echinoderms",
      "Palaemon and Peripatus",
      "Pila and torsion",
      "Asterias water vascular system, feeding and reproduction",
      "Microscopy"
    ]
  },
  "ku_bot_dsc": {
    "title": "Plant Diversity-I (Microbes, Fungi & Algae)",
    "role": "DSC",
    "discipline": "Botany",
    "date": "2027-01-05",
    "source": "https://assets.sdsuv.ac.in/uploads/05c4f272-461a-45ad-b041-03e610982c9b-Botany_old-compressed.pdf",
    "status": "partial outline",
    "topics": [
      "# Verified course themes (unit order not confirmed)",
      "Microbes and their diversity",
      "Fungi and lichens",
      "Algal diversity"
    ]
  },
  "ku_geo_dsc": {
    "title": "Physical Geography",
    "role": "DSC",
    "discipline": "Geography",
    "date": "2026-12-31",
    "source": "https://kunainital.ac.in/faculties/faculty-of-arts/geography-department",
    "status": "provisional outline",
    "topics": [
      "# Unit 1: Earth and physical geography",
      "Nature and scope of physical geography",
      "Origin and interior of Earth; geological time",
      "Rocks and their classification",
      "# Unit 2: Landforms and oceans",
      "Plate tectonics",
      "Fluvial, arid, glacial, marine and karst landforms",
      "Ocean relief and sediments",
      "Ocean temperature, salinity, currents, tides and reefs",
      "# Unit 3: Atmosphere",
      "Atmospheric structure and composition",
      "Insolation, temperature and pressure belts",
      "Winds, humidity, clouds and precipitation",
      "Cyclones"
    ]
  },
  "ku_econ_dsc": {
    "title": "Basics of Microeconomics with Mathematical Techniques",
    "role": "DSC",
    "discipline": "Economics",
    "date": "2026-12-17",
    "source": "https://sdkmrudrapur.org/assets/Syllabus/Bachelor-of-Arts-%28B.A.%29/New-NEP/ECONOMICS-EFFECTIVE-FROM-2025-26-ug-3-year.pdf",
    "status": "outline",
    "topics": [
      "# Unit 1: Introduction",
      "Scope and methods of economics",
      "Opportunity cost and production possibilities",
      "Equilibrium and economic analysis",
      "Mathematical economics",
      "# Unit 2: Demand and consumption",
      "Utility and preferences",
      "Indifference curves and consumer equilibrium",
      "Elasticity and consumer surplus",
      "Demand and supply equations",
      "# Unit 3: Production",
      "Production functions and isoquants",
      "Returns to scale and variable inputs",
      "Costs, revenues and calculus",
      "# Unit 4: Markets",
      "Competitive markets, monopoly and monopolistic competition",
      "Factor incomes and welfare economics",
      "Profit optimisation and market equilibrium"
    ]
  },
  "ku_physics_ge": {
    "title": "Basic Physics-I",
    "role": "GE",
    "discipline": "Physics",
    "date": "2027-01-07",
    "source": "https://assets.sdsuv.ac.in/uploads/9eedd76a-cc09-4d8f-a14a-36a0be38f645-Physics.pdf",
    "status": "outline",
    "topics": [
      "# Unit 1: Mechanics",
      "Centre of mass and momentum",
      "Collisions and impulses",
      "Rigid body rotation and torque",
      "# Unit 2: Gravitation",
      "Field, potential and gravitational constant",
      "Variation of gravity",
      "Orbits, escape speed and binding energy",
      "# Unit 3: Harmonic motion",
      "SHM equations and circular projection",
      "Energy and angular oscillations",
      "# Unit 4: Matter",
      "Stress and strain",
      "Elastic moduli and energy",
      "Surface tension and viscosity"
    ]
  },
  "ku_chem_ge": {
    "title": "Basics of Chemistry-I",
    "role": "GE",
    "discipline": "Chemistry",
    "date": "2027-01-07",
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Chemistry/Chemistry_NEP_2020_syllabus_including_DSC__DSE_and_GE_Final_3_May_2025.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Chemical fundamentals",
      "Mole concept and concentration",
      "Basic laboratory measurement",
      "# Unit 2: Periodic properties",
      "Periodic classification and trends",
      "# Unit 3: Organic chemistry",
      "Carbon bonding, representations and functional groups",
      "Homologous series",
      "# Unit 4: Environment",
      "Environmental pollution",
      "Environmental protection laws"
    ]
  },
  "ku_cs_ge": {
    "title": "Fundamentals of Computer",
    "role": "GE",
    "discipline": "Computer Science",
    "date": "2027-01-07",
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Computer%20Science/bsc_msc_cs%20_updated%20final1.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Computer basics",
      "Hardware and software",
      "# Unit 2: Problem solving",
      "Pseudocode and operating systems",
      "# Unit 3: Networks",
      "Computer networks and internet",
      "# Unit 4: Technologies",
      "IoT, blockchain and cloud computing",
      "# Unit 5: Emerging computing",
      "AR and VR, grid and green computing",
      "Big data, quantum computing and brain-computer interfaces"
    ]
  },
  "ku_bot_ge": {
    "title": "Plant Cell Biology",
    "role": "GE",
    "discipline": "Botany",
    "date": "2027-01-07",
    "source": "https://assets.sdsuv.ac.in/uploads/05c4f272-461a-45ad-b041-03e610982c9b-Botany_old-compressed.pdf",
    "status": "outline",
    "topics": [
      "# Unit 1: Cell fundamentals",
      "Microscope and cell theory",
      "Cell composition and cell wall",
      "# Unit 2: Cellular structure",
      "Cell membranes and cytoskeleton",
      "# Unit 3: Cell organelles",
      "Nucleus, ER, Golgi and ribosomes",
      "Lysosomes and glyoxysomes",
      "Chloroplasts and mitochondria",
      "# Unit 4: Practical work",
      "Demonstration of cells and organelles"
    ]
  },
  "ku_zoo_ge": {
    "title": "Elementary Biostatistics",
    "role": "GE",
    "discipline": "Zoology",
    "date": "2027-01-07",
    "source": "https://assets.sdsuv.ac.in/uploads/cb185681-1690-495c-b791-ead5a36d4e6e-Zoology.pdf",
    "status": "outline",
    "topics": [
      "# Unit 1: Data",
      "Sampling and presentation of data",
      "Charts and graphs",
      "# Unit 2: Descriptive statistics",
      "Mean, median and mode",
      "Dispersion, variance, coefficient of variation",
      "Standard deviation and standard error",
      "# Unit 3: Inference",
      "Probability and hypothesis testing",
      "Statistical tests and degrees of freedom"
    ]
  },
  "ku_geo_ge": {
    "title": "Geomorphology",
    "role": "GE",
    "discipline": "Geography",
    "date": "2027-01-09",
    "source": "https://kunainital.ac.in/faculties/faculty-of-arts/geography-department",
    "status": "reference outline",
    "topics": [
      "# Unit 1: Geomorphology and approaches",
      "Scope and evolution of geomorphology",
      "Uniformitarianism",
      "Cycles of erosion: Davis, Penck and King",
      "# Unit 2: Earth processes",
      "Crustal deformation",
      "Continental drift",
      "Sea-floor spreading and mantle convection",
      "# Unit 3: Slope and landforms",
      "Mass movement",
      "Fluvial processes and landforms",
      "Aeolian processes and landforms",
      "# Unit 4: Cold-environment landforms",
      "Glacial processes and landforms",
      "Periglacial landforms"
    ]
  },
  "ku_econ_ge": {
    "title": "Fundamentals of Economics",
    "role": "GE",
    "discipline": "Economics",
    "date": "2027-01-07",
    "source": "https://sdkmrudrapur.org/assets/Syllabus/Bachelor-of-Arts-%28B.A.%29/New-NEP/ECONOMICS-EFFECTIVE-FROM-2025-26-ug-3-year.pdf",
    "status": "partial outline",
    "topics": [
      "# Course themes (unit order not confirmed)",
      "Microeconomics and macroeconomics",
      "Money and banking",
      "Public finance and taxation"
    ]
  },
  "ku_aec_english": {
    "title": "English Language through Literature",
    "role": "AEC",
    "discipline": "English",
    "date": null,
    "source": "https://mbgpgcollege.sgp1.digitaloceanspaces.com/files/shares/admission-2026-27/info/Information%20for%20Admission.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Reading and literature",
      "Reading prose and poetry",
      "Theme, tone and literary devices",
      "Reading comprehension",
      "# Study theme 2: Language and communication",
      "Vocabulary in context",
      "Grammar and sentence structure",
      "Paragraph writing and discussion"
    ]
  },
  "ku_aec_hindi": {
    "title": "हिन्दी भाषा: व्याकरण (खंड-अ)",
    "role": "AEC",
    "discipline": "Hindi",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Hindi/Ability%20Enhancement%20Course%20HINDI.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: वर्ण विचार",
      "स्वर एवं व्यंजन",
      "उच्चारण और वर्ण वर्गीकरण",
      "# Unit 2: वर्तनी",
      "वर्तनी का मानकीकरण",
      "वर्तनी की त्रुटियों का सुधार",
      "# Unit 3: विराम चिह्न",
      "विराम चिह्नों के प्रकार",
      "विराम चिह्नों का प्रयोग",
      "# Unit 4: पारिभाषिक शब्दावली",
      "तात्पर्य और परिभाषा",
      "पारिभाषिक शब्दों का प्रयोग"
    ]
  },
  "ku_aec_sanskrit": {
    "title": "संस्कृत भाषा एवं साहित्य",
    "role": "AEC",
    "discipline": "Sanskrit",
    "date": null,
    "source": "https://mbgpgcollege.sgp1.digitaloceanspaces.com/files/shares/admission-2026-27/info/Information%20for%20Admission.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: संस्कृत भाषा",
      "वर्ण एवं उच्चारण",
      "शब्द रूप और धातु रूप",
      "# Study theme 2: संस्कृत साहित्य",
      "सरल संस्कृत वाचन",
      "साहित्य का परिचय",
      "सरल अनुवाद"
    ]
  },
  "ku_sec_1": {
    "title": "Mushroom Cultivation I",
    "role": "SEC",
    "discipline": "Botany",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Botany/SEC%20Botany.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Mushrooms and their significance",
      "Types of mushrooms in academic classification",
      "Economic and nutritional significance",
      "Role of fungi in ecosystems",
      "# Unit 2: Cultivation concepts",
      "Cultivation terminology and lifecycle",
      "Hygiene and supervised laboratory observation",
      "Environmental requirements in theory"
    ]
  },
  "ku_sec_2": {
    "title": "Introduction to Chemistry Laboratory",
    "role": "SEC",
    "discipline": "Chemistry",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Chemistry/Chemistry_Skill_Enhancement_Courses__SEC__NEP_2020_Final.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Laboratory safety",
      "Hazard symbols and laboratory rules",
      "Ventilation and housekeeping",
      "Chemical storage principles",
      "# Unit 2: Laboratory apparatus",
      "Glassware and volumetric apparatus",
      "Measurement instruments and pH concepts",
      "Recording laboratory observations"
    ]
  },
  "ku_sec_3": {
    "title": "Personal financial planning",
    "role": "SEC",
    "discipline": "Commerce",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Commerce/Combined%20Draft%20of%20B.COM.-M.COM%202025%20%28NEP%29.pdf#page=85",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Financial awareness",
      "Financial goals and budgeting",
      "Savings and time value of money",
      "Concepts of risk and return",
      "# Study theme 2: Personal finance concepts",
      "Insurance and social security concepts",
      "Tax literacy",
      "Long-term financial planning"
    ]
  },
  "ku_sec_4": {
    "title": "Regional Economics and Urbanization in Uttarakhand",
    "role": "SEC",
    "discipline": "Economics",
    "date": null,
    "source": "https://assets.sdsuv.ac.in/uploads/4914f9cb-39e5-4520-b6f3-3099d6e4e815-Economics-Syllabus-SKill.PDF",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Regional economics",
      "Regional economic development and disparities",
      "Uttarakhand economic structure",
      "Local resources and employment",
      "# Study theme 2: Urbanization",
      "Urbanization and migration",
      "Urban infrastructure and services",
      "Urban planning and sustainable development"
    ]
  },
  "ku_sec_5": {
    "title": "Computer in Education",
    "role": "SEC",
    "discipline": "Education",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Education/SEC%20NEP%20SYLLABUS%20%20EDUCATION.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Computer fundamentals",
      "Computer components",
      "Hardware and software",
      "Data and information",
      "# Unit 2: Productivity tools",
      "Document editing and formatting",
      "Tables in word processors",
      "Spreadsheet sorting and filtering",
      "Graphs, histograms and pie charts"
    ]
  },
  "ku_sec_6": {
    "title": "Public Speaking and Leadership Skills",
    "role": "SEC",
    "discipline": "English",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/English/Fin.%20ENGLISH%20NEP%20SEC%202025.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Oral communication",
      "Speech preparation and organization",
      "Audience awareness and rhetoric",
      "Ethical public speaking",
      "# Unit 2: Presentation and leadership",
      "Speech delivery and rehearsal",
      "Academic and social leadership",
      "Presentation practice"
    ]
  },
  "ku_sec_7": {
    "title": "Basic Concept of Disaster Management",
    "role": "SEC",
    "discipline": "Geography",
    "date": null,
    "source": "https://kunainital.ac.in/faculties/faculty-of-arts/geography-department",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Disaster fundamentals",
      "Hazard, risk and vulnerability",
      "Natural hazards in the Himalayan region",
      "# Study theme 2: Disaster management",
      "Preparedness and mitigation",
      "Community response and recovery",
      "Role of institutions"
    ]
  },
  "ku_sec_8": {
    "title": "Art Appreciation: Art and Architecture in Ancient and Early Medieval India",
    "role": "SEC",
    "discipline": "History",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/Syllabus_2025/History/SEC/SEC%204%20%20FINAL%20HISTORY%2007.05.2025.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Early art and architecture",
      "Indus and Mauryan architecture",
      "Rock-cut architecture and stupas",
      "# Study theme 2: Classical traditions",
      "Prehistoric and cave art",
      "Buddhist and Brahmanical traditions",
      "Nagara, Dravida and Vesara temple styles"
    ]
  },
  "ku_sec_9": {
    "title": "House Keeping",
    "role": "SEC",
    "discipline": "Home Science",
    "date": null,
    "source": "https://mbgpgcollege.sgp1.digitaloceanspaces.com/files/shares/admission-2026-27/info/Information%20for%20Admission.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Household organization",
      "Hygiene and sanitation",
      "Cleaning and maintenance concepts",
      "Fabric and furnishing care",
      "# Study theme 2: Resource management",
      "Household storage and organization",
      "Waste segregation and sustainability"
    ]
  },
  "ku_sec_10": {
    "title": "Basic Knowledge of Hindustani Music Vocal-01",
    "role": "SEC",
    "discipline": "Music",
    "date": null,
    "source": "https://mbgpgcollege.sgp1.digitaloceanspaces.com/files/shares/admission-2026-27/info/Information%20for%20Admission.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Hindustani music fundamentals",
      "Swara and saptak",
      "Laya and tala",
      "Raga concepts",
      "# Study theme 2: Vocal theory",
      "Basic notation",
      "Musical terminology",
      "Listening and vocal study"
    ]
  },
  "ku_sec_11": {
    "title": "Basic Instrumentation Skills-I",
    "role": "SEC",
    "discipline": "Physics",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Physics/14-05-2025%20NEP%20Draft_Physics.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Measurement basics",
      "Precision, accuracy and least count",
      "Measurement errors",
      "Types of measuring instruments",
      "# Unit 2: Instrumentation concepts",
      "Electrical measurement terminology",
      "Wires, cables and connectors in theory",
      "Laboratory safety and supervised observation"
    ]
  },
  "ku_sec_12": {
    "title": "Introduction to Politics and Political Processes",
    "role": "SEC",
    "discipline": "Political Science",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Political%20Science/NEP%20Syllabus_POL_SC_2025.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Politics and institutions",
      "Meaning and scope of politics",
      "Power, authority and legitimacy",
      "Political institutions",
      "# Study theme 2: Political processes",
      "Political participation",
      "Elections and representation",
      "Citizenship and civic roles"
    ]
  },
  "ku_sec_13": {
    "title": "Personal Growth and Life Skills",
    "role": "SEC",
    "discipline": "Psychology",
    "date": null,
    "source": "https://sdsuv.ac.in/Upload/syllabus_2025/Psychology/NEP_PSYCHOLOGY%20ppt_SEC%20SYLLABUS%20%281%29.pdf",
    "status": "draft outline",
    "topics": [
      "# Unit 1: Personality and development",
      "Personality and its determinants",
      "Personal development challenges",
      "# Unit 2: Self-awareness",
      "Reflection and self-awareness",
      "Johari window and SWOT concepts",
      "# Unit 3: Emotional and cognitive skills",
      "Emotion and cognition",
      "Healthy coping and problem solving",
      "# Unit 4: Interpersonal skills",
      "Verbal and nonverbal communication",
      "Active listening"
    ]
  },
  "ku_sec_14": {
    "title": "Techniques of Social Research-I",
    "role": "SEC",
    "discipline": "Sociology",
    "date": null,
    "source": "https://kunainital1973.s3.ap-south-1.amazonaws.com/uploads/syllabus/SEC%20COURSE%202025-1753529987.pdf",
    "status": "outline",
    "topics": [
      "# Unit 1: Social research fundamentals",
      "Research questions and variables",
      "Data classification",
      "Ethics in research",
      "# Unit 2: Research techniques",
      "Observation and questionnaires",
      "Interviews and case studies",
      "Digital research tools",
      "Strengths and limitations of methods"
    ]
  },
  "ku_sec_15": {
    "title": "Vermiculture – Theory",
    "role": "SEC",
    "discipline": "Zoology",
    "date": null,
    "source": "https://mbgpgcollege.sgp1.digitaloceanspaces.com/files/shares/admission-2026-27/info/Information%20for%20Admission.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Earthworm biology",
      "Earthworm diversity and ecology",
      "Role in soil ecosystems",
      "# Study theme 2: Vermiculture theory",
      "Vermicompost and soil fertility",
      "Organic waste recycling",
      "Environmental conditions and sustainability"
    ]
  },
  "ku_vac": {
    "title": "Environment Studies and Value Education",
    "role": "VAC",
    "discipline": "Botany",
    "date": null,
    "source": "https://mbgpgcollege.sgp1.digitaloceanspaces.com/files/shares/admission-2026-27/info/Information%20for%20Admission.pdf",
    "status": "study checklist",
    "topics": [
      "# Study theme 1: Environmental studies",
      "Ecosystems and food chains",
      "Biodiversity and conservation",
      "Natural resources and pollution",
      "# Study theme 2: Value education",
      "Sustainable development",
      "Environmental responsibility",
      "Civic values and ethical decision-making"
    ]
  }
};
 for(const [id,p] of Object.entries(papers))s.subjects[id]=[p.title,p.topics];
 s.universities={...(s.universities||{}),kumaun:{branches:{"B.Sc":{1:Object.keys(papers)}},papers,admission:"https://mbgpgcollege.sgp1.digitaloceanspaces.com/files/shares/admission-2026-27/info/Information%20for%20Admission.pdf",exams:Object.entries(papers).filter(([,p])=>p.date).map(([id,p])=>({id:id.replaceAll("_",""),uni:"kumaun",course:"B.Sc",sem:1,date:p.date,subject:p.discipline+" — "+p.title,time:"9:00 AM – 12:00 PM",code:p.role,sub:id}))}};
})(window.SYLLABUS);
