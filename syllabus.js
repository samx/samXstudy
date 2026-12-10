/* =====================================================================
   SYLLABUS DATA (yahan se syllabus badlo)
   - subjects: har subject = ["Subject ka naam", U("Unit 1 topics|Unit 2 topics|...")]
     (| se units alag hote hain. Poori list chahiye to ["Naam", ["topic 1","topic 2"]] likho.)
   - branches: kis branch ke kis semester me kaun se subject dikhenge.
   Naya branch/semester add karna ho to branches me ek line jodo.
   User app me topics khud edit bhi kar sakta hai (Syllabus > Edit syllabus).
   ===================================================================== */
const U = s => s.split("|").map((t,i)=>"Unit "+(i+1)+": "+t);
window.SYLLABUS = {
  pdf: "https://mdu.ac.in/UpFiles/UpPdfFiles/2025/Oct/4_10-23-2025_18-37-55_B.Tech.%201st%20Year%20as%20per%20NEP%20(H-SCHEME)%20w.e.f.%20the%20session%202025-26.pdf",
  subjects: {
    maths1: ["Maths-I: Calculus and Linear Algebra", U("Calculus: L'Hospital, Rolle, Lagrange, Cauchy, Taylor, Maclaurin, curvature, Beta/Gamma, solids of revolution|Matrices: rank, normal/echelon form, linear equations, Cramer, Gauss, Gauss-Jordan|Vector spaces, basis, dimension, linear transformations, rank-nullity|Eigenvalues, diagonalization, inner product spaces, Gram-Schmidt")],
    maths2: ["Maths II: Probability and Statistics", U("Probability, Bayes rule, discrete distributions|Continuous and bivariate distributions|Moments, correlation, regression, curve fitting|Tests of significance, chi-square")],
    physics: ["Engineering Physics", U("Quantum mechanics: de Broglie, uncertainty principle, Schrodinger equation, particle in a box, tunnelling|Wave optics and lasers: interference, diffraction, polarization, Einstein coefficients, ruby/He-Ne/semiconductor lasers|Electromagnetism: Gauss law, dielectrics, Biot-Savart, Ampere, Faraday, Maxwell equations, displacement current")],
    pps: ["Programming for Problem Solving", U("Computer fundamentals: CPU, memory, software, number systems, codes (ASCII, BCD, Gray)|Problem solving: algorithms, flowcharts, pseudocode, compiler, debugging|C basics: tokens, operators, if/switch, loops, arrays, strings, search and sort|Functions, recursion, storage classes, structures, pointers, linked lists, files, malloc/calloc, complexity")],
    iot: ["Introduction to IoT", U("Networking and IoT fundamentals, sensors, actuators|IoT processing: edge, fog, cloud, device design|Associated technologies: cloud models, virtualization, SLA|Applications: agriculture, vehicles, healthcare, analytics")],
    english: ["English", U("Basic writing: parts of speech, agreement, sentence structure, errors|Vocabulary, idioms, tenses, voice, direct and indirect speech|Oral communication, phonetics, stress, intonation|Reading comprehension, The Secret of Work, Patriotism Beyond Politics and Religion, letter writing")],
    chem: ["Engineering Chemistry", U("Atomic and molecular structure: MOT, crystal field theory, band theory, defects|Stereochemistry and organic reactions, aspirin, paracetamol|Intermolecular forces, water hardness, corrosion|Spectroscopy: UV-Vis, IR, NMR, MRI, flame photometry")],
    beee: ["Basic Electrical and Electronics Engineering", U("Circuit fundamentals: KCL, KVL, network theorems, AC, three-phase|Transformers: EMF equation, losses, OC/SC tests, efficiency|Electronic devices: diode, LED, BJT, MOSFET|Digital electronics: number systems, Boolean algebra, logic gates")],
    wt: ["Workshop Technology", U("Manufacturing processes and industrial safety|Forming, carpentry, fitting, sheet metal|Casting, lathe, shaper, planer, CNC|Welding, soldering, brazing")],
    uhv: ["Universal Human Values", U("Introduction to value education, self-exploration, happiness and prosperity|Harmony in the human being, Self and Body|Harmony in family and society, relationships, justice|Harmony in nature and existence, professional ethics")]
  },
  branches: (() => {
    const SET_DS = ["maths1","chem","beee","wt","uhv"];            // Data Science, AI/ML
    const SET_CS = ["maths1","physics","pps","iot","english"];     // CSE Core, CST, IT
    return {
      "B.Tech CSE (Data Science)": {1: SET_DS, 2: ["maths2"]},
      "B.Tech CSE (AI/ML)":        {1: SET_DS, 2: ["maths2"]},
      "B.Tech CSE (Core)":         {1: SET_CS, 2: ["maths2"]},
      "B.Tech CST":                {1: SET_CS, 2: ["maths2"]},
      "B.Tech IT":                 {1: SET_CS, 2: ["maths2"]}
    };
  })()
};
