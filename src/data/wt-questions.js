// References encode paper (1–3 model, 4 Dec 2025, 5 May 2026), question (letter for Q1), PDF page.
const wtQuestions = [
  {
    "unit": "1",
    "topic": "Manufacturing processes",
    "refs": [
      "1a1"
    ],
    "key": "class",
    "q": "Classify manufacturing processes."
  },
  {
    "unit": "1",
    "topic": "Manufacturing processes",
    "refs": [
      "3a42"
    ],
    "key": "class",
    "q": "Define and classify manufacturing processes."
  },
  {
    "unit": "1",
    "topic": "Manufacturing processes",
    "refs": [
      "5a87"
    ],
    "key": "-",
    "q": "Define manufacturing."
  },
  {
    "unit": "1",
    "topic": "Manufacturing processes",
    "refs": [
      "5b87"
    ],
    "key": "-",
    "q": "What is additive manufacturing?"
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "1b1"
    ],
    "key": "-",
    "q": "Explain the duties of a first aider."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "3b42"
    ],
    "key": "-",
    "q": "Explain the types of industrial accidents."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "3c42"
    ],
    "key": "-",
    "q": "Discuss methods of ensuring industrial safety."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "4a66"
    ],
    "key": "-",
    "q": "Define first aid."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "134"
    ],
    "key": "accidents",
    "q": "Define an accident. Explain its causes and effects."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "2220"
    ],
    "key": "safety",
    "q": "Discuss the importance of industrial safety in manufacturing, types of accidents, causes and safety methods."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "3346"
    ],
    "key": "accidents",
    "q": "Discuss the causes and common sources of industrial accidents. Explain safety methods and first aid measures."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "4268",
      "5289"
    ],
    "key": "accidents",
    "q": "Define an accident, list its types and explain the causes and common sources of industrial accidents."
  },
  {
    "unit": "1",
    "topic": "Safety & first aid",
    "refs": [
      "5388"
    ],
    "key": "safety",
    "q": "Discuss the importance of industrial safety in manufacturing and explain different industrial safety methods."
  },
  {
    "unit": "1",
    "topic": "Plant layout",
    "refs": [
      "2a16"
    ],
    "key": "-",
    "q": "Explain the objectives of plant layout in manufacturing."
  },
  {
    "unit": "1",
    "topic": "Plant layout",
    "refs": [
      "122"
    ],
    "key": "-",
    "q": "Define plant layout. Discuss its objectives, advantages and the factors affecting it."
  },
  {
    "unit": "1",
    "topic": "Plant layout",
    "refs": [
      "2325",
      "3245"
    ],
    "key": "layout",
    "q": "Explain the types of plant layout and their advantages."
  },
  {
    "unit": "1",
    "topic": "Plant layout",
    "refs": [
      "4371"
    ],
    "key": "layout",
    "q": "Define plant layout. Explain its types and discuss their advantages."
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "1c1"
    ],
    "key": "-",
    "q": "Define heat treatment. Why is it needed?"
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "2b16",
      "5c87"
    ],
    "key": "forming",
    "q": "Explain the basic principles of hot and cold working."
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "3f44"
    ],
    "key": "-",
    "q": "Describe the basic principle of hot working."
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "4b66"
    ],
    "key": "-",
    "q": "Classify metals."
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "5d87"
    ],
    "key": "-",
    "q": "Define hot extrusion."
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "159"
    ],
    "key": "forming",
    "q": "Compare hot working and cold working."
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "3552"
    ],
    "key": "forming",
    "q": "Describe hot and cold working in detail and compare them."
  },
  {
    "unit": "2",
    "topic": "Metals & forming",
    "refs": [
      "4472"
    ],
    "key": "forming",
    "q": "Discuss the principles of hot and cold working. Explain hot rolling in detail."
  },
  {
    "unit": "2",
    "topic": "Sheet metal",
    "refs": [
      "3e44"
    ],
    "key": "-",
    "q": "Explain the advantages of sheet metal operations."
  },
  {
    "unit": "2",
    "topic": "Sheet metal",
    "refs": [
      "4c66"
    ],
    "key": "-",
    "q": "Explain punching and blanking."
  },
  {
    "unit": "2",
    "topic": "Sheet metal",
    "refs": [
      "2426"
    ],
    "key": "sheet",
    "q": "Describe measuring, layout marking, shearing, punching, blanking, piercing, forming, bending and joining in sheet metal work."
  },
  {
    "unit": "2",
    "topic": "Sheet metal",
    "refs": [
      "5490"
    ],
    "key": "sheet",
    "q": "Describe shearing, punching, blanking, piercing and bending in sheet metal work."
  },
  {
    "unit": "2",
    "topic": "Timber, carpentry & fitting",
    "refs": [
      "2c21"
    ],
    "key": "-",
    "q": "What are the advantages of timber in carpentry?"
  },
  {
    "unit": "2",
    "topic": "Timber, carpentry & fitting",
    "refs": [
      "2528"
    ],
    "key": "fitting",
    "q": "Discuss the advantages of timber and the classification of metals. Explain fitting tools and operations in detail."
  },
  {
    "unit": "2",
    "topic": "Timber, carpentry & fitting",
    "refs": [
      "3451"
    ],
    "key": "fitting",
    "q": "Explain carpentry tools and their uses. Discuss the classification of metals and fitting tools."
  },
  {
    "unit": "2",
    "topic": "Timber, carpentry & fitting",
    "refs": [
      "4575",
      "5593"
    ],
    "key": "timber",
    "q": "Discuss the types, advantages and defects of timber in detail."
  },
  {
    "unit": "2",
    "topic": "Measurement",
    "refs": [
      "147"
    ],
    "key": "-",
    "q": "Explain the parts and working of a vernier caliper with neat sketches. How is its least count determined?"
  },
  {
    "unit": "3",
    "topic": "Patterns & moulding sand",
    "refs": [
      "2d21",
      "5e87"
    ],
    "key": "allowances",
    "q": "Explain the types of pattern allowances."
  },
  {
    "unit": "3",
    "topic": "Patterns & moulding sand",
    "refs": [
      "2e21"
    ],
    "key": "-",
    "q": "Describe the properties of moulding sand."
  },
  {
    "unit": "3",
    "topic": "Patterns & moulding sand",
    "refs": [
      "4e69"
    ],
    "key": "-",
    "q": "Define a pattern."
  },
  {
    "unit": "3",
    "topic": "Patterns & moulding sand",
    "refs": [
      "1610"
    ],
    "key": "-",
    "q": "List the materials used for pattern making and discuss their merits and demerits."
  },
  {
    "unit": "3",
    "topic": "Patterns & moulding sand",
    "refs": [
      "5796"
    ],
    "key": "-",
    "q": "Define a pattern. Discuss pattern types with neat sketches. Explain five casting defects and suggest remedies."
  },
  {
    "unit": "3",
    "topic": "Casting & gating",
    "refs": [
      "3d44"
    ],
    "key": "-",
    "q": "List the special casting processes."
  },
  {
    "unit": "3",
    "topic": "Casting & gating",
    "refs": [
      "4d69"
    ],
    "key": "-",
    "q": "What is casting?"
  },
  {
    "unit": "3",
    "topic": "Casting & gating",
    "refs": [
      "2630"
    ],
    "key": "casting",
    "q": "Explain casting steps, pattern types, moulding sand properties and the gating system. Discuss common casting defects and remedies."
  },
  {
    "unit": "3",
    "topic": "Casting & gating",
    "refs": [
      "3655"
    ],
    "key": "casting",
    "q": "Explain the basic steps of casting and the types of patterns."
  },
  {
    "unit": "3",
    "topic": "Casting & gating",
    "refs": [
      "4676"
    ],
    "key": "casting",
    "q": "Explain the basic steps of casting. Discuss five casting defects and suggest remedies."
  },
  {
    "unit": "3",
    "topic": "Casting & gating",
    "refs": [
      "4778"
    ],
    "key": "-",
    "q": "Why is a gating system required in casting? Explain its elements with a neat sketch."
  },
  {
    "unit": "3",
    "topic": "Casting & gating",
    "refs": [
      "5697"
    ],
    "key": "casting",
    "q": "Explain the basic steps of casting and discuss the properties of moulding sand."
  },
  {
    "unit": "3",
    "topic": "Machine tools",
    "refs": [
      "1712"
    ],
    "key": "shaper",
    "q": "Explain the working principles of shaper and planer machines."
  },
  {
    "unit": "3",
    "topic": "Machine tools",
    "refs": [
      "2734"
    ],
    "key": "shaper",
    "q": "Describe the lathe, its operations and CNC machining. Explain the functions of shaper and planer machines."
  },
  {
    "unit": "3",
    "topic": "Machine tools",
    "refs": [
      "3759"
    ],
    "key": "-",
    "q": "Discuss the types of machine tools used in manufacturing."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "1f2"
    ],
    "key": "-",
    "q": "Explain various welding defects."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "2f20"
    ],
    "key": "-",
    "q": "Differentiate between gas welding and arc welding."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "4f69"
    ],
    "key": "-",
    "q": "Define soldering."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "5f89"
    ],
    "key": "-",
    "q": "Define resistance welding."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "1814"
    ],
    "key": "-",
    "q": "What is the source of heat in resistance welding? Why is contact pressure important?"
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "1915"
    ],
    "key": "-",
    "q": "Explain TIG welding, its operation, equipment, advantages, disadvantages and applications."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "2939"
    ],
    "key": "arc",
    "q": "Discuss metal arc, TIG and MIG welding. Explain common welding defects and remedies, and the principles of soldering and brazing."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "3858"
    ],
    "key": "defects",
    "q": "Classify welding processes with emphasis on gas welding. Describe common welding defects and remedies."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "3965"
    ],
    "key": "arc",
    "q": "Discuss metal arc, TIG and MIG welding and explain the principle of each process."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "4880",
      "58100"
    ],
    "key": "tig",
    "q": "Explain the principle of arc welding. Compare TIG (GTAW) and MIG (GMAW) welding."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "4983"
    ],
    "key": "defects",
    "q": "Classify welding processes. Explain five welding defects and suggest remedies."
  },
  {
    "unit": "4",
    "topic": "Welding & joining",
    "refs": [
      "59102"
    ],
    "key": "defects",
    "q": "Discuss the principle of oxy-acetylene gas welding. Explain five welding defects and suggest remedies."
  }
];
