window.SAMX_CONTENT = [
  {
    "id": "maths1",
    "title": "Mathematics-I: Calculus and Linear Algebra",
    "code": "25BSC-MATH-103H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Calculus",
        "chapters": [
          {
            "title": "Indeterminate forms and L'Hospital's rule",
            "summary": "An indeterminate form is a limit whose apparent form alone does not determine its value, such as 0/0 or ∞/∞.",
            "summaryHi": "Socho numerator aur denominator dono zero ho rahe hain: answer zero, one ya infinity kuch bhi ho sakta hai. Pehle substitution se form check karo.",
            "english": "An indeterminate form is a limit whose apparent form alone does not determine its value, such as 0/0 or ∞/∞. If f and g are differentiable near the point, g′ is nonzero and the derivative quotient has a suitable limit, L’Hôpital’s rule gives lim f/g = lim f′/g′.\n\nConvert 0·∞ or ∞−∞ to a quotient first; for powers use logarithms. Recheck the form before repeating the rule.",
            "hinglish": "Socho numerator aur denominator dono zero ho rahe hain: answer zero, one ya infinity kuch bhi ho sakta hai. Pehle substitution se form check karo.\n\n0/0 ya ∞/∞ aur rule ki conditions valid hon tab dono ko separately differentiate karo; quotient rule mat lagana. Product/difference ko pehle fraction banao.",
            "examples": [
              {
                "question": "Find lim x→0 (eˣ−1)/x.",
                "solution": "At x=0 the form is 0/0. Differentiate numerator and denominator separately: eˣ/1 → 1.",
                "solutionHi": "x=0 par 0/0. Upar eˣ, neeche 1; x=0 put karo, answer 1.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Evaluate lim x→∞ ln x/x.",
                "solution": "The form is ∞/∞. Differentiate to (1/x)/1; limit is 0.",
                "solutionHi": "Infinity/infinity; derivative quotient 1/x goes to zero.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}",
            "diagramFlow": [
              "Substitute and classify limit",
              "Check 0/0 or ∞/∞ and hypotheses",
              "Differentiate numerator and denominator separately",
              "Evaluate / recheck form"
            ]
          },
          {
            "title": "Maxima and minima",
            "summary": "A local maximum is greater than or equal to nearby values; a local minimum is smaller.",
            "summaryHi": "Hill ki top maximum, valley ka bottom minimum. f′ slope batata hai: pehle positive phir negative ho to hill. Critical points nikalo, second derivative ya sign test lagao.",
            "english": "A local maximum is greater than or equal to nearby values; a local minimum is smaller. Find candidates where f′=0 or is undefined, and include endpoints for absolute extrema on a closed interval.\n\nA change + to − in f′ gives a maximum; − to + gives a minimum. At a stationary point f″>0 gives a minimum and f″<0 a maximum; f″=0 is inconclusive.",
            "hinglish": "Hill ki top maximum, valley ka bottom minimum. f′ slope batata hai: pehle positive phir negative ho to hill. Critical points nikalo, second derivative ya sign test lagao. Closed interval mein endpoints ko bhi compare karna hai.",
            "examples": [
              {
                "question": "Find extrema of f(x)=x³−3x.",
                "solution": "f′=3x²−3=0 at ±1. f″=6x. At −1, f″<0, maximum value 2; at 1, f″>0, minimum value −2.",
                "solutionHi": "f′ zero se x=±1. f″=6x; −1 par max 2, +1 par min −2.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "f'(x)=0,\\quad f''(x)>0\\Rightarrow\\text{local minimum}",
            "diagramFlow": [
              "Find domain and critical points",
              "Test derivative signs / endpoints",
              "Compare candidate function values"
            ],
            "meme": "f′ = 0: “I am the maximum.” f″: “Evidence, please.”"
          },
          {
            "title": "Rolle's, Lagrange's and Cauchy's Mean Value Theorems",
            "summary": "Rolle: continuous on [a,b], differentiable on (a,b), f(a)=f(b) imply f′(c)=0 for some interior c.",
            "summaryHi": "Smooth road ka average slope kahin na kahin actual slope ke equal hoga: Lagrange. End heights same hon to Rolle se beech mein horizontal tangent.",
            "english": "Rolle: continuous on [a,b], differentiable on (a,b), f(a)=f(b) imply f′(c)=0 for some interior c. Lagrange removes equal endpoints and gives f′(c)=(f(b)−f(a))/(b−a).\n\nApply Rolle to f(x) minus its secant line to prove it. Cauchy generalizes this to two functions with the same continuity and differentiability conditions: [f(b)−f(a)]g′(c)=[g(b)−g(a)]f′(c). Do not divide by a zero derivative.",
            "hinglish": "Smooth road ka average slope kahin na kahin actual slope ke equal hoga: Lagrange. End heights same hon to Rolle se beech mein horizontal tangent.\n\nCauchy do functions ke changes compare karta hai. Exam mein pehle continuity, differentiability aur required endpoint condition likho.",
            "examples": [
              {
                "question": "Verify Rolle for f(x)=x²−4x+3 on [1,3].",
                "solution": "Polynomial satisfies both smoothness conditions and f(1)=f(3)=0. f′=2x−4; c=2 is interior.",
                "solutionHi": "Endpoints dono zero; polynomial smooth. 2x−4=0 se c=2, jo (1,3) mein hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "f'(c)=\\frac{f(b)-f(a)}{b-a}",
            "table": [
              [
                "Theorem",
                "Required setting",
                "Conclusion"
              ],
              [
                "Rolle",
                "Continuous, differentiable; equal endpoints",
                "f′(c)=0"
              ],
              [
                "Lagrange",
                "Continuous and differentiable",
                "Tangent slope = secant slope"
              ],
              [
                "Cauchy",
                "Two functions continuous and differentiable",
                "Cross-multiplied increment–derivative relation"
              ]
            ]
          },
          {
            "title": "Taylor's and Maclaurin's theorems and series",
            "summary": "Taylor approximates a sufficiently differentiable function near a by a polynomial with matching derivatives.",
            "summaryHi": "Function ko local polynomial mein badlo: value, slope, curvature aur higher derivatives match karo. Taylor centre a, Maclaurin centre 0.",
            "english": "Taylor approximates a sufficiently differentiable function near a by a polynomial with matching derivatives. Its nth-degree terms are f⁽ᵏ⁾(a)(x−a)ᵏ/k! for k=0…n; the Lagrange remainder is f⁽ⁿ⁺¹⁾(ξ)(x−a)ⁿ⁺¹/(n+1)!.\n\nMaclaurin is Taylor at a=0. The infinite series equals the function only where the remainder tends to zero; eˣ, sin x and cos x have globally convergent series.",
            "hinglish": "Function ko local polynomial mein badlo: value, slope, curvature aur higher derivatives match karo. Taylor centre a, Maclaurin centre 0.\n\nFactorial bhoolna nahi. Finite expansion exact nahi hota jab tak remainder zero na ho.",
            "examples": [
              {
                "question": "Expand cos x through x⁴.",
                "solution": "At 0 derivatives are 1,0,−1,0,1. Divide by factorials: 1−x²/2!+x⁴/4!+O(x⁶).",
                "solutionHi": "0 par derivatives 1,0,−1,0,1; factorial se divide: 1−x²/2+x⁴/24.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Approximate e^0.1 using cubic Maclaurin.",
                "solution": "1+0.1+0.01/2+0.001/6=1.1051667; omitted terms cause a small positive error.",
                "solutionHi": "1+x+x²/2+x³/6 mein 0.1 put; 1.1051667.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n"
          },
          {
            "title": "Curvature, evolutes and involutes",
            "summary": "Curvature κ measures change in tangent direction per unit arc length.",
            "summaryHi": "Sharp turn ka curvature bada, radius chhota. Tangent ke perpendicular normal par osculating circle ka centre hota hai.",
            "english": "Curvature κ measures change in tangent direction per unit arc length. For y=f(x), κ=|y″|/(1+y′²)^(3/2); radius ρ=1/κ when κ≠0.\n\nThe centre lies on the normal; its coordinates are (x−y′(1+y′²)/y″, y+(1+y′²)/y″). The evolute is the locus of centres of curvature. An involute is traced by the end of an imaginary taut string unwound from a curve.",
            "hinglish": "Sharp turn ka curvature bada, radius chhota. Tangent ke perpendicular normal par osculating circle ka centre hota hai.\n\nSab centres join karo to evolute. String unwinding imagine karo to involute. Straight line ka curvature zero hai.",
            "examples": [
              {
                "question": "Find radius of curvature of y=x² at x=0.",
                "solution": "y′=2x=0, y″=2. κ=2 and ρ=1/2.",
                "solutionHi": "Slope zero, second derivative 2; radius 1/2.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\rho=\\frac{(1+y'^2)^{3/2}}{|y''|}"
          },
          {
            "title": "Beta and Gamma functions",
            "summary": "Gamma is Γ(s)=∫₀∞t^(s−1)e^(−t)dt for s>0.",
            "summaryHi": "Gamma factorial ko noninteger positive inputs tak extend karta hai. Beta mein 0 se 1 tak do powers hain; Gamma relation se integral ko factorials mein simplify kar sakte ho.",
            "english": "Gamma is Γ(s)=∫₀∞t^(s−1)e^(−t)dt for s>0. Integration by parts gives Γ(s+1)=sΓ(s), hence Γ(n+1)=n!.\n\nBeta is B(p,q)=∫₀¹t^(p−1)(1−t)^(q−1)dt for p,q>0. Substituting x=rt, y=r(1−t) into the product of two Gamma integrals separates a radial integral and proves B(p,q)=Γ(p)Γ(q)/Γ(p+q).",
            "hinglish": "Gamma factorial ko noninteger positive inputs tak extend karta hai. Beta mein 0 se 1 tak do powers hain; Gamma relation se integral ko factorials mein simplify kar sakte ho. Limits aur parameter positivity check karo.",
            "examples": [
              {
                "question": "Evaluate ∫₀∞x³e^(−x²)dx.",
                "solution": "Set t=x², so x³dx=t dt/2. Integral = Γ(2)/2=1/2.",
                "solutionHi": "t=x²; x³dx=t dt/2. Gamma(2)=1!, answer 1/2.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Evaluate B(2,3).",
                "solution": "Γ(2)=1!, Γ(3)=2!, Γ(5)=4!, hence 1×2/24=1/12.",
                "solutionHi": "Beta-Gamma relation: 1!×2!/4! = 1/12.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}"
          },
          {
            "title": "Definite integrals and their applications",
            "summary": "A definite integral accumulates signed contributions over an interval.",
            "summaryHi": "Integral ko thin strips ka total samjho. X-axis ke neeche signed area negative hota hai; actual area positive chahiye to intervals split karo.",
            "english": "A definite integral accumulates signed contributions over an interval. For continuous f, the fundamental theorem gives ∫ₐᵇf(x)dx=F(b)−F(a), where F′=f.\n\nFor geometric area use ∫|f| or split where curves cross; between curves integrate top minus bottom. A substitution must transform the bounds as well as the differential.",
            "hinglish": "Integral ko thin strips ka total samjho. X-axis ke neeche signed area negative hota hai; actual area positive chahiye to intervals split karo. Antiderivative mein upper value minus lower value.",
            "examples": [
              {
                "question": "Area between y=x and y=x² on [0,1]?",
                "solution": "x≥x² there. Integrate x−x²: [x²/2−x³/3]₀¹=1/6.",
                "solutionHi": "Upar x, neeche x²; difference integrate karne par 1/6.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\int_a^b f(x)\\,dx=F(b)-F(a)"
          },
          {
            "title": "Surface area and volume of solids of revolution",
            "summary": "Rotate y=f(x) about the x-axis: a cross-sectional disk has radius |y| and area πy², so volume is its integral.",
            "summaryHi": "Curve ko x-axis ke around ghumao: har slice disk banegi. Volume disk area ka total, surface outer curved rings ka total.",
            "english": "Rotate y=f(x) about the x-axis: a cross-sectional disk has radius |y| and area πy², so volume is its integral. A washer uses π(R²−r²).\n\nThe surface is built from thin rings of circumference 2π|y| and slant length ds=√(1+y′²)dx. Integrate their product; choose radius relative to the actual rotation axis.",
            "hinglish": "Curve ko x-axis ke around ghumao: har slice disk banegi. Volume disk area ka total, surface outer curved rings ka total.\n\nHole ho to outer square minus inner square. Area aur volume formulas interchange mat karo.",
            "examples": [
              {
                "question": "Rotate y=x from x=0 to 2 about x-axis. Find volume.",
                "solution": "V=π∫₀²x²dx=8π/3 cubic units.",
                "solutionHi": "Radius x, disk area πx², integrate 0 se 2: 8π/3.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "V=\\pi\\int_a^b y^2dx,\\quad S=2\\pi\\int_a^b|y|\\sqrt{1+y'^2}\\,dx"
          }
        ]
      },
      {
        "id": "u2",
        "title": "Matrices",
        "chapters": [
          {
            "title": "Matrix operations and determinants",
            "summary": "A matrix is a rectangular array; addition needs equal shapes and multiplication AB needs columns of A equal rows of B.",
            "summaryHi": "Matrix rows-columns ka data grid hai. Multiply karte waqt A ki row aur B ka column pair karo; AB usually BA nahi.",
            "english": "A matrix is a rectangular array; addition needs equal shapes and multiplication AB needs columns of A equal rows of B. Each product entry is a row-column dot product.\n\nA determinant is a scalar of a square matrix, representing oriented volume scaling; swapping rows reverses its sign, equal rows give zero. For 2×2 use ad−bc.",
            "hinglish": "Matrix rows-columns ka data grid hai. Multiply karte waqt A ki row aur B ka column pair karo; AB usually BA nahi. Determinant square matrix ka scalar hai, zero ho to transformation dimension collapse karti hai.",
            "examples": [
              {
                "question": "Find det [[2,3],[1,4]].",
                "solution": "2×4−3×1=5, nonzero.",
                "solutionHi": "Diagonal products subtract: 8−3=5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc"
          },
          {
            "title": "Elementary transformations",
            "summary": "Elementary row operations are swapping two rows, multiplying a row by a nonzero scalar and adding a multiple of another row.",
            "summaryHi": "Equation ko equivalent form mein badalne jaisa: rows swap, nonzero se multiply, ya ek row ka multiple doosri mein add. Rank same rahega.",
            "english": "Elementary row operations are swapping two rows, multiplying a row by a nonzero scalar and adding a multiple of another row. They are invertible and preserve rank; on an augmented matrix they preserve the solution set.\n\nColumn operations preserve rank too but generally change variable coordinates. Track determinant factors when using row swaps or scaling.",
            "hinglish": "Equation ko equivalent form mein badalne jaisa: rows swap, nonzero se multiply, ya ek row ka multiple doosri mein add. Rank same rahega. System solve karte waqt augmented RHS par bhi operation karo.",
            "examples": [
              {
                "question": "Eliminate first entry of row 2 in [[1,2],[3,7]].",
                "solution": "R₂←R₂−3R₁ gives (0,1).",
                "solutionHi": "R2 se 3×R1 subtract: (0,1).",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Inverse and rank of matrices",
            "summary": "Rank is the dimension of the column space, equal to the number of pivots in row echelon form.",
            "summaryHi": "Rank independent directions ki count hai, matrix size ki nahi. Square full-rank matrix input recover kar sakti hai.",
            "english": "Rank is the dimension of the column space, equal to the number of pivots in row echelon form. A square n×n matrix is invertible iff rank=n iff det≠0.\n\nGauss–Jordan on [A∣I] yields [I∣A⁻¹] when possible. A rectangular matrix does not have an ordinary two-sided inverse.",
            "hinglish": "Rank independent directions ki count hai, matrix size ki nahi. Square full-rank matrix input recover kar sakti hai. Identity saath rakhke left side identity banao; right side inverse.",
            "examples": [
              {
                "question": "Find inverse of [[2,1],[1,1]].",
                "solution": "det=1; adjugate [[1,−1],[−1,2]], so this is the inverse.",
                "solutionHi": "det 2−1=1; diagonal swap aur off-diagonal sign flip, divide by 1.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "AA^{-1}=I"
          },
          {
            "title": "Normal and echelon forms",
            "summary": "Row echelon form has nonzero rows above zero rows and successive pivots strictly farther right; entries below pivots are zero.",
            "summaryHi": "Staircase jaisi pivots ki position: har next row ka pivot right mein. RREF mein pivot 1 aur uske column ke baaki entries zero.",
            "english": "Row echelon form has nonzero rows above zero rows and successive pivots strictly farther right; entries below pivots are zero. Reduced echelon form additionally has unit pivots and zeros above them.\n\nNormal form under invertible row and column operations is diag(Iᵣ,0), with r=rank. RREF is unique for a given matrix.",
            "hinglish": "Staircase jaisi pivots ki position: har next row ka pivot right mein. RREF mein pivot 1 aur uske column ke baaki entries zero. Normal form rows aur columns dono use karke identity block banata hai.",
            "examples": [
              {
                "question": "What is rank of [[1,2,3],[0,1,4],[0,0,0]]?",
                "solution": "Two pivots, so rank 2.",
                "solutionHi": "Do nonzero pivot rows, rank 2.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Systems of linear equations",
            "summary": "Write simultaneous equations as Ax=b and reduce [A∣b].",
            "summaryHi": "Equations ko ek matrix mein pack karo. Agar row 0=5 aaye to impossible.",
            "english": "Write simultaneous equations as Ax=b and reduce [A∣b]. The system is consistent iff rank(A)=rank([A∣b]); if this common rank is n, solution is unique, otherwise n−r free variables. A homogeneous system Ax=0 always admits zero and has nontrivial solutions when rank<n.",
            "hinglish": "Equations ko ek matrix mein pack karo. Agar row 0=5 aaye to impossible. Equal ranks se consistency; pivots kam hon to free variables, infinitely many solutions.",
            "examples": [
              {
                "question": "Classify x+y=2, 2x+2y=5.",
                "solution": "Subtract twice first from second: 0=1; inconsistent.",
                "solutionHi": "Second minus twice first gives 0=1, no solution.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "r(A)=r([A\\mid b])"
          },
          {
            "title": "Linear independence",
            "summary": "Vectors are independent if the only linear combination giving zero uses all zero coefficients.",
            "summaryHi": "Agar koi vector baaki vectors se ban sakta hai to redundant hai. Zero output ke liye coefficients solve karo; nonzero coefficient wala solution mila to dependent.",
            "english": "Vectors are independent if the only linear combination giving zero uses all zero coefficients. Put vectors as columns and solve Ac=0; if every column is a pivot, they are independent. A set containing zero or a vector expressible using the others is dependent.",
            "hinglish": "Agar koi vector baaki vectors se ban sakta hai to redundant hai. Zero output ke liye coefficients solve karo; nonzero coefficient wala solution mila to dependent.",
            "examples": [
              {
                "question": "Are (1,2) and (2,4) independent?",
                "solution": "No: 2(1,2)−(2,4)=0 is nontrivial.",
                "solutionHi": "Second vector first ka double hai, dependent.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Cramer's rule",
            "summary": "For n independent equations in n unknowns, det A≠0, and xᵢ=det Aᵢ/det A where Aᵢ replaces column i by b.",
            "summaryHi": "Har unknown ke liye uska coefficient column RHS se replace karo. New determinant divided by original determinant.",
            "english": "For n independent equations in n unknowns, det A≠0, and xᵢ=det Aᵢ/det A where Aᵢ replaces column i by b. This follows from determinant multilinearity and b=Ax: all terms with repeated columns vanish except xᵢ det A. It is inefficient for large systems and not applicable if det A=0.",
            "hinglish": "Har unknown ke liye uska coefficient column RHS se replace karo. New determinant divided by original determinant. Original zero hai to rule se answer decide nahi kar sakte.",
            "examples": [
              {
                "question": "Solve x+y=3, x−y=1.",
                "solution": "D=−2, Dₓ=−4, Dᵧ=−2; x=2, y=1.",
                "solutionHi": "D −2; x column replace −4, y column replace −2; ratios 2,1.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "x_i=\\frac{\\det A_i}{\\det A}"
          },
          {
            "title": "Gauss elimination and Gauss-Jordan methods",
            "summary": "Gaussian elimination forms a triangular or echelon system, then uses back substitution.",
            "summaryHi": "Gauss mein neeche zeros banake last equation se reverse solve. Jordan mein upar bhi zeros aur pivot 1; result direct.",
            "english": "Gaussian elimination forms a triangular or echelon system, then uses back substitution. Gauss–Jordan reduces pivot columns both above and below, often reading the solution directly.\n\nUse row swaps when a pivot is zero and inspect inconsistent rows. Partial pivoting improves numerical stability.",
            "hinglish": "Gauss mein neeche zeros banake last equation se reverse solve. Jordan mein upar bhi zeros aur pivot 1; result direct. Dono mein RHS saath change hota hai.",
            "examples": [
              {
                "question": "Solve x+2y=5, 2x+y=4.",
                "solution": "R₂−2R₁: −3y=−6, y=2. Back substitute x=1; Jordan would eliminate the remaining 2y.",
                "solutionHi": "Second row se 2×first minus: y=2, first se x=1.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Augmented matrix",
              "Forward elimination",
              "Echelon form",
              "Back substitution (Gauss) or reduced echelon form (Jordan)"
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Vector Spaces and Linear Transformations",
        "chapters": [
          {
            "title": "Vector spaces and subspaces",
            "summary": "A vector space over a field has addition and scalar multiplication satisfying closure, associativity, commutativity of addition, zero, additive inverses and distributive/identity laws.",
            "summaryHi": "Vectors sirf arrows nahi: polynomials aur matrices bhi vector spaces ho sakte hain. Subspace test: zero hai?",
            "english": "A vector space over a field has addition and scalar multiplication satisfying closure, associativity, commutativity of addition, zero, additive inverses and distributive/identity laws. A subset is a subspace iff nonempty and closed under au+bv for arbitrary scalars. Lines through the origin in R² are subspaces; shifted lines are not.",
            "hinglish": "Vectors sirf arrows nahi: polynomials aur matrices bhi vector spaces ho sakte hain. Subspace test: zero hai?\n\nAddition aur scaling se set ke andar hi rahte ho? Origin se na guzarti line fail.",
            "examples": [
              {
                "question": "Is {(x,y):x+y=0} a subspace?",
                "solution": "Zero satisfies; sums and scalar multiples retain x+y=0. Yes.",
                "solutionHi": "Zero satisfy karta hai, linear combination bhi equation satisfy karega. Haan.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Linear combinations and span",
            "summary": "A linear combination is Σcᵢvᵢ.",
            "summaryHi": "Vectors ko building blocks samjho; weights se combine karke jitne outputs possible, woh span hai. Target vector span mein hai ya nahi, coefficients find karo.",
            "english": "A linear combination is Σcᵢvᵢ. The span is the set of all such combinations, the smallest subspace containing those vectors.\n\nOne nonzero vector spans a line, two independent vectors in R³ span a plane. To test membership solve Ac=w.",
            "hinglish": "Vectors ko building blocks samjho; weights se combine karke jitne outputs possible, woh span hai. Target vector span mein hai ya nahi, coefficients find karo.",
            "examples": [
              {
                "question": "Does (3,5) lie in span of (1,0),(0,1)?",
                "solution": "Yes, coefficients 3 and 5.",
                "solutionHi": "3 first vector plus 5 second vector gives target.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\operatorname{span}(v_1,\\ldots,v_k)=\\{\\sum c_iv_i\\}"
          },
          {
            "title": "Linear dependence and independence",
            "summary": "Dependence means a nontrivial zero combination exists; independence means all coefficients must vanish.",
            "summaryHi": "Agar ek direction baaki se recover ho jaye to dependent. n dimensions mein n se jyada vectors independent nahi. Pivot columns ke original vectors use karo.",
            "english": "Dependence means a nontrivial zero combination exists; independence means all coefficients must vanish. More than n vectors in an n-dimensional space are dependent. To find independent generators, row-reduce the matrix of columns and select original pivot columns, not reduced columns.",
            "hinglish": "Agar ek direction baaki se recover ho jaye to dependent. n dimensions mein n se jyada vectors independent nahi. Pivot columns ke original vectors use karo.",
            "examples": [
              {
                "question": "Check (1,0),(0,1),(1,1).",
                "solution": "Third equals sum of first two, so dependent.",
                "solutionHi": "Third = first + second, redundant.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Basis and dimension",
            "summary": "A basis is a linearly independent spanning set.",
            "summaryHi": "Basis minimum building blocks hain: poora space cover kare aur koi redundant na ho. Dimension blocks ki count hai.",
            "english": "A basis is a linearly independent spanning set. Each vector has unique coordinates relative to a basis.\n\nDimension is the number of basis vectors; all bases of a finite-dimensional space have the same size. Standard basis of R³ has three coordinate vectors.",
            "hinglish": "Basis minimum building blocks hain: poora space cover kare aur koi redundant na ho. Dimension blocks ki count hai. Same vector ke coordinates basis change se change ho sakte hain.",
            "examples": [
              {
                "question": "Find basis of x+y+z=0.",
                "solution": "z=−x−y, so (x,y,z)=x(1,0,−1)+y(0,1,−1). Basis these two, dimension 2.",
                "solutionHi": "x,y free; z=−x−y. Do independent generators, dim 2.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "mnemonic": "Basis = independent + spanning; dimension = basis count."
          },
          {
            "title": "Linear transformations",
            "summary": "T:V→W is linear when T(au+bv)=aT(u)+bT(v).",
            "summaryHi": "Linear transformation input vectors ko rule se output banata hai aur mixing preserve karta hai. Scaling, rotation, projection examples; nonzero translation linear nahi.",
            "english": "T:V→W is linear when T(au+bv)=aT(u)+bT(v). It preserves origin, addition and scaling, not necessarily lengths or angles.\n\nMatrix multiplication defines a linear map. Translation by a nonzero fixed vector fails T(0)=0.",
            "hinglish": "Linear transformation input vectors ko rule se output banata hai aur mixing preserve karta hai. Scaling, rotation, projection examples; nonzero translation linear nahi.",
            "examples": [
              {
                "question": "Is T(x,y)=(2x,y−1) linear?",
                "solution": "No: T(0,0)=(0,−1)≠0.",
                "solutionHi": "Origin origin par map nahi hota, fail.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "T(au+bv)=aT(u)+bT(v)"
          },
          {
            "title": "Kernel, range and image",
            "summary": "The kernel is {v:T(v)=0}, a subspace of the domain.",
            "summaryHi": "Kernel woh inputs jo zero output banate hain; image actual possible outputs. Codomain declared target hai, image zaroori nahi poora target ho.",
            "english": "The kernel is {v:T(v)=0}, a subspace of the domain. Image (range) is {T(v):v∈V}, a subspace of the codomain.\n\nFor matrix A, solve Ax=0 for kernel and use column space for image. T is injective iff kernel={0}; surjective iff image equals codomain.",
            "hinglish": "Kernel woh inputs jo zero output banate hain; image actual possible outputs. Codomain declared target hai, image zaroori nahi poora target ho.",
            "examples": [
              {
                "question": "For T(x,y,z)=(x+y,z), find kernel and image.",
                "solution": "Kernel span{(1,−1,0)}; every (a,b) is output of (a,0,b), image R².",
                "solutionHi": "x+y=0,z=0 gives kernel; output ka koi bhi pair possible, image R².",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Rank-Nullity theorem",
            "summary": "For finite-dimensional V, dim V=dim ker T+dim im T.",
            "summaryHi": "Input ki dimensions do parts mein: jo zero mein lost hui (nullity), aur jo output mein independent bachi (rank). Total input dimension fixed.",
            "english": "For finite-dimensional V, dim V=dim ker T+dim im T. To prove, extend a kernel basis to a basis of V.\n\nImages of the added vectors span the image and are independent; thus their count equals rank. Nullity counts free variables in Ax=0.",
            "hinglish": "Input ki dimensions do parts mein: jo zero mein lost hui (nullity), aur jo output mein independent bachi (rank). Total input dimension fixed.",
            "examples": [
              {
                "question": "A 3×5 matrix has rank 3. Nullity?",
                "solution": "Domain dimension 5; nullity=5−3=2.",
                "solutionHi": "Columns 5 input dimensions; rank 3, free 2.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\dim V=\\operatorname{rank}T+\\operatorname{nullity}T",
            "mnemonic": "Input dimensions = surviving directions + collapsed directions."
          },
          {
            "title": "Matrix representation of linear transformations",
            "summary": "Choose bases B of domain and C of codomain.",
            "summaryHi": "Basis vectors ko ek-ek transformation mein bhejo. Unke outputs coordinates ko columns mein rakho.",
            "english": "Choose bases B of domain and C of codomain. Column j is the coordinate vector of T(bⱼ) in C.\n\nThen [T(v)]C=A[v]B. Matrix size is dim W × dim V. Changing bases changes the representation but not the underlying linear map.",
            "hinglish": "Basis vectors ko ek-ek transformation mein bhejo. Unke outputs coordinates ko columns mein rakho. Kisi arbitrary vector ka output matrix multiply se mil jayega.",
            "examples": [
              {
                "question": "Find standard matrix of T(x,y)=(x+2y,3x).",
                "solution": "T(1,0)=(1,3), T(0,1)=(2,0); matrix [[1,2],[3,0]].",
                "solutionHi": "Standard basis outputs columns ban gaye: first (1,3), second (2,0).",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Domain basis vectors",
              "Apply T to each basis vector",
              "Express outputs in codomain basis",
              "Arrange coordinates as matrix columns"
            ]
          },
          {
            "title": "Composition and inverse of linear transformations",
            "summary": "If S:U→V and T:V→W, composition T∘S applies S first, then T; its matrix is A_T A_S in compatible bases.",
            "summaryHi": "Order important hai: T∘S mein right wala pehle. Inverse wahi possible jab har output ka exactly one input mile.",
            "english": "If S:U→V and T:V→W, composition T∘S applies S first, then T; its matrix is A_T A_S in compatible bases. Composition is associative but not generally commutative. A bijective linear map has a linear inverse; for a square matrix this is A⁻¹.",
            "hinglish": "Order important hai: T∘S mein right wala pehle. Inverse wahi possible jab har output ka exactly one input mile. Projection generally invertible nahi.",
            "examples": [
              {
                "question": "S(x)=2x, T(x)=3x. Find inverse of T∘S.",
                "solution": "Composition 6x; inverse y/6.",
                "solutionHi": "Pehle double phir triple = 6x; reverse divide 6.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Eigenvalues and Inner Product Spaces",
        "chapters": [
          {
            "title": "Eigenvalues and eigenvectors",
            "summary": "A nonzero v is an eigenvector if Av=λv, so the transformation only scales its direction, possibly reversing it or mapping it to zero.",
            "summaryHi": "Transformation mein kuch special directions turn nahi hoti; bas scale hoti hain. Wahi eigenvectors, scaling factor eigenvalue.",
            "english": "A nonzero v is an eigenvector if Av=λv, so the transformation only scales its direction, possibly reversing it or mapping it to zero. Find λ from det(A−λI)=0, then solve (A−λI)v=0. The zero vector is excluded; eigenvalue zero is allowed.",
            "hinglish": "Transformation mein kuch special directions turn nahi hoti; bas scale hoti hain. Wahi eigenvectors, scaling factor eigenvalue. Pehle lambda find, phir corresponding nonzero vector.",
            "examples": [
              {
                "question": "Find eigenpairs of diag(2,5).",
                "solution": "λ=2 has span e₁, λ=5 has span e₂.",
                "solutionHi": "First axis double, second five times; eigenvalues 2,5.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Find eigenpairs for A=[[2,1],[1,2]].",
                "solution": "det(A−λI)=(2−λ)²−1=0, so λ=3,1. For λ=3 solve −x+y=0, giving (1,1); for λ=1 solve x+y=0, giving (1,−1).",
                "solutionHi": "Determinant (2−λ)²−1=0; λ=3,1. First mein y=x, second y=−x.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "Av=\\lambda v"
          },
          {
            "title": "Characteristic equation",
            "summary": "The characteristic polynomial det(λI−A) is monic of degree n; its roots are eigenvalues counted with algebraic multiplicity.",
            "summaryHi": "Lambda I minus A ka determinant zero karo. Polynomial roots scaling factors hain.",
            "english": "The characteristic polynomial det(λI−A) is monic of degree n; its roots are eigenvalues counted with algebraic multiplicity. For 2×2 it is λ²−tr(A)λ+det A. Sum of eigenvalues equals trace and product equals determinant over complex numbers, counting multiplicities.",
            "hinglish": "Lambda I minus A ka determinant zero karo. Polynomial roots scaling factors hain. 2×2 mein trace aur determinant shortcut use kar sakte ho.",
            "examples": [
              {
                "question": "For [[3,1],[0,2]], find characteristic equation.",
                "solution": "(λ−3)(λ−2)=λ²−5λ+6=0.",
                "solutionHi": "Triangular matrix diagonal 3,2; roots 3,2.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "p_A(\\lambda)=\\det(\\lambda I-A)"
          },
          {
            "title": "Symmetric, skew-symmetric and orthogonal matrices",
            "summary": "For real matrices, symmetric Aᵀ=A; skew-symmetric Aᵀ=−A, so diagonal entries vanish.",
            "summaryHi": "Transpose mirror jaisa. Symmetric mirror same, skew mirror sign opposite.",
            "english": "For real matrices, symmetric Aᵀ=A; skew-symmetric Aᵀ=−A, so diagonal entries vanish. Orthogonal QᵀQ=I, meaning columns form an orthonormal basis and Q preserves dot products and lengths. A real symmetric matrix has real eigenvalues and an orthonormal eigenbasis.",
            "hinglish": "Transpose mirror jaisa. Symmetric mirror same, skew mirror sign opposite. Orthogonal mein columns perpendicular unit length; rotation/reflection distances preserve karte hain.",
            "examples": [
              {
                "question": "Classify [[0,−1],[1,0]].",
                "solution": "Aᵀ=−A and AᵀA=I; both skew-symmetric and orthogonal.",
                "solutionHi": "Transpose negative, aur transpose product identity, dono properties true.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Diagonalization and eigenbasis",
            "summary": "A=PDP⁻¹ iff A has n independent eigenvectors; P has those columns, D their eigenvalues in matching order.",
            "summaryHi": "Eigenvectors ko new coordinate axes bana do, matrix diagonal mein scale karegi. P columns eigenvectors, D same order eigenvalues.",
            "english": "A=PDP⁻¹ iff A has n independent eigenvectors; P has those columns, D their eigenvalues in matching order. Distinct eigenvalues guarantee independence, but repeated eigenvalues require checking eigenspace dimensions.\n\nThen Aᵏ=PDᵏP⁻¹ simplifies powers. Symmetric real matrices permit orthogonal P.",
            "hinglish": "Eigenvectors ko new coordinate axes bana do, matrix diagonal mein scale karegi. P columns eigenvectors, D same order eigenvalues. Repeated root automatically diagonalizable nahi.",
            "examples": [
              {
                "question": "Is [[1,1],[0,1]] diagonalizable?",
                "solution": "Only eigenvalue 1; kernel of A−I has dimension 1, not 2. No.",
                "solutionHi": "Lambda 1 repeated hai lekin sirf one independent eigenvector, diagonalization fail.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "A=PDP^{-1}"
          },
          {
            "title": "Inner product spaces",
            "summary": "An inner product generalizes the dot product; for real spaces it is symmetric, bilinear and positive definite.",
            "summaryHi": "Dot product ko abstract vectors tak extend karo. Isse length, angle aur perpendicularity define hoti hai.",
            "english": "An inner product generalizes the dot product; for real spaces it is symmetric, bilinear and positive definite. Complex spaces use conjugate symmetry and conjugation in one argument.\n\nIt induces norm ||v||=√⟨v,v⟩ and angle via cosine for real nonzero vectors. Cauchy–Schwarz bounds |⟨u,v⟩|≤||u||||v||.",
            "hinglish": "Dot product ko abstract vectors tak extend karo. Isse length, angle aur perpendicularity define hoti hai. Complex case mein conjugate zaroori hai taaki self inner product nonnegative ho.",
            "examples": [
              {
                "question": "Compute norm of (3,4).",
                "solution": "√(9+16)=5.",
                "solutionHi": "Self dot 25, square root 5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\|v\\|=\\sqrt{\\langle v,v\\rangle}"
          },
          {
            "title": "Orthogonal vectors and complements",
            "summary": "Vectors are orthogonal if their inner product is zero.",
            "summaryHi": "Perpendicular ka general test dot zero. W ka orthogonal complement sab directions jo W ke har vector se perpendicular hain.",
            "english": "Vectors are orthogonal if their inner product is zero. For a subspace W, W⊥ contains all vectors orthogonal to every vector in W. In a finite-dimensional inner product space, V=W⊕W⊥ and projection onto an orthonormal basis sums ⟨v,eᵢ⟩eᵢ (real convention).",
            "hinglish": "Perpendicular ka general test dot zero. W ka orthogonal complement sab directions jo W ke har vector se perpendicular hain. Projection shadow jaisa hai.",
            "examples": [
              {
                "question": "Find complement of span(1,1) in R².",
                "solution": "x+y=0, so span(1,−1).",
                "solutionHi": "Dot zero condition x+y=0; direction (1,−1).",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Orthonormal basis",
            "summary": "An orthonormal basis consists of mutually orthogonal unit vectors.",
            "summaryHi": "Ortho = perpendicular, normal = unit length. Dono chahiye.",
            "english": "An orthonormal basis consists of mutually orthogonal unit vectors. Coordinates in a real orthonormal basis are simply inner products with the basis vectors.\n\nA matrix with these columns satisfies QᵀQ=I. Normalization alone does not make nonorthogonal vectors perpendicular.",
            "hinglish": "Ortho = perpendicular, normal = unit length. Dono chahiye. Basis vectors unit ho to coordinates dot products se directly milte hain.",
            "examples": [
              {
                "question": "Normalize (3,4).",
                "solution": "Divide by norm 5: (3/5,4/5).",
                "solutionHi": "Length 5, dono components 5 se divide.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Gram-Schmidt orthogonalization",
            "summary": "Start with independent v₁,…,vₖ.",
            "summaryHi": "Har new vector se purani directions ki shadow hatao; bacha part perpendicular hoga. Phir length se divide.",
            "english": "Start with independent v₁,…,vₖ. Set u₁=v₁; for each next vector subtract its projections onto earlier orthogonal vectors: uⱼ=vⱼ−Σ(⟨vⱼ,uᵢ⟩/⟨uᵢ,uᵢ⟩)uᵢ in a real inner product space.\n\nNormalize uⱼ for an orthonormal basis. A zero residual signals dependence.",
            "hinglish": "Har new vector se purani directions ki shadow hatao; bacha part perpendicular hoga. Phir length se divide. Independent inputs par zero residual nahi aata.",
            "examples": [
              {
                "question": "Orthogonalize (1,1),(1,0).",
                "solution": "u₁=(1,1); u₂=(1,0)−½(1,1)=(½,−½). Normalize to (1,1)/√2 and (1,−1)/√2.",
                "solutionHi": "Second ka first par projection half of (1,1). Hata ke perpendicular; normalize.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Find an orthonormal basis from (2,0),(1,3).",
                "solution": "u₁=(2,0); projection of (1,3) onto u₁ equals (1,0); u₂=(0,3). Divide norms 2 and 3: (1,0),(0,1).",
                "solutionHi": "Second se horizontal projection (1,0) hatao; (0,3). Normalize both.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "u_j=v_j-\\sum_{i<j}\\frac{\\langle v_j,u_i\\rangle}{\\langle u_i,u_i\\rangle}u_i",
            "diagramFlow": [
              "Independent input vectors",
              "Subtract earlier orthogonal projections",
              "Orthogonal vectors",
              "Divide by each norm"
            ],
            "image": "assets/gram-schmidt.svg",
            "imageAlt": "Gram–Schmidt orthogonal projection"
          }
        ]
      }
    ]
  },
  {
    "id": "physics",
    "title": "Semiconductor Physics",
    "code": "25BSC-PHY-103H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Quantum Mechanics",
        "chapters": [
          {
            "title": "Photons and wave-particle duality",
            "summary": "Light exhibits interference and diffraction as a wave, but exchanges energy in discrete photons.",
            "summaryHi": "Light kabhi wave jaisa pattern banati hai, kabhi packets mein energy transfer karti hai. Frequency badhe to har photon energetic; intensity badhe to photons ki count flux badhti hai.",
            "english": "Light exhibits interference and diffraction as a wave, but exchanges energy in discrete photons. Photon energy E=hν=hc/λ and momentum p=h/λ.\n\nIn the photoelectric effect one photon transfers energy to an electron, with maximum kinetic energy hν−φ above threshold. Intensity mainly changes photon flux, not individual photon energy at fixed frequency.\n\nPlanck’s constant h = 6.626 × 10⁻³⁴ J s; c = 3 × 10⁸ m/s in vacuum. Work function φ is the minimum energy needed to release an electron. Einstein’s equation is Kmax = hν − φ. Threshold frequency ν₀ = φ/h. Below threshold ordinary single-photon emission does not occur even when intensity increases. Interference and diffraction demonstrate wave behaviour; photoelectric and Compton effects demonstrate particle behaviour.",
            "hinglish": "Light kabhi wave jaisa pattern banati hai, kabhi packets mein energy transfer karti hai. Frequency badhe to har photon energetic; intensity badhe to photons ki count flux badhti hai. Photoelectric effect mein work function pehle overcome hota hai.\n\nPlanck constant h = 6.626 × 10⁻³⁴ J s aur vacuum mein c = 3 × 10⁸ m/s. Work function φ electron ko release karne ki minimum energy hai. Photon ki energy se φ subtract karne par maximum kinetic energy milti hai: Kmax = hν − φ. Threshold ν₀ = φ/h se kam frequency par intensity badhane se ordinary single-photon emission nahi hoti. Interference wave nature aur photoelectric effect particle nature dikhata hai.",
            "examples": [
              {
                "question": "Photon energy for λ=620 nm?",
                "solution": "E≈1240 eV·nm/620 nm=2.00 eV.",
                "solutionHi": "1240 ko 620 se divide: 2 eV.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Find photon energy for 500 nm.",
                "solution": "λ = 500 × 10⁻⁹ m. E = hc/λ = 3.976 × 10⁻¹⁹ J. Divide by 1.602 × 10⁻¹⁹ J/eV to obtain 2.48 eV.",
                "solutionHi": "500 nm ko metre mein convert karo. hc/λ = 3.976 × 10⁻¹⁹ J. Electron volt mein divide karne par 2.48 eV.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "E=h\\nu=\\frac{hc}{\\lambda}"
          },
          {
            "title": "de Broglie hypothesis and matter waves",
            "summary": "Matter has a wavelength λ=h/p; nonrelativistically p=mv.",
            "summaryHi": "Sirf light nahi, electrons bhi wave behavior show karte hain. Momentum bada to wavelength chhoti.",
            "english": "Matter has a wavelength λ=h/p; nonrelativistically p=mv. Electron diffraction confirms the wave aspect of matter.\n\nAn electron accelerated through potential V from rest has kinetic energy eV and λ=h/√(2meV) in the nonrelativistic limit. Macroscopic wavelengths are tiny because momentum is large.\n\nFor an electron accelerated from rest through potential V, eV = mv²/2. Multiply by 2m: p² = 2meV. Hence λ = h/√(2meV), or approximately 12.27/√V Å (nonrelativistic). Davisson–Germer diffraction verified electron wave behaviour. Electron microscopes exploit short electron wavelengths.",
            "hinglish": "Sirf light nahi, electrons bhi wave behavior show karte hain. Momentum bada to wavelength chhoti. Electron microscope short wavelength se fine details resolve kar sakta hai.\n\nElectron initially rest mein hai. Potential V se gained energy eV = mv²/2. Dono sides 2m se multiply: p² = 2meV. Isliye λ = h/√(2meV) ≈ 12.27/√V Å. Ye nonrelativistic approximation hai. Davisson–Germer experiment mein electron diffraction ne matter waves verify ki.",
            "examples": [
              {
                "question": "How does electron wavelength change if accelerating voltage quadruples?",
                "solution": "λ∝1/√V, so it halves.",
                "solutionHi": "Voltage 4×, square root 2×, wavelength half.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Electron accelerated through 100 V: wavelength?",
                "solution": "λ = 12.27/√100 = 1.227 Å.",
                "solutionHi": "√100 = 10, toh 12.27/10 = 1.227 Å.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "\\lambda=\\frac{h}{\\sqrt{2meV}}"
          },
          {
            "title": "Heisenberg uncertainty principle",
            "summary": "For position and momentum standard deviations, ΔxΔpₓ≥ℏ/2.",
            "summaryHi": "Electron ko exact point jaisa localize karoge to momentum distribution broad hogi. Ye measurement ki ordinary mistake nahi; wave nature ki mathematical limit hai.",
            "english": "For position and momentum standard deviations, ΔxΔpₓ≥ℏ/2. This is an intrinsic property of quantum states, not merely poor instruments.\n\nA localized wave packet requires a spread of wave numbers, hence momenta. Energy-time uncertainty has a different interpretation and is not simply the same operator relation.\n\nΔx and Δp are standard deviations of position and momentum. For fixed nonrelativistic mass m, Δv ≥ h/(4πmΔx). This is a property of quantum states, not just a limitation of instruments. A narrow position distribution is associated with a broader momentum distribution.",
            "hinglish": "Electron ko exact point jaisa localize karoge to momentum distribution broad hogi. Ye measurement ki ordinary mistake nahi; wave nature ki mathematical limit hai.\n\nΔx position uncertainty, Δp momentum uncertainty hai. Fixed nonrelativistic mass m ke liye Δp = mΔv. Toh Δv ≥ h/(4πmΔx). Ye measuring machine ki weakness nahi, quantum state ki fundamental property hai.",
            "examples": [
              {
                "question": "If Δx=10⁻¹⁰ m, minimum Δpₓ?",
                "solution": "ℏ/(2Δx)≈5.27×10⁻²⁵ kg·m/s.",
                "solutionHi": "ℏ=1.055×10⁻³⁴; 2Δx se divide.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "For an electron with Δx = 10⁻¹⁰ m, find minimum Δv.",
                "solution": "Use m = 9.11 × 10⁻³¹ kg. Δv ≥ 6.626 × 10⁻³⁴/(4π × 9.11 × 10⁻³¹ × 10⁻¹⁰) = 5.79 × 10⁵ m/s.",
                "solutionHi": "Formula mein electron mass aur Δx substitute karo. Minimum Δv ≈ 5.79 × 10⁵ m/s.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "\\Delta x\\,\\Delta p_x\\geq\\frac{\\hbar}{2}",
            "mnemonic": "Tighter position spread → broader momentum spread.",
            "simulation": "uncertainty"
          },
          {
            "title": "Wave function",
            "summary": "A wave function ψ describes a quantum state through complex probability amplitudes.",
            "summaryHi": "ψ khud probability nahi, uska modulus square probability density. Region mein electron milne ki probability integral se.",
            "english": "A wave function ψ describes a quantum state through complex probability amplitudes. Born rule: |ψ(x,t)|² is probability density; integrate over a region for probability.\n\nA normalizable state satisfies ∫|ψ|²dx=1. Physical bound-state wave functions generally obey continuity and boundary conditions imposed by the potential.\n\nBorn interpretation: |Ψ|² is probability density, not probability at a point. Integrate over [a,b] for the probability of finding the particle in that interval. A bound-state wavefunction is single-valued, normalizable and continuous at ordinary finite potential boundaries; its first derivative is also continuous at such boundaries when no singular interaction is present.",
            "hinglish": "ψ khud probability nahi, uska modulus square probability density. Region mein electron milne ki probability integral se. Total probability 1 honi chahiye.\n\nWave function Ψ directly probability nahi. |Ψ|² density hai; a se b tak integral hi probability deta hai. Total integral 1 hona chahiye. Ordinary bound states mein Ψ single-valued, normalizable aur continuous hoti hai; finite ordinary boundaries par first derivative bhi continuous hoti hai.",
            "examples": [
              {
                "question": "Normalize constant ψ=A on 0≤x≤L (as a simple probability amplitude).",
                "solution": "∫₀ᴸ|A|²dx=|A|²L=1, choose A=1/√L. This is a normalization example, not an infinite-well eigenstate.",
                "solutionHi": "Total |A|²L=1 se A=1/√L.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\int_{-\\infty}^{\\infty}|\\Psi|^2\\,dx=1",
            "meme": "ψ: “I am an amplitude.” |ψ|²: “I handle probabilities.”"
          },
          {
            "title": "Schrödinger wave equations",
            "summary": "The time-dependent equation iℏ∂ψ/∂t=−ℏ²∇²ψ/(2m)+Vψ describes nonrelativistic quantum evolution.",
            "summaryHi": "Classical mechanics mein Newton equation, quantum mein Schrödinger equation state evolve karti hai. Potential time independent ho to time factor separate karke energy eigenvalue problem milti hai.",
            "english": "The time-dependent equation iℏ∂ψ/∂t=−ℏ²∇²ψ/(2m)+Vψ describes nonrelativistic quantum evolution. For time-independent V, substitute ψ=φ(r)e^(−iEt/ℏ) to obtain Hφ=Eφ.\n\nThe second derivative represents kinetic energy; V represents potential energy. Boundary conditions determine allowed eigenfunctions and energies.\n\nStart from E = p²/(2m)+V. The quantum operators are Ê = iℏ∂/∂t and p̂ = −iℏ∂/∂x. Their substitution motivates the time-dependent equation (not a rigorous derivation from classical mechanics). For time-independent V, write Ψ(x,t)=ψ(x)e^(−iEt/ℏ). Cancelling the common time factor gives −ℏ²ψ″/(2m)+Vψ=Eψ. Here ℏ=h/(2π), m is particle mass and V potential energy.",
            "hinglish": "Classical mechanics mein Newton equation, quantum mein Schrödinger equation state evolve karti hai. Potential time independent ho to time factor separate karke energy eigenvalue problem milti hai. Boundary conditions important hain.\n\nClassical total energy E = p²/(2m)+V. Quantum operators Ê = iℏ∂/∂t, p̂ = −iℏ∂/∂x use karne se time-dependent equation motivate hoti hai. Agar V time-independent hai, Ψ=ψ(x)e^(−iEt/ℏ) substitute karo. Common exponential cancel karne par −ℏ²ψ″/(2m)+Vψ=Eψ. ℏ=h/(2π), m mass aur V potential energy hai.",
            "examples": [
              {
                "question": "For a free 1D particle with φ=e^(ikx), find E.",
                "solution": "φ″=−k²φ, V=0. Substitute into stationary equation: E=ℏ²k²/(2m).",
                "solutionHi": "Second derivative −k²φ; Hamiltonian apply karne se E=ℏ²k²/2m.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "i\\hbar\\frac{\\partial\\Psi}{\\partial t}=-\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2}+V\\Psi"
          },
          {
            "title": "Particle in a one-dimensional box",
            "summary": "An infinite well of width L has V=0 inside and infinite barriers outside.",
            "summaryHi": "Electron ko ideal box mein confine imagine karo. Wave ends par zero, sirf standing waves fit. n=0 wave everywhere zero, valid state nahi.",
            "english": "An infinite well of width L has V=0 inside and infinite barriers outside. Inside solve φ″+k²φ=0; φ(0)=0 removes cosine, φ(L)=0 gives kL=nπ, n=1,2,… .\n\nNormalization yields √(2/L)sin(nπx/L), energies n²π²ℏ²/(2mL²). Ground-state energy is nonzero because confinement imposes wavelength and momentum.\n\nDERIVATION\nInside 0<x<L, V=0 and ψ″+k²ψ=0, k²=2mE/ℏ². General solution ψ=A sin(kx)+B cos(kx). Boundary ψ(0)=0 forces B=0. Boundary ψ(L)=0 forces sin(kL)=0, hence k=nπ/L, n=1,2,… . Substitution yields Eₙ=n²π²ℏ²/(2mL²)=n²h²/(8mL²). Normalize: A²∫sin²(nπx/L)dx=A²L/2=1, hence A=√(2/L). The ground state is nonzero; energies scale as 1:4:9:16. Applications: quantum wells and dots.",
            "hinglish": "Electron ko ideal box mein confine imagine karo. Wave ends par zero, sirf standing waves fit. n=0 wave everywhere zero, valid state nahi. Box chhota to energy levels farther apart.\n\nDERIVATION\nBox ke andar V=0. ψ″+k²ψ=0, jahan k²=2mE/ℏ². General solution A sin(kx)+B cos(kx). x=0 par ψ=0 se B=0. x=L par ψ=0 se sin(kL)=0, yani k=nπ/L. k² mein substitute karne par Eₙ=n²h²/(8mL²). Normalization mein A²L/2=1, toh A=√(2/L). Ground energy zero nahi; ratio 1:4:9:16. Quantum wells aur dots mein useful.",
            "examples": [
              {
                "question": "What is E₃/E₁ and how does E₁ change if L doubles?",
                "solution": "E₃/E₁=9; doubling L reduces energy to one quarter.",
                "solutionHi": "n square se ratio 9. L square denominator mein, double width par quarter energy.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "For an electron in a 1 nm infinite well, estimate E₁ in eV.",
                "solution": "Use h²/(8mL²), with h=6.626×10⁻³⁴ J·s, m=9.11×10⁻³¹ kg, L=10⁻⁹ m. E₁≈6.02×10⁻²⁰ J≈0.376 eV.",
                "solutionHi": "L metres mein 10⁻⁹, E=h²/8mL². Joules ko 1.602×10⁻¹⁹ se divide: 0.376 eV.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Electron in 1 nm box: E₁ and E₂?",
                "solution": "E₁ = (6.626×10⁻³⁴)²/[8(9.11×10⁻³¹)(10⁻⁹)²] ≈ 6.02×10⁻²⁰ J = 0.376 eV. E₂=4E₁≈1.504 eV.",
                "solutionHi": "L=10⁻⁹ m, n=1 put karo. E₁≈0.376 eV; n=2 par four times, E₂≈1.504 eV.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "E_n=\\frac{n^2h^2}{8mL^2},\\qquad\\psi_n(x)=\\sqrt{\\frac2L}\\sin\\frac{n\\pi x}{L}",
            "diagramFlow": [
              "Infinite-well potential",
              "Solve stationary wave equation inside",
              "Enforce ψ(0)=ψ(L)=0",
              "Discrete standing waves and energies"
            ],
            "simulation": "box",
            "image": "assets/particle-box.svg",
            "imageAlt": "Particle in a one-dimensional box"
          }
        ]
      },
      {
        "id": "u2",
        "title": "Electronic Materials",
        "chapters": [
          {
            "title": "Drude model",
            "summary": "Drude models conduction electrons as classical particles with average collision time τ.",
            "summaryHi": "Electrons field mein drift karte hain aur collisions direction randomize karte hain. Average collision time bada to mobility aur conductivity badhti hai.",
            "english": "Drude models conduction electrons as classical particles with average collision time τ. Under electric field E they acquire mean drift velocity −eτE/m.\n\nCurrent density J=−ne v_d gives conductivity σ=ne²τ/m. The model explains Ohm's law but fails to capture many quantum and thermal properties of real metals.\n\nDERIVATION\nF=−eE and a=−eE/m. In a relaxation-time approximation v_d=−eEτ/m. Current density J=−nev_d=ne²τE/m. Compare J=σE: σ=ne²τ/m, ρ=1/σ, mobility μ=eτ/m. The model explains Ohm’s law but neglects quantum statistics and band structure.",
            "hinglish": "Electrons field mein drift karte hain aur collisions direction randomize karte hain. Average collision time bada to mobility aur conductivity badhti hai. Random thermal speed aur net drift speed alag hain.\n\nDERIVATION\nElectron par F=−eE, acceleration a=−eE/m. Relaxation time τ mein average drift v_d=−eEτ/m. J=−nev_d mein substitute: J=ne²τE/m. Microscopic Ohm law J=σE se σ=ne²τ/m. ρ=1/σ, μ=eτ/m. Quantum band structure explain karne ke liye Drude model insufficient hai.",
            "examples": [
              {
                "question": "If n doubles with m and τ fixed, what happens to conductivity?",
                "solution": "σ∝n, so doubles.",
                "solutionHi": "Carrier density 2×, conductivity 2×.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "n=8×10²⁸ m⁻³, τ=10⁻¹⁴ s. Find σ.",
                "solution": "σ=ne²τ/m ≈ 2.25×10⁷ S/m.",
                "solutionHi": "n, e=1.602×10⁻¹⁹ C, τ aur m=9.11×10⁻³¹ kg put karo. σ≈2.25×10⁷ S/m.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "\\sigma=\\frac{ne^2\\tau}{m},\\quad\\mu=\\frac{e\\tau}{m},\\quad\\rho=\\frac1\\sigma"
          },
          {
            "title": "Energy bands in solids",
            "summary": "In an isolated atom electrons occupy discrete levels.",
            "summaryHi": "Bahut atoms paas aaye to individual levels split hokar bands banate hain. Allowed energy bands ke beech forbidden gap hota hai.",
            "english": "In an isolated atom electrons occupy discrete levels. In a solid, interactions among many atoms split levels into dense allowed bands separated by forbidden gaps.\n\nValence bands contain bonding states; conduction bands contain mobile-carrier states. Occupation and band gap explain conductivity differences.",
            "hinglish": "Bahut atoms paas aaye to individual levels split hokar bands banate hain. Allowed energy bands ke beech forbidden gap hota hai. Electron conduction band mein ho ya partially filled band ho to current contribute kar sakta hai.",
            "examples": [
              {
                "question": "Why does a completely filled band carry no net current under the usual band picture?",
                "solution": "Opposite velocity states cancel; no nearby empty states within that band for redistribution.",
                "solutionHi": "Filled band mein opposite motions cancel aur empty nearby states nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Isolated atomic levels",
              "Many interacting atoms",
              "Split allowed levels",
              "Bands separated by gaps"
            ],
            "image": "assets/energy-bands.svg",
            "imageAlt": "Conduction and valence bands"
          },
          {
            "title": "Conductors, insulators and semiconductors",
            "summary": "Conductors have partially filled or overlapping bands.",
            "summaryHi": "Metal mein carriers easily available; semiconductor mein gap cross karne ke liye energy chahiye; insulator mein gap usually large. Temperature rise se intrinsic semiconductor carriers badhte hain, metals mein scattering badh sakti hai.",
            "english": "Conductors have partially filled or overlapping bands. Semiconductors have a relatively small band gap so thermal excitation creates electrons and holes; doping changes carrier density.\n\nInsulators generally have larger gaps and few mobile carriers under ordinary conditions. There is no universal numerical gap boundary.",
            "hinglish": "Metal mein carriers easily available; semiconductor mein gap cross karne ke liye energy chahiye; insulator mein gap usually large. Temperature rise se intrinsic semiconductor carriers badhte hain, metals mein scattering badh sakti hai.",
            "examples": [
              {
                "question": "Why does intrinsic semiconductor conductivity often rise with temperature?",
                "solution": "More electron-hole pairs are thermally generated; density increase usually outweighs mobility decrease.",
                "solutionHi": "Heat se zyada pairs bante hain, conductivity generally badhti hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Material",
                "Band picture",
                "Carrier behavior"
              ],
              [
                "Conductor",
                "Partly filled or overlapping bands",
                "Many available mobile states"
              ],
              [
                "Semiconductor",
                "Relatively small gap",
                "Thermal and dopant carriers"
              ],
              [
                "Insulator",
                "Usually larger gap",
                "Few mobile carriers ordinarily"
              ]
            ],
            "image": "assets/band-comparison.svg",
            "imageAlt": "Energy-band comparison (schematic)"
          },
          {
            "title": "Density of states",
            "summary": "Density of states g(E) is the number of allowed quantum states per unit energy, often per volume.",
            "summaryHi": "Energy ke har interval mein kitni seats hain = DOS; kitni occupied hain = Fermi probability se decide. Band edge se above 3D parabolic DOS square root se badhta hai.",
            "english": "Density of states g(E) is the number of allowed quantum states per unit energy, often per volume. For a 3D parabolic conduction band g(E)∝√(E−E_c) above E_c.\n\nOccupied states depend on g(E) times Fermi–Dirac probability f(E); carrier density is obtained by integration. DOS is not the same as occupation.\n\nDERIVATION\nIncluding spin, states up to wavevector k number N=Vk³/(3π²). E=ℏ²k²/(2m), so N(E)=V(2m/ℏ²)^(3/2)E^(3/2)/(3π²). Differentiate and divide by V: g(E)=(2m/ℏ²)^(3/2)√E/(2π²). For parabolic semiconductor bands, conduction DOS scales as √(E−Ec), valence DOS as √(Ev−E).",
            "hinglish": "Energy ke har interval mein kitni seats hain = DOS; kitni occupied hain = Fermi probability se decide. Band edge se above 3D parabolic DOS square root se badhta hai.\n\nDERIVATION\nSpin count include karke N=Vk³/(3π²). E=ℏ²k²/(2m) se k nikaalo aur N mein put karo. N(E) ka derivative lo aur V se divide karo: g(E)∝√E. Semiconductor conduction band mein √(E−Ec), valence band mein √(Ev−E). DOS available states batata hai, occupied states nahi.",
            "examples": [
              {
                "question": "At the ideal 3D parabolic conduction edge E=E_c, what is DOS?",
                "solution": "The square-root factor is zero, hence DOS zero at the edge.",
                "solutionHi": "E−Ec zero, DOS zero.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "g(E)=\\frac{1}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\sqrt E",
            "image": "assets/density-states.svg",
            "imageAlt": "Three-dimensional free-electron density of states"
          },
          {
            "title": "Fermi level and Fermi energy",
            "summary": "Fermi level is the electron chemical potential at thermal equilibrium.",
            "summaryHi": "Fermi level energy marker hai jahan equilibrium occupation probability 50% at T>0. Ye necessarily actual allowed state nahi; band gap mein bhi ho sakta hai.",
            "english": "Fermi level is the electron chemical potential at thermal equilibrium. Occupation is f(E)=1/[1+exp((E−E_F)/k_BT)].\n\nAt nonzero temperature f(E_F)=1/2; at zero temperature an ideal Fermi system fills levels up to the Fermi energy. Intrinsic semiconductor Fermi level is near midgap, with possible effective-mass correction.\n\nAt nonzero T, occupation at E=EF is 1/2. At T=0 the distribution is a step (the value exactly at the edge is convention dependent). In a nondegenerate intrinsic semiconductor EF lies approximately mid-gap; donors shift it toward the conduction band and acceptors toward the valence band. The 3D free-electron Fermi energy is ℏ²(3π²n)^(2/3)/(2m).",
            "hinglish": "Fermi level energy marker hai jahan equilibrium occupation probability 50% at T>0. Ye necessarily actual allowed state nahi; band gap mein bhi ho sakta hai. N-type mein generally conduction side ki taraf shift.\n\nNonzero temperature par E=EF ke liye exp(0)=1, f=1/2. T=0 par step distribution hota hai. Intrinsic mein EF roughly gap ke middle mein, N-type mein CB ki taraf aur P-type mein VB ki taraf. Free electron model ka EF density n par depend karta hai.",
            "examples": [
              {
                "question": "At E−E_F=k_BT, find f(E).",
                "solution": "1/(1+e)≈0.269.",
                "solutionHi": "Exponent 1; probability around 27%.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "f(E)=\\frac{1}{1+e^{(E-E_F)/(k_BT)}}",
            "simulation": "fermi"
          },
          {
            "title": "Effective mass",
            "summary": "Electrons in periodic crystals respond to forces according to band dispersion E(k).",
            "summaryHi": "Crystal ka periodic potential electron ki acceleration change karta hai. Us behavior ko effective mass se represent karte hain.",
            "english": "Electrons in periodic crystals respond to forces according to band dispersion E(k). In a 1D parabolic approximation, m*=ℏ²/(d²E/dk²).\n\nPositive curvature gives positive electron effective mass; near a valence maximum holes provide a positive-mass description. Effective mass can be anisotropic and is not a change in electron rest mass.\n\nGroup velocity v=(1/ℏ)dE/dk. Differentiate in time: a=(1/ℏ)(d²E/dk²)(dk/dt). Since F=ℏdk/dt, a=F(d²E/dk²)/ℏ². Compare a=F/m*: m*=ℏ²/(d²E/dk²). Higher positive curvature means smaller effective mass; actual rest mass does not change.",
            "hinglish": "Crystal ka periodic potential electron ki acceleration change karta hai. Us behavior ko effective mass se represent karte hain. Band curvature zyada to mass chhota, mobility often better if scattering same.\n\nv=(1/ℏ)dE/dk ko time se differentiate karo. F=ℏdk/dt substitute karne par a=F(d²E/dk²)/ℏ². a=F/m* compare karne se effective mass formula milta hai. Zyada positive curvature ⇒ kam effective mass. Electron ka actual mass change nahi hota.",
            "examples": [
              {
                "question": "If band curvature doubles, what happens to effective mass?",
                "solution": "It halves, provided other assumptions stay valid.",
                "solutionHi": "Curvature denominator mein, 2× se mass half.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "m^*=\\frac{\\hbar^2}{d^2E/dk^2}"
          }
        ]
      },
      {
        "id": "u3",
        "title": "Semiconductors",
        "chapters": [
          {
            "title": "Intrinsic and extrinsic semiconductors",
            "summary": "Intrinsic material is ideally pure; thermal excitation generates equal electron and hole concentrations n=p=n_i.",
            "summaryHi": "Pure semiconductor mein electron-hole pairs equal. Doping se majority carrier control karte hain.",
            "english": "Intrinsic material is ideally pure; thermal excitation generates equal electron and hole concentrations n=p=n_i. Extrinsic material contains donors or acceptors to control carrier populations.\n\nAt equilibrium in the nondegenerate regime np=n_i². Conductivity is q(nμ_n+pμ_p), where μ are mobilities.\n\nSilicon has four valence electrons and forms four covalent bonds. Thermal excitation creates electron–hole pairs. Intrinsic n=p=ni; ni=√(NcNv)exp(−Eg/2kBT) in the nondegenerate approximation. A hole is a missing electron state, not a proton. Doping introduces suitable impurities to control conductivity.",
            "hinglish": "Pure semiconductor mein electron-hole pairs equal. Doping se majority carrier control karte hain. Doping charge neutrality ko destroy nahi karti; ionized impurities balance mobile charges.\n\nSilicon ke four valence electrons covalent bonds banate hain. Heat se electron CB mein jaata hai aur VB mein hole banta hai. Intrinsic n=p=ni. Hole proton nahi, missing electron state ka effective positive carrier hai. Doping controlled impurities se conductivity modify karti hai.",
            "examples": [
              {
                "question": "If n=10¹⁶ cm⁻³ and n_i=10¹⁰ cm⁻³, find p at equilibrium.",
                "solution": "p=n_i²/n=10⁴ cm⁻³.",
                "solutionHi": "Mass action law: 10²⁰/10¹⁶=10⁴.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "n=p=n_i=\\sqrt{N_CN_V}e^{-E_g/(2k_BT)}"
          },
          {
            "title": "P-type and N-type semiconductors",
            "summary": "A donor impurity in silicon can supply an electron, creating n-type with electrons as majority carriers; acceptors produce holes, creating p-type.",
            "summaryHi": "Silicon ke four valence bonds mein donor extra electron deta hai, acceptor hole create karta hai. N-type negative bulk nahi, P-type positive bulk nahi.",
            "english": "A donor impurity in silicon can supply an electron, creating n-type with electrons as majority carriers; acceptors produce holes, creating p-type. Ionized donors are positive and acceptors negative; the bulk remains approximately neutral. Minority carriers still exist and matter in devices.\n\nDonor atoms provide electrons; acceptor atoms create mobile holes. Bulk N-type and P-type material is normally neutral. For nondegenerate equilibrium np=ni².",
            "hinglish": "Silicon ke four valence bonds mein donor extra electron deta hai, acceptor hole create karta hai. N-type negative bulk nahi, P-type positive bulk nahi. Majority aur minority relative count hain.\n\nDonor extra electron provide karta hai, acceptor mobile hole create karta hai. N-type negative charged block nahi, P-type positive charged block nahi; bulk normally neutral. Equilibrium mein np=ni².",
            "examples": [
              {
                "question": "Which are majority carriers in boron-doped silicon?",
                "solution": "Boron is an acceptor; holes are majority.",
                "solutionHi": "Boron acceptor, holes majority.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "n=10¹⁶ cm⁻³ and ni=10¹⁰ cm⁻³. Find p.",
                "solution": "p=ni²/n=10²⁰/10¹⁶=10⁴ cm⁻³.",
                "solutionHi": "ni ka square karke n se divide karo: p=10⁴ cm⁻³.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "mnemonic": "P → holes; N → electrons; both bulk regions can be neutral.",
            "table": [
              [
                "Property",
                "N-type",
                "P-type"
              ],
              [
                "Impurity",
                "Donor (P, As)",
                "Acceptor (B, Al)"
              ],
              [
                "Majority",
                "Electrons",
                "Holes"
              ],
              [
                "Minority",
                "Holes",
                "Electrons"
              ],
              [
                "Fermi level",
                "Toward CB",
                "Toward VB"
              ]
            ],
            "image": "assets/fermi-doping.svg",
            "imageAlt": "Fermi level shifts with doping"
          },
          {
            "title": "Charge carrier transport",
            "summary": "Drift results from electric field; diffusion results from carrier concentration gradients.",
            "summaryHi": "Field se drift, high concentration se low concentration ki taraf diffusion. Electron motion aur conventional current opposite.",
            "english": "Drift results from electric field; diffusion results from carrier concentration gradients. In 1D conventional currents are J_n=qnμ_nE+qD_n dn/dx and J_p=qpμ_pE−qD_p dp/dx.\n\nAt thermal equilibrium drift and diffusion balance in a junction. Einstein relation D/μ=k_BT/q holds in the nondegenerate regime.\n\nDrift occurs due to electric field E; diffusion due to concentration gradients. Electron velocity vn=−μnE, hole velocity vp=μpE. Jdrift=q(nμn+pμp)E. Electron diffusion Jn=qDn dn/dx; hole diffusion Jp=−qDp dp/dx. Under nondegenerate equilibrium D/μ=kBT/q≈0.0259 V at 300 K. Generation creates electron–hole pairs and recombination removes them.",
            "hinglish": "Field se drift, high concentration se low concentration ki taraf diffusion. Electron motion aur conventional current opposite. Junction equilibrium mein drift current diffusion ko balance karta hai.\n\nDrift electric field se, diffusion concentration difference se hoti hai (perfume ki tarah spread). Electron field ke opposite aur hole field ki direction mein drift karta hai. Jdrift=q(nμn+pμp)E. Diffusion mein electron aur hole current signs alag: qDn dn/dx aur −qDp dp/dx. D/μ=kBT/q≈0.0259 V at 300 K. Generation pairs banata, recombination pairs remove karta hai.",
            "examples": [
              {
                "question": "If uniform n and E=0, what is electron drift-diffusion current?",
                "solution": "Both terms vanish; J_n=0.",
                "solutionHi": "Field zero aur gradient zero, current zero.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\sigma=q(n\\mu_n+p\\mu_p),\\qquad\\frac D\\mu=\\frac{k_BT}{q}"
          },
          {
            "title": "P-N junction",
            "summary": "After p and n regions meet, carriers diffuse and recombine near the boundary, leaving fixed ions.",
            "summaryHi": "P side holes aur N side electrons diffuse karte hain; boundary par fixed ions ki depletion layer banti hai. Internal field diffusion ko oppose karta hai.",
            "english": "After p and n regions meet, carriers diffuse and recombine near the boundary, leaving fixed ions. The depletion region produces an internal electric field and built-in potential.\n\nForward bias reduces the barrier and increases injection; reverse bias increases the barrier and leaves small leakage before breakdown. Ideal diode I=I_s(exp(qV/nk_BT)−1), with ideality factor n.\n\nElectrons diffuse from N to P, holes from P to N, leaving fixed positive donors and negative acceptors. Built-in field balances diffusion at equilibrium. Vbi=(kBT/q)ln(NA ND/ni²) for an ideal abrupt nondegenerate junction. Forward bias lowers barrier; reverse bias raises it. The familiar 0.7 V silicon forward-voltage approximation is not the same as built-in potential.",
            "hinglish": "P side holes aur N side electrons diffuse karte hain; boundary par fixed ions ki depletion layer banti hai. Internal field diffusion ko oppose karta hai.\n\nForward bias barrier kam, reverse barrier zyada. Silicon diode ka 0.7 V sirf rough operating approximation hai.\n\nN se electrons aur P se holes diffuse hote hain. Junction ke paas recombination fixed donor + aur acceptor − ions expose karti hai. Built-in field diffusion oppose karta hai; equilibrium net current zero. Forward bias barrier kam, reverse bias barrier zyada. Silicon 0.7 V sirf circuit approximation hai, built-in potential se confuse mat karo.",
            "examples": [
              {
                "question": "Explain why no net current flows in an unbiased ideal junction at equilibrium.",
                "solution": "Drift and diffusion currents are equal and opposite.",
                "solutionHi": "Dono currents cancel hote hain, carriers ka microscopic motion phir bhi hota hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "I=I_S\\left(e^{qV/(\\eta k_BT)}-1\\right)",
            "diagramFlow": [
              "Carrier diffusion and recombination",
              "Fixed ion charge near interface",
              "Depletion field",
              "Drift balances diffusion at equilibrium"
            ],
            "simulation": "bias",
            "image": "assets/pn-junction.svg",
            "imageAlt": "P-N junction depletion region"
          },
          {
            "title": "Semiconductor and optoelectronic devices",
            "summary": "A diode exploits junction asymmetry; a transistor controls current with another electrical signal.",
            "summaryHi": "Diode one-direction current behavior, transistor control/amplification. LED electrical to light, photodiode light to signal, solar cell light to usable power.",
            "english": "A diode exploits junction asymmetry; a transistor controls current with another electrical signal. An LED converts carrier recombination into light; a photodiode converts absorbed photons into carrier pairs; a solar cell separates photocarriers with a built-in field. Direct-gap materials favor efficient radiative recombination.\n\nLED converts electrical energy to light through radiative recombination. Photodiode converts incident photons into a signal; solar cell converts light into electrical power. BJT and MOSFET enable amplification and switching. For an LED, λ(nm)≈1240/Eg(eV) as an approximate band-gap relation.",
            "hinglish": "Diode one-direction current behavior, transistor control/amplification. LED electrical to light, photodiode light to signal, solar cell light to usable power. Har device mein carrier generation ya recombination ka role hai.\n\nLED electrical energy ko light mein convert karta hai. Photodiode light detect karta hai; solar cell light se electrical power generate karta hai. BJT aur MOSFET switching/amplification mein useful. LED ke liye λ(nm)≈1240/Eg(eV).",
            "examples": [
              {
                "question": "Why is a direct-gap semiconductor often preferred for an LED?",
                "solution": "Electron-hole recombination can emit a photon without requiring a large momentum change via a phonon.",
                "solutionHi": "Direct gap mein momentum match easier, light emission efficient.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "LED with Eg=2 eV: estimate wavelength.",
                "solution": "λ≈1240/2=620 nm (orange-red region).",
                "solutionHi": "1240 ko 2 se divide karo: 620 nm.",
                "source": "Original worked example — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Lasers",
        "chapters": [
          {
            "title": "Spontaneous and stimulated emission",
            "summary": "An excited atom can emit a photon without external prompting (spontaneous emission), with random phase and direction.",
            "summaryHi": "Excited atom khud photon release kare to spontaneous; matching light ke influence se same mode mein photon add ho to stimulated. Laser mein coherent amplification isi se aati hai.",
            "english": "An excited atom can emit a photon without external prompting (spontaneous emission), with random phase and direction. A resonant photon can induce stimulated emission into the same optical mode, adding a coherent photon.\n\nAbsorption excites a lower state. Laser amplification relies on stimulated emission exceeding absorption and losses.",
            "hinglish": "Excited atom khud photon release kare to spontaneous; matching light ke influence se same mode mein photon add ho to stimulated. Laser mein coherent amplification isi se aati hai.",
            "examples": [
              {
                "question": "Which process gives coherent optical amplification?",
                "solution": "Stimulated emission.",
                "solutionHi": "Stimulated emission, same optical mode mein additional photon.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "image": "assets/laser-levels.svg",
            "imageAlt": "Energy levels and emission"
          },
          {
            "title": "Einstein coefficients",
            "summary": "For two levels, upward absorption rate is N₁B₁₂u, stimulated downward rate N₂B₂₁u and spontaneous downward rate N₂A₂₁.",
            "summaryHi": "A spontaneous transition ka rate coefficient; B coefficients radiation-driven absorption/emission ke liye. Population aur energy density multiply karne se transition rate.",
            "english": "For two levels, upward absorption rate is N₁B₁₂u, stimulated downward rate N₂B₂₁u and spontaneous downward rate N₂A₂₁. Here u is spectral energy density per frequency.\n\nThermal equilibrium and Planck distribution yield g₁B₁₂=g₂B₂₁ and A₂₁/B₂₁=8πhν³/c³. Degeneracies g count states at each level.\n\nAt equilibrium N₁B₁₂uν=N₂A₂₁+N₂B₂₁uν. Rearrange uν=A₂₁/[(N₁/N₂)B₁₂−B₂₁]. Using Boltzmann ratio N₁/N₂=(g₁/g₂)e^(hν/kBT), compare with Planck’s law uν=(8πhν³/c³)/(e^(hν/kBT)−1). Matching coefficients gives g₁B₁₂=g₂B₂₁ and A₂₁/B₂₁=8πhν³/c³. For equal degeneracies B₁₂=B₂₁.",
            "hinglish": "A spontaneous transition ka rate coefficient; B coefficients radiation-driven absorption/emission ke liye. Population aur energy density multiply karne se transition rate. Equal degeneracy par B coefficients equal.\n\nEquilibrium par absorption rate = spontaneous + stimulated rate. N₁B₁₂uν=N₂A₂₁+N₂B₂₁uν. uν isolate karo. N₁/N₂=(g₁/g₂)e^(hν/kBT) Boltzmann se substitute karo. Planck distribution ke denominator aur numerator compare karne se g₁B₁₂=g₂B₂₁ aur A₂₁/B₂₁=8πhν³/c³. Equal degeneracy par B₁₂=B₂₁.",
            "examples": [
              {
                "question": "If u doubles at fixed N₂, what happens to stimulated emission rate?",
                "solution": "It doubles; spontaneous rate unchanged.",
                "solutionHi": "Stimulated term u par depend, spontaneous nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "g_1B_{12}=g_2B_{21},\\qquad\\frac{A_{21}}{B_{21}}=\\frac{8\\pi h\\nu^3}{c^3}"
          },
          {
            "title": "Population inversion",
            "summary": "Population inversion means the upper laser level has greater population per degeneracy than the lower one, N₂/g₂>N₁/g₁.",
            "summaryHi": "Normally lower level mein zyada atoms. Laser gain ke liye upper level relative population zyada chahiye.",
            "english": "Population inversion means the upper laser level has greater population per degeneracy than the lower one, N₂/g₂>N₁/g₁. Thermal equilibrium cannot normally produce inversion for positive temperature. Pumping and suitable level lifetimes allow inversion; threshold also requires gain exceeding cavity losses.\n\nPopulation inversion is N₂/g₂ > N₁/g₁. A metastable state has relatively long lifetime. Three-level systems lase to ground state; four-level systems have a lower laser level above ground, often enabling inversion more readily.",
            "hinglish": "Normally lower level mein zyada atoms. Laser gain ke liye upper level relative population zyada chahiye. Pump energy deti hai; metastable state population accumulate karne mein help karti hai.\n\nPopulation inversion ka general condition N₂/g₂ > N₁/g₁ hai. Metastable excited state comparatively long-lived hoti hai. Three-level laser ka lower laser level ground state hai; four-level mein ground se upar, isliye inversion generally easier.",
            "examples": [
              {
                "question": "Why is a long-lived upper laser state useful?",
                "solution": "It permits population accumulation before downward transitions.",
                "solutionHi": "Upper state mein atoms thodi der tikte hain, inversion easier.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Laser fundamentals",
            "summary": "LASER means light amplification by stimulated emission of radiation.",
            "summaryHi": "Laser ordinary bulb jaisa random light nahi. Gain medium stimulated emission amplify karta hai, resonator modes select karta hai.",
            "english": "LASER means light amplification by stimulated emission of radiation. A gain medium, excitation mechanism and optical resonator work together: gain amplifies a selected optical mode, cavity feedback selects modes and output coupling releases part of the light.\n\nTypical properties are directionality, narrow linewidth and coherence. Laser radiation can injure eyes; discuss apparatus theoretically.",
            "hinglish": "Laser ordinary bulb jaisa random light nahi. Gain medium stimulated emission amplify karta hai, resonator modes select karta hai.\n\nProperties: coherence, directionality, narrow spectrum. Real laser equipment ko supervised lab context mein hi discuss/use karna chahiye.",
            "examples": [
              {
                "question": "Contrast an ordinary lamp and a laser.",
                "solution": "Lamp emission is largely incoherent and broad; laser supports coherent amplification and narrower selected modes.",
                "solutionHi": "Lamp random phases, laser selected modes mein coherence.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Ruby laser",
            "summary": "Ruby is a solid-state three-level laser with Cr³⁺ ions in Al₂O₃.",
            "summaryHi": "Ruby crystal mein chromium ions active medium hain. Conceptual levels: excited state, metastable upper, ground lower.",
            "english": "Ruby is a solid-state three-level laser with Cr³⁺ ions in Al₂O₃. Excited ions relax to a metastable level, and stimulated transition to the ground-state manifold gives red light near 694 nm. The three-level scheme requires substantial inversion because the lower laser level is the ground state; conventional ruby lasers are often pulsed.",
            "hinglish": "Ruby crystal mein chromium ions active medium hain. Conceptual levels: excited state, metastable upper, ground lower. Metastable population se red emission; lower ground state hone se inversion demanding.",
            "examples": [
              {
                "question": "Why is ruby classified as a three-level laser?",
                "solution": "Excitation level, metastable upper laser level and ground lower laser level constitute the effective scheme.",
                "solutionHi": "Three energy levels ka role: excitation, upper laser, lower ground.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Excited chromium states",
              "Relaxation to metastable state",
              "Laser transition to lower level"
            ]
          },
          {
            "title": "He-Ne laser",
            "summary": "A helium–neon laser is a gas laser.",
            "summaryHi": "Helium excitation energy neon ko collision se transfer karta hai. Actual laser photon neon transition se aata hai.",
            "english": "A helium–neon laser is a gas laser. Energy transfer from excited helium atoms populates suitable neon levels; neon provides the laser transition, commonly the red 632.8 nm line.\n\nA lower level depopulates to support inversion, and an optical cavity selects modes. It is useful as a conceptual example of collisional energy transfer.",
            "hinglish": "Helium excitation energy neon ko collision se transfer karta hai. Actual laser photon neon transition se aata hai. Gas medium aur energy transfer mechanism ruby se different hai.",
            "examples": [
              {
                "question": "Which species emits the common 632.8 nm laser light?",
                "solution": "Neon, not helium.",
                "solutionHi": "Helium energy transfer karta hai; neon emission deta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Excited helium states",
              "Collisional energy transfer to neon",
              "Neon upper laser states",
              "Stimulated emission (neon)"
            ]
          },
          {
            "title": "Semiconductor laser",
            "summary": "A semiconductor laser uses a junction gain region where injected electrons and holes recombine radiatively.",
            "summaryHi": "Electron-hole recombination se photons; laser mein optical gain aur feedback selected mode ko amplify karte hain. LED aur laser diode same cheez nahi: LED mostly spontaneous, laser stimulated.",
            "english": "A semiconductor laser uses a junction gain region where injected electrons and holes recombine radiatively. Above threshold, stimulated emission and optical feedback dominate; the device can be compact and electrically driven.\n\nDirect band gaps and heterostructure confinement favor gain. Compare an LED, which mainly produces spontaneous emission.",
            "hinglish": "Electron-hole recombination se photons; laser mein optical gain aur feedback selected mode ko amplify karte hain. LED aur laser diode same cheez nahi: LED mostly spontaneous, laser stimulated.",
            "examples": [
              {
                "question": "Why are semiconductor lasers useful in fiber communication?",
                "solution": "Compact electrical modulation and narrow, directed optical output suit information transmission.",
                "solutionHi": "Compact source, optical signal modulation aur directional output communication mein useful.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "beee",
    "title": "Basic Electrical and Electronics Engineering",
    "code": "25ESC-EE-101H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Electric Circuits",
        "chapters": [
          {
            "title": "Voltage, current, resistance and circuit elements",
            "summary": "Voltage is energy transferred per unit charge; current is charge flow per unit time.",
            "summaryHi": "Voltage ko electrical push aur current ko charge flow samjho. Resistance flow oppose karta hai.",
            "english": "Voltage is energy transferred per unit charge; current is charge flow per unit time. Resistance describes opposition to current, with V=IR for an ohmic resistor.\n\nA circuit is a connected set of elements; a closed path permits sustained current. Passive elements absorb or store energy; sources supply or absorb it depending on sign convention.",
            "hinglish": "Voltage ko electrical push aur current ko charge flow samjho. Resistance flow oppose karta hai.\n\nVoltage across element, current through element measure hota hai. Circuit closed hona zaroori hai steady current ke liye.",
            "examples": [
              {
                "question": "A theoretical 6 V source across 3 Ω gives what current?",
                "solution": "I=6/3=2 A.",
                "solutionHi": "V/R=2 A.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "I=\\frac{dq}{dt},\\quad V=IR"
          },
          {
            "title": "Resistors, inductors and capacitors",
            "summary": "A resistor dissipates power i²R.",
            "summaryHi": "R energy heat mein lose karta hai; L magnetic field mein store; C electric field mein. L current change oppose, C voltage change oppose.",
            "english": "A resistor dissipates power i²R. An ideal inductor stores magnetic energy Li²/2 and v=L di/dt; its current cannot jump under finite voltage.\n\nA capacitor stores electric energy Cv²/2 and i=C dv/dt; its voltage cannot jump under finite current. At steady DC an ideal inductor is a short and ideal capacitor an open.\n\nResistor dissipates energy, inductor stores magnetic energy W=LI²/2, capacitor stores electric energy W=CV²/2. L is henry, C farad. In steady ideal DC an inductor is a short and a capacitor an open circuit.",
            "hinglish": "R energy heat mein lose karta hai; L magnetic field mein store; C electric field mein. L current change oppose, C voltage change oppose. Steady DC aur transient ko mix mat karo.\n\nResistor energy dissipate karta hai. Inductor magnetic field mein LI²/2 aur capacitor electric field mein CV²/2 store karta hai. L henry, C farad. Ideal steady DC mein inductor short aur capacitor open jaisa.",
            "examples": [
              {
                "question": "What are ideal L and C impedances at angular frequency ω?",
                "solution": "Z_L=jωL; Z_C=1/(jωC).",
                "solutionHi": "L frequency badhne par oppose zyada, C kam.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "v_R=iR,\\quad v_L=L\\frac{di}{dt},\\quad i_C=C\\frac{dv}{dt}",
            "mnemonic": "L resists changes in current; C resists changes in voltage."
          },
          {
            "title": "Independent and dependent sources",
            "summary": "Independent sources specify voltage or current without reference to another circuit variable.",
            "summaryHi": "Independent source ki value directly specified. Dependent source kisi aur branch ki voltage/current par depend.",
            "english": "Independent sources specify voltage or current without reference to another circuit variable. Dependent sources are controlled by another voltage or current, yielding VCVS, VCCS, CCVS and CCCS.\n\nThey model amplifiers and transistors. Ideal voltage source fixes terminal voltage; ideal current source fixes branch current.",
            "hinglish": "Independent source ki value directly specified. Dependent source kisi aur branch ki voltage/current par depend. Amplifier model mein controlled source useful hai.",
            "examples": [
              {
                "question": "A VCVS has gain 3 and control voltage 2 V. Output?",
                "solution": "3×2=6 V.",
                "solutionHi": "Voltage gain times input =6 V.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Ohm's law, KCL and KVL",
            "summary": "Ohm's law V=IR holds for linear resistance under fixed conditions.",
            "summaryHi": "Node par jitna current enter utna exit; loop par voltage rises aur drops balance. Direction assume kar sakte ho, negative answer means actual opposite.",
            "english": "Ohm's law V=IR holds for linear resistance under fixed conditions. KCL states algebraic current sum at a node is zero (charge conservation).\n\nKVL states algebraic voltage sum around a lumped circuit loop is zero (energy balance, with induced EMF represented properly). Choose consistent polarities; a negative result reverses the assumed direction.\n\nKCL follows charge conservation; KVL is the loop-voltage balance in a lumped circuit. For a junction with 5 A and 3 A entering, 6 A and I leaving, I=2 A.",
            "hinglish": "Node par jitna current enter utna exit; loop par voltage rises aur drops balance. Direction assume kar sakte ho, negative answer means actual opposite. Ohm law individual resistor ke liye use karo.\n\nKCL charge conservation se aata hai; KVL closed loop voltage balance hai. 5 A aur 3 A enter, 6 A aur I leave toh I=5+3−6=2 A.",
            "examples": [
              {
                "question": "At a node 3 A enters, 1 A leaves. Unknown outgoing current?",
                "solution": "KCL: 3−1−I=0, I=2 A.",
                "solutionHi": "Incoming 3, outgoing 1+I, I=2.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "12 V source with 2 Ω and 4 Ω in series: current?",
                "solution": "KVL: 12−2I−4I=0. Hence I=2 A.",
                "solutionHi": "12=6I, toh I=2 A.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "\\sum I=0,\\quad\\sum V=0"
          },
          {
            "title": "DC circuit analysis",
            "summary": "Node analysis uses node voltages relative to a reference and KCL, expressing resistor current (V_a−V_b)/R.",
            "summaryHi": "Node method mein voltage unknown; mesh mein loop current unknown. Shared branch mein mesh currents ka difference.",
            "english": "Node analysis uses node voltages relative to a reference and KCL, expressing resistor current (V_a−V_b)/R. Mesh analysis in planar circuits uses loop currents and KVL; a shared resistor drop depends on the difference of mesh currents.\n\nSolve simultaneous equations and verify power balance. Work with theoretical circuit diagrams, not live wiring.",
            "hinglish": "Node method mein voltage unknown; mesh mein loop current unknown. Shared branch mein mesh currents ka difference. Reference ground choose karo, equations consistent rakho.",
            "examples": [
              {
                "question": "A node is connected to 10 V through 2 Ω and to reference through 3 Ω. Find node voltage.",
                "solution": "(v−10)/2+v/3=0; 5v=30, v=6 V.",
                "solutionHi": "KCL se fractions clear: 3v−30+2v=0; v=6 V.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Choose node reference or mesh currents",
              "Apply KCL or KVL",
              "Solve simultaneous equations",
              "Check directions and units"
            ]
          },
          {
            "title": "Series and parallel circuits",
            "summary": "Series elements share current and their resistances add.",
            "summaryHi": "Series ek path, same current; parallel same two nodes, same voltage. Series equivalent bada, parallel equivalent smallest branch se bhi kam.",
            "english": "Series elements share current and their resistances add. Parallel elements share voltage and reciprocals of resistances add.\n\nFor two parallel resistors R_eq=R₁R₂/(R₁+R₂). Voltage divides in series proportional to R; current divides in parallel inversely to R.\n\nSeries: same current; voltage division V₁=VR₁/(R₁+R₂). Parallel: same voltage; current division I₁=IR₂/(R₁+R₂). Parallel equivalent is smaller than either positive resistance.",
            "hinglish": "Series ek path, same current; parallel same two nodes, same voltage. Series equivalent bada, parallel equivalent smallest branch se bhi kam. Diagram ke nodes check karo.\n\nSeries mein same current, voltage divide. Parallel mein same voltage, current divide. Current divider mein opposite resistor numerator mein aata hai. Parallel equivalent smallest resistance se bhi kam hota hai.",
            "examples": [
              {
                "question": "6 Ω and 3 Ω in parallel: equivalent?",
                "solution": "18/9=2 Ω.",
                "solutionHi": "Product divided by sum =2 Ω.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "R_s=\\sum R_i,\\quad R_p^{-1}=\\sum R_i^{-1}",
            "simulation": "resistors"
          },
          {
            "title": "Superposition, Thevenin's and Norton's theorems",
            "summary": "In a linear network, superposition sums individual voltage or current responses; deactivate other independent voltage sources by short and current sources by open in the mathematical model, keeping dependent sources active.",
            "summaryHi": "Complex linear network ko simple equivalent source bana do. Thevenin voltage-series resistance, Norton current-parallel resistance.",
            "english": "In a linear network, superposition sums individual voltage or current responses; deactivate other independent voltage sources by short and current sources by open in the mathematical model, keeping dependent sources active. Thevenin replaces a linear two-terminal network with V_oc in series with R_th.\n\nNorton uses I_sc in parallel with R_th, with V_th=I_N R_th. Determine resistance using a test source if dependent sources remain; power itself does not superpose.\n\nSuperposition is for linear voltage/current responses, not power directly. Deactivate independent ideal voltage sources by replacing with shorts and current sources with opens in the mathematical model; retain dependent sources. Thevenin open-circuit voltage and equivalent resistance describe a two-terminal network; Norton current is Vth/Rth.",
            "hinglish": "Complex linear network ko simple equivalent source bana do. Thevenin voltage-series resistance, Norton current-parallel resistance.\n\nSuperposition mein individual responses add hote hain, powers nahi. Ye circuit-model calculations hain.\n\nSuperposition voltage/current par valid, power par directly nahi. Mathematical circuit model mein independent ideal V source short, I source open; dependent source active. Thevenin voltage open circuit value; Norton current Vth/Rth.",
            "examples": [
              {
                "question": "A 12 V Thevenin equivalent has 3 Ω series resistance and 3 Ω load. Find load current and Norton current.",
                "solution": "Load current=12/6=2 A; I_N=12/3=4 A.",
                "solutionHi": "Load total 6 Ω, 2 A; Norton current 4 A.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "A conceptual linear two-terminal network has open-circuit voltage 8 V and short-circuit current 2 A. Find equivalents.",
                "solution": "R_th=8/2=4 Ω. Thevenin: 8 V in series with 4 Ω; Norton: 2 A in parallel with 4 Ω.",
                "solutionHi": "Open voltage / short current =4 Ω. Thevenin voltage model, Norton current model.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Vth=12 V, Rth=3 Ω, RL=6 Ω. Find load current and IN.",
                "solution": "IL=12/(3+6)=1.33 A. IN=12/3=4 A.",
                "solutionHi": "Load ke saath series total 9 Ω; IL=1.33 A, IN=4 A.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "V_{th}=V_{oc},\\quad I_N=I_{sc},\\quad V_{th}=I_NR_{th}"
          },
          {
            "title": "Sinusoidal waveforms",
            "summary": "A sinusoid v(t)=V_m sin(ωt+φ) is characterized by peak amplitude V_m, angular frequency ω and phase φ.",
            "summaryHi": "AC waveform periodic up-down curve hai. Peak height amplitude; phase horizontal shift; omega angle per second.",
            "english": "A sinusoid v(t)=V_m sin(ωt+φ) is characterized by peak amplitude V_m, angular frequency ω and phase φ. Phase differences describe lead and lag between signals of equal frequency.\n\nA complete cycle repeats every 2π radians. Sine and cosine differ by π/2.",
            "hinglish": "AC waveform periodic up-down curve hai. Peak height amplitude; phase horizontal shift; omega angle per second. Same frequency waves ka lead/lag compare kar sakte ho.",
            "examples": [
              {
                "question": "What is the peak of v=10 sin(100t+π/4)?",
                "solution": "10 V, angular frequency 100 rad/s, phase π/4.",
                "solutionHi": "Coefficient 10 peak; 100 omega; π/4 phase.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "v(t)=V_m\\sin(\\omega t+\\phi)",
            "image": "assets/sine-wave.svg",
            "imageAlt": "AC sinusoidal waveform"
          },
          {
            "title": "Frequency and time period",
            "summary": "Frequency f counts cycles per second in hertz.",
            "summaryHi": "Ek full oscillation ka time period; ek second mein cycles frequency. 50 Hz matlab 50 cycles per second, period 20 ms.",
            "english": "Frequency f counts cycles per second in hertz. Period T is time per cycle; T=1/f.\n\nAngular frequency ω=2πf rad/s. Phase difference in radians equals ω times a time displacement for signals of the same frequency.",
            "hinglish": "Ek full oscillation ka time period; ek second mein cycles frequency. 50 Hz matlab 50 cycles per second, period 20 ms.",
            "examples": [
              {
                "question": "Find T and ω at 50 Hz.",
                "solution": "T=0.02 s; ω=100π≈314 rad/s.",
                "solutionHi": "1/50=0.02 s; 2π×50=314.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "T=\\frac1f,\\quad\\omega=2\\pi f"
          },
          {
            "title": "Peak, average and RMS values",
            "summary": "RMS is √[(1/T)∫₀ᵀv²dt], the DC-equivalent heating value for a resistor.",
            "summaryHi": "Peak highest value. Average sine full cycle zero because positive-negative cancel.",
            "english": "RMS is √[(1/T)∫₀ᵀv²dt], the DC-equivalent heating value for a resistor. For sine, sin² averages 1/2, giving V_m/√2.\n\nFull-cycle average of sine is zero; half-cycle average is 2V_m/π. Rectified and unrectified waveforms have different averages.\n\nFor a sine, full-cycle average is zero and positive half-cycle average is 2Vm/π. RMS = √[(1/T)∫v²dt]. Substitute v=Vm sinωt; mean sin² over one cycle is 1/2. Therefore Vrms=Vm/√2. RMS represents equivalent resistive heating.",
            "hinglish": "Peak highest value. Average sine full cycle zero because positive-negative cancel.\n\nRMS square, mean, root: heating equivalent. Half-cycle mean 0.637 peak; RMS 0.707 peak for sine.\n\nSine ka complete cycle average zero, positive half average 2Vm/π. RMS mein square → average → root. sin² ka full cycle average 1/2, isliye Vrms=Vm/√2. Same resistive heating ke equivalent value hai.",
            "examples": [
              {
                "question": "A sinusoid has peak 100 V. Find RMS and positive half-cycle average.",
                "solution": "100/√2≈70.71 V; 200/π≈63.66 V.",
                "solutionHi": "RMS 70.71 V; half-cycle average 63.66 V.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "V_{\\rm rms}=\\sqrt{\\frac1T\\int_0^T v^2(t)dt}=\\frac{V_m}{\\sqrt2}"
          },
          {
            "title": "Phasor representation",
            "summary": "A phasor is a complex representation of a sinusoid at a fixed frequency, commonly using RMS magnitude and phase angle.",
            "summaryHi": "Rotating arrow ka fixed snapshot phasor. Magnitude RMS aur angle phase.",
            "english": "A phasor is a complex representation of a sinusoid at a fixed frequency, commonly using RMS magnitude and phase angle. Differentiation corresponds to jω multiplication.\n\nConvert rectangular a+jb to magnitude √(a²+b²) and angle atan2(b,a). Only same-frequency steady-state sinusoids combine directly as phasors.",
            "hinglish": "Rotating arrow ka fixed snapshot phasor. Magnitude RMS aur angle phase.\n\nRectangular form addition ke liye, polar multiplication/division ke liye convenient. Different frequencies ko same phasor sum mat karo.",
            "examples": [
              {
                "question": "Convert 3+j4 to polar.",
                "solution": "Magnitude 5, phase atan2(4,3)≈53.13°.",
                "solutionHi": "3-4-5 triangle, angle 53.13°.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "Z=a+jb=|Z|\\angle\\theta"
          },
          {
            "title": "Single-phase AC circuits",
            "summary": "For series RLC at fixed frequency, Z=R+j(ωL−1/ωC); RMS current phasor I=V/Z.",
            "summaryHi": "AC mein R resist, L current lag, C lead. Reactance sign se phase decide.",
            "english": "For series RLC at fixed frequency, Z=R+j(ωL−1/ωC); RMS current phasor I=V/Z. Inductive net reactance makes current lag; capacitive makes current lead.\n\nSeries resonance occurs at ω₀=1/√LC, where reactances cancel and ideal series impedance is R. Real circuits have losses and limits.\n\nFor series RLC, XL=2πfL and XC=1/(2πfC); Z=R+j(XL−XC), magnitude √[R²+(XL−XC)²]. Phase tanφ=(XL−XC)/R. At resonance XL=XC, fr=1/(2π√LC). ELI/ICE mnemonic: voltage leads inductive current; capacitive current leads voltage.",
            "hinglish": "AC mein R resist, L current lag, C lead. Reactance sign se phase decide.\n\nResonance par XL=XC, net imaginary part zero. Phasor division se current nikaalo.\n\nSeries RLC mein XL=2πfL, XC=1/(2πfC). Z=R+j(XL−XC); magnitude Pythagoras se. Resonance par XL=XC, fr=1/(2π√LC). ELI = E leads I in L, ICE = I leads E in C.",
            "examples": [
              {
                "question": "R=3 Ω, net reactance +4 Ω, V=10 V RMS. Current magnitude?",
                "solution": "Z magnitude 5 Ω, I=2 A, lag angle 53.13°.",
                "solutionHi": "Impedance 5, current 2 A, inductive so lag.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "|Z|=\\sqrt{R^2+(X_L-X_C)^2},\\quad f_r=\\frac1{2\\pi\\sqrt{LC}}",
            "simulation": "ac"
          },
          {
            "title": "Active, reactive and apparent power",
            "summary": "For sinusoidal steady state, complex power S=VI* =P+jQ using RMS phasors.",
            "summaryHi": "Active useful average work; reactive energy aage-peeche; apparent total VA requirement. RMS voltage-current multiply karo, phase angle se P aur Q split.",
            "english": "For sinusoidal steady state, complex power S=VI* =P+jQ using RMS phasors. Active P=VI cosφ watts does net work; reactive Q=VI sinφ var represents reversible energy exchange; apparent |S|=VI VA.\n\nPower triangle satisfies |S|²=P²+Q². Inductive Q positive under passive convention.\n\nWith RMS V,I and phase difference φ, active P=VIcosφ (W), reactive Q=VIsinφ (var), apparent S=VI (VA), S²=P²+Q². Inductive Q is positive by usual load convention; capacitive Q is negative.",
            "hinglish": "Active useful average work; reactive energy aage-peeche; apparent total VA requirement. RMS voltage-current multiply karo, phase angle se P aur Q split.\n\nV aur I RMS hone chahiye. P useful average power W mein, Q reactive var mein, S apparent VA mein. Pythagoras S²=P²+Q². Lagging inductive Q positive, leading capacitive Q negative.",
            "examples": [
              {
                "question": "V=100 V, I=2 A, cosφ=0.8 lagging. Find P,Q,S.",
                "solution": "S=200 VA, P=160 W, sinφ=0.6, Q=120 var.",
                "solutionHi": "200 VA; active 160 W; reactive 120 var.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "100 V, 5 A, 0.8 lagging power factor. Find P,Q,S.",
                "solution": "S=500 VA, P=400 W, sinφ=0.6, Q=300 var.",
                "solutionHi": "S=100×5=500, P=500×0.8=400, Q=500×0.6=300.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "P=VI\\cos\\phi,\\quad Q=VI\\sin\\phi",
            "image": "assets/power-triangle.svg",
            "imageAlt": "AC power triangle"
          },
          {
            "title": "Power factor",
            "summary": "Power factor is P/S; for sinusoidal signals it equals cosφ.",
            "summaryHi": "Same real work ke liye low PF par zyada current chahiye, losses badh sakte hain. Unity PF matlab sinusoidal voltage-current in phase.",
            "english": "Power factor is P/S; for sinusoidal signals it equals cosφ. Lower power factor means larger current for a specified real power and voltage, increasing conductor losses and equipment loading. Reactive compensation can improve displacement factor in an appropriately engineered system; harmonic distortion can also lower true power factor.",
            "hinglish": "Same real work ke liye low PF par zyada current chahiye, losses badh sakte hain. Unity PF matlab sinusoidal voltage-current in phase. Lag/lead sign describe karo, PF ratio nonnegative loads ke liye.",
            "examples": [
              {
                "question": "At P=800 W and S=1000 VA, find PF.",
                "solution": "PF=0.8; phase magnitude arccos(0.8)≈36.87° if sinusoidal.",
                "solutionHi": "800/1000=0.8.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\mathrm{PF}=\\frac{P}{|S|}",
            "meme": "The power triangle: watts do the work; VA brings the whole team."
          },
          {
            "title": "Three-phase balanced circuits",
            "summary": "A balanced three-phase set has equal RMS magnitudes and 120° phase separation.",
            "summaryHi": "Teen same sinusoidal phases 120° apart. Balanced load mein currents equal magnitude aur vector sum zero.",
            "english": "A balanced three-phase set has equal RMS magnitudes and 120° phase separation. Identical phase impedances produce balanced currents; their phasor sum is zero.\n\nTotal real power is 3V_phI_ph cosφ=√3V_LI_L cosφ for balanced loads. It offers smooth total power under ideal sinusoidal balanced conditions.",
            "hinglish": "Teen same sinusoidal phases 120° apart. Balanced load mein currents equal magnitude aur vector sum zero. Total power individual phase power ka triple.",
            "examples": [
              {
                "question": "Balanced load has V_L=400 V, I_L=5 A, PF=0.8. Find real power.",
                "solution": "√3×400×5×0.8≈2771 W.",
                "solutionHi": "Formula apply: around 2.77 kW.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "P=\\sqrt3 V_L I_L\\cos\\phi"
          },
          {
            "title": "Star and delta connections",
            "summary": "In balanced star (Y), each phase connects to a common neutral; V_L=√3V_ph and I_L=I_ph.",
            "summaryHi": "Star mein common centre, delta triangle. Star voltage line-to-line bigger by √3, delta line current bigger by √3.",
            "english": "In balanced star (Y), each phase connects to a common neutral; V_L=√3V_ph and I_L=I_ph. In delta (Δ), phases form a closed triangle; V_L=V_ph and I_L=√3I_ph.\n\nThe √3 follows from subtraction of equal phasors separated by 120°. These are theoretical connection relationships.",
            "hinglish": "Star mein common centre, delta triangle. Star voltage line-to-line bigger by √3, delta line current bigger by √3. Phase values aur line values alag note karo.",
            "examples": [
              {
                "question": "Balanced star with line voltage 400 V: phase voltage?",
                "solution": "400/√3≈231 V.",
                "solutionHi": "Line voltage √3 se divide, 231 V.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "V_{L,Y}=\\sqrt3V_{ph},\\quad I_{L,\\Delta}=\\sqrt3 I_{ph}",
            "table": [
              [
                "Balanced connection",
                "Line voltage",
                "Line current"
              ],
              [
                "Star",
                "√3 × phase voltage",
                "Phase current"
              ],
              [
                "Delta",
                "Phase voltage",
                "√3 × phase current"
              ]
            ],
            "mnemonic": "Star: √3 on voltage. Delta: √3 on current."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Transformers",
        "chapters": [
          {
            "title": "Construction and working principle",
            "summary": "A transformer transfers AC electrical energy between windings through mutual magnetic flux in a core.",
            "summaryHi": "Primary AC se changing magnetic flux, secondary mein induced voltage. Windings electrically separate ho sakti hain but magnetically linked.",
            "english": "A transformer transfers AC electrical energy between windings through mutual magnetic flux in a core. Alternating primary flux induces EMF in both windings by Faraday's law.\n\nLaminated magnetic cores reduce eddy-current losses; insulation separates windings. It changes voltage/current level without changing frequency; steady DC is not the normal operating principle.",
            "hinglish": "Primary AC se changing magnetic flux, secondary mein induced voltage. Windings electrically separate ho sakti hain but magnetically linked.\n\nCore flux path provide karta hai. Frequency same rehti hai.",
            "examples": [
              {
                "question": "Why does steady DC not provide normal transformer action?",
                "solution": "After transients, flux is constant, so induced secondary EMF is zero.",
                "solutionHi": "Flux change nahi, Faraday EMF zero.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Alternating primary current",
              "Changing shared magnetic flux",
              "Induced secondary EMF",
              "Energy transfer to secondary load"
            ],
            "image": "assets/transformer.svg",
            "imageAlt": "Transformer principle"
          },
          {
            "title": "Ideal and practical transformers",
            "summary": "An ideal transformer assumes no winding resistance, leakage flux or core loss and infinite permeability.",
            "summaryHi": "Ideal model perfect transfer, practical mein resistance, leakage aur core losses. Ideal voltage step-up ke saath current step-down hota hai, energy free mein nahi banti.",
            "english": "An ideal transformer assumes no winding resistance, leakage flux or core loss and infinite permeability. Voltage ratio equals turns ratio, current ratio inverse, input power equals output. Practical transformers require magnetizing current and have copper/core losses, leakage reactance and voltage regulation.",
            "hinglish": "Ideal model perfect transfer, practical mein resistance, leakage aur core losses. Ideal voltage step-up ke saath current step-down hota hai, energy free mein nahi banti.",
            "examples": [
              {
                "question": "Ideal turns ratio N₂/N₁=2, primary current 4 A. Secondary current?",
                "solution": "2 A for corresponding ideal load current.",
                "solutionHi": "Voltage double, current half.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\frac{V_2}{V_1}=\\frac{N_2}{N_1}=\\frac{I_1}{I_2}"
          },
          {
            "title": "EMF equation and transformation ratio",
            "summary": "For sinusoidal flux Φ=Φ_m sinωt, induced EMF e=−N dΦ/dt has peak NωΦ_m.",
            "summaryHi": "Faraday law se flux differentiate karo: peak N×omega×Phi. RMS mein √2 se divide, 2π/√2=4.44.",
            "english": "For sinusoidal flux Φ=Φ_m sinωt, induced EMF e=−N dΦ/dt has peak NωΦ_m. RMS divides by √2, yielding E=4.44 f N Φ_m.\n\nSame core flux gives E₂/E₁=N₂/N₁. This equation assumes sinusoidal core flux and RMS EMF.\n\nFor sinusoidal flux Φ=Φm sinωt, Faraday gives e=−NωΦm cosωt. Peak Em=NωΦm; RMS E=2πfNΦm/√2=4.44fNΦm. Ideal transformer V₂/V₁=N₂/N₁=I₁/I₂.",
            "hinglish": "Faraday law se flux differentiate karo: peak N×omega×Phi. RMS mein √2 se divide, 2π/√2=4.44. Turns zyada to EMF zyada, frequency same.\n\nFlux sinusoidal assume karo. e=−N dΦ/dt, differentiation se e=−NωΦm cosωt. Peak NωΦm ko √2 se divide karo. E=4.44fNΦm. Ideal turns ratio voltage ratio ke equal aur current ratio inverse.",
            "examples": [
              {
                "question": "Find induced RMS EMF for N=100, f=50 Hz, Φ_m=0.001 Wb.",
                "solution": "4.44×50×100×0.001=22.2 V.",
                "solutionHi": "Direct substitution se 22.2 V.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Ideal ratio N₂/N₁=0.5, V₁=12 V, I₂=2 A.",
                "solution": "V₂=6 V; I₁=V₂I₂/V₁=1 A.",
                "solutionHi": "Voltage half 6 V; ideal power equal, I₁=1 A.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "E=4.44fN\\Phi_m,\\quad\\frac{V_2}{V_1}=\\frac{N_2}{N_1}=\\frac{I_1}{I_2}"
          },
          {
            "title": "Transformer losses",
            "summary": "Copper loss is I₁²R₁+I₂²R₂ and increases approximately with load squared.",
            "summaryHi": "Copper heat load current ke square par; core loss fixed V,f par nearly constant. Hysteresis repeated magnetization, eddy currents core mein circulating currents.",
            "english": "Copper loss is I₁²R₁+I₂²R₂ and increases approximately with load squared. Core loss comprises hysteresis and eddy currents, approximately constant at fixed voltage and frequency.\n\nStray and dielectric losses may also matter. Laminations and suitable magnetic materials reduce core losses.",
            "hinglish": "Copper heat load current ke square par; core loss fixed V,f par nearly constant. Hysteresis repeated magnetization, eddy currents core mein circulating currents. Dono ko alag classify karo.",
            "examples": [
              {
                "question": "If load current halves, what happens to copper loss?",
                "solution": "One quarter, assuming winding resistance constant.",
                "solutionHi": "Current half, I² loss quarter.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Equivalent circuit",
            "summary": "A practical transformer model uses series winding resistances and leakage reactances plus a shunt magnetizing reactance and core-loss resistance.",
            "summaryHi": "Real transformer ko R, X aur shunt branch se model karo. Secondary impedance primary side par a² times dikhti hai.",
            "english": "A practical transformer model uses series winding resistances and leakage reactances plus a shunt magnetizing reactance and core-loss resistance. Refer secondary impedance to primary by multiplying by a², a=N₁/N₂; refer primary to secondary by dividing by a². This allows circuit analysis on one side without changing physical loss accounting.",
            "hinglish": "Real transformer ko R, X aur shunt branch se model karo. Secondary impedance primary side par a² times dikhti hai. Voltage ratio a, impedance ratio a²; confuse mat karo.",
            "examples": [
              {
                "question": "a=5 and secondary load 2 Ω. Referred primary load?",
                "solution": "25×2=50 Ω.",
                "solutionHi": "a²=25, multiply 2 gives 50 Ω.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "Z_2'=a^2Z_2"
          },
          {
            "title": "Phasor diagrams",
            "summary": "Transformer phasors show relative phase of voltage, induced EMF, flux, magnetizing current and load current.",
            "summaryHi": "Reference phasor choose karo, phase angles follow karo. I×R current ke direction mein, jIX 90° lead.",
            "english": "Transformer phasors show relative phase of voltage, induced EMF, flux, magnetizing current and load current. With a consistent induced EMF convention, induced EMF is in quadrature with flux; applied primary voltage nearly balances its back EMF.\n\nIn a referred equivalent circuit, V=E+I(R+jX) under chosen passive convention. Resistive drop is in phase with current; reactive drop leads it by 90°.",
            "hinglish": "Reference phasor choose karo, phase angles follow karo. I×R current ke direction mein, jIX 90° lead.\n\nLagging/leading load se resulting terminal voltage different. Arrow polarity clearly label karna exam mein important hai.",
            "examples": [
              {
                "question": "What is the phase relation between I and jXI for positive X?",
                "solution": "jXI leads I by 90°.",
                "solutionHi": "j multiply means +90° rotation.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Open-circuit and short-circuit tests",
            "summary": "In the standard theoretical equivalent-circuit interpretation, open-circuit measurements estimate core loss and shunt parameters because load current is absent.",
            "summaryHi": "OC data se mostly core loss/shunt branch; SC data se series impedance aur copper loss. Exam mein given readings use karo.",
            "english": "In the standard theoretical equivalent-circuit interpretation, open-circuit measurements estimate core loss and shunt parameters because load current is absent. Short-circuit measurements under a controlled reduced-voltage laboratory condition estimate series impedance and copper loss at the specified current, with core loss often neglected. These are analyses of provided readings, not instructions for performing hazardous electrical tests.",
            "hinglish": "OC data se mostly core loss/shunt branch; SC data se series impedance aur copper loss. Exam mein given readings use karo. Physical tests sirf qualified supervised lab ke liye hote hain.",
            "examples": [
              {
                "question": "Given a reported SC reading of 40 V, 10 A and 200 W, find equivalent Z,R,X.",
                "solution": "Z=4 Ω; R=200/100=2 Ω; X=√(16−4)=3.46 Ω.",
                "solutionHi": "Given data par Z=V/I, R=P/I², X square-root difference.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "Z_{eq}=V/I,\\quad R_{eq}=P/I^2"
          },
          {
            "title": "Transformer efficiency",
            "summary": "Efficiency η=P_out/(P_out+P_loss).",
            "summaryHi": "Useful output divided by total input. Load half ho to copper loss quarter.",
            "english": "Efficiency η=P_out/(P_out+P_loss). At load fraction x and PF cosφ, P_out=xS_rated cosφ and copper loss x²P_cu,FL. With fixed core loss, maximum efficiency at fixed PF occurs when variable copper loss equals core loss; differentiation of loss/output gives x=√(P_core/P_cu,FL).\n\nEfficiency η=Pout/(Pout+losses)×100%. At fraction x of rated load, copper loss x²Pcu,FL and approximately constant iron loss Pi. Maximum efficiency occurs when copper loss equals iron loss under these assumptions.",
            "hinglish": "Useful output divided by total input. Load half ho to copper loss quarter. Max efficiency condition core loss=copper loss, not necessarily full load.\n\nEfficiency = output/(output+losses)×100. Fraction x par copper loss x²Pcu,FL; iron loss approximately constant. Maximum efficiency condition copper loss = iron loss.",
            "examples": [
              {
                "question": "20 kVA, PF 0.9, core 240 W, full-load copper 375 W. Full-load η?",
                "solution": "Output 18,000 W; η=18000/18615≈96.70%. Max-efficiency load fraction √(240/375)=0.8.",
                "solutionHi": "Output 20k×0.9=18k W; losses 615 W, efficiency 96.70%.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "A 10 kVA transformer at 0.8 power factor has 100 W core loss and 400 W full-load copper loss. Find half-load efficiency.",
                "solution": "At x=0.5, output=0.5×10000×0.8=4000 W, copper=0.25×400=100 W. Input=4200 W; η≈95.24%.",
                "solutionHi": "Half load copper quarter=100 W; core 100 W; output 4000 W; 4000/4200=95.24%.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Output 900 W, total loss 100 W.",
                "solution": "η=900/(900+100)×100=90%.",
                "solutionHi": "Total input 1000 W, efficiency 90%.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "\\eta=\\frac{xS\\cos\\phi}{xS\\cos\\phi+P_c+x^2P_{cu}}",
            "diagramFlow": [
              "Find real output power",
              "Calculate core + load-dependent copper loss",
              "Find input power",
              "Output / input"
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Electronic Devices",
        "chapters": [
          {
            "title": "Semiconductor fundamentals",
            "summary": "A semiconductor has an energy gap and carrier concentration controllable by temperature and doping.",
            "summaryHi": "Silicon conductivity metal aur insulator ke beech controllable hai. Electron conduction band, hole valence band ka missing electron state.",
            "english": "A semiconductor has an energy gap and carrier concentration controllable by temperature and doping. Electrons and holes both carry current.\n\nDonors produce n-type; acceptors p-type. Conductivity depends on carrier concentrations and mobilities, σ=q(nμ_n+pμ_p).",
            "hinglish": "Silicon conductivity metal aur insulator ke beech controllable hai. Electron conduction band, hole valence band ka missing electron state. Doping majority carrier change karta hai.",
            "examples": [
              {
                "question": "What is majority carrier in p-type silicon?",
                "solution": "Holes.",
                "solutionHi": "Acceptor doping holes majority banati hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\sigma=q(n\\mu_n+p\\mu_p)"
          },
          {
            "title": "P-N junction diode",
            "summary": "A diode uses a depletion region and internal potential at the interface of p- and n-type materials.",
            "summaryHi": "Junction boundary par depletion layer banti hai. Barrier change se current control hota hai.",
            "english": "A diode uses a depletion region and internal potential at the interface of p- and n-type materials. Carrier diffusion leaves fixed ions; equilibrium drift balances diffusion.\n\nApplied bias changes injection, giving nonlinear asymmetric current. Diode is not a perfect switch in practical devices.",
            "hinglish": "Junction boundary par depletion layer banti hai. Barrier change se current control hota hai. Forward mein easily conduct, reverse mein small leakage before breakdown.",
            "examples": [
              {
                "question": "What is the depletion region?",
                "solution": "A region depleted of most mobile carriers, containing fixed ionized dopants.",
                "solutionHi": "Mobile carriers kam, fixed ions bache.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Forward and reverse bias",
            "summary": "Forward bias lowers junction barrier and narrows depletion region, increasing carrier injection.",
            "summaryHi": "P side N ke relative positive ho to forward; barrier kam. Reverse mein opposite, depletion width badhti hai.",
            "english": "Forward bias lowers junction barrier and narrows depletion region, increasing carrier injection. Reverse bias raises barrier and widens depletion, leaving small leakage until breakdown. Bias is defined by p-side potential relative to n-side; diode voltage is not a universal constant.",
            "hinglish": "P side N ke relative positive ho to forward; barrier kam. Reverse mein opposite, depletion width badhti hai. 0.7 V silicon ka rough model hai, exact law nahi.",
            "examples": [
              {
                "question": "Does reverse bias normally increase depletion width?",
                "solution": "Yes, before breakdown.",
                "solutionHi": "Reverse field barrier ko increase karta hai, width badhti hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "V-I characteristics",
            "summary": "Ideal diode equation I=I_s[e^(V/(nV_T))−1] with V_T=kT/q explains exponential forward current and small reverse saturation.",
            "summaryHi": "Graph forward exponential rise, reverse small leakage, breakdown region. Knee voltage approximate model.",
            "english": "Ideal diode equation I=I_s[e^(V/(nV_T))−1] with V_T=kT/q explains exponential forward current and small reverse saturation. Practical forward voltage depends on current, material and temperature; reverse breakdown causes large current magnitude. A graph must label forward and reverse scales and breakdown region.",
            "hinglish": "Graph forward exponential rise, reverse small leakage, breakdown region. Knee voltage approximate model. Current ko fixed 0.7 V rule se universally predict nahi kar sakte.",
            "examples": [
              {
                "question": "At room temperature, increasing forward voltage by nV_T ln10 approximately changes large forward current how?",
                "solution": "Tenfold under ideal exponential approximation.",
                "solutionHi": "Exponent ln10 increase, current 10×.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "I=I_s(e^{V/(nV_T)}-1)"
          },
          {
            "title": "Rectification",
            "summary": "Rectifiers convert alternating input into unidirectional pulsating output.",
            "summaryHi": "AC ki negative half ko block ya flip karke pulsating DC milta hai. Half-wave sirf ek half, full-wave dono.",
            "english": "Rectifiers convert alternating input into unidirectional pulsating output. Half-wave uses one half-cycle; full-wave uses both, with a bridge conceptually redirecting the negative half-cycle.\n\nIdeal sine average outputs V_m/π and 2V_m/π respectively; ripple frequency is f and 2f. Filtering reduces ripple; analyze abstract low-voltage models, not mains construction.\n\nHalf-wave rectification uses one half-cycle, full-wave uses both. For ideal sinusoidal rectification, Vavg=Vm/π and 2Vm/π respectively. Ripple frequency is f versus 2f. Filtering reduces ripple; rectification alone does not make perfectly constant DC.",
            "hinglish": "AC ki negative half ko block ya flip karke pulsating DC milta hai. Half-wave sirf ek half, full-wave dono. Full-wave ripple twice frequency, filtering smoother output de sakti hai.\n\nHalf-wave ek half cycle, full-wave dono half cycles use karta hai. Ideal average Vm/π vs 2Vm/π. Ripple frequency f vs 2f. Filter ripple kam karta hai; output perfectly constant DC automatically nahi.",
            "examples": [
              {
                "question": "Ideal full-wave rectified 10 V peak sine: average output?",
                "solution": "20/π≈6.37 V.",
                "solutionHi": "2Vm/π=6.37 V.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "V_{dc,FW}=\\frac{2V_m}{\\pi}",
            "diagramFlow": [
              "Alternating waveform",
              "Rectification stage",
              "Unidirectional pulsating waveform",
              "Filtering (conceptual)"
            ],
            "table": [
              [
                "Property",
                "Half-wave",
                "Full-wave"
              ],
              [
                "Average",
                "Vm/π",
                "2Vm/π"
              ],
              [
                "Ripple frequency",
                "f",
                "2f"
              ],
              [
                "Ideal maximum efficiency",
                "40.6%",
                "81.2%"
              ]
            ],
            "simulation": "rectifier",
            "image": "assets/rectifier-waveforms.svg",
            "imageAlt": "Ideal AC, half-wave and full-wave waveforms"
          },
          {
            "title": "LED",
            "summary": "A light-emitting diode converts electrical carrier injection into light through radiative electron-hole recombination.",
            "summaryHi": "Electron-hole recombine karte hain to photon release ho sakta hai. Bandgap color decide karta hai.",
            "english": "A light-emitting diode converts electrical carrier injection into light through radiative electron-hole recombination. Photon energy is approximately band-gap energy, setting wavelength.\n\nDirect-gap materials generally improve emission efficiency. LEDs have forward-current and thermal limits.",
            "hinglish": "Electron-hole recombine karte hain to photon release ho sakta hai. Bandgap color decide karta hai. LED diode hai, ordinary lamp jaisa resistor nahi.",
            "examples": [
              {
                "question": "Approximate photon wavelength for 2 eV gap?",
                "solution": "λ≈1240/2=620 nm.",
                "solutionHi": "1240 eV·nm divided by 2 eV, 620 nm.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "BJT, NPN and PNP transistors",
            "summary": "A BJT has emitter, base and collector with two junctions.",
            "summaryHi": "Emitter carriers inject, base control, collector collect. NPN electrons, PNP holes mainly.",
            "english": "A BJT has emitter, base and collector with two junctions. In forward-active operation emitter injects carriers, thin base allows most to reach collector; collector current is approximately βI_B.\n\nNPN uses electrons primarily, PNP holes. I_E=I_C+I_B in magnitude, and β varies with conditions.\n\nBJT emitter, base and collector currents satisfy IE=IB+IC (magnitudes). α=IC/IE, β=IC/IB and β=α/(1−α). NPN emitter arrow points out, PNP points in.",
            "hinglish": "Emitter carriers inject, base control, collector collect. NPN electrons, PNP holes mainly.\n\nBase current small ho sakta hai but collector current controlled large. Beta fixed universal value nahi.\n\nEmitter, base, collector currents: IE=IB+IC. α=IC/IE, β=IC/IB. α se β=α/(1−α). NPN arrow Not Pointing iN (out), PNP points in.",
            "examples": [
              {
                "question": "For β=100 and I_B=20 µA in active model, I_C?",
                "solution": "2 mA.",
                "solutionHi": "100×20 µA=2000 µA=2 mA.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "β=100 and IB=20 μA. Find IC in active model.",
                "solution": "IC=βIB=2000 μA=2 mA.",
                "solutionHi": "100×20 μA = 2 mA.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "I_E=I_C+I_B,\\quad I_C\\approx\\beta I_B"
          },
          {
            "title": "CB, CE and CC configurations",
            "summary": "BJT configurations are named by the terminal common to input and output.",
            "summaryHi": "CB mein base common, CE mein emitter, CC mein collector. CE amplifier often phase invert; CC buffer, output emitter input follow.",
            "english": "BJT configurations are named by the terminal common to input and output. Common-base: low input resistance, current gain α below one; common-emitter: voltage and current gain with inversion; common-collector: emitter follower, voltage gain near one and impedance buffering. Characteristics depend on bias and load.",
            "hinglish": "CB mein base common, CE mein emitter, CC mein collector. CE amplifier often phase invert; CC buffer, output emitter input follow. CB current gain near but below 1.",
            "examples": [
              {
                "question": "Which configuration is a typical voltage buffer?",
                "solution": "Common collector/emitter follower.",
                "solutionHi": "CC, voltage gain near 1 aur impedance transformation.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Configuration",
                "Typical characteristic"
              ],
              [
                "CB",
                "Low input resistance; α < 1"
              ],
              [
                "CE",
                "Current and voltage gain; inversion"
              ],
              [
                "CC",
                "Voltage follower; buffer"
              ]
            ]
          },
          {
            "title": "Transistor as a switch",
            "summary": "A simplified BJT switch has cutoff (negligible collector current) and saturation (both junctions forward-biased, low collector-emitter drop).",
            "summaryHi": "Cutoff OFF, saturation ON model. Amplifier active region mein operate karta hai, switch mostly extremes.",
            "english": "A simplified BJT switch has cutoff (negligible collector current) and saturation (both junctions forward-biased, low collector-emitter drop). Forward-active operation is intermediate and useful for amplification. Digital switching abstracts these states as off and on; practical devices have finite switching time and power limits.",
            "hinglish": "Cutoff OFF, saturation ON model. Amplifier active region mein operate karta hai, switch mostly extremes. Real switch ideal zero resistance nahi.",
            "examples": [
              {
                "question": "Which BJT region is used for the off state?",
                "solution": "Cutoff.",
                "solutionHi": "Cutoff mein current negligible.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "MOSFET fundamentals and operation",
            "summary": "A MOSFET is a field-effect transistor with insulated gate controlling a channel between source and drain.",
            "summaryHi": "Gate electric field channel control karta hai, base current jaisa steady input nahi. Threshold ke upar n-channel form ho sakta hai.",
            "english": "A MOSFET is a field-effect transistor with insulated gate controlling a channel between source and drain. In an enhancement nMOS, gate voltage above threshold supports an inversion channel; region depends on V_DS relative to overdrive V_GS−V_T.\n\nGate draws little steady DC current but has capacitance. It is central to CMOS logic.",
            "hinglish": "Gate electric field channel control karta hai, base current jaisa steady input nahi. Threshold ke upar n-channel form ho sakta hai. Gate capacitance switch hote waqt charge/discharge hoti hai.",
            "examples": [
              {
                "question": "Why is MOSFET gate current small in steady ideal model?",
                "solution": "Gate is insulated from channel.",
                "solutionHi": "Insulating oxide DC path block karta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Digital Electronics",
        "chapters": [
          {
            "title": "Decimal, binary, octal and hexadecimal systems",
            "summary": "Positional number systems use base b with digits 0…b−1; value is Σdᵢbⁱ.",
            "summaryHi": "Har digit ki value position ke base power par depend. Binary 0/1; octal 0-7; hex 0-9,A-F.",
            "english": "Positional number systems use base b with digits 0…b−1; value is Σdᵢbⁱ. Decimal base 10, binary 2, octal 8, hex 16 with A…F for 10…15. Binary aligns with digital logic; octal and hex compact groups of 3 and 4 bits.",
            "hinglish": "Har digit ki value position ke base power par depend. Binary 0/1; octal 0-7; hex 0-9,A-F. Hex ek digit mein 4 bits represent karta hai.",
            "examples": [
              {
                "question": "Convert (2F)₁₆ to decimal.",
                "solution": "2×16+15=47.",
                "solutionHi": "F=15, 32+15=47.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "N=\\sum_i d_i b^i"
          },
          {
            "title": "Number system conversions",
            "summary": "Decimal integers convert to base b by repeated division and reading remainders in reverse.",
            "summaryHi": "Decimal integer ko base se repeatedly divide karo; remainders bottom to top. Fraction mein multiply, top to bottom.",
            "english": "Decimal integers convert to base b by repeated division and reading remainders in reverse. Fractions use repeated multiplication and read integer parts in order, potentially repeating. Binary to octal or hex groups bits from radix point in threes or fours, padding zeros as needed.\n\nFor decimal integer conversion divide repeatedly by target base and read remainders in reverse. For binary→octal group in threes; binary→hex group in fours. Example 110101₂=65₈=35₁₆=53₁₀.",
            "hinglish": "Decimal integer ko base se repeatedly divide karo; remainders bottom to top. Fraction mein multiply, top to bottom. Binary-to-hex 4 bits groups.\n\nRepeated division karo, remainders bottom se top. Binary to octal 3-bit grouping; hex 4-bit grouping. Example 110101₂ =65₈=35₁₆=53₁₀.",
            "examples": [
              {
                "question": "Convert 45 decimal to binary and hex.",
                "solution": "45=32+8+4+1, binary 101101; pad 0010 1101, hex 2D.",
                "solutionHi": "32+8+4+1; binary 101101, groups 0010 1101 =2D.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "simulation": "bases"
          },
          {
            "title": "Binary addition and subtraction",
            "summary": "Binary addition uses 0+0=0, 0+1=1, 1+1=10; carry moves left.",
            "summaryHi": "Decimal jaise carry but base 2: 1+1 gives sum 0 carry 1. Borrow mein ek left bit worth 2 hota hai.",
            "english": "Binary addition uses 0+0=0, 0+1=1, 1+1=10; carry moves left. Subtraction uses borrowing, where 10₂−1₂=1₂.\n\nFixed-width results may overflow; signed and unsigned interpretations differ. Two's complement enables subtraction via addition.",
            "hinglish": "Decimal jaise carry but base 2: 1+1 gives sum 0 carry 1. Borrow mein ek left bit worth 2 hota hai. Width fix ho to overflow check karo.",
            "examples": [
              {
                "question": "Add 1011₂+0110₂.",
                "solution": "11+6=17, binary 10001.",
                "solutionHi": "Bit carry propagate: 10001.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "1's and 2's complement",
            "summary": "One's complement flips each bit; two's complement adds one modulo 2ⁿ.",
            "summaryHi": "Bits flip = 1's complement. Flip+1 = 2's complement.",
            "english": "One's complement flips each bit; two's complement adds one modulo 2ⁿ. In n-bit two's-complement signed representation, range is −2^(n−1) to 2^(n−1)−1. To subtract B from A, add two's complement of B and discard carry beyond n bits, checking signed overflow separately.",
            "hinglish": "Bits flip = 1's complement. Flip+1 = 2's complement. Fixed width essential; MSB signed representation mein negative weight rakhta hai.",
            "examples": [
              {
                "question": "Represent −5 in 8-bit two's complement.",
                "solution": "+5=00000101; invert 11111010; add 1 →11111011.",
                "solutionHi": "00000101 flip then +1 gives 11111011.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Boolean algebra and simplification",
            "summary": "Boolean variables are 0 or 1; operations AND (product), OR (sum), NOT (complement).",
            "summaryHi": "Boolean arithmetic ordinary arithmetic nahi: 1+1=1 for OR. Absorption se redundant terms hatao.",
            "english": "Boolean variables are 0 or 1; operations AND (product), OR (sum), NOT (complement). Identities include X+X=X, XX=X, X+X′=1, XX′=0, and absorption X+XY=X.\n\nDe Morgan: (XY)′=X′+Y′, (X+Y)′=X′Y′. Simplification reduces gate count while preserving truth table.",
            "hinglish": "Boolean arithmetic ordinary arithmetic nahi: 1+1=1 for OR. Absorption se redundant terms hatao. De Morgan mein complement brackets open karte waqt AND/OR swap.",
            "examples": [
              {
                "question": "Simplify A+AB.",
                "solution": "A(1+B)=A×1=A.",
                "solutionHi": "A common, OR with 1 gives 1, result A.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "A+AB=A,\\quad\\overline{AB}=\\bar A+\\bar B"
          },
          {
            "title": "SOP and POS",
            "summary": "Sum of products (SOP) ORs AND terms; product of sums (POS) ANDs OR terms.",
            "summaryHi": "SOP mein AND groups OR se join; POS mein OR groups AND se join. Truth table ke 1 rows minterms, 0 rows maxterms.",
            "english": "Sum of products (SOP) ORs AND terms; product of sums (POS) ANDs OR terms. Canonical SOP is sum of minterms for rows where function=1; canonical POS product of maxterms for rows where function=0.\n\nEach canonical term contains every variable once. Truth tables and Karnaugh maps help simplify.",
            "hinglish": "SOP mein AND groups OR se join; POS mein OR groups AND se join. Truth table ke 1 rows minterms, 0 rows maxterms. Canonical term mein all variables.",
            "examples": [
              {
                "question": "Write canonical SOP for XOR of A,B.",
                "solution": "A′B+AB′, true for 01 and 10.",
                "solutionHi": "01 aur 10 ke minterms add karo.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "F_{XOR}=\\bar AB+A\\bar B"
          },
          {
            "title": "AND, OR, NOT, NAND, NOR, XOR and XNOR gates",
            "summary": "AND outputs 1 when all inputs are 1; OR when any is 1; NOT inverts.",
            "summaryHi": "AND sab true, OR koi bhi true, NOT ulta. NAND/NOR respective reverse.",
            "english": "AND outputs 1 when all inputs are 1; OR when any is 1; NOT inverts. NAND and NOR are complemented AND and OR.\n\nTwo-input XOR is 1 for different bits, XNOR for equal bits. NAND/NOR are functionally complete; truth tables define behavior independent of implementation.\n\nAND is one only if both inputs are one. OR is one if at least one is one. NOT inverts. NAND and NOR invert AND/OR. XOR is one for different inputs; XNOR is one for equal inputs.",
            "hinglish": "AND sab true, OR koi bhi true, NOT ulta. NAND/NOR respective reverse.\n\nXOR different, XNOR same. Digital circuit exam mein truth table compulsory useful hai.\n\nAND dono 1 par 1. OR at least ek 1 par 1. NOT invert. NAND/NOR output reverse. XOR different inputs par 1; XNOR same inputs par 1.",
            "examples": [
              {
                "question": "For A=1,B=0, give AND,OR,NAND,NOR,XOR,XNOR.",
                "solution": "0,1,1,0,1,0 respectively.",
                "solutionHi": "Different inputs: AND 0, OR 1, NAND 1, NOR 0, XOR 1, XNOR 0.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "A",
                "B",
                "AND",
                "OR",
                "NAND",
                "NOR",
                "XOR",
                "XNOR"
              ],
              [
                "0",
                "0",
                "0",
                "0",
                "1",
                "1",
                "0",
                "1"
              ],
              [
                "0",
                "1",
                "0",
                "1",
                "1",
                "0",
                "1",
                "0"
              ],
              [
                "1",
                "0",
                "0",
                "1",
                "1",
                "0",
                "1",
                "0"
              ],
              [
                "1",
                "1",
                "1",
                "1",
                "0",
                "0",
                "0",
                "1"
              ]
            ],
            "simulation": "gates"
          },
          {
            "title": "Universal gates",
            "summary": "A universal gate can realize any Boolean function.",
            "summaryHi": "NAND ya NOR ke single gate type se NOT, AND, OR ban sakte hain. In basic operations se koi Boolean function implement ho sakta hai.",
            "english": "A universal gate can realize any Boolean function. NAND alone realizes NOT by tied inputs, AND by inverting NAND, and OR via De Morgan.\n\nNOR is likewise complete: tied inputs invert, OR by inverting NOR, AND via De Morgan. This is a logical construction, not a hardware wiring task.",
            "hinglish": "NAND ya NOR ke single gate type se NOT, AND, OR ban sakte hain. In basic operations se koi Boolean function implement ho sakta hai. Universal ka meaning all functions, all voltages nahi.",
            "examples": [
              {
                "question": "Express NOT A and OR using NAND.",
                "solution": "NOT A=A NAND A; OR=(A NAND A) NAND (B NAND B).",
                "solutionHi": "Tied inputs NOT; inverted A,B ka NAND OR deta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "chem",
    "title": "Engineering Chemistry",
    "code": "25BSC-CH-101H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Atomic and Molecular Structure",
        "chapters": [
          {
            "title": "Atomic structure and quantum numbers",
            "summary": "Atoms have a positively charged nucleus and electrons in quantum states.",
            "summaryHi": "Atom mein nucleus aur electrons; electron ki fixed planetary orbit nahi hoti. n shell, l orbital type s/p/d/f, m_l orientation, m_s spin. Ek orbital mein maximum 2 opposite spins.",
            "english": "Atoms have a positively charged nucleus and electrons in quantum states. Four quantum numbers describe a one-electron orbital/state: n≥1 (shell), l=0…n−1 (subshell), m_l=−l…l (orientation), m_s=±1/2 (spin). Each orbital admits at most two opposite-spin electrons by Pauli exclusion.\n\nZ counts protons, A counts protons plus neutrons. Orbital capacity is 2(2l+1) electrons per subshell: s=2, p=6, d=10, f=14. Orbitals are quantum states, not circular trajectories.",
            "hinglish": "Atom mein nucleus aur electrons; electron ki fixed planetary orbit nahi hoti. n shell, l orbital type s/p/d/f, m_l orientation, m_s spin. Ek orbital mein maximum 2 opposite spins.\n\nZ protons, A protons+neutrons. Subshell capacity 2(2l+1): s=2,p=6,d=10,f=14. Orbital electron ka fixed path nahi, probability distribution se related state hai.",
            "examples": [
              {
                "question": "For n=3, what l values and maximum shell electrons?",
                "solution": "l=0,1,2; capacity 2n²=18.",
                "solutionHi": "3s,3p,3d; 2×9=18.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "N_{\\mathrm{max}}=2n^2",
            "table": [
              [
                "Number",
                "Symbol",
                "Allowed values"
              ],
              [
                "Principal",
                "n",
                "1,2,…"
              ],
              [
                "Azimuthal",
                "l",
                "0…n−1"
              ],
              [
                "Magnetic",
                "mₗ",
                "−l…+l"
              ],
              [
                "Spin",
                "mₛ",
                "±1/2"
              ]
            ]
          },
          {
            "title": "Electronic configuration",
            "summary": "Electron configuration distributes electrons among orbitals.",
            "summaryHi": "Orbitals ko rooms samjho: lower energy pehle, max 2 per room, equal-energy rooms mein pehle single occupants. Cr aur Cu exceptions yaad rakho.",
            "english": "Electron configuration distributes electrons among orbitals. Aufbau fills lower-energy orbitals first as a useful guide; Pauli forbids identical four quantum numbers, and Hund fills degenerate orbitals singly before pairing.\n\nActual configurations can differ from simple filling order (e.g. Cr, Cu). For transition-metal cations, outer ns electrons are generally removed before (n−1)d.",
            "hinglish": "Orbitals ko rooms samjho: lower energy pehle, max 2 per room, equal-energy rooms mein pehle single occupants. Cr aur Cu exceptions yaad rakho. Ions banne par 4s usually 3d se pehle remove.",
            "examples": [
              {
                "question": "Write configuration of Na (Z=11).",
                "solution": "1s²2s²2p⁶3s¹; one valence electron.",
                "solutionHi": "2+2+6=10, last electron 3s.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Effective nuclear charge",
            "summary": "Effective nuclear charge Z_eff describes the net attraction an electron experiences after shielding by other electrons.",
            "summaryHi": "Nucleus ka full positive pull inner electrons shield karte hain. Electron ko felt pull Z_eff.",
            "english": "Effective nuclear charge Z_eff describes the net attraction an electron experiences after shielding by other electrons. A simple model is Z_eff≈Z−S, where S is shielding.\n\nAcross a period nuclear charge rises while same-shell shielding is incomplete; Z_eff often increases. It depends on orbital penetration and is not simply the formal ionic charge.",
            "hinglish": "Nucleus ka full positive pull inner electrons shield karte hain. Electron ko felt pull Z_eff. Period mein protons increase, shielding comparatively kam increase, so outer electron stronger attract.",
            "examples": [
              {
                "question": "Why is Na larger than Cl in the same period?",
                "solution": "Cl has greater effective nuclear attraction on its valence shell, generally contracting the radius.",
                "solutionHi": "Same shell but Cl mein stronger pull, radius chhota.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "Z_{eff}\\approx Z-S"
          },
          {
            "title": "Atomic and ionic radii",
            "summary": "Atomic radius is an operational measure, e.g. half internuclear distance in a bond; electron clouds have no sharp edge.",
            "summaryHi": "Atom ka exact boundary nahi; bond distance se radius estimate karte hain. New shell down group = bigger.",
            "english": "Atomic radius is an operational measure, e.g. half internuclear distance in a bond; electron clouds have no sharp edge. Generally radius decreases across a period and increases down a group.\n\nCations tend to be smaller than their parent atoms, anions larger. In an isoelectronic series more protons usually yield smaller radius.",
            "hinglish": "Atom ka exact boundary nahi; bond distance se radius estimate karte hain. New shell down group = bigger.\n\nElectron lose karke cation smaller; gain karke anion larger. Same electron count mein greater nuclear charge means smaller.",
            "examples": [
              {
                "question": "Order Na⁺ and F⁻ by size.",
                "solution": "Both have 10 electrons; Na⁺ has 11 protons versus 9, so Na⁺ is smaller.",
                "solutionHi": "Same electrons, Na+ ka pull stronger.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Ionization energy and electron affinity",
            "summary": "First ionization energy is energy required to remove an electron from isolated gaseous neutral atom.",
            "summaryHi": "Ionization = electron nikalna, energy deni padti hai. Affinity = electron add karne ka energy change; sign convention check.",
            "english": "First ionization energy is energy required to remove an electron from isolated gaseous neutral atom. Electron affinity concerns energy change when adding an electron; specify whether using released-energy positive or enthalpy-change negative convention. Ionization generally rises across a period and falls down a group, with subshell/pairing exceptions.",
            "hinglish": "Ionization = electron nikalna, energy deni padti hai. Affinity = electron add karne ka energy change; sign convention check. Trends shielding, shell size aur orbital stability se explain karo.",
            "examples": [
              {
                "question": "Why is first ionization energy of Mg generally above Na?",
                "solution": "Greater effective nuclear charge and filled 3s subshell increase binding.",
                "solutionHi": "Mg ka nuclear pull zyada, filled 3s bhi stable.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Electronegativity and polarizability",
            "summary": "Electronegativity measures tendency of a bonded atom to attract shared electron density; it is a relative scale, unlike isolated-atom electron affinity.",
            "summaryHi": "Bond mein shared electrons ko kheenchna electronegativity. Cloud ko distort karna polarizability.",
            "english": "Electronegativity measures tendency of a bonded atom to attract shared electron density; it is a relative scale, unlike isolated-atom electron affinity. Polarizability is ease of distorting an electron cloud by an electric field; larger diffuse clouds tend to be more polarizable. Both help explain bond polarity and dispersion interactions.",
            "hinglish": "Bond mein shared electrons ko kheenchna electronegativity. Cloud ko distort karna polarizability. Large diffuse cloud easily distort; electronegativity high hona same thing nahi.",
            "examples": [
              {
                "question": "Which is more polarizable, Ne or Xe?",
                "solution": "Xe has a larger, more diffuse electron cloud.",
                "solutionHi": "Xe bada aur diffuse, easier distort.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Oxidation states",
            "summary": "Oxidation state is a formal electron-accounting number assigning bond electrons to the more electronegative atom.",
            "summaryHi": "Real partial charge nahi, bookkeeping number hai. Rules lagao aur sum species charge ke equal.",
            "english": "Oxidation state is a formal electron-accounting number assigning bond electrons to the more electronegative atom. Elemental form is 0, monatomic ion equals charge, sum equals species charge.\n\nOxygen usually −2 and hydrogen usually +1, with exceptions. Oxidation is increase and reduction decrease of oxidation state.\n\nSum of oxidation states equals species charge. Free element 0, monatomic ion its charge, O usually −2, H usually +1 with nonmetals. Exceptions include peroxides and metal hydrides.",
            "hinglish": "Real partial charge nahi, bookkeeping number hai. Rules lagao aur sum species charge ke equal. Oxidation number increase = oxidation; decrease = reduction.\n\nTotal oxidation state species charge ke equal. Free element 0, oxygen usually −2, hydrogen usually +1. Peroxide/metal hydride exceptions yaad rakho.",
            "examples": [
              {
                "question": "Find S oxidation state in SO₄²⁻.",
                "solution": "x+4(−2)=−2, x=+6.",
                "solutionHi": "x−8=−2, x=+6.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "Oxidation state of S in H₂SO₄?",
                "solution": "2(+1)+x+4(−2)=0, x=+6.",
                "solutionHi": "2+x−8=0, x=+6.",
                "source": "Original worked example — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Molecular Orbital Theory",
            "summary": "Molecular orbitals extend over a molecule, formed by linear combinations of compatible atomic orbitals.",
            "summaryHi": "Valence bond localized picture ke badle MO electrons whole molecule mein spread. Constructive combination bonding, destructive antibonding.",
            "english": "Molecular orbitals extend over a molecule, formed by linear combinations of compatible atomic orbitals. Combining two produces bonding and antibonding orbitals.\n\nFill according to energy, Pauli and Hund. Bond order=(bonding electrons−antibonding electrons)/2; unpaired electrons predict paramagnetism.",
            "hinglish": "Valence bond localized picture ke badle MO electrons whole molecule mein spread. Constructive combination bonding, destructive antibonding. Occupancies se bond order aur magnetic nature predict.",
            "examples": [
              {
                "question": "For H₂, two electrons occupy σ1s. Bond order?",
                "solution": "(2−0)/2=1, diamagnetic (paired).",
                "solutionHi": "Bonding 2, antibonding 0, order 1.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "BO=\\frac{N_b-N_a}{2}",
            "diagramFlow": [
              "Atomic orbital combinations",
              "Bonding and antibonding MOs",
              "Fill by energy and spin rules",
              "Calculate bond order and magnetism"
            ]
          },
          {
            "title": "Bonding and antibonding orbitals",
            "summary": "Constructive overlap concentrates electron density between nuclei and usually lowers energy, producing a bonding MO.",
            "summaryHi": "Waves same phase overlap = nuclei ke beech density high, bonding. Opposite phase = node, antibonding.",
            "english": "Constructive overlap concentrates electron density between nuclei and usually lowers energy, producing a bonding MO. Destructive overlap creates a node between nuclei, raising energy and producing an antibonding MO marked *.\n\nOccupying antibonding orbitals reduces net bond order. Nonbonding orbitals contribute little to bond order.",
            "hinglish": "Waves same phase overlap = nuclei ke beech density high, bonding. Opposite phase = node, antibonding. Star (*) excited state ka label nahi, antibonding orbital ka label hai.",
            "examples": [
              {
                "question": "What happens to bond order if one electron is added to an antibonding MO?",
                "solution": "It decreases by 1/2, all else equal.",
                "solutionHi": "Formula mein antibonding count +1, order −0.5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Molecular orbital energy diagrams",
            "summary": "An MO diagram places parent atomic levels on sides and molecular levels in the centre, with energy increasing upward.",
            "summaryHi": "Energy vertical axis, left/right atoms, centre molecule levels. O₂ aur N₂ ka 2p ordering blindly same mat lo.",
            "english": "An MO diagram places parent atomic levels on sides and molecular levels in the centre, with energy increasing upward. For second-period homonuclear diatomics, σ2p and π2p ordering differs between early and later elements due to s-p mixing. Fill electrons, count bonding/antibonding and unpaired electrons; label degeneracy and orbital symmetry.",
            "hinglish": "Energy vertical axis, left/right atoms, centre molecule levels. O₂ aur N₂ ka 2p ordering blindly same mat lo. Fill arrows Hund-Pauli ke according, bond order aur magnetism nikalo.",
            "examples": [
              {
                "question": "Why is O₂ paramagnetic?",
                "solution": "Its two π*2p orbitals each contain one unpaired electron.",
                "solutionHi": "Degenerate π* orbitals mein single unpaired electrons, paramagnetic.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Homonuclear and heteronuclear molecules",
            "summary": "Homonuclear diatomics have identical atoms and symmetric atomic-level energies; heteronuclear molecules have different energies, typically lower on the more electronegative atom.",
            "summaryHi": "Same atoms H₂, N₂ = homonuclear. Different atoms CO, HF = heteronuclear.",
            "english": "Homonuclear diatomics have identical atoms and symmetric atomic-level energies; heteronuclear molecules have different energies, typically lower on the more electronegative atom. Their MOs may be polarized toward one atom.\n\nSymmetry labels g/u apply only when inversion symmetry exists. Bond order remains useful but bonding character depends on orbital composition.\n\nH₂ bond order 1, N₂ 3, O₂ 2, CO 3, NO 2.5 in usual introductory MO treatment. O₂ has two unpaired π* electrons and is paramagnetic. Lighter B₂,C₂,N₂ have a different common MO ordering from O₂,F₂ because of s–p mixing.",
            "hinglish": "Same atoms H₂, N₂ = homonuclear. Different atoms CO, HF = heteronuclear. Atomic orbital energies unequal hone se electron density unequal. g/u labels har molecule par mat lagao.\n\nH₂ BO 1, N₂ 3, O₂ 2, CO 3, NO 2.5. O₂ ke π* mein two unpaired electrons ⇒ paramagnetic. B₂,C₂,N₂ ka MO order O₂,F₂ se s–p mixing ki wajah se different ho sakta hai.",
            "examples": [
              {
                "question": "Is HF homonuclear?",
                "solution": "No; H and F differ, and bonding is polar.",
                "solutionHi": "Different elements, heteronuclear and polar.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Molecule",
                "Bond order",
                "Magnetic nature"
              ],
              [
                "H₂",
                "1",
                "Diamagnetic"
              ],
              [
                "N₂",
                "3",
                "Diamagnetic"
              ],
              [
                "O₂",
                "2",
                "Paramagnetic"
              ],
              [
                "CO",
                "3",
                "Diamagnetic"
              ],
              [
                "NO",
                "2.5",
                "Paramagnetic"
              ]
            ]
          },
          {
            "title": "Molecular orbitals of butadiene and benzene",
            "summary": "Conjugated molecules have adjacent p orbitals overlapping into delocalized π MOs.",
            "summaryHi": "Alternating bonds mein p orbitals continuous overlap. Butadiene 4 π electrons, benzene 6.",
            "english": "Conjugated molecules have adjacent p orbitals overlapping into delocalized π MOs. Butadiene has four p orbitals, four π MOs and four π electrons occupying the two lowest.\n\nBenzene has six π electrons in three bonding π MOs of a cyclic system, consistent with aromatic 4n+2 rule for a planar fully conjugated ring. Delocalization stabilizes the system.",
            "hinglish": "Alternating bonds mein p orbitals continuous overlap. Butadiene 4 π electrons, benzene 6. Benzene electrons single double bond mein locked nahi; ring mein delocalized, equalized bond lengths.",
            "examples": [
              {
                "question": "How many occupied bonding π MOs does benzene have?",
                "solution": "Three, each holding two electrons.",
                "solutionHi": "6 π electrons /2=3 occupied bonding orbitals.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Crystal Field Theory and crystal field splitting",
            "summary": "Crystal field theory treats ligands as electrostatic sources splitting metal d orbitals.",
            "summaryHi": "Ligands approach karte hain aur direction-dependent repulsion se d orbitals equal energy nahi rehte. Octahedral mein t2g lower, eg higher.",
            "english": "Crystal field theory treats ligands as electrostatic sources splitting metal d orbitals. In octahedral geometry, t₂g lies lower and e_g higher; splitting Δ_o competes with pairing energy, producing high- or low-spin configurations.\n\nTetrahedral splitting reverses order (e below t₂) and is often smaller. It explains color and magnetic trends but omits covalency details.\n\nOctahedral field splits five d orbitals: lower t2g (dxy, dxz, dyz) at −0.4Δo each and upper eg (dx²−y², dz²) at +0.6Δo each. High/low spin depends on splitting versus pairing energy. Explains colour and magnetism of coordination complexes.",
            "hinglish": "Ligands approach karte hain aur direction-dependent repulsion se d orbitals equal energy nahi rehte. Octahedral mein t2g lower, eg higher.\n\nΔ vs pairing decide spin. Tetrahedral ordering reverse.\n\nOctahedral ligands ke field se d orbitals split: t2g lower (−0.4Δo each), eg upper (+0.6Δo each). Δo aur pairing energy compare karke high/low spin samjho. Complex ka colour aur magnetism explain hota hai.",
            "examples": [
              {
                "question": "Octahedral d⁶ low-spin configuration?",
                "solution": "t₂g⁶e_g⁰, all paired.",
                "solutionHi": "Large splitting mein lower orbitals fill+pair before eg.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Band theory of solids",
            "summary": "Many interacting atomic orbitals split into dense bands.",
            "summaryHi": "Solid mein bahut orbitals milkar energy bands. Metal mein available nearby states, semiconductor small gap, insulator usually large gap.",
            "english": "Many interacting atomic orbitals split into dense bands. Partially filled bands or band overlap favor metallic conduction; filled valence and empty conduction bands separated by a gap give semiconducting or insulating behavior. Thermal excitation and doping alter occupation, not merely the existence of bands.",
            "hinglish": "Solid mein bahut orbitals milkar energy bands. Metal mein available nearby states, semiconductor small gap, insulator usually large gap. Carrier occupancy conduction ko control karti hai.",
            "examples": [
              {
                "question": "Why can doping alter semiconductor conductivity greatly?",
                "solution": "It changes electron or hole concentration via impurity states.",
                "solutionHi": "Dopant carrier count change karta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Doping and point defects",
            "summary": "Doping introduces controlled impurities to alter carrier concentration or material properties.",
            "summaryHi": "Crystal lattice mein missing seat vacancy, extra between seats interstitial, replacement substitutional. Doping intentional controlled impurity.",
            "english": "Doping introduces controlled impurities to alter carrier concentration or material properties. Point defects are localized disruptions: vacancy (missing atom), interstitial (extra atom between sites), substitutional (different atom on a site). Schottky defects involve charge-balanced vacancies in ionic solids; Frenkel defects involve an ion displaced to an interstitial site.",
            "hinglish": "Crystal lattice mein missing seat vacancy, extra between seats interstitial, replacement substitutional. Doping intentional controlled impurity. Ionic crystal mein charge neutrality maintain hoti hai.",
            "examples": [
              {
                "question": "Differentiate Schottky and Frenkel defects.",
                "solution": "Schottky creates paired charge-compensating vacancies; Frenkel creates vacancy-interstitial pair of same ion.",
                "solutionHi": "Schottky missing ions; Frenkel ion apni seat se interstitial mein shift.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u2",
        "title": "Stereochemistry and Organic Reactions",
        "chapters": [
          {
            "title": "Molecular representation",
            "summary": "Structural formula shows connectivity; wedge-dash notation displays 3D bonds (solid wedge toward viewer, dashed away, line in plane).",
            "summaryHi": "2D paper par 3D molecule dikhana hai. Wedge bahar, dash peeche.",
            "english": "Structural formula shows connectivity; wedge-dash notation displays 3D bonds (solid wedge toward viewer, dashed away, line in plane). Fischer projections use horizontal bonds toward and vertical away; Newman projections look along a bond. Representations must preserve connectivity and configuration under allowed rotations.",
            "hinglish": "2D paper par 3D molecule dikhana hai. Wedge bahar, dash peeche.\n\nFischer horizontal towards viewer, vertical away. Newman bond axis se dekhne jaisa.",
            "examples": [
              {
                "question": "What does a solid wedge mean?",
                "solution": "Bond projects toward observer.",
                "solutionHi": "Viewer ki taraf bond.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Structural isomerism and stereoisomerism",
            "summary": "Isomers have same molecular formula.",
            "summaryHi": "Same atoms count but arrangement different. Connectivity change = structural; connectivity same but 3D different = stereo.",
            "english": "Isomers have same molecular formula. Structural (constitutional) isomers differ in atom connectivity, such as chain, position and functional isomerism.\n\nStereoisomers share connectivity but differ spatially, including configurations and conformations. Compare connectivity first before classifying stereoisomers.",
            "hinglish": "Same atoms count but arrangement different. Connectivity change = structural; connectivity same but 3D different = stereo. Chain isomer aur mirror isomer mix mat karo.",
            "examples": [
              {
                "question": "Ethanol and dimethyl ether (C₂H₆O): type?",
                "solution": "Functional constitutional isomers.",
                "solutionHi": "Alcohol vs ether connectivity different.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Configuration and symmetry",
            "summary": "Configuration is spatial arrangement that cannot be changed by simple conformational rotation without changing the relevant stereochemical identity.",
            "summaryHi": "Configuration fixed 3D identity, conformation bond rotation se change. Mirror symmetry ho to molecule achiral ho sakta hai even stereocentres present.",
            "english": "Configuration is spatial arrangement that cannot be changed by simple conformational rotation without changing the relevant stereochemical identity. Symmetry elements (mirror plane, inversion centre, improper axis) help identify achirality. A stereocentre does not guarantee overall chirality because meso compounds can have internal symmetry.",
            "hinglish": "Configuration fixed 3D identity, conformation bond rotation se change. Mirror symmetry ho to molecule achiral ho sakta hai even stereocentres present. Whole molecule dekho.",
            "examples": [
              {
                "question": "Can a molecule with two stereocentres be achiral?",
                "solution": "Yes, a meso form may have internal symmetry.",
                "solutionHi": "Meso compound internal symmetry se achiral.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Chirality and optical activity",
            "summary": "A chiral object is nonsuperimposable on its mirror image.",
            "summaryHi": "Left-right hands mirror but superimpose nahi. Chiral compounds optical rotation dikha sakte hain; equal mixture rotations cancel.",
            "english": "A chiral object is nonsuperimposable on its mirror image. Chiral molecules may rotate plane-polarized light; enantiomers have equal opposite rotations in same conditions. A racemate gives zero net rotation; an individual chiral molecule's R/S label does not predict rotation sign.",
            "hinglish": "Left-right hands mirror but superimpose nahi. Chiral compounds optical rotation dikha sakte hain; equal mixture rotations cancel. R ka meaning right optical rotation nahi.",
            "examples": [
              {
                "question": "Why is racemic mixture optically inactive?",
                "solution": "Equal opposite enantiomer rotations cancel.",
                "solutionHi": "50:50 rotation net zero.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Enantiomers and diastereomers",
            "summary": "Enantiomers are nonsuperimposable mirror-image stereoisomers; in achiral environments many physical properties match except optical rotation.",
            "summaryHi": "Mirror pair enantiomers. Same connectivity but not mirror pair = diastereomers.",
            "english": "Enantiomers are nonsuperimposable mirror-image stereoisomers; in achiral environments many physical properties match except optical rotation. Diastereomers are stereoisomers not mirror images, often with differing physical properties. Epimers differ at one of multiple stereocentres; geometric isomers are another diastereomer category.",
            "hinglish": "Mirror pair enantiomers. Same connectivity but not mirror pair = diastereomers. Multiple stereocentres mein sirf ek invert ho to usually epimer; all invert often enantiomer unless symmetry changes classification.",
            "examples": [
              {
                "question": "For nonsymmetric two-centre molecule, compare (R,R) and (R,S).",
                "solution": "They differ at one centre and are diastereomers.",
                "solutionHi": "One centre change, mirror pair nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "R/S configuration",
            "summary": "Cahn–Ingold–Prelog priority ranks directly attached atoms by atomic number, breaking ties by comparing next layers; multiple bonds use duplicate-atom convention.",
            "summaryHi": "Priority atomic number se; tie ho to next attached atoms compare. Priority 4 peeche, 1-2-3 clockwise R, anticlockwise S.",
            "english": "Cahn–Ingold–Prelog priority ranks directly attached atoms by atomic number, breaking ties by comparing next layers; multiple bonds use duplicate-atom convention. Orient lowest priority away and read 1→2→3: clockwise R, counterclockwise S.\n\nIf lowest points toward viewer, reverse result. Isotopes rank by mass number.\n\nCIP rules compare atomic numbers first and then next attached atoms in descending order for ties. Orient priority 4 away; 1→2→3 clockwise gives R, counterclockwise S. If priority 4 points toward you, reverse the observed assignment. R/S does not predict optical rotation sign.",
            "hinglish": "Priority atomic number se; tie ho to next attached atoms compare. Priority 4 peeche, 1-2-3 clockwise R, anticlockwise S. 4 saamne hai to result flip.\n\nCIP: attached atoms ka atomic number compare, tie par next atoms compare. Lowest priority 4 ko away imagine karo. 1→2→3 clockwise R, anticlockwise S. Agar 4 viewer ki taraf hai, answer reverse. R/S se +/− rotation decide nahi.",
            "examples": [
              {
                "question": "If 4 points away and 1→2→3 is anticlockwise, configuration?",
                "solution": "S.",
                "solutionHi": "Anticlockwise with lowest away = S.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Rank four substituents (CIP)",
              "Orient lowest priority away",
              "Trace 1 → 2 → 3",
              "Clockwise R / anticlockwise S"
            ],
            "mnemonic": "4 away: right turn R, anticlockwise S."
          },
          {
            "title": "Conformational analysis of ethane, propane and butane",
            "summary": "Conformations interconvert by rotation about single bonds.",
            "summaryHi": "Bond axis se Newman view. Eclipsed groups overlap, staggered offset.",
            "english": "Conformations interconvert by rotation about single bonds. Newman diagrams reveal eclipsed (higher torsional strain) versus staggered (lower). Ethane staggered forms equivalent; propane has methyl–hydrogen interactions; butane anti has methyl groups 180° apart, gauche 60° and higher steric energy, fully eclipsed usually highest.",
            "hinglish": "Bond axis se Newman view. Eclipsed groups overlap, staggered offset.\n\nButane anti methyl far apart lowest; gauche closer; eclipsed strain high. Configuration break ki zaroorat nahi rotation ke liye.",
            "examples": [
              {
                "question": "Which is lower energy, anti or gauche butane?",
                "solution": "Anti, because methyl groups are farther apart.",
                "solutionHi": "Anti 180°, steric repulsion lower.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Substitution, addition and elimination reactions",
            "summary": "Substitution replaces one atom/group by another; addition adds groups across a multiple bond, decreasing unsaturation; elimination removes groups to form a multiple bond.",
            "summaryHi": "Substitution seat replacement, addition double bond par groups add, elimination groups remove aur multiple bond form. Net bond changes se reaction type identify karo.",
            "english": "Substitution replaces one atom/group by another; addition adds groups across a multiple bond, decreasing unsaturation; elimination removes groups to form a multiple bond. Classify by net structural change. Mechanisms depend on substrate, reaction environment and energetics; overview here is conceptual rather than laboratory synthesis.",
            "hinglish": "Substitution seat replacement, addition double bond par groups add, elimination groups remove aur multiple bond form. Net bond changes se reaction type identify karo.",
            "examples": [
              {
                "question": "Classify conceptual conversion alkene to saturated product by addition of two atoms.",
                "solution": "Addition; π bond replaced by two new σ bonds.",
                "solutionHi": "Double bond open, new groups attach, addition.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Oxidation, reduction and cyclization",
            "summary": "Organic oxidation often increases bonds from carbon to electronegative atoms or decreases C–H bonds; reduction generally reverses that trend.",
            "summaryHi": "Carbon ke oxygen-type bonds badhe to often oxidation; hydrogen bonds increase to reduction. Cyclization chain ko ring structure mein convert karta hai.",
            "english": "Organic oxidation often increases bonds from carbon to electronegative atoms or decreases C–H bonds; reduction generally reverses that trend. Cyclization forms a ring through new intramolecular bonds. These labels describe net transformation, not a unique mechanism or synthesis recipe.",
            "hinglish": "Carbon ke oxygen-type bonds badhe to often oxidation; hydrogen bonds increase to reduction. Cyclization chain ko ring structure mein convert karta hai. Reaction label net structure se samjho.",
            "examples": [
              {
                "question": "Alcohol to corresponding carbonyl conceptually: oxidation or reduction?",
                "solution": "Oxidation, carbon loses hydrogen/increases bond order to oxygen.",
                "solutionHi": "C–O bonding increase, oxidation.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Chemistry of aspirin and paracetamol",
            "summary": "Aspirin (acetylsalicylic acid) has a carboxylic acid and ester group; paracetamol (acetaminophen) has phenol and amide groups.",
            "summaryHi": "Aspirin mein acid + ester, paracetamol mein phenol + amide. Functional groups identify karne se properties samajh aati hain.",
            "english": "Aspirin (acetylsalicylic acid) has a carboxylic acid and ester group; paracetamol (acetaminophen) has phenol and amide groups. Functional groups influence polarity, hydrogen bonding and chemical reactivity.\n\nBoth are medicinal compounds, but their biological mechanisms and safety profiles differ. This is structural chemistry, not medication advice or synthesis instructions.",
            "hinglish": "Aspirin mein acid + ester, paracetamol mein phenol + amide. Functional groups identify karne se properties samajh aati hain. Dono medicines same compound nahi aur inka use clinician/label guidance se related hai.",
            "examples": [
              {
                "question": "Identify the nitrogen-containing functional group in paracetamol.",
                "solution": "An amide.",
                "solutionHi": "Nitrogen carbonyl ke saath linked, amide.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Intermolecular Forces, Water and Corrosion",
        "chapters": [
          {
            "title": "Ionic and dipole-dipole interactions",
            "summary": "Ion–ion attraction occurs between opposite full charges and depends on distance and medium.",
            "summaryHi": "Full charges strong electrostatic interaction. Polar molecules ke positive-negative ends align ho sakte hain.",
            "english": "Ion–ion attraction occurs between opposite full charges and depends on distance and medium. Dipole–dipole attraction occurs between permanent partial-charge ends of polar molecules; orientation matters.\n\nIon–dipole interaction helps explain hydration of dissolved ions in water. These forces influence solubility and boiling behavior.",
            "hinglish": "Full charges strong electrostatic interaction. Polar molecules ke positive-negative ends align ho sakte hain. Water dipoles ions ko surround karte hain, dissolution mein help.",
            "examples": [
              {
                "question": "Which interaction hydrates Na⁺ in water?",
                "solution": "Ion–dipole attraction between Na⁺ and oxygen-rich negative end of water.",
                "solutionHi": "Water oxygen side partial negative, Na+ attract.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Van der Waals forces",
            "summary": "Van der Waals interactions include London dispersion and often permanent/induced dipole attractions.",
            "summaryHi": "Nonpolar molecules mein bhi instantaneous dipoles bante hain. Ek cloud fluctuate kare to neighbor induce hota hai.",
            "english": "Van der Waals interactions include London dispersion and often permanent/induced dipole attractions. Dispersion arises from correlated instantaneous fluctuations in electron clouds and exists even in nonpolar species.\n\nLarger polarizable clouds and greater contact area often strengthen dispersion. Pairwise dispersion falls roughly as r⁻⁶ at suitable separations.",
            "hinglish": "Nonpolar molecules mein bhi instantaneous dipoles bante hain. Ek cloud fluctuate kare to neighbor induce hota hai. Larger polarizability aur surface contact generally attraction increase.",
            "examples": [
              {
                "question": "Why does I₂ have stronger dispersion than F₂?",
                "solution": "I₂ has more electrons and a more polarizable cloud.",
                "solutionHi": "Iodine cloud larger, easy distort.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Hydrogen bonding",
            "summary": "A hydrogen bond is an attractive directional interaction involving H bonded to an electronegative donor and an acceptor with available electron density, often N/O/F.",
            "summaryHi": "O–H, N–H jaise donor ka H dusre acceptor se attract hota hai. Direction matters.",
            "english": "A hydrogen bond is an attractive directional interaction involving H bonded to an electronegative donor and an acceptor with available electron density, often N/O/F. It may be intermolecular or intramolecular. It affects water structure, boiling points and biomolecular folding; it is not ordinary covalent sharing between the two molecules.",
            "hinglish": "O–H, N–H jaise donor ka H dusre acceptor se attract hota hai. Direction matters. Water ka high boiling point network hydrogen bonding se linked hai.",
            "examples": [
              {
                "question": "Why does water boil at higher temperature than H₂S?",
                "solution": "Water has much stronger intermolecular hydrogen bonding.",
                "solutionHi": "Water network break karne ko zyada energy.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Real gases and real gas equations",
            "summary": "Ideal gas PV=nRT neglects molecular volume and attraction.",
            "summaryHi": "Ideal particles point-like aur no attraction. Real gas mein molecules space lete aur attract karte hain. a attraction correction, b excluded volume.",
            "english": "Ideal gas PV=nRT neglects molecular volume and attraction. Van der Waals equation (P+a n²/V²)(V−nb)=nRT corrects attractive pressure (a) and excluded volume (b).\n\nCompressibility factor Z=PV/(nRT) quantifies deviation. Real gases approach ideal behavior at sufficiently low density and high temperature.",
            "hinglish": "Ideal particles point-like aur no attraction. Real gas mein molecules space lete aur attract karte hain. a attraction correction, b excluded volume. Low pressure/high T often ideal ke near.",
            "examples": [
              {
                "question": "What does Z=1 mean?",
                "solution": "PV=nRT at that state, though interactions may still exist.",
                "solutionHi": "Us state par ideal relation satisfy, necessarily no interactions nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\left(P+\\frac{an^2}{V^2}\\right)(V-nb)=nRT"
          },
          {
            "title": "Critical phenomena",
            "summary": "At the liquid–gas critical point the distinction between liquid and vapor vanishes.",
            "summaryHi": "Critical point par liquid aur gas boundary disappear. T_c ke upar separate liquid-gas transition compression se nahi.",
            "english": "At the liquid–gas critical point the distinction between liquid and vapor vanishes. Above critical temperature ordinary compression alone cannot create a separate liquid phase; supercritical fluid properties vary continuously. For van der Waals model, the critical isotherm has first and second derivatives of P with respect to molar volume zero.",
            "hinglish": "Critical point par liquid aur gas boundary disappear. T_c ke upar separate liquid-gas transition compression se nahi. P-V graph ka flat inflection theoretical critical condition.",
            "examples": [
              {
                "question": "At T>T_c can gas condense by pressure alone into a distinct liquid phase?",
                "solution": "No distinct first-order liquid–gas transition above critical temperature.",
                "solutionHi": "Critical temperature cross ho gayi, separate phases nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Temporary and permanent hardness of water",
            "summary": "Hardness is mainly caused by dissolved Ca²⁺ and Mg²⁺, expressed as mg/L CaCO₃ equivalent.",
            "summaryHi": "Soap lather kam aur scaling Ca/Mg se. Bicarbonate temporary, chloride/sulfate permanent.",
            "english": "Hardness is mainly caused by dissolved Ca²⁺ and Mg²⁺, expressed as mg/L CaCO₃ equivalent. Temporary (carbonate) hardness is associated with bicarbonates and can be reduced by boiling; permanent (noncarbonate) hardness involves salts such as sulfates and chlorides and is not removed by ordinary boiling. Hardness differs from total dissolved solids.",
            "hinglish": "Soap lather kam aur scaling Ca/Mg se. Bicarbonate temporary, chloride/sulfate permanent.\n\nUnits CaCO3 equivalent mein compare karte hain. Hard water aur unsafe water same concept nahi.",
            "examples": [
              {
                "question": "Convert 40 mg/L Ca²⁺ to CaCO₃ equivalent (approximate).",
                "solution": "40×(50/20)=100 mg/L as CaCO₃.",
                "solutionHi": "Equivalent weights calcium 20, CaCO3 50, ratio 2.5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Property",
                "Temporary",
                "Permanent"
              ],
              [
                "Typical salts",
                "Bicarbonates",
                "Sulfates / chlorides"
              ],
              [
                "Ordinary boiling",
                "Can reduce",
                "Does not remove"
              ],
              [
                "Common ions",
                "Ca²⁺ and Mg²⁺",
                "Ca²⁺ and Mg²⁺"
              ]
            ]
          },
          {
            "title": "EDTA method",
            "summary": "Complexometric titration estimates Ca/Mg hardness because EDTA forms approximately 1:1 metal complexes.",
            "summaryHi": "EDTA metal ions ko chelate karta hai, 1 EDTA per metal ion. Given titration data se moles aur CaCO3 equivalent nikalo.",
            "english": "Complexometric titration estimates Ca/Mg hardness because EDTA forms approximately 1:1 metal complexes. Under appropriate analytical pH and indicator conditions, the endpoint signals metal binding by EDTA.\n\nGiven standardized EDTA molarity M and volume V, moles hardness ions≈MV. Report as CaCO₃ equivalent with sample volume accounted for.\n\nFor EDTA molarity M and equal volume units, hardness as CaCO₃ (mg/L)=M×V_EDTA×100086/V_sample. EDTA complexes Ca²⁺ and Mg²⁺ in a 1:1 molar ratio in the standard analytical model.",
            "hinglish": "EDTA metal ions ko chelate karta hai, 1 EDTA per metal ion. Given titration data se moles aur CaCO3 equivalent nikalo. Indicator endpoint color change concept hai; actual reagent handling supervised lab ka kaam.\n\nEDTA Ca²⁺ aur Mg²⁺ ke saath 1:1 complexes banata hai. M mol/L hai; dono volume same units. Hardness formula result mg/L as CaCO₃ deta hai.",
            "examples": [
              {
                "question": "10 mL 0.01 M EDTA corresponds to how much CaCO₃?",
                "solution": "0.0001 mol×100 g/mol=0.010 g=10 mg CaCO₃ equivalent.",
                "solutionHi": "0.01×0.010=10⁻⁴ mol, ×100 gives 0.01 g.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "A 50 mL water sample corresponds to 0.00005 mol hardness ions. Express hardness as CaCO₃.",
                "solution": "Mass equivalent=0.00005×100 g=0.005 g=5 mg. Divide by sample volume 0.050 L: 100 mg/L.",
                "solutionHi": "CaCO3 mass 5 mg; sample 0.05 L; 5/0.05=100 mg/L.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "100 mL sample, 10 mL of 0.01 M EDTA. Calculate hardness.",
                "solution": "H=0.01×10×100086/100≈100.1 mg/L as CaCO₃.",
                "solutionHi": "Values substitute karo: 100.1 mg/L as CaCO₃.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Given standardized EDTA data",
              "Calculate moles of EDTA",
              "1:1 metal equivalents",
              "Convert to CaCO₃ equivalent"
            ],
            "formula": "H=\\frac{M_{EDTA}V_{EDTA}\\times100086}{V_{sample}}"
          },
          {
            "title": "Lime-soda and zeolite processes",
            "summary": "Lime-soda softening uses precipitation chemistry to convert dissolved calcium and magnesium hardness into separable solids.",
            "summaryHi": "Lime-soda mein hardness ions insoluble form mein separate, zeolite mein ions swap. Zeolite softens but all dissolved salts remove nahi karta.",
            "english": "Lime-soda softening uses precipitation chemistry to convert dissolved calcium and magnesium hardness into separable solids. Zeolite softening uses ion exchange, replacing Ca²⁺/Mg²⁺ with Na⁺ on exchanger sites. Precipitation produces sludge; ion exchange needs regeneration and does not necessarily remove dissolved anions.",
            "hinglish": "Lime-soda mein hardness ions insoluble form mein separate, zeolite mein ions swap. Zeolite softens but all dissolved salts remove nahi karta. Dono ka principle aur limitation compare karo.",
            "examples": [
              {
                "question": "Does sodium-zeolite softening fully demineralize water?",
                "solution": "No; it exchanges hardness cations for sodium, leaving dissolved ions.",
                "solutionHi": "Na+ replace karta hai, total mineral removal nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Demineralisation",
            "summary": "Demineralization removes dissolved ionic species rather than only hardness.",
            "summaryHi": "Softening sirf Ca/Mg target; demineralization broader ions remove. Cation/anion exchanger complementary, RO membrane separation.",
            "english": "Demineralization removes dissolved ionic species rather than only hardness. Cation exchangers exchange cations for H⁺ and anion exchangers anions for OH⁻; the released ions combine to form water.\n\nReverse osmosis uses a selective membrane and pressure difference to reject many dissolved salts. Water quality still requires monitoring.",
            "hinglish": "Softening sirf Ca/Mg target; demineralization broader ions remove. Cation/anion exchanger complementary, RO membrane separation. Pure-looking water necessarily microbiologically safe nahi.",
            "examples": [
              {
                "question": "Contrast softening with demineralization.",
                "solution": "Softening targets hardness; demineralization targets dissolved ionic minerals generally.",
                "solutionHi": "Hardness remove vs broader ionic removal.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Dry and wet corrosion",
            "summary": "Dry corrosion involves direct chemical interaction of metal with gases, often oxidation at elevated temperatures.",
            "summaryHi": "Dry mein gas-metal reaction, wet mein moisture/electrolyte aur electrochemical cells. Rust wet corrosion ka example.",
            "english": "Dry corrosion involves direct chemical interaction of metal with gases, often oxidation at elevated temperatures. Wet corrosion occurs electrochemically in presence of an electrolyte; anodic metal dissolution and cathodic reduction are coupled. Oxide layers can be protective or porous depending on material and conditions.",
            "hinglish": "Dry mein gas-metal reaction, wet mein moisture/electrolyte aur electrochemical cells. Rust wet corrosion ka example. Har oxide layer protective nahi.",
            "examples": [
              {
                "question": "Which type commonly describes rusting of iron in moist air?",
                "solution": "Wet electrochemical corrosion.",
                "solutionHi": "Moisture electrolyte provide karti hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Electrochemical corrosion",
            "summary": "At anodic regions metal oxidizes, e.g.",
            "summaryHi": "Metal surface par tiny anode-cathode regions ban sakte hain. Anode metal ions release; electrons metal mein cathode tak; electrolyte ion path.",
            "english": "At anodic regions metal oxidizes, e.g. Fe→Fe²⁺+2e⁻; electrons travel through metal to cathodic regions, where an oxidant such as dissolved oxygen is reduced.\n\nIonic transport through electrolyte closes the cell. Differential aeration and galvanic coupling can localize attack. Corrosion is driven by thermodynamics but rate depends on kinetics and environment.\n\nAnode: Fe → Fe²⁺+2e⁻. Cathode in neutral aerated water: O₂+2H₂O+4e⁻→4OH⁻. Further oxidation and hydration yield rust (mixture of iron oxides/oxyhydroxides). Anode is the metal-loss region.",
            "hinglish": "Metal surface par tiny anode-cathode regions ban sakte hain. Anode metal ions release; electrons metal mein cathode tak; electrolyte ion path. Oxygen difference ya dissimilar metals corrosion localize kar sakte hain.\n\nAnode par Fe oxidize hokar Fe²⁺+2e⁻. Cathode par neutral oxygenated water mein O₂+2H₂O+4e⁻→4OH⁻. Aage reactions rust banati hain. Metal loss anode par hota hai.",
            "examples": [
              {
                "question": "Which region loses metal during corrosion?",
                "solution": "Anodic region, where metal oxidation occurs.",
                "solutionHi": "Anode par metal ion ban kar dissolve.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Anodic oxidation releases electrons",
              "Electron transfer through metal",
              "Cathodic reduction",
              "Ionic transport closes electrochemical cell"
            ]
          },
          {
            "title": "Corrosion prevention and protective coatings",
            "summary": "Protection strategies include barrier coatings that isolate metal, corrosion-resistant materials, environmental control, inhibitors and engineered cathodic protection.",
            "summaryHi": "Water/oxygen contact block karo ya corrosion electrochemistry control. Paint barrier, zinc coating sacrificial role, stainless steel passive film.",
            "english": "Protection strategies include barrier coatings that isolate metal, corrosion-resistant materials, environmental control, inhibitors and engineered cathodic protection. Galvanizing provides zinc barrier and sacrificial behavior; passive films may protect alloys. Select by environment, material and inspection needs; industrial protection is an engineering task.",
            "hinglish": "Water/oxygen contact block karo ya corrosion electrochemistry control. Paint barrier, zinc coating sacrificial role, stainless steel passive film. Damage aur maintenance important.",
            "examples": [
              {
                "question": "Why can zinc coating protect steel beyond simple barrier action?",
                "solution": "Zinc is typically anodic to steel and may preferentially corrode in suitable environments.",
                "solutionHi": "Zinc sacrificially corrode ho sakta hai, steel protect.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Spectroscopic Techniques",
        "chapters": [
          {
            "title": "Electromagnetic radiation",
            "summary": "Electromagnetic radiation consists of oscillating electric and magnetic fields.",
            "summaryHi": "Wave wavelength λ, frequency ν; vacuum speed c fixed. Wavelength small means frequency energy high.",
            "english": "Electromagnetic radiation consists of oscillating electric and magnetic fields. In vacuum c=λν and photon energy E=hν; shorter wavelength means higher frequency and photon energy.\n\nSpectrum ranges from radio to gamma radiation. Spectroscopy selects energy ranges matching material transitions.",
            "hinglish": "Wave wavelength λ, frequency ν; vacuum speed c fixed. Wavelength small means frequency energy high. Different spectrum regions different molecular processes probe karte hain.",
            "examples": [
              {
                "question": "Compare IR and visible photon energy.",
                "solution": "Typical visible photons have higher frequency and energy than IR.",
                "solutionHi": "Visible wavelength shorter, E=hν larger.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "E=h\\nu=hc/\\lambda"
          },
          {
            "title": "Interaction of radiation with matter",
            "summary": "Matter can absorb radiation when photon energy matches allowed transitions, emit after excitation, scatter or transmit it.",
            "summaryHi": "Photon energy levels ke gap se match kare to absorption possible. Har transition allowed nahi.",
            "english": "Matter can absorb radiation when photon energy matches allowed transitions, emit after excitation, scatter or transmit it. Selection rules constrain transitions; intensity depends on transition probability and population. Spectra encode electronic, vibrational, rotational or spin states depending on energy range.",
            "hinglish": "Photon energy levels ke gap se match kare to absorption possible. Har transition allowed nahi.\n\nExcited state emission bhi de sakta hai. Spectrum peaks material ka fingerprint.",
            "examples": [
              {
                "question": "What condition relates absorbed photon to energy-level gap?",
                "solution": "ΔE=hν for resonant transition, subject to selection rules.",
                "solutionHi": "Photon energy gap equal, selection rules bhi valid.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "UV-Visible spectroscopy",
            "summary": "UV–Vis probes electronic transitions such as π→π* and n→π*.",
            "summaryHi": "UV-visible light electrons ko higher state excite karti hai. Absorbance concentration ke proportional under conditions.",
            "english": "UV–Vis probes electronic transitions such as π→π* and n→π*. Beer–Lambert law A=log₁₀(I₀/I)=εlc relates absorbance to concentration c for suitable dilute homogeneous samples and monochromatic light.\n\nConjugation often shifts absorption toward longer wavelengths by reducing transition energy. Chromophores are absorbing groups.\n\nAbsorbance A=log₁₀(I₀/I)=εcl for suitable dilute solutions. ε is molar absorptivity, c concentration and l optical path. Common electronic transitions are σ→σ*, n→π*, π→π*.",
            "hinglish": "UV-visible light electrons ko higher state excite karti hai. Absorbance concentration ke proportional under conditions. Conjugation gap reduce kar sakti hai, wavelength increase.\n\nA=log₁₀(I₀/I)=εcl. ε molar absorptivity, c concentration, l optical path. Electronic transitions mein σ→σ*, n→π*, π→π*.",
            "examples": [
              {
                "question": "ε=100 L mol⁻¹ cm⁻¹, l=1 cm, c=0.002 M. Absorbance?",
                "solution": "A=100×1×0.002=0.2.",
                "solutionHi": "Beer law direct, A=0.2.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "ε=200 L mol⁻¹ cm⁻¹, c=0.002 mol/L, l=1 cm.",
                "solution": "A=200×0.002×1=0.4.",
                "solutionHi": "Simple multiplication se A=0.4.",
                "source": "Original worked example — not a verified PYQ"
              }
            ],
            "formula": "A=\\varepsilon lc"
          },
          {
            "title": "IR spectroscopy and molecular vibrations",
            "summary": "Infrared absorption probes vibrations that change molecular dipole moment.",
            "summaryHi": "Molecule bonds spring jaise vibrate. Stretch length change, bend angle change.",
            "english": "Infrared absorption probes vibrations that change molecular dipole moment. Stretching changes bond length; bending changes angle.\n\nIn harmonic oscillator model wavenumber is (1/2πc)√(k/μ), with force constant k and reduced mass μ. Stronger bonds tend to higher frequencies, heavier atoms lower. Functional-group bands aid identification.\n\nStretching changes bond length; bending changes bond angle. IR activity requires a changing dipole moment. Common approximate peaks: O–H 3200–3600 cm⁻¹, C=O 1650–1750 cm⁻¹, C≡N 2200–2260 cm⁻¹.",
            "hinglish": "Molecule bonds spring jaise vibrate. Stretch length change, bend angle change.\n\nIR active tab dipole change ho. Heavy mass slower vibration, stiff bond faster.\n\nStretching bond length change, bending angle change. IR-active vibration mein dipole moment change hota hai. O–H 3200–3600, C=O 1650–1750, C≡N 2200–2260 cm⁻¹ approximately.",
            "examples": [
              {
                "question": "Why does replacing H with D generally lower stretching frequency?",
                "solution": "Reduced mass increases; frequency varies inversely with its square root.",
                "solutionHi": "D heavier, reduced mass increase, frequency decrease.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\tilde\\nu=\\frac1{2\\pi c}\\sqrt{\\frac{k}{\\mu}}"
          },
          {
            "title": "NMR spectroscopy and chemical shifts",
            "summary": "NMR detects transitions of nuclei with suitable spin in a magnetic field using radiofrequency radiation.",
            "summaryHi": "Magnetic field mein spin energy levels split. Local electron shielding resonance shift karta hai.",
            "english": "NMR detects transitions of nuclei with suitable spin in a magnetic field using radiofrequency radiation. Electronic shielding alters local field and resonance; chemical shift δ=(ν_sample−ν_ref)/ν₀×10⁶ ppm. Proton NMR integration relates to proton counts under suitable conditions; spin-spin coupling gives splitting patterns.",
            "hinglish": "Magnetic field mein spin energy levels split. Local electron shielding resonance shift karta hai.\n\nδ ppm relative reference hai. Peaks environment, integration amount, splitting neighboring coupling ki info.",
            "examples": [
              {
                "question": "A resonance is 400 Hz from reference on 400 MHz instrument. Shift?",
                "solution": "400/(400×10⁶)×10⁶=1 ppm.",
                "solutionHi": "Hz divide by MHz converted, 1 ppm.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\delta=\\frac{\\nu-\\nu_{ref}}{\\nu_0}\\times10^6\\ \\mathrm{ppm}"
          },
          {
            "title": "MRI fundamentals",
            "summary": "MRI applies nuclear magnetic resonance principles, mainly to hydrogen nuclei in tissue.",
            "summaryHi": "MRI body ke hydrogen signal se image reconstruct karta hai. Gradient location encode, relaxation tissue contrast.",
            "english": "MRI applies nuclear magnetic resonance principles, mainly to hydrogen nuclei in tissue. Magnetic field gradients encode position; RF signals and relaxation behavior provide contrast, reconstructed into images. It does not use ionizing X-rays, but strong magnetic fields and device compatibility require professional screening.",
            "hinglish": "MRI body ke hydrogen signal se image reconstruct karta hai. Gradient location encode, relaxation tissue contrast. X-ray ionizing radiation nahi, par strong magnet safety important.",
            "examples": [
              {
                "question": "How does MRI differ from a conventional X-ray image?",
                "solution": "MRI uses magnetic resonance and RF signals; X-rays use ionizing radiation attenuation.",
                "solutionHi": "Different physical signal, MRI X-ray attenuation nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Flame photometry",
            "summary": "Flame emission photometry measures characteristic light emitted by excited atoms, commonly alkali and alkaline-earth elements.",
            "summaryHi": "Atoms excited state se lower state par aate hain aur characteristic wavelength emit. Calibrated intensity se concentration estimate.",
            "english": "Flame emission photometry measures characteristic light emitted by excited atoms, commonly alkali and alkaline-earth elements. Emission intensity can correlate with concentration after calibration, subject to interferences and operating conditions. It differs from absorption spectroscopy by measuring emitted rather than transmitted light.",
            "hinglish": "Atoms excited state se lower state par aate hain aur characteristic wavelength emit. Calibrated intensity se concentration estimate. Actual flame instrument supervised lab ke liye hai.",
            "examples": [
              {
                "question": "Why is calibration needed?",
                "solution": "Intensity depends on concentration and instrument/sample conditions; standards establish the relation.",
                "solutionHi": "Signal ko known standards se compare karna hota hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Applications of spectroscopy",
            "summary": "UV–Vis measures absorbing species concentration; IR identifies functional groups; NMR reveals molecular environments/connectivity; emission methods estimate elemental content; MRI maps tissue signals.",
            "summaryHi": "Question ye hai kya jaana hai: concentration UV-Vis, functional group IR, structure NMR, element emission, tissue MRI. Ek peak alone full identity guarantee nahi karta.",
            "english": "UV–Vis measures absorbing species concentration; IR identifies functional groups; NMR reveals molecular environments/connectivity; emission methods estimate elemental content; MRI maps tissue signals. Choose technique by transition energy, sample type and information needed. Combining independent spectra reduces ambiguity.",
            "hinglish": "Question ye hai kya jaana hai: concentration UV-Vis, functional group IR, structure NMR, element emission, tissue MRI. Ek peak alone full identity guarantee nahi karta.",
            "examples": [
              {
                "question": "Which method is most directly suited to identifying carbonyl stretching?",
                "solution": "IR spectroscopy.",
                "solutionHi": "C=O vibration IR band mein characteristic signal.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "wt",
    "title": "Workshop Technology",
    "code": "25ESC-ME-102H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Manufacturing Processes and Safety",
        "chapters": [
          {
            "title": "Introduction and classification of manufacturing processes",
            "summary": "Manufacturing transforms raw material into useful products with specified geometry, properties and quality.",
            "summaryHi": "Raw material ko desired product banane ka process manufacturing. Casting shape from fluid, forming shape without major removal, machining material remove, joining parts combine.",
            "english": "Manufacturing transforms raw material into useful products with specified geometry, properties and quality. Major classes are primary shaping (casting, molding), forming (plastic deformation), material removal (machining), joining, surface finishing and additive manufacturing. Selection depends on material, tolerance, volume, cost and safety.",
            "hinglish": "Raw material ko desired product banane ka process manufacturing. Casting shape from fluid, forming shape without major removal, machining material remove, joining parts combine. Process choose by quality/cost/material.",
            "examples": [
              {
                "question": "Classify turning and casting.",
                "solution": "Turning is material removal; casting is primary shaping.",
                "solutionHi": "Turning material remove, casting initial shape.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Product requirements",
              "Select shaping / forming / removal / joining / additive class",
              "Industrial processing",
              "Inspection and quality evaluation"
            ]
          },
          {
            "title": "Conventional and non-conventional manufacturing",
            "summary": "Conventional machining typically uses mechanical cutting with a harder tool; non-conventional processes use other energy modes such as electrical, chemical or concentrated thermal effects.",
            "summaryHi": "Traditional cutting tool chip remove karta hai. Nonconventional mein other energy mechanisms material remove kar sakte hain.",
            "english": "Conventional machining typically uses mechanical cutting with a harder tool; non-conventional processes use other energy modes such as electrical, chemical or concentrated thermal effects. They can address difficult materials or complex geometries, but may have lower removal rates, special equipment or surface effects. Compare principles rather than operating procedures.",
            "hinglish": "Traditional cutting tool chip remove karta hai. Nonconventional mein other energy mechanisms material remove kar sakte hain. Hard materials/complex shapes mein useful, but cost aur surface quality tradeoffs.",
            "examples": [
              {
                "question": "Why might a non-conventional process be selected?",
                "solution": "For geometry or material difficult to machine mechanically, subject to cost and quality constraints.",
                "solutionHi": "Hard/complex feature ke liye alternate mechanism helpful.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Additive manufacturing",
            "summary": "Additive manufacturing creates objects from digital geometry by adding material layer by layer, unlike subtractive machining.",
            "summaryHi": "3D printing mein layers add hoti hain, material cut nahi. CAD model ko layer representation mein convert karte hain.",
            "english": "Additive manufacturing creates objects from digital geometry by adding material layer by layer, unlike subtractive machining. Broad workflow is digital model, sliced representation, layer formation and finishing/inspection. It allows complex geometry and prototyping but has material, anisotropy, surface finish and speed limitations.",
            "hinglish": "3D printing mein layers add hoti hain, material cut nahi. CAD model ko layer representation mein convert karte hain. Prototype fast, but strength direction-dependent aur finish limits ho sakti hain.",
            "examples": [
              {
                "question": "Compare additive and subtractive material use.",
                "solution": "Additive builds required geometry; subtractive removes stock, often producing chips. Both may create waste.",
                "solutionHi": "Add vs remove; waste zero guaranteed nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Digital geometry",
              "Layer representation",
              "Add material conceptually",
              "Inspect finished geometry"
            ]
          },
          {
            "title": "Industrial and workshop safety",
            "summary": "Safety is systematic hazard identification and risk reduction.",
            "summaryHi": "Safety sirf PPE nahi. Pehle hazard eliminate, phir guard/engineering, training/rules, last PPE.",
            "english": "Safety is systematic hazard identification and risk reduction. A hierarchy favors elimination/substitution, engineering controls, administrative measures and then personal protective equipment.\n\nMachine guards, trained supervision, housekeeping and reporting help prevent injury. Students should not operate hazardous machinery without qualified supervision.",
            "hinglish": "Safety sirf PPE nahi. Pehle hazard eliminate, phir guard/engineering, training/rules, last PPE. Workshop mein supervision aur clear walkways essential.",
            "examples": [
              {
                "question": "Why are guards preferred to relying only on PPE?",
                "solution": "Guards control exposure at source; PPE is a last layer of protection.",
                "solutionHi": "Hazard source isolate better than only personal protection.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Types and causes of industrial accidents",
            "summary": "Accidents may involve slips, falls, caught-in hazards, electrical exposure, fire, chemical exposure or ergonomic strain.",
            "summaryHi": "Accident ek single mistake se nahi, multiple system failures se bhi. Unsafe condition, missing guard, poor housekeeping, unclear training causes.",
            "english": "Accidents may involve slips, falls, caught-in hazards, electrical exposure, fire, chemical exposure or ergonomic strain. Causes include unsafe conditions, inadequate safeguards, poor training, maintenance failures and organizational pressures. Root-cause analysis asks what system allowed the incident rather than blaming individuals alone.",
            "hinglish": "Accident ek single mistake se nahi, multiple system failures se bhi. Unsafe condition, missing guard, poor housekeeping, unclear training causes. Near-miss report future accident prevent kar sakta hai.",
            "examples": [
              {
                "question": "Why investigate a near miss?",
                "solution": "It reveals hazards before injury occurs and supports preventive action.",
                "solutionHi": "Warning signal mila; root cause fix kar sakte hain.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Accident prevention and first aid",
            "summary": "Prevention uses risk assessment, guarding, training, maintenance and emergency planning.",
            "summaryHi": "Prevention pehle; accident mein khud ko risk mein mat daalo. Supervisor aur emergency help ko alert karo, trained first-aid protocol follow.",
            "english": "Prevention uses risk assessment, guarding, training, maintenance and emergency planning. If an incident occurs, prioritize scene safety, alert a supervisor/emergency service and follow trained first-aid guidance; do not expose yourself to a live electrical, heat or chemical hazard. First aid is immediate support pending professional care, not a substitute for treatment.",
            "hinglish": "Prevention pehle; accident mein khud ko risk mein mat daalo. Supervisor aur emergency help ko alert karo, trained first-aid protocol follow. Serious injury professional care maangti hai.",
            "examples": [
              {
                "question": "Why should an untrained student not approach an active electrical hazard?",
                "solution": "They may become another casualty; trained responders must make the scene safe.",
                "solutionHi": "Live hazard approach unsafe, qualified help zaroori.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Plant layout and its types",
            "summary": "Plant layout arranges equipment, workstations and material flow.",
            "summaryHi": "Factory map optimize karna plant layout. Assembly line product layout, similar machines grouped process layout, ship-type large product fixed position, families cells.",
            "english": "Plant layout arranges equipment, workstations and material flow. Product layout follows sequential operations for high-volume standardized products; process layout groups similar machines for varied jobs; fixed-position layout keeps large product stationary; cellular layout groups resources for product families. Objectives include flow, safety, flexibility and space use.\n\nProduct layout follows operation order; process layout groups similar machines; fixed-position layout keeps the product stationary; cellular layout groups related processes for part families. Compare by material movement, flexibility and production volume.",
            "hinglish": "Factory map optimize karna plant layout. Assembly line product layout, similar machines grouped process layout, ship-type large product fixed position, families cells. Volume-variety decide.\n\nProduct layout sequence follow karta, process layout same machines group karta, fixed position mein product stationary, cellular mein related operations ki cells. Volume, movement aur flexibility compare karo.",
            "examples": [
              {
                "question": "Which layout suits a standardized high-volume assembly line?",
                "solution": "Product layout.",
                "solutionHi": "Operations sequence fixed, product layout.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Layout",
                "Example",
                "Main trade-off"
              ],
              [
                "Product",
                "Assembly line",
                "High volume, low flexibility"
              ],
              [
                "Process",
                "Job shop",
                "Flexible, more movement"
              ],
              [
                "Fixed position",
                "Large construction",
                "Resources move to product"
              ],
              [
                "Cellular",
                "Part families",
                "Grouping effort"
              ]
            ]
          }
        ]
      },
      {
        "id": "u2",
        "title": "Forming, Carpentry and Fitting",
        "chapters": [
          {
            "title": "Hot and cold working",
            "summary": "Metal forming changes shape by plastic deformation.",
            "summaryHi": "Hot vs cold ka criterion room temperature nahi, recrystallization temperature hai. Hot mein grains renew aur force lower; cold mein strain hardening, strength increase but ductility lower.",
            "english": "Metal forming changes shape by plastic deformation. Hot working occurs above recrystallization temperature, allowing recovery and lower flow stress; cold working below it increases work hardening, often improving surface finish and dimensional accuracy. Hot work can produce scale; cold work needs higher forces and may reduce ductility.\n\nRecrystallization forms new relatively strain-free grains. Hot working occurs above recrystallization temperature, generally with lower deformation force and oxidation risk. Cold working occurs below it; work hardening can increase strength and reduce ductility.",
            "hinglish": "Hot vs cold ka criterion room temperature nahi, recrystallization temperature hai. Hot mein grains renew aur force lower; cold mein strain hardening, strength increase but ductility lower.\n\nRecrystallization mein new strain-free grains form hote hain. Hot working recrystallization temperature se above, cold below. Hot mein lower force, oxidation possible; cold mein work hardening aur better surface finish possible.",
            "examples": [
              {
                "question": "Why does cold working usually increase strength?",
                "solution": "Dislocation density increases and motion becomes harder.",
                "solutionHi": "Dislocations ek dusre ka motion block karte hain.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Rolling, extrusion, forging and drawing",
            "summary": "Rolling compresses material between rolls to reduce thickness; extrusion conceptually forces material through a die for a constant cross-section; forging shapes by compressive deformation; drawing pulls material through a die to reduce cross-section.",
            "summaryHi": "Rolling sheets, extrusion long profiles, forging compressive shape, drawing reduced rods/wires. Extrusion push concept, drawing pull.",
            "english": "Rolling compresses material between rolls to reduce thickness; extrusion conceptually forces material through a die for a constant cross-section; forging shapes by compressive deformation; drawing pulls material through a die to reduce cross-section. Compare force type, typical product and grain flow. Practical metal forming requires industrial equipment and supervision.",
            "hinglish": "Rolling sheets, extrusion long profiles, forging compressive shape, drawing reduced rods/wires. Extrusion push concept, drawing pull. Exam mein principle-product comparison useful hai.",
            "examples": [
              {
                "question": "Which processes are typical for sheets and constant-section profiles?",
                "solution": "Rolling for sheets; extrusion for profiles.",
                "solutionHi": "Rolling thickness reduce, extrusion uniform profile.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Wire drawing and spinning",
            "summary": "Wire drawing reduces cross-section by tensile passage through a die, with deformation resistance and possible work hardening.",
            "summaryHi": "Wire drawing se diameter reduce; spinning sheet ko rotationally symmetric shape deta hai. Dono material deformation se shape banate hain.",
            "english": "Wire drawing reduces cross-section by tensile passage through a die, with deformation resistance and possible work hardening. Metal spinning forms axisymmetric sheet shapes against a rotating form using localized deformation.\n\nBoth are forming rather than cutting processes. Actual machine operation is outside these conceptual notes.",
            "hinglish": "Wire drawing se diameter reduce; spinning sheet ko rotationally symmetric shape deta hai. Dono material deformation se shape banate hain.",
            "examples": [
              {
                "question": "Which process is associated with axisymmetric hollow shapes?",
                "solution": "Metal spinning.",
                "solutionHi": "Rotational symmetry spinning ka typical output.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Sheet metal operations",
            "summary": "Sheet metal processing includes shearing/cutting, bending and drawing/forming.",
            "summaryHi": "Thin sheet ko cut, bend ya form karte hain. Bending ke baad elastic recovery se angle change = springback.",
            "english": "Sheet metal processing includes shearing/cutting, bending and drawing/forming. Cutting separates material along a boundary; bending produces angular deformation; deep drawing forms cup-like geometry.\n\nElastic springback can alter final angle after unloading. Tool design and material ductility influence defects.",
            "hinglish": "Thin sheet ko cut, bend ya form karte hain. Bending ke baad elastic recovery se angle change = springback. Deep drawing sheet ko hollow shape deta hai.",
            "examples": [
              {
                "question": "What is springback?",
                "solution": "Elastic recovery after unloading changes the formed shape.",
                "solutionHi": "Load hataane par thoda shape wapas recover.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Shearing, punching, blanking, piercing and bending",
            "summary": "Shearing separates sheet by shear deformation.",
            "summaryHi": "Blanking mein cut-out piece useful; punching mein hole useful. Piercing hole formation.",
            "english": "Shearing separates sheet by shear deformation. In blanking the removed piece is desired product; in punching/piercing the hole is the desired feature and removed slug is usually scrap.\n\nBending changes angle without intentionally separating material. These definitions distinguish output geometry and deformation mode.",
            "hinglish": "Blanking mein cut-out piece useful; punching mein hole useful. Piercing hole formation. Bending mein sheet tootna intended nahi, angle change.",
            "examples": [
              {
                "question": "For a round metal disk cut from sheet, which operation names the disk as product?",
                "solution": "Blanking.",
                "solutionHi": "Removed disk product hai, blanking.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "mnemonic": "Blank is product; punched hole is feature."
          },
          {
            "title": "Timber properties, types and defects",
            "summary": "Timber is anisotropic, with properties differing along and across grain.",
            "summaryHi": "Wood grain direction se strength change. Hardwood/softwood species classification, always hard/soft nahi.",
            "english": "Timber is anisotropic, with properties differing along and across grain. Hardwood and softwood are botanical categories, not guaranteed hardness rankings.\n\nMoisture affects dimensions and strength; seasoning controls moisture. Defects include knots, checks, splits, warping and biological decay, influencing usability.",
            "hinglish": "Wood grain direction se strength change. Hardwood/softwood species classification, always hard/soft nahi.\n\nMoisture shrinkage/warping cause. Knots grain disrupt kar sakte hain.",
            "examples": [
              {
                "question": "Why does grain direction matter?",
                "solution": "Wood is anisotropic; mechanical properties vary with direction.",
                "solutionHi": "Along/across grain strength different.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Carpentry tools and operations",
            "summary": "Carpentry shapes and joins timber.",
            "summaryHi": "Tool ka function yaad karo: measure, mark, cut, shape, hold. Joints wooden members connect karte hain.",
            "english": "Carpentry shapes and joins timber. Tool categories include measuring/marking (rule, square), cutting (saw), shaping (plane, chisel) and holding devices.\n\nJoints such as butt, lap and mortise-and-tenon transfer loads differently. Learn purpose and diagrams; practical sharp-tool use requires trained supervision.",
            "hinglish": "Tool ka function yaad karo: measure, mark, cut, shape, hold. Joints wooden members connect karte hain. Exam diagrams mein joint geometry aur purpose important.",
            "examples": [
              {
                "question": "Which instrument checks a right angle in carpentry?",
                "solution": "Try square.",
                "solutionHi": "Try square 90° check karta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Fitting tools and operations",
            "summary": "Fitting refers to finishing and assembling components to required dimensional fit.",
            "summaryHi": "Fitting ka goal accurate size/assembly. Measurement check, marking reference, finishing dimensions refine.",
            "english": "Fitting refers to finishing and assembling components to required dimensional fit. Measuring tools include calipers and micrometers; marking tools establish reference geometry; files conceptually remove small material amounts; holding tools secure work. Fits may be clearance, transition or interference depending on size tolerance.",
            "hinglish": "Fitting ka goal accurate size/assembly. Measurement check, marking reference, finishing dimensions refine.\n\nClearance fit gap, interference tight, transition either. Actual sharp-tool operation supervised.",
            "examples": [
              {
                "question": "Which fit permits guaranteed positive clearance?",
                "solution": "Clearance fit, within specified tolerance limits.",
                "solutionHi": "Hole minimum shaft maximum se bada.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Glass cutting",
            "summary": "Glass is brittle and fractures by crack propagation.",
            "summaryHi": "Glass plastic bend nahi karta, cracks propagate. Surface defect fracture path influence kar sakta hai.",
            "english": "Glass is brittle and fractures by crack propagation. Conceptually, controlled surface scoring localizes fracture along a desired boundary, while edge quality and residual stresses matter.\n\nTempered glass behaves differently and is not treated like ordinary annealed sheet. Actual cutting is hazardous and requires trained personnel.",
            "hinglish": "Glass plastic bend nahi karta, cracks propagate. Surface defect fracture path influence kar sakta hai.\n\nTempered aur ordinary glass alag. Exam mein brittle-fracture principle samjho, practical cutting trained lab only.",
            "examples": [
              {
                "question": "Why is glass sensitive to surface flaws?",
                "solution": "Stress concentrates at crack tips, facilitating brittle fracture.",
                "solutionHi": "Crack tip par stress concentration.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Casting and Machine Tools",
        "chapters": [
          {
            "title": "Casting fundamentals and processes",
            "summary": "Casting forms a solid part by solidification of material in a mold cavity.",
            "summaryHi": "Casting mein cavity ki shape final solid ko define karti hai. Sand mold expendable, permanent mold reusable.",
            "english": "Casting forms a solid part by solidification of material in a mold cavity. Broad stages are mold preparation, filling, solidification, removal and inspection in industrial settings.\n\nSand, permanent-mold and investment casting differ in mold material, accuracy and production economics. Shrinkage, porosity and solidification affect quality.",
            "hinglish": "Casting mein cavity ki shape final solid ko define karti hai. Sand mold expendable, permanent mold reusable.\n\nSolidification shrinkage aur trapped gas defects create kar sakte hain. Industrial process theory only.",
            "examples": [
              {
                "question": "Why is casting useful for complex shapes?",
                "solution": "Mold cavities can reproduce internal/external geometry that may be difficult to machine.",
                "solutionHi": "Mold shape complex features represent kar sakti hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Mold geometry",
              "Industrial filling",
              "Solidification",
              "Part inspection"
            ]
          },
          {
            "title": "Patterns and pattern allowances",
            "summary": "A pattern represents the desired casting geometry while accounting for process differences.",
            "summaryHi": "Pattern exact final part copy nahi. Cooling contraction, finishing material, mold removal draft aur distortion consider.",
            "english": "A pattern represents the desired casting geometry while accounting for process differences. Shrinkage allowance compensates for dimensional contraction, machining allowance provides material for finishing, draft facilitates pattern removal, distortion allowance anticipates warping and shake allowance may account for mold enlargement. Allowances depend on material/process.\n\nAllowances include shrinkage (cooling contraction), machining (extra stock), draft (pattern withdrawal), distortion (shape compensation), and rapping (mould enlargement compensation). A pattern is not necessarily identical in dimensions to finished part.",
            "hinglish": "Pattern exact final part copy nahi. Cooling contraction, finishing material, mold removal draft aur distortion consider. Allowance sign reason ke saath samjho.\n\nPattern exact finished product size hona zaroori nahi. Shrinkage cooling ke liye, machining extra material, draft withdrawal, distortion shape compensation, rapping mould enlargement compensate karta hai.",
            "examples": [
              {
                "question": "Why is machining allowance provided?",
                "solution": "To leave stock for later dimensional/surface finishing.",
                "solutionHi": "Final precision ke liye extra material.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Moulding sand and its properties",
            "summary": "Molding sand must retain cavity shape yet permit gas escape and release of casting.",
            "summaryHi": "Sand ko shape hold, heat tolerate aur gases escape allow karna hai. Strength too low cavity collapse; permeability low gas defects.",
            "english": "Molding sand must retain cavity shape yet permit gas escape and release of casting. Properties include refractoriness (heat resistance), permeability (gas passage), strength/cohesiveness, flowability and collapsibility.\n\nMoisture/binder balance influences these properties. Foundry preparation is a supervised industrial activity.",
            "hinglish": "Sand ko shape hold, heat tolerate aur gases escape allow karna hai. Strength too low cavity collapse; permeability low gas defects. Collapsibility solidification contraction accommodate karti hai.",
            "examples": [
              {
                "question": "Which property helps gases leave a mold?",
                "solution": "Permeability.",
                "solutionHi": "Pores se gas pass.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Gating systems and risers",
            "summary": "A gating system conceptually guides molten material to a mold cavity; terms include pouring basin, sprue, runner and ingate.",
            "summaryHi": "Gating delivery path, riser extra feed reservoir. Dono same role nahi: gating cavity fill, riser solidification contraction compensate.",
            "english": "A gating system conceptually guides molten material to a mold cavity; terms include pouring basin, sprue, runner and ingate. A riser is a feed reservoir intended to compensate solidification shrinkage.\n\nGating controls flow-related defects; risers address feeding. Design and handling hot metal are professional foundry tasks.",
            "hinglish": "Gating delivery path, riser extra feed reservoir. Dono same role nahi: gating cavity fill, riser solidification contraction compensate. Labelled conceptual flow exam mein useful.",
            "examples": [
              {
                "question": "What is the main function of a riser?",
                "solution": "Feed material during solidification shrinkage.",
                "solutionHi": "Shrinkage ke void reduce karne ke liye feed.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Metal melting and cupola furnace",
            "summary": "A cupola is a vertical shaft furnace historically used for melting cast iron.",
            "summaryHi": "Cupola vertical furnace, cast iron melting context. Upper charge heating, lower melting/collection zones.",
            "english": "A cupola is a vertical shaft furnace historically used for melting cast iron. Conceptual zones include charge preheating, melting and lower collection, with combustion air and exhaust paths.\n\nIt is valued for continuous foundry melting but presents emissions, thermal and safety challenges. No furnace operation instructions are included.",
            "hinglish": "Cupola vertical furnace, cast iron melting context. Upper charge heating, lower melting/collection zones. Diagram mein functional zones label karo, actual hot-metal work professionals only.",
            "examples": [
              {
                "question": "What is a traditional cupola furnace mainly associated with?",
                "solution": "Foundry melting of cast iron.",
                "solutionHi": "Cast iron foundry melting.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Casting defects and remedies",
            "summary": "Common defects are blowholes/porosity from gas, shrinkage cavities from inadequate feeding, cold shuts from incomplete fusion of flow fronts, misruns from incomplete filling and inclusions from foreign material.",
            "summaryHi": "Porosity gas holes, shrinkage material contraction, misrun incomplete shape, cold shut flow fronts fuse nahi. Remedy root cause ke according, blindly ek parameter change nahi.",
            "english": "Common defects are blowholes/porosity from gas, shrinkage cavities from inadequate feeding, cold shuts from incomplete fusion of flow fronts, misruns from incomplete filling and inclusions from foreign material. Prevention principles address gas control, sound feeding, suitable flow/thermal design and cleanliness. Diagnosis needs evidence; multiple causes may coexist.",
            "hinglish": "Porosity gas holes, shrinkage material contraction, misrun incomplete shape, cold shut flow fronts fuse nahi. Remedy root cause ke according, blindly ek parameter change nahi.",
            "examples": [
              {
                "question": "Differentiate misrun and cold shut.",
                "solution": "Misrun is incomplete filling; cold shut is a seam from poorly joined flow fronts.",
                "solutionHi": "Ek cavity incomplete, doosre mein meeting fronts seam.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Plastic moulding",
            "summary": "Polymer molding forms polymer products using mold geometry.",
            "summaryHi": "Plastic products ke shape ke hisaab se method: injection complex parts, blow hollow bottles, extrusion continuous pipe/profile. Thermoplastic remelt concept, thermoset cure permanent network.",
            "english": "Polymer molding forms polymer products using mold geometry. Injection molding fills a cavity and solidifies; compression molding shapes material under pressure; blow molding creates hollow parts; extrusion produces continuous sections.\n\nThermoplastics can soften repeatedly, while thermosets cure into networks. Process choice depends on material and geometry.",
            "hinglish": "Plastic products ke shape ke hisaab se method: injection complex parts, blow hollow bottles, extrusion continuous pipe/profile. Thermoplastic remelt concept, thermoset cure permanent network.",
            "examples": [
              {
                "question": "Which molding family is commonly used for hollow bottles?",
                "solution": "Blow molding.",
                "solutionHi": "Hollow geometry blow molding ka typical use.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Lathe machine and its operations",
            "summary": "A lathe is a machine tool in which the workpiece rotates relative to a cutting tool.",
            "summaryHi": "Lathe mein workpiece rotate, tool relative motion se material remove. Bed support, headstock rotation, tailstock support, carriage tool positioning.",
            "english": "A lathe is a machine tool in which the workpiece rotates relative to a cutting tool. Main assemblies include bed, headstock, tailstock and carriage; conceptual operations include turning, facing and threading.\n\nIt produces rotationally symmetric features. Rotating machinery is hazardous and must be operated only by trained people under appropriate supervision.",
            "hinglish": "Lathe mein workpiece rotate, tool relative motion se material remove. Bed support, headstock rotation, tailstock support, carriage tool positioning. Exam principle and parts, practical operation nahi.",
            "examples": [
              {
                "question": "Why is a lathe suitable for cylindrical geometry?",
                "solution": "Rotating workpiece provides rotational symmetry for machining.",
                "solutionHi": "Rotation axis ke around uniform profile.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Turning, facing and thread cutting",
            "summary": "Turning conceptually reduces external diameter along the axis; facing creates a flat end surface perpendicular to axis; threading creates a helical feature with a specified pitch.",
            "summaryHi": "Turning side cylinder, facing end face, thread helical groove. Difference final geometry aur tool-motion concept se samjho.",
            "english": "Turning conceptually reduces external diameter along the axis; facing creates a flat end surface perpendicular to axis; threading creates a helical feature with a specified pitch. All are distinct geometry-generation operations on suitable machine tools. Dimensional accuracy depends on machine and process control.",
            "hinglish": "Turning side cylinder, facing end face, thread helical groove. Difference final geometry aur tool-motion concept se samjho. Actual machine setup supervised training only.",
            "examples": [
              {
                "question": "Which operation creates a flat end face?",
                "solution": "Facing.",
                "solutionHi": "End face flatten karna facing.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "CNC machining",
            "summary": "Computer numerical control uses programmed coordinate/motion commands and machine control systems to produce parts.",
            "summaryHi": "CNC mein computer programmed motion control karta hai. CAD shape, CAM path, controller motion, inspection quality.",
            "english": "Computer numerical control uses programmed coordinate/motion commands and machine control systems to produce parts. CAD defines geometry, CAM may generate a toolpath, controller coordinates actuators and feedback, and inspection verifies output. Benefits include repeatability and complex paths; programming errors or setup faults remain risks.\n\nCAD defines geometry, CAM generates manufacturing representations and CNC controller coordinates machine motion. Feedback and quality inspection support repeatability. Applications include industrial automation, robotics and embedded systems.",
            "hinglish": "CNC mein computer programmed motion control karta hai. CAD shape, CAM path, controller motion, inspection quality. Automation ka matlab error impossible nahi.\n\nCAD geometry define karta, CAM manufacturing information banata, CNC controller machine movements coordinate karta. Feedback aur inspection repeatability improve karte hain. Robotics aur embedded systems se connection.",
            "examples": [
              {
                "question": "What is the difference between CAD and CAM?",
                "solution": "CAD models the design; CAM plans manufacturing-related operations/toolpaths.",
                "solutionHi": "CAD design, CAM manufacturing plan.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "CAD model",
              "CAM planning",
              "CNC controller",
              "Motion and feedback",
              "Inspection"
            ]
          },
          {
            "title": "Shaper and planer machines",
            "summary": "A shaper generates flat surfaces with reciprocating tool motion relative to a generally stationary workpiece.",
            "summaryHi": "Shaper mein tool reciprocate, planer mein workpiece table reciprocate. Large jobs ke liye planer historically suitable.",
            "english": "A shaper generates flat surfaces with reciprocating tool motion relative to a generally stationary workpiece. A planer uses a reciprocating worktable carrying the workpiece relative to tools, suitable historically for larger work. Both use intermittent cutting and differ from milling's rotary cutter concept.",
            "hinglish": "Shaper mein tool reciprocate, planer mein workpiece table reciprocate. Large jobs ke liye planer historically suitable. Main distinction moving member.",
            "examples": [
              {
                "question": "Which machine has a reciprocating worktable as its defining feature?",
                "solution": "Planer.",
                "solutionHi": "Planer workpiece table move karta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Joining and Welding",
        "chapters": [
          {
            "title": "Classification of welding processes",
            "summary": "Welding creates a permanent joint by coalescence of materials, using heat, pressure or both, with or without filler.",
            "summaryHi": "Welding permanent joining. Fusion mein local melt, solid-state mein bulk melt nahi.",
            "english": "Welding creates a permanent joint by coalescence of materials, using heat, pressure or both, with or without filler. Fusion welding involves local melting; solid-state welding does not require bulk melting.\n\nCompare gas, arc, resistance and solid-state categories by energy/joining principle. Real welding involves severe heat, radiation and fume hazards.",
            "hinglish": "Welding permanent joining. Fusion mein local melt, solid-state mein bulk melt nahi.\n\nGas/arc/resistance energy mechanism categories. Exam classification theory, equipment operation trained professionals only.",
            "examples": [
              {
                "question": "Does every welding process require molten base metal?",
                "solution": "No; solid-state processes join without bulk melting.",
                "solutionHi": "Solid-state welding mein bulk melting necessary nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Gas welding",
            "summary": "Gas welding uses heat from a combustion flame to form a fusion joint.",
            "summaryHi": "Gas flame heat se metal fusion concept. Heat affected zone aur filler role samjho.",
            "english": "Gas welding uses heat from a combustion flame to form a fusion joint. Its conceptual components are fuel/oxidizer supply, flame source and joint region; filler may be used depending on process.\n\nIt is associated with portable heat sources and relatively slower localized heat compared with many arc processes. Gas-cylinder and flame operations are hazardous.",
            "hinglish": "Gas flame heat se metal fusion concept. Heat affected zone aur filler role samjho. Cylinder, flame settings ya practical setup trained supervision ke bina nahi.",
            "examples": [
              {
                "question": "What is the energy source in gas welding?",
                "solution": "Chemical combustion heat.",
                "solutionHi": "Combustion flame thermal energy.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Resistance welding",
            "summary": "Resistance welding uses electrical resistance heating at contacting parts and mechanical pressure to create a joint.",
            "summaryHi": "Contact region mein resistance heating aur pressure se join. I²Rt heating relation conceptually explain karta hai.",
            "english": "Resistance welding uses electrical resistance heating at contacting parts and mechanical pressure to create a joint. Joule heating scales conceptually with I²Rt, where R is effective resistance and t duration; heat distribution is more complex in practice.\n\nIt is widely used in sheet-metal production. No operational settings are provided.",
            "hinglish": "Contact region mein resistance heating aur pressure se join. I²Rt heating relation conceptually explain karta hai. Actual equipment high current/force hazards rakhta hai.",
            "examples": [
              {
                "question": "Why is resistance welding associated with localized joint heating?",
                "solution": "Electrical resistance at the interface contributes to heat generation.",
                "solutionHi": "Contact resistance heat localize kar sakti hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "Q\\approx I^2Rt"
          },
          {
            "title": "Spot and seam welding",
            "summary": "Spot welding creates localized discrete joints, commonly represented as separate nuggets.",
            "summaryHi": "Spot dots jaisa, seam continuous line jaisa. Dono resistance welding family.",
            "english": "Spot welding creates localized discrete joints, commonly represented as separate nuggets. Seam welding creates a succession of overlapping or closely spaced joints along a seam, conceptually using rolling contact in common equipment. Spot suits discrete sheet attachment; seam can support continuous joint requirements depending on design.",
            "hinglish": "Spot dots jaisa, seam continuous line jaisa. Dono resistance welding family. Application joint continuity requirement par depend.",
            "examples": [
              {
                "question": "Which is more associated with a continuous seam?",
                "solution": "Seam welding.",
                "solutionHi": "Overlapping joint regions continuous seam bana sakte hain.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Arc welding",
            "summary": "Arc welding uses heat from an electrical arc to form a fusion joint.",
            "summaryHi": "Electric arc heat source. Consumable electrode filler contribute, nonconsumable mainly arc maintain.",
            "english": "Arc welding uses heat from an electrical arc to form a fusion joint. Some variants use consumable electrodes that add filler; others use nonconsumable electrodes and separate filler if needed.\n\nShielding protects molten region from atmosphere. Arc radiation, electricity and fumes make practical welding a trained task.",
            "hinglish": "Electric arc heat source. Consumable electrode filler contribute, nonconsumable mainly arc maintain.\n\nShielding contamination reduce. Real arc welding safety-critical hai.",
            "examples": [
              {
                "question": "What is shielding intended to do?",
                "solution": "Limit atmospheric contamination of weld region.",
                "solutionHi": "Oxygen/nitrogen interaction control.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "TIG and MIG welding",
            "summary": "TIG (GTAW) uses a nonconsumable tungsten electrode with shielding gas; filler, when needed, is separate.",
            "summaryHi": "TIG tungsten nonconsumable; MIG wire consumable. TIG precision, MIG productivity typical, exact choice material/application par.",
            "english": "TIG (GTAW) uses a nonconsumable tungsten electrode with shielding gas; filler, when needed, is separate. MIG (GMAW in inert shielding usage) uses a continuously supplied consumable wire electrode; active-gas variants are often called MAG.\n\nTIG is associated with precise control, GMAW with productivity. These are process comparisons only.\n\nTIG/GTAW uses a nonconsumable tungsten electrode; MIG/GMAW uses a consumable wire electrode. TIG is often suited to precise work; GMAW can offer higher deposition. These are theoretical comparisons; welding requires trained supervision.",
            "hinglish": "TIG tungsten nonconsumable; MIG wire consumable. TIG precision, MIG productivity typical, exact choice material/application par. Practical parameters or setup not covered.\n\nTIG mein tungsten electrode non-consumable; MIG mein wire consumable. TIG precision ke liye, MIG higher deposition ke liye useful. Actual welding trained supervision mein hi.",
            "examples": [
              {
                "question": "Which has a consumable wire electrode?",
                "solution": "MIG/GMAW.",
                "solutionHi": "MIG wire electrode filler bhi banta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Feature",
                "TIG / GTAW",
                "MIG / GMAW"
              ],
              [
                "Electrode",
                "Nonconsumable tungsten",
                "Consumable wire"
              ],
              [
                "Filler",
                "May be separate",
                "Electrode provides filler"
              ],
              [
                "Typical advantage",
                "Precision",
                "Deposition rate"
              ]
            ]
          },
          {
            "title": "Welding equipment",
            "summary": "Conceptual equipment categories are energy source, electrode/torch or joining head, workholding, shielding system where applicable, controls and protective/extraction systems.",
            "summaryHi": "Welding system ko functional blocks mein samjho: energy, joining head, work support, shielding, control aur safety. Har process same equipment nahi.",
            "english": "Conceptual equipment categories are energy source, electrode/torch or joining head, workholding, shielding system where applicable, controls and protective/extraction systems. Different processes use different combinations. PPE and engineering controls address radiation, heat, fumes and electricity; actual selection and operation require qualified professionals.",
            "hinglish": "Welding system ko functional blocks mein samjho: energy, joining head, work support, shielding, control aur safety. Har process same equipment nahi.",
            "examples": [
              {
                "question": "Why is local fume extraction an engineering control?",
                "solution": "It reduces exposure by capturing contaminants near their source.",
                "solutionHi": "Fumes source ke paas remove, exposure control.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Welding defects and remedies",
            "summary": "Defects include porosity, cracks, lack of fusion, incomplete penetration, undercut and distortion.",
            "summaryHi": "Porosity gas holes, lack of fusion bonding incomplete, undercut edge groove, distortion heat shrinkage. Defect identify aur root cause explain karo; physical repair qualified procedure se.",
            "english": "Defects include porosity, cracks, lack of fusion, incomplete penetration, undercut and distortion. Causes may involve contamination, thermal stress, joint geometry or process instability.\n\nPrevention principles are appropriate qualified process design, clean materials, inspection and controlled thermal conditions. Cracks are particularly serious; repairs need qualified procedures.",
            "hinglish": "Porosity gas holes, lack of fusion bonding incomplete, undercut edge groove, distortion heat shrinkage. Defect identify aur root cause explain karo; physical repair qualified procedure se.",
            "examples": [
              {
                "question": "Which defect describes failure of adjoining regions to fuse?",
                "solution": "Lack of fusion.",
                "solutionHi": "Adjacent metal properly coalesce nahi hua.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Soldering and brazing",
            "summary": "Both join using a molten filler with base materials generally not melted.",
            "summaryHi": "Base metal generally solid rehta, filler melt karke joint. Brazing filler liquidus higher, soldering lower.",
            "english": "Both join using a molten filler with base materials generally not melted. The conventional classification separates soldering below about 450°C filler liquidus and brazing above it.\n\nCapillary action often distributes filler in suitable joints. Soldering is common in electronics; brazing in stronger metal-joint applications depending on design. Practical hot-work instructions are excluded.",
            "hinglish": "Base metal generally solid rehta, filler melt karke joint. Brazing filler liquidus higher, soldering lower.\n\nWelding fusion se different. Heat and fumes risk, supervised only.",
            "examples": [
              {
                "question": "What distinguishes soldering and brazing conventionally?",
                "solution": "Filler liquidus around 450°C threshold; soldering below, brazing above.",
                "solutionHi": "Filler melting temperature category, base melt nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "uhv",
    "title": "Universal Human Values",
    "code": "25HSMC-UHV-101H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Value Education and Human Aspirations",
        "chapters": [
          {
            "title": "Understanding and need for value education",
            "summary": "In the UHV framework, value education supports understanding what is worthwhile and how actions contribute to mutual happiness and fulfillment.",
            "summaryHi": "Skill batati hai kaise kaam karein; values batati hain kaunsa kaam aur kis tarah meaningful hai. UHV mein apne decisions verify karna, blind memorization nahi.",
            "english": "In the UHV framework, value education supports understanding what is worthwhile and how actions contribute to mutual happiness and fulfillment. Technical skill answers how to achieve a goal; values help evaluate whether the goal and means are appropriate. It emphasizes self-exploration rather than forced belief.",
            "hinglish": "Skill batati hai kaise kaam karein; values batati hain kaunsa kaam aur kis tarah meaningful hai. UHV mein apne decisions verify karna, blind memorization nahi.",
            "examples": [
              {
                "question": "A software engineer can build a feature that misleads users. What value question arises?",
                "solution": "Whether the design respects users' understanding, autonomy and well-being, not merely whether it works.",
                "solutionHi": "Feature technically works, but users ko mislead karna right hai ya nahi evaluate karo.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Basic guidelines of value education",
            "summary": "The UHV syllabus commonly describes value education as universal, rational, naturally acceptable, verifiable through experience, all-encompassing and conducive to harmony.",
            "summaryHi": "UHV guidelines: universal, rational, naturally acceptable, experiential verification, all-encompassing, harmony. Teacher ne bola isliye accept nahi; reason aur experience se examine karo.",
            "english": "The UHV syllabus commonly describes value education as universal, rational, naturally acceptable, verifiable through experience, all-encompassing and conducive to harmony. These are course-framework criteria for inquiry, not assertions that every individual automatically agrees. Use reason and observation to evaluate proposals.",
            "hinglish": "UHV guidelines: universal, rational, naturally acceptable, experiential verification, all-encompassing, harmony. Teacher ne bola isliye accept nahi; reason aur experience se examine karo.",
            "examples": [
              {
                "question": "Why is rationality important?",
                "solution": "It permits questioning and evaluating claims rather than accepting authority alone.",
                "solutionHi": "Logic se verify, blind belief nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Self-exploration",
            "summary": "Self-exploration in UHV is examining one's desires, assumptions, intentions and actions against natural acceptance and lived experience.",
            "summaryHi": "Apne thoughts ko observe karo: main kya chahta, kyun, action se kya result? Proposal ko reason aur experience se test.",
            "english": "Self-exploration in UHV is examining one's desires, assumptions, intentions and actions against natural acceptance and lived experience. A proposal is considered, tested in relationships and reflected upon. It aims at greater clarity and consistency, not suppressing questions or imposing someone else's views.",
            "hinglish": "Apne thoughts ko observe karo: main kya chahta, kyun, action se kya result? Proposal ko reason aur experience se test. Self-exploration self-judgment nahi, clarity ka process.",
            "examples": [
              {
                "question": "Give an example involving teamwork.",
                "solution": "Consider whether sharing credit feels appropriate, act fairly, and reflect on the effect on collaboration.",
                "solutionHi": "Credit fairly share karke relationship impact observe karo.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Examine proposal",
              "Reflect on natural acceptance",
              "Test in appropriate experience",
              "Review and refine understanding"
            ]
          },
          {
            "title": "Natural acceptance",
            "summary": "Natural acceptance is a UHV term for proposed inner recognition of what is fundamentally desirable, such as mutual respect, when examined without pressure or conditioning.",
            "summaryHi": "Temporary liking aur deeper acceptance alag. Peer pressure se agree karna natural acceptance nahi necessarily.",
            "english": "Natural acceptance is a UHV term for proposed inner recognition of what is fundamentally desirable, such as mutual respect, when examined without pressure or conditioning. It is distinguished from momentary liking, habit and social pressure. The course asks learners to explore and validate it; individuals may need reflection and context.",
            "hinglish": "Temporary liking aur deeper acceptance alag. Peer pressure se agree karna natural acceptance nahi necessarily. Apne andar calmly evaluate karo, experience se check.",
            "examples": [
              {
                "question": "Contrast liking praise with accepting mutual respect.",
                "solution": "Praise may be a preference; mutual respect is a proposed relationship value to examine.",
                "solutionHi": "Praise momentary preference; respect deeper relationship principle.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Experiential validation",
            "summary": "Experiential validation tests a proposal against actual living and interactions.",
            "summaryHi": "Sirf theory nahi, experience se check. Trust/respect practice ka impact observe.",
            "english": "Experiential validation tests a proposal against actual living and interactions. In UHV it complements natural acceptance: examine a principle, apply it in appropriate circumstances, observe outcomes and revise understanding. One anecdote is not proof of universal truth; reflection should include context and effects on others.",
            "hinglish": "Sirf theory nahi, experience se check. Trust/respect practice ka impact observe. Ek incident se sab people ke liye conclusion nahi; context consider.",
            "examples": [
              {
                "question": "How could a student validate cooperation?",
                "solution": "Share tasks fairly, observe communication and outcomes, and reflect on whether mutual fulfillment improves.",
                "solutionHi": "Team task share, results aur relationships observe.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Basic human aspirations",
            "summary": "UHV proposes continuous happiness and prosperity as basic aspirations.",
            "summaryHi": "Course ke according happiness aur prosperity basic goals. Happiness sirf temporary entertainment nahi; prosperity sirf unlimited paisa nahi, adequacy ka sense.",
            "english": "UHV proposes continuous happiness and prosperity as basic aspirations. Happiness concerns harmony in oneself and relationships; prosperity concerns the feeling of having adequate physical facilities.\n\nThe framework distinguishes these from temporary sensory pleasure or indefinite accumulation. It invites critical exploration, not a guarantee of constant positive emotion.",
            "hinglish": "Course ke according happiness aur prosperity basic goals. Happiness sirf temporary entertainment nahi; prosperity sirf unlimited paisa nahi, adequacy ka sense. Difficult emotions normal hain.",
            "examples": [
              {
                "question": "Why is wealth alone not treated as sufficient for happiness?",
                "solution": "Material resources address physical needs but do not automatically establish understanding or harmonious relationships.",
                "solutionHi": "Facilities helpful, but trust/clarity automatically nahi milte.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Happiness and prosperity",
            "summary": "Happiness in UHV is associated with harmony and fulfillment; prosperity with assessing physical needs and feeling resources are adequate.",
            "summaryHi": "Happiness = harmony concept; prosperity = enough resources ka feeling. Dono related but same nahi.",
            "english": "Happiness in UHV is associated with harmony and fulfillment; prosperity with assessing physical needs and feeling resources are adequate. Physical facilities are important but not identical to emotional or relational well-being. The course emphasizes right understanding, relationships and facilities in appropriate balance.\n\nThe course distinguishes inner harmony (happiness) from adequacy of physical resources (prosperity). Physical resources matter but do not alone guarantee lasting well-being. This is a philosophical teaching framework, not a universal scientific law.",
            "hinglish": "Happiness = harmony concept; prosperity = enough resources ka feeling. Dono related but same nahi. Resources ki need assess karo; relationships aur understanding bhi important.\n\nUHV mein happiness inner harmony, prosperity needs ke liye adequate facilities ka feeling hai. Laptop useful hai, but laptop alone knowledge aur relationships guarantee nahi karta. Ye course ka philosophical framework hai.",
            "examples": [
              {
                "question": "Can someone have resources but lack relational fulfillment?",
                "solution": "Yes; adequate resources do not automatically create trust or mutual understanding.",
                "solutionHi": "Paisa available ho sakta hai, relationship harmony separate.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Human goals and priorities",
            "summary": "UHV proposes right understanding, fulfilling relationships and adequate physical facilities as key dimensions of human fulfillment.",
            "summaryHi": "Pehle samjho kya right/needed, phir relationships aur facilities ko accordingly manage. Resources important hain but sole goal nahi.",
            "english": "UHV proposes right understanding, fulfilling relationships and adequate physical facilities as key dimensions of human fulfillment. The framework argues understanding should guide relationships and resource use rather than treating accumulation as sole goal. Priorities may be applied to decisions while recognizing circumstances differ.",
            "hinglish": "Pehle samjho kya right/needed, phir relationships aur facilities ko accordingly manage. Resources important hain but sole goal nahi. Situations ke hisaab se practical decisions vary.",
            "examples": [
              {
                "question": "In a group project, what balanced goals matter?",
                "solution": "Learning, fair collaboration and appropriate access to tools/resources.",
                "solutionHi": "Concept learning, fair teamwork, needed resources.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u2",
        "title": "Harmony in the Human Being",
        "chapters": [
          {
            "title": "Coexistence of Self and Body",
            "summary": "UHV distinguishes the Self (I: desires, thoughts, expectations and understanding) from the physical body (material organism and physiological processes).",
            "summaryHi": "UHV mein Self thinking/understanding ka aspect, Body physical organism. Dono interact karte hain: intention se action, body state se experience affect.",
            "english": "UHV distinguishes the Self (I: desires, thoughts, expectations and understanding) from the physical body (material organism and physiological processes). It frames a human being as coexistence of both. This is a philosophical course model, not a replacement for neuroscience or medicine.",
            "hinglish": "UHV mein Self thinking/understanding ka aspect, Body physical organism. Dono interact karte hain: intention se action, body state se experience affect. Isko philosophical framework ki tarah padho.",
            "examples": [
              {
                "question": "Classify deciding to study and digestion within the course model.",
                "solution": "Decision relates to Self; digestion to bodily physiology.",
                "solutionHi": "Decision I ka activity, digestion body process.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Needs of Self and Body",
            "summary": "Within UHV, needs of Self include understanding, trust, respect and happiness; body needs include food, water, rest and physical care.",
            "summaryHi": "Body ko food/rest/care, Self ko understanding/respect jaise needs. Physical need amount/time se estimate hoti hai; relationship quality ko kg mein measure nahi karte.",
            "english": "Within UHV, needs of Self include understanding, trust, respect and happiness; body needs include food, water, rest and physical care. The framework describes physical needs as quantifiable and periodic, relational needs as qualitative and ongoing. Both matter and should not be neglected.",
            "hinglish": "Body ko food/rest/care, Self ko understanding/respect jaise needs. Physical need amount/time se estimate hoti hai; relationship quality ko kg mein measure nahi karte.",
            "examples": [
              {
                "question": "Why cannot physical facilities alone fulfill every need?",
                "solution": "They support bodily well-being but cannot substitute for all relational or cognitive needs.",
                "solutionHi": "Food important, par trust ya understanding ka replacement nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Happiness and physical facilities",
            "summary": "Physical facilities are material means such as shelter, tools and food that support the body and activities.",
            "summaryHi": "Facilities means resources, happiness broader experience. Laptop study support karta hai but alone understanding/relationships guarantee nahi.",
            "english": "Physical facilities are material means such as shelter, tools and food that support the body and activities. UHV distinguishes them from happiness, which it associates with harmony. Facilities can enable well-being but over- or under-allocation may create difficulties; the framework recommends assessing needs responsibly.",
            "hinglish": "Facilities means resources, happiness broader experience. Laptop study support karta hai but alone understanding/relationships guarantee nahi. Resources ko purpose ke according use karo.",
            "examples": [
              {
                "question": "How can a laptop be both useful and insufficient for learning?",
                "solution": "It provides access to material; effort, understanding and support are also needed.",
                "solutionHi": "Device tool hai; learning ke liye practice aur clarity bhi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Understanding activities of the Self",
            "summary": "UHV describes activities of Self as desire (what one wants), thought (consideration and analysis) and expectation (evaluation/selection), collectively discussed as imagination.",
            "summaryHi": "Desire: kya chahiye; thought: options ka analysis; expectation: kya choose/expect karte. Conditioning aur sensations influence kar sakte hain.",
            "english": "UHV describes activities of Self as desire (what one wants), thought (consideration and analysis) and expectation (evaluation/selection), collectively discussed as imagination. Conditioning, sensations and natural acceptance may influence them. Awareness helps examine consistency between intentions and choices.",
            "hinglish": "Desire: kya chahiye; thought: options ka analysis; expectation: kya choose/expect karte. Conditioning aur sensations influence kar sakte hain. Observe karke choices evaluate karo.",
            "examples": [
              {
                "question": "Map choosing a project topic to desire, thought and expectation.",
                "solution": "Desire to learn; compare topics in thought; select one with expected outcomes.",
                "solutionHi": "Learn karna desire, options compare thought, choice expectation.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Harmony between Self and Body",
            "summary": "In UHV, harmony means understanding bodily needs and guiding actions that support them while recognizing body as integral to daily life.",
            "summaryHi": "Body ki signals aur needs ko respect karo. Study goals ke liye rest aur care bhi important.",
            "english": "In UHV, harmony means understanding bodily needs and guiding actions that support them while recognizing body as integral to daily life. Appropriate rest, nourishment, movement and healthcare support functioning. The Self-body distinction is philosophical; psychological and physical experiences interact in complex ways.",
            "hinglish": "Body ki signals aur needs ko respect karo. Study goals ke liye rest aur care bhi important. Self-body harmony ka matlab body ko force ya ignore karna nahi.",
            "examples": [
              {
                "question": "Why is rest relevant to learning?",
                "solution": "Rest supports attention and physical functioning, helping sustained study.",
                "solutionHi": "Rest se attention aur functioning support hoti hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Self-regulation and health",
            "summary": "Self-regulation (sanyam in the UHV context) refers to responsibility for nurturing, protecting and appropriately using the body.",
            "summaryHi": "Sanyam ka matlab responsible body care, punishment nahi. Swasthya functioning/well-being.",
            "english": "Self-regulation (sanyam in the UHV context) refers to responsibility for nurturing, protecting and appropriately using the body. Health (swasthya) concerns bodily functioning and well-being. The course emphasizes informed care and sustainable habits, with professional advice for medical concerns.",
            "hinglish": "Sanyam ka matlab responsible body care, punishment nahi. Swasthya functioning/well-being. Sustainable routines aur zarurat par professional help important.",
            "examples": [
              {
                "question": "Give a study-related example of self-regulation.",
                "solution": "Plan manageable study blocks with sufficient rest and appropriate breaks.",
                "solutionHi": "Study schedule mein manageable blocks, rest and breaks.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Harmony in Family and Society",
        "chapters": [
          {
            "title": "Family as the basic unit of human interaction",
            "summary": "UHV treats family as an important context where relationship values are learned and practiced.",
            "summaryHi": "Family mein everyday interaction se values practice hoti hain: listening, care, responsibilities. Har family same structure nahi, mutual respect aur safety central.",
            "english": "UHV treats family as an important context where relationship values are learned and practiced. Mutual care, communication and fair responsibility can contribute to harmony.\n\nFamilies vary in structure; respect and safety matter regardless of structure. The framework can extend to other supportive relationships.",
            "hinglish": "Family mein everyday interaction se values practice hoti hain: listening, care, responsibilities. Har family same structure nahi, mutual respect aur safety central.",
            "examples": [
              {
                "question": "How can fair responsibility support family harmony?",
                "solution": "Shared responsibilities reduce avoidable conflict and recognize others' needs.",
                "solutionHi": "Kaam fair share se cooperation aur respect.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Trust and respect",
            "summary": "In UHV, trust (vishwas) means confidence in another's intention toward mutual happiness, while competence is ability to carry it out.",
            "summaryHi": "Intention aur competence separate: someone help chahe but skill kam. Respect person ko fair evaluate karna, status se rank nahi.",
            "english": "In UHV, trust (vishwas) means confidence in another's intention toward mutual happiness, while competence is ability to carry it out. Respect (samman) is right evaluation of a person rather than ranking solely by wealth, status or identity. Trust does not mean ignoring harmful behavior or abandoning boundaries.",
            "hinglish": "Intention aur competence separate: someone help chahe but skill kam. Respect person ko fair evaluate karna, status se rank nahi. Trust ka matlab blind trust nahi; boundaries important.",
            "examples": [
              {
                "question": "A teammate wants to help but lacks coding skill. How distinguish intention and competence?",
                "solution": "Positive intention may coexist with limited ability; support training while checking work.",
                "solutionHi": "Help intention positive, skill improve karni hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "mnemonic": "Intent ≠ competence; respect ≠ status."
          },
          {
            "title": "Affection and care",
            "summary": "Affection (sneha) in UHV denotes a feeling of relatedness; care (mamata) refers to responsibility for nurturing and protecting the body of a related person within appropriate boundaries.",
            "summaryHi": "Affection relatedness ka feeling; care practical well-being support. Kisi ke liye concern ka meaning unke choices control karna nahi.",
            "english": "Affection (sneha) in UHV denotes a feeling of relatedness; care (mamata) refers to responsibility for nurturing and protecting the body of a related person within appropriate boundaries. Both involve concern for well-being and differ from control. Respect consent and individual needs.",
            "hinglish": "Affection relatedness ka feeling; care practical well-being support. Kisi ke liye concern ka meaning unke choices control karna nahi. Appropriate boundaries maintain.",
            "examples": [
              {
                "question": "Give an example of care in a study group.",
                "solution": "Respect a classmate's need for a break and help share missed material if welcome.",
                "solutionHi": "Break respect karo, requested help do.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Guidance and reverence",
            "summary": "Guidance (vatsalya in the course framework) supports another's right understanding and learning.",
            "summaryHi": "Guidance kisi ko samajhne mein help, reverence excellence ka recognition. Good mentor answer impose nahi, reasoning aur independence support karta hai.",
            "english": "Guidance (vatsalya in the course framework) supports another's right understanding and learning. Reverence (shraddha) recognizes excellence or commitment to right understanding. Neither implies unquestioning obedience; useful guidance allows questions and supports independent judgment.",
            "hinglish": "Guidance kisi ko samajhne mein help, reverence excellence ka recognition. Good mentor answer impose nahi, reasoning aur independence support karta hai.",
            "examples": [
              {
                "question": "What distinguishes guidance from coercion?",
                "solution": "Guidance supports informed understanding and choice; coercion pressures compliance.",
                "solutionHi": "Guide explanation deta hai, force nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Glory and gratitude",
            "summary": "Glory (gaurav) in UHV is recognition of people who have made efforts toward excellence; gratitude (kritagyata) acknowledges contributions received from others.",
            "summaryHi": "Glory meaningful efforts ka appreciation; gratitude jo help mili usko acknowledge. Thanks dena healthy reciprocity, but boundaries maintain.",
            "english": "Glory (gaurav) in UHV is recognition of people who have made efforts toward excellence; gratitude (kritagyata) acknowledges contributions received from others. These values can motivate reciprocity without requiring unlimited obligation or idealization.",
            "hinglish": "Glory meaningful efforts ka appreciation; gratitude jo help mili usko acknowledge. Thanks dena healthy reciprocity, but boundaries maintain.",
            "examples": [
              {
                "question": "How can a student express gratitude academically?",
                "solution": "Credit collaborators and acknowledge useful feedback or support.",
                "solutionHi": "Team credit aur mentor feedback acknowledge.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Love",
            "summary": "In UHV, love (prem) is presented as a complete value of relationship, extending a sense of relatedness and goodwill toward all human beings.",
            "summaryHi": "Course mein love broader universal relatedness aur goodwill hai, romantic context tak limited nahi. Dignity respect karo, harmful behavior tolerate karna zaroori nahi.",
            "english": "In UHV, love (prem) is presented as a complete value of relationship, extending a sense of relatedness and goodwill toward all human beings. It includes recognition of dignity and concern for mutual fulfillment. The concept is broader than romantic attachment and does not require accepting harmful actions.",
            "hinglish": "Course mein love broader universal relatedness aur goodwill hai, romantic context tak limited nahi. Dignity respect karo, harmful behavior tolerate karna zaroori nahi.",
            "examples": [
              {
                "question": "How can universal goodwill appear in engineering?",
                "solution": "Design accessible, fair systems and consider effects on diverse users.",
                "solutionHi": "Accessibility aur fairness users ke well-being ko recognize karte hain.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Justice in relationships",
            "summary": "UHV defines justice (nyaya) through recognition of relationship values, their fulfillment, evaluation and resulting mutual happiness.",
            "summaryHi": "Relationship mein value pehchano, fulfill karo, result evaluate. Fair contribution aur communication.",
            "english": "UHV defines justice (nyaya) through recognition of relationship values, their fulfillment, evaluation and resulting mutual happiness. In practical terms, fairness includes transparent expectations, accountability and respect. It should not be confused with formal legal definitions alone.\n\nNine relationship values in UHV: trust, respect, affection, care, guidance, reverence, glory, gratitude and love. Justice involves recognition of values, fair fulfilment and evaluation of mutual well-being. Trust is not blind obedience; healthy boundaries matter.",
            "hinglish": "Relationship mein value pehchano, fulfill karo, result evaluate. Fair contribution aur communication. Legal justice alag domain bhi hai; UHV interpersonal framework.\n\nNine values: trust, respect, affection, care, guidance, reverence, glory, gratitude, love. Justice = values recognize karna, fair fulfilment, outcome evaluate karna. Trust blind obedience nahi; dignity aur boundaries important.",
            "examples": [
              {
                "question": "How can project credit demonstrate justice?",
                "solution": "Recognize actual contributions and agree fairly on authorship.",
                "solutionHi": "Actual effort ke according transparent credit.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Recognize relationship values",
              "Fulfill through fair actions",
              "Evaluate outcomes",
              "Mutual fulfillment as goal"
            ],
            "table": [
              [
                "Value",
                "Key meaning"
              ],
              [
                "Trust",
                "Confidence/reliability"
              ],
              [
                "Respect",
                "Right evaluation/dignity"
              ],
              [
                "Affection",
                "Relatedness"
              ],
              [
                "Care",
                "Well-being"
              ],
              [
                "Guidance",
                "Understanding"
              ],
              [
                "Reverence",
                "Excellence"
              ],
              [
                "Glory",
                "Contribution"
              ],
              [
                "Gratitude",
                "Received support"
              ],
              [
                "Love",
                "Comprehensive goodwill"
              ]
            ]
          },
          {
            "title": "Understanding society",
            "summary": "Society consists of interconnected people, institutions and relationships.",
            "summaryHi": "Society sirf crowd nahi, relationships aur systems. UHV goals: individual understanding, family adequacy, social trust, nature coexistence.",
            "english": "Society consists of interconnected people, institutions and relationships. UHV describes comprehensive human goals including right understanding in individuals, prosperity in families, trust/fearlessness in society and coexistence with nature. These are aspirational framework goals, not claims all societies already meet them.",
            "hinglish": "Society sirf crowd nahi, relationships aur systems. UHV goals: individual understanding, family adequacy, social trust, nature coexistence. Real issues ko in goals se evaluate kar sakte hain.",
            "examples": [
              {
                "question": "Why does social trust matter?",
                "solution": "It supports cooperation and lowers uncertainty, while accountability remains important.",
                "solutionHi": "Trust collaboration easier, accountability bhi zaroori.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Undivided society",
            "summary": "Akhand samaj (undivided society) is a UHV ideal of recognizing shared humanity beyond narrow divisions and fostering mutually fulfilling relationships.",
            "summaryHi": "Undivided ka matlab diversity erase nahi. Differences ke bawajood common dignity aur cooperation.",
            "english": "Akhand samaj (undivided society) is a UHV ideal of recognizing shared humanity beyond narrow divisions and fostering mutually fulfilling relationships. It does not mean erasing cultural differences or disagreement. Inclusion, dialogue and fairness support the aspiration.",
            "hinglish": "Undivided ka matlab diversity erase nahi. Differences ke bawajood common dignity aur cooperation. Disagreement respectful ho sakta hai.",
            "examples": [
              {
                "question": "Give a campus example.",
                "solution": "Include students across branches and backgrounds in shared resources and opportunities.",
                "solutionHi": "Different branches ko fair access.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Universal human order",
            "summary": "Universal human order (sarvabhaum vyavastha) is an aspirational arrangement extending harmony from family to society and nature through just relationships, appropriate production, education, health and exchange systems.",
            "summaryHi": "Family se wider systems tak mutual fulfillment. Education, health, production aur exchange ko human well-being aur sustainability ke perspective se evaluate.",
            "english": "Universal human order (sarvabhaum vyavastha) is an aspirational arrangement extending harmony from family to society and nature through just relationships, appropriate production, education, health and exchange systems. It is a normative UHV concept, not a single compulsory political design.",
            "hinglish": "Family se wider systems tak mutual fulfillment. Education, health, production aur exchange ko human well-being aur sustainability ke perspective se evaluate. One fixed political model nahi.",
            "examples": [
              {
                "question": "How might a resource hub reflect this ideal?",
                "solution": "Provide equitable access, privacy-respecting design and sustainable maintenance.",
                "solutionHi": "Fair access, privacy, maintainable system.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Harmony in Nature and Existence",
        "chapters": [
          {
            "title": "Understanding nature",
            "summary": "Nature comprises material, biological and other interacting processes and systems.",
            "summaryHi": "Nature interconnected systems hai. Water/carbon cycles, plants, animals, humans interact.",
            "english": "Nature comprises material, biological and other interacting processes and systems. UHV emphasizes observing interdependence, cycles and mutual fulfillment. Scientific ecology explains many interactions through energy flows and material cycles; not all interactions are harmonious in the ordinary sense (competition and predation also occur).",
            "hinglish": "Nature interconnected systems hai. Water/carbon cycles, plants, animals, humans interact. UHV mutual fulfillment focus karta hai, ecology competition bhi recognize karti hai.",
            "examples": [
              {
                "question": "Why are nutrient cycles important?",
                "solution": "They recycle essential materials and support ecosystem functioning.",
                "solutionHi": "Nutrients reuse, ecosystem support.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Four orders of nature",
            "summary": "The UHV framework groups nature into material order (inanimate physical matter), plant/bio order (plants and related living processes), animal order and human order.",
            "summaryHi": "UHV four orders: material, bio, animal, human. Course distinction human understanding/values emphasize karta hai; science mein humans biologically animals hain.",
            "english": "The UHV framework groups nature into material order (inanimate physical matter), plant/bio order (plants and related living processes), animal order and human order. It highlights activities and interdependence. This philosophical grouping differs from modern biological taxonomy, where humans are animals biologically.",
            "hinglish": "UHV four orders: material, bio, animal, human. Course distinction human understanding/values emphasize karta hai; science mein humans biologically animals hain. Framework aur taxonomy confuse mat karo.",
            "examples": [
              {
                "question": "List the four orders.",
                "solution": "Material, plant/bio, animal, human.",
                "solutionHi": "Material, plant, animal, human.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "image": "assets/four-orders.svg",
            "imageAlt": "Four orders of nature and their relationships"
          },
          {
            "title": "Material order",
            "summary": "Material order includes physical substances such as minerals, soil, water and air in UHV classification.",
            "summaryHi": "Soil, minerals, water material order examples. Matter transform hota hai, organisms ko resources milte hain.",
            "english": "Material order includes physical substances such as minerals, soil, water and air in UHV classification. Its processes include composition, decomposition and physical/chemical transformations. It provides substrates and resources for organisms; material use creates environmental responsibilities.",
            "hinglish": "Soil, minerals, water material order examples. Matter transform hota hai, organisms ko resources milte hain. Extraction/waste effects consider.",
            "examples": [
              {
                "question": "How does soil support plant order?",
                "solution": "It provides minerals, water storage and physical anchoring, alongside biological interactions.",
                "solutionHi": "Minerals, moisture, support.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Plant or bio order",
            "summary": "Plant/bio order emphasizes living processes such as growth, metabolism and reproduction in plants within the UHV model.",
            "summaryHi": "Plants grow, photosynthesize, reproduce. Material order se nutrients/water, sunlight energy.",
            "english": "Plant/bio order emphasizes living processes such as growth, metabolism and reproduction in plants within the UHV model. Photosynthesis converts light energy into chemical energy, supporting food webs and oxygen cycling. Plants depend on water, nutrients and environmental conditions.",
            "hinglish": "Plants grow, photosynthesize, reproduce. Material order se nutrients/water, sunlight energy. Food chains aur ecosystem mein role.",
            "examples": [
              {
                "question": "What is the role of photosynthesis?",
                "solution": "Convert light energy into chemical energy in organic compounds.",
                "solutionHi": "Light energy stored chemical form mein.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Animal order",
            "summary": "Animal order in UHV includes living beings with bodily needs and behavior, often described with sensation and activities.",
            "summaryHi": "Animals food web aur ecosystem processes mein role. UHV body/sensation aspects discuss karta hai; real cognition species-wise diverse.",
            "english": "Animal order in UHV includes living beings with bodily needs and behavior, often described with sensation and activities. Animals participate in food webs, pollination, seed dispersal and nutrient cycles. Scientific understanding recognizes diverse animal cognition and behavior.",
            "hinglish": "Animals food web aur ecosystem processes mein role. UHV body/sensation aspects discuss karta hai; real cognition species-wise diverse. Responsible interaction essential.",
            "examples": [
              {
                "question": "How do pollinators support ecosystems?",
                "solution": "They facilitate reproduction of many plants, supporting biodiversity and food production.",
                "solutionHi": "Pollen transfer se plant reproduction support.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Human order",
            "summary": "Human order in UHV highlights the capacity for self-exploration, understanding and ethical responsibility in addition to physical needs.",
            "summaryHi": "Humans decisions aur technology se nature/social systems affect karte hain. UHV understanding aur responsibility emphasize.",
            "english": "Human order in UHV highlights the capacity for self-exploration, understanding and ethical responsibility in addition to physical needs. Human technology can greatly affect ecosystems and societies. Responsible action involves assessing consequences, fairness and sustainability.",
            "hinglish": "Humans decisions aur technology se nature/social systems affect karte hain. UHV understanding aur responsibility emphasize. Capability ke saath accountability.",
            "examples": [
              {
                "question": "What responsibility accompanies engineering capability?",
                "solution": "Consider safety, social impact and environmental consequences.",
                "solutionHi": "Technical power ke saath impact evaluation.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Interconnectedness and mutual fulfilment",
            "summary": "Orders interact through material cycles, energy flows and ecological relationships.",
            "summaryHi": "Sab orders isolated nahi: decomposers nutrients return, plants food provide, animals ecological roles. Humans waste/resource decisions se balance affect.",
            "english": "Orders interact through material cycles, energy flows and ecological relationships. UHV interprets these as opportunities for mutual fulfillment, especially responsible human participation.\n\nExamples include decomposition returning nutrients and plants supporting food webs. Human activities can disrupt systems, so sustainability requires evidence-based choices.",
            "hinglish": "Sab orders isolated nahi: decomposers nutrients return, plants food provide, animals ecological roles. Humans waste/resource decisions se balance affect. Mutual fulfillment ideal ko actual evidence se assess.",
            "examples": [
              {
                "question": "How does composting illustrate interdependence conceptually?",
                "solution": "Decomposition returns organic matter and nutrients to soil, supporting plant growth.",
                "solutionHi": "Organic matter breakdown se soil nutrients support.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Nutrients in soil",
              "Plant uptake",
              "Food web and organic matter",
              "Decomposition returns nutrients"
            ]
          },
          {
            "title": "Coexistence",
            "summary": "UHV describes existence as coexistence of units in space and emphasizes recognizing interdependence rather than isolated existence.",
            "summaryHi": "Coexistence = units aur systems ek shared existence mein interconnected. UHV philosophical view; science specific interactions test karti hai.",
            "english": "UHV describes existence as coexistence of units in space and emphasizes recognizing interdependence rather than isolated existence. It is a philosophical perspective; physical and ecological sciences provide specific testable models of interaction. In ethical practice, coexistence motivates choices compatible with others and environment.",
            "hinglish": "Coexistence = units aur systems ek shared existence mein interconnected. UHV philosophical view; science specific interactions test karti hai. Practical lesson: apne decisions ka wider impact consider.",
            "examples": [
              {
                "question": "Give an example in technology.",
                "solution": "Design devices for longer service life and responsible disposal to reduce environmental burden.",
                "solutionHi": "Repairable design aur responsible waste handling.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Professional ethics",
            "summary": "Professional ethics concerns responsibilities such as safety, honesty, competence, fairness, privacy, accountability and public interest.",
            "summaryHi": "Engineer ka kaam sirf functional product nahi; safe, honest, privacy-aware aur accountable bhi. Bugs/limitations disclose karo, users mislead nahi.",
            "english": "Professional ethics concerns responsibilities such as safety, honesty, competence, fairness, privacy, accountability and public interest. Engineers must communicate limitations, avoid deception and conflicts of interest, and follow relevant standards. UHV connects professional competence to human and environmental well-being.",
            "hinglish": "Engineer ka kaam sirf functional product nahi; safe, honest, privacy-aware aur accountable bhi. Bugs/limitations disclose karo, users mislead nahi. Skill + values.",
            "examples": [
              {
                "question": "A developer finds a serious privacy flaw. Ethical response?",
                "solution": "Report through appropriate channels, mitigate responsibly, and avoid exploiting or concealing it.",
                "solutionHi": "Responsible report, fix/mitigate, exploit or hide nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Ethical human conduct",
            "summary": "UHV associates ethical conduct with right understanding, values and consistent behavior that supports mutual fulfillment.",
            "summaryHi": "Values bolna enough nahi, actions match hone chahiye. Intent good ho but harmful outcome ho to correct/learn.",
            "english": "UHV associates ethical conduct with right understanding, values and consistent behavior that supports mutual fulfillment. It can be assessed through intentions, actions and consequences, recognizing conflicts may require reasoning and accountability. Integrity means consistency rather than merely public appearance.",
            "hinglish": "Values bolna enough nahi, actions match hone chahiye. Intent good ho but harmful outcome ho to correct/learn. Ethical decisions context aur stakeholders consider.",
            "examples": [
              {
                "question": "Why is academic honesty ethical?",
                "solution": "It respects fair evaluation, learning and trust.",
                "solutionHi": "Cheating avoid karna fairness aur trust preserve.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Holistic development",
            "summary": "Holistic development integrates intellectual learning, physical well-being, relationships, ethical reasoning, practical skills and environmental awareness.",
            "summaryHi": "Sirf marks ya coding output se poori growth measure nahi. Concepts, skills, care, relationships, ethics aur sustainability integrate.",
            "english": "Holistic development integrates intellectual learning, physical well-being, relationships, ethical reasoning, practical skills and environmental awareness. UHV views education as more than technical competence or grades. Balanced development is gradual and context-sensitive; no single measure captures it.",
            "hinglish": "Sirf marks ya coding output se poori growth measure nahi. Concepts, skills, care, relationships, ethics aur sustainability integrate. Gradual manageable growth.",
            "examples": [
              {
                "question": "How can a student apply holistic development?",
                "solution": "Study concepts, build projects responsibly, maintain rest and collaborate fairly.",
                "solutionHi": "Study + practical project + care + fair teamwork.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pps",
    "title": "Programming for Problem Solving",
    "code": "25ESC-CSE-101H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Computer Fundamentals",
        "chapters": [
          {
            "title": "Introduction, characteristics and classification of computers",
            "summary": "A computer is a programmable electronic system that accepts input, processes data according to instructions, stores information and produces output.",
            "summaryHi": "Computer input leta, instructions execute karta, data store aur output deta hai. Fast hai but khud se har result correct nahi; garbage in garbage out.",
            "english": "A computer is a programmable electronic system that accepts input, processes data according to instructions, stores information and produces output. Characteristics include speed, repeatability, storage and automation, but correctness depends on inputs and programs. Computers may be classified by role (embedded, personal, server, supercomputer) or data representation (digital, analog, hybrid).",
            "hinglish": "Computer input leta, instructions execute karta, data store aur output deta hai. Fast hai but khud se har result correct nahi; garbage in garbage out. Embedded device, laptop, server aur supercomputer roles alag.",
            "examples": [
              {
                "question": "Why is a fast computer not necessarily accurate?",
                "solution": "It can rapidly execute an incorrect algorithm or process bad input.",
                "solutionHi": "Wrong logic ko fast run karne se answer right nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Computer block diagram",
            "summary": "Functional blocks are input, memory, CPU and output, connected by data/control pathways.",
            "summaryHi": "Keyboard se data input, memory mein program/data, CPU process, output screen ya file. CPU registers quick working storage.",
            "english": "Functional blocks are input, memory, CPU and output, connected by data/control pathways. The CPU contains arithmetic/logic and control functions and registers.\n\nInstructions and operands are fetched from memory, decoded and executed, with results stored or sent to output. Modern systems include caches and I/O controllers.",
            "hinglish": "Keyboard se data input, memory mein program/data, CPU process, output screen ya file. CPU registers quick working storage. Fetch-decode-execute cycle repeatedly chalta hai.",
            "examples": [
              {
                "question": "Trace adding two typed numbers.",
                "solution": "Input delivers values; memory stores them; CPU fetches instructions and adds; result stored and displayed.",
                "solutionHi": "Input → memory → CPU addition → memory/output.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Input data",
              "Memory stores program and operands",
              "CPU fetches / decodes / executes",
              "Results stored or delivered to output"
            ],
            "image": "assets/computer-block.svg",
            "imageAlt": "Input, processing, memory and output"
          },
          {
            "title": "Input and output units",
            "summary": "Input devices convert external events/data to computer-readable signals; output devices present or actuate results.",
            "summaryHi": "Input computer ko info deta, output computer ka result bahar. Touchscreen input aur output dono.",
            "english": "Input devices convert external events/data to computer-readable signals; output devices present or actuate results. Keyboard, microphone and sensor are input examples; monitor, speaker and printer output.\n\nA touchscreen can serve both. I/O controllers and drivers translate protocols and manage transfers.",
            "hinglish": "Input computer ko info deta, output computer ka result bahar. Touchscreen input aur output dono. Drivers OS aur hardware ke beech interface provide karte hain.",
            "examples": [
              {
                "question": "Classify touchscreen.",
                "solution": "Both input (touch sensing) and output (display).",
                "solutionHi": "Touch detection input, screen display output.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "CPU, ALU and Control Unit",
            "summary": "CPU executes machine instructions.",
            "summaryHi": "CPU instruction engine. ALU calculation/comparison, CU signals coordinate, registers small fast storage.",
            "english": "CPU executes machine instructions. ALU performs arithmetic and logical operations; control unit coordinates instruction decoding, timing and data movement; registers hold immediate operands and state. Program counter tracks next instruction; modern CPUs may execute multiple instructions concurrently while preserving architectural behavior.",
            "hinglish": "CPU instruction engine. ALU calculation/comparison, CU signals coordinate, registers small fast storage.\n\nPC next instruction address track karta. Fetch, decode, execute conceptual cycle.",
            "examples": [
              {
                "question": "Which component performs bitwise AND?",
                "solution": "ALU, or an appropriate execution unit within the CPU.",
                "solutionHi": "Logical operation ALU handle karta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Primary and secondary memory",
            "summary": "Primary memory normally includes directly accessible working memory such as RAM and ROM; caches/registers are faster internal levels.",
            "summaryHi": "RAM working desk, SSD cupboard. CPU instructions/data working memory se access karta hai.",
            "english": "Primary memory normally includes directly accessible working memory such as RAM and ROM; caches/registers are faster internal levels. Secondary storage such as SSD or HDD provides persistent larger-capacity data storage.\n\nPrograms usually load relevant portions into memory for execution. Volatility and access latency differ.",
            "hinglish": "RAM working desk, SSD cupboard. CPU instructions/data working memory se access karta hai.\n\nSSD persistent, RAM usually volatile. Primary-secondary roles capacity/speed/access se differ.",
            "examples": [
              {
                "question": "Why load a program from SSD into RAM?",
                "solution": "RAM provides working memory with lower latency and CPU-addressable access for execution.",
                "solutionHi": "SSD permanent file, RAM fast working area.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Memory hierarchy",
            "summary": "The hierarchy balances speed, capacity and cost: registers, caches, main memory and persistent storage.",
            "summaryHi": "Fastest memory small/costly, slower large/cheap. Cache frequently/recently used data near CPU rakhta.",
            "english": "The hierarchy balances speed, capacity and cost: registers, caches, main memory and persistent storage. Temporal locality means recently used data is likely reused; spatial locality means nearby addresses likely accessed.\n\nCache hits avoid slower levels; misses fetch data from lower levels. Performance depends on workload locality.",
            "hinglish": "Fastest memory small/costly, slower large/cheap. Cache frequently/recently used data near CPU rakhta.\n\nHit fast, miss lower level access. Locality explains why cache helpful.",
            "examples": [
              {
                "question": "Why does sequential array access often help caching?",
                "solution": "Nearby elements share cache lines, exploiting spatial locality.",
                "solutionHi": "Adjacent elements ek cache line mein aa sakte hain.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "RAM and ROM",
            "summary": "RAM is read/write working memory, generally volatile in conventional DRAM/SRAM.",
            "summaryHi": "RAM power off par normally data lose, ROM/nonvolatile firmware retain. SRAM faster cache, DRAM refresh needed main memory.",
            "english": "RAM is read/write working memory, generally volatile in conventional DRAM/SRAM. ROM stores nonvolatile data or firmware; PROM, EPROM, EEPROM and flash differ in programmability/erasure.\n\nFlash-based firmware is not necessarily permanently immutable. SRAM uses bistable circuits, DRAM requires refresh.",
            "hinglish": "RAM power off par normally data lose, ROM/nonvolatile firmware retain. SRAM faster cache, DRAM refresh needed main memory. ROM term broad hai; modern firmware update ho sakta hai.",
            "examples": [
              {
                "question": "Which is generally volatile: DRAM or flash?",
                "solution": "DRAM.",
                "solutionHi": "DRAM power/refresh needs; flash retains.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Memory units and conversions",
            "summary": "A bit represents one binary digit; a byte conventionally contains eight bits.",
            "summaryHi": "b small bit, B capital byte. 8 bits=1 byte.",
            "english": "A bit represents one binary digit; a byte conventionally contains eight bits. SI kB=1000 bytes, MB=10⁶ bytes; IEC KiB=1024 bytes, MiB=2²⁰ bytes.\n\nAddressable capacity depends on architecture and address unit. Distinguish bit rate (b/s) from byte rate (B/s).",
            "hinglish": "b small bit, B capital byte. 8 bits=1 byte.\n\nKB classroom mein kabhi 1024 bola jata, accurate binary label KiB. Question convention state karo.",
            "examples": [
              {
                "question": "Convert 4 KiB to bytes and bits.",
                "solution": "4×1024=4096 bytes; ×8=32768 bits.",
                "solutionHi": "4096 bytes, 32768 bits.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "1\\ \\mathrm{KiB}=2^{10}\\ \\mathrm{bytes}"
          },
          {
            "title": "System and application software",
            "summary": "System software manages hardware and provides execution services, including operating systems, drivers and utilities.",
            "summaryHi": "OS/drivers hardware resources manage, applications user ka task perform. Browser app, OS system.",
            "english": "System software manages hardware and provides execution services, including operating systems, drivers and utilities. Application software performs user tasks such as editing, browsing or computation.\n\nLanguage translators support software development. Boundaries can overlap; an application relies on system services.",
            "hinglish": "OS/drivers hardware resources manage, applications user ka task perform. Browser app, OS system.\n\nCompiler development tool. App OS APIs se file/network access kar sakti hai.",
            "examples": [
              {
                "question": "Classify Linux kernel and word processor.",
                "solution": "Kernel is core system software; word processor is application software.",
                "solutionHi": "Kernel resources manage, editor user task.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Operating systems",
            "summary": "An operating system manages processes, scheduling, memory, files, devices, permissions and interfaces.",
            "summaryHi": "OS manager jaisa: CPU time allocate, RAM, files, devices, security. App direct hardware control nahi karti normally; OS calls use.",
            "english": "An operating system manages processes, scheduling, memory, files, devices, permissions and interfaces. It abstracts hardware through services and system calls.\n\nMultiprogramming shares resources; multitasking gives interactive concurrency. Process isolation protects applications; virtual memory maps virtual addresses to physical storage/memory structures.",
            "hinglish": "OS manager jaisa: CPU time allocate, RAM, files, devices, security. App direct hardware control nahi karti normally; OS calls use. Processes isolated so bugs ka impact limit ho sakta hai.",
            "examples": [
              {
                "question": "Why do applications use system calls?",
                "solution": "To request controlled privileged services such as file access or process creation.",
                "solutionHi": "Kernel controlled service safely provide karta hai.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Decimal, binary, octal and hexadecimal systems",
            "summary": "Positional base b uses digit weights b^i.",
            "summaryHi": "Base digit place weights decide karta. Binary hardware logic-friendly, hex four bits per digit.",
            "english": "Positional base b uses digit weights b^i. Decimal base 10, binary 2, octal 8, hexadecimal 16 (A–F represent 10–15).\n\nDigital data is represented as bit patterns, while hex provides concise notation. The numeric interpretation depends on representation and context.",
            "hinglish": "Base digit place weights decide karta. Binary hardware logic-friendly, hex four bits per digit. Same pattern signed, unsigned ya character bhi ho sakta hai depending on interpretation.",
            "examples": [
              {
                "question": "Convert 1101₂ to decimal.",
                "solution": "8+4+0+1=13.",
                "solutionHi": "Place weights 8,4,2,1; sum 13.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Number system conversions",
            "summary": "Integer decimal-to-base conversion divides repeatedly by target base, reading remainders in reverse; base-to-decimal sums digit weights.",
            "summaryHi": "Integer divide/remainder bottom-up, fraction multiply/integer parts top-down. Binary hex groups 4, octal groups 3.",
            "english": "Integer decimal-to-base conversion divides repeatedly by target base, reading remainders in reverse; base-to-decimal sums digit weights. Fractions use repeated multiplication and may not terminate. Binary/octal/hex conversions group bits around the radix point (3 for octal, 4 for hex).",
            "hinglish": "Integer divide/remainder bottom-up, fraction multiply/integer parts top-down. Binary hex groups 4, octal groups 3. Padding zeros value change nahi karte correct side par.",
            "examples": [
              {
                "question": "Convert 57 decimal to binary and octal.",
                "solution": "57=32+16+8+1 →111001₂; 111 001 →71₈.",
                "solutionHi": "32+16+8+1, binary 111001, group gives 71 octal.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Binary arithmetic",
            "summary": "Addition carries when sum reaches 2; subtraction borrows a unit worth 2 from next bit.",
            "summaryHi": "Binary 1+1=10; 1+1+1=11. Multiply shifts aur add.",
            "english": "Addition carries when sum reaches 2; subtraction borrows a unit worth 2 from next bit. Multiplication uses shifted partial products, division uses positional quotient.\n\nFixed-width overflow occurs when mathematical result exceeds representable range. Two's complement implements signed arithmetic by modular bit patterns, subject to language/hardware rules.",
            "hinglish": "Binary 1+1=10; 1+1+1=11. Multiply shifts aur add.\n\nFixed bits mein result fit na ho to overflow. Signed range unsigned se different.",
            "examples": [
              {
                "question": "Add 0111 and 0001 in 4 bits, interpret signed.",
                "solution": "Bits 1000. Unsigned 8; signed two's complement −8, so signed +7+1 overflowed.",
                "solutionHi": "Bit result same, interpretation different; signed overflow.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "ASCII, BCD, EBCDIC, Excess-3 and Gray code",
            "summary": "ASCII assigns 7-bit codes to characters; EBCDIC is a distinct IBM-associated 8-bit encoding family.",
            "summaryHi": "ASCII character code, EBCDIC alternate encoding. BCD decimal digit individually, Excess-3 digit+3.",
            "english": "ASCII assigns 7-bit codes to characters; EBCDIC is a distinct IBM-associated 8-bit encoding family. BCD encodes each decimal digit independently in 4 bits; Excess-3 adds 3 to each decimal digit before 4-bit encoding.\n\nReflected Gray code changes one bit between adjacent values; binary-to-Gray g=b XOR (b shifted right 1). Codes are not interchangeable.\n\nASCII A = 65. BCD encodes each decimal digit separately: 59 → 0101 1001. Excess-3 encodes each digit plus three: 5 → 1000. Reflected Gray code G=B XOR (B shifted right one); binary 1011 maps to 1110.",
            "hinglish": "ASCII character code, EBCDIC alternate encoding. BCD decimal digit individually, Excess-3 digit+3.\n\nGray adjacent counts one bit change, sensors mein useful. Decimal 12 BCD not ordinary binary 1100.\n\nASCII A=65. BCD mein har decimal digit separately: 59 → 0101 1001. Excess-3 mein digit+3: 5→1000. Gray mein first bit same, next adjacent bits XOR. 1011→1110.",
            "examples": [
              {
                "question": "Encode decimal 59 in BCD and Excess-3; Gray of binary 1011?",
                "solution": "BCD 0101 1001; Excess-3 1000 1100; Gray 1011 XOR 0101=1110.",
                "solutionHi": "5,9 separately; +3 gives 8,12; Gray shift XOR.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "G=B\\oplus(B\\gg1)"
          }
        ]
      },
      {
        "id": "u2",
        "title": "Problem-solving Techniques",
        "chapters": [
          {
            "title": "Logical and numerical problem-solving",
            "summary": "Problem solving identifies inputs, outputs, constraints and correctness criteria, then selects a model and algorithm.",
            "summaryHi": "Code se pehle problem samjho. Inputs/outputs, conditions, edge cases.",
            "english": "Problem solving identifies inputs, outputs, constraints and correctness criteria, then selects a model and algorithm. Logical tasks emphasize conditions and cases; numerical tasks emphasize arithmetic, approximation and errors. Test normal, boundary and invalid inputs, and reason about termination.",
            "hinglish": "Code se pehle problem samjho. Inputs/outputs, conditions, edge cases.\n\nNumerical mein rounding/error bhi; logical mein conditions complete. Test cases design karo.",
            "examples": [
              {
                "question": "Find a method to choose larger of two numbers.",
                "solution": "Compare a and b; if a≥b return a, else b; equal case works.",
                "solutionHi": "Condition a>=b, otherwise b; equal included.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Algorithms and their characteristics",
            "summary": "An algorithm is a finite, unambiguous sequence of effective steps transforming specified inputs into outputs.",
            "summaryHi": "Recipe jaisa but steps precise aur finite. Input clear, output clear, har step executable.",
            "english": "An algorithm is a finite, unambiguous sequence of effective steps transforming specified inputs into outputs. Standard characteristics include input, output, definiteness, finiteness and effectiveness.\n\nCorrectness means meets specification for valid inputs; efficiency concerns resources. A program implements an algorithm in a language.",
            "hinglish": "Recipe jaisa but steps precise aur finite. Input clear, output clear, har step executable. Correct result first, phir time/space optimize.",
            "examples": [
              {
                "question": "Algorithm for sum of first n natural numbers?",
                "solution": "Initialize sum=0; for i=1…n add i; output sum. Formula n(n+1)/2 is alternative for n≥0.",
                "solutionHi": "Loop mein accumulate; formula faster arithmetic alternative.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "S=\\frac{n(n+1)}2"
          },
          {
            "title": "Flowcharts and symbols",
            "summary": "A flowchart visually represents control flow.",
            "summaryHi": "Flowchart code ka visual map. Oval start/end, rectangle process, parallelogram input/output, diamond decision.",
            "english": "A flowchart visually represents control flow. Oval/rounded terminator marks start/end, rectangle processing, parallelogram input/output, diamond decision, arrows direction.\n\nDecision exits should be labelled true/false; loops return via arrows. Flowcharts describe logic independent of language syntax.",
            "hinglish": "Flowchart code ka visual map. Oval start/end, rectangle process, parallelogram input/output, diamond decision. Yes/no paths clear, loop arrow condition par return.",
            "examples": [
              {
                "question": "Describe flowchart for even/odd.",
                "solution": "Start → input n → decision n mod 2=0 → yes: print even; no: print odd → end.",
                "solutionHi": "Diamond condition remainder zero? Yes even, no odd.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Start",
              "Read input",
              "Decision: n mod 2 = 0?",
              "Yes: even / No: odd",
              "End"
            ]
          },
          {
            "title": "Pseudocode",
            "summary": "Pseudocode expresses algorithm steps in readable structured notation without committing to compilable syntax.",
            "summaryHi": "Plain language aur code ka middle ground. SET, IF, FOR jaise keywords, indentation.",
            "english": "Pseudocode expresses algorithm steps in readable structured notation without committing to compilable syntax. Use assignment, conditionals, loops and indentation, define inputs and outputs and avoid vague actions. It bridges problem design and code, and can be tested by dry runs.",
            "hinglish": "Plain language aur code ka middle ground. SET, IF, FOR jaise keywords, indentation.\n\nCompiler nahi run karta, human logic check karta. Dry run variables track.",
            "examples": [
              {
                "question": "Pseudocode to count positive values.",
                "solution": "SET count=0; FOR each x in list: IF x>0 THEN count=count+1; RETURN count.",
                "solutionHi": "Har value check; positive par count increment.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Machine, assembly and high-level languages",
            "summary": "Machine language consists of processor-specific encoded instructions.",
            "summaryHi": "CPU machine bits execute karta; assembly human-readable mnemonics; high-level C/Python readable abstractions. Translation required.",
            "english": "Machine language consists of processor-specific encoded instructions. Assembly uses symbolic mnemonics and labels translated by an assembler.\n\nHigh-level languages provide abstractions such as types, expressions and functions, translated/interpreted by implementations. Portability depends on standards and dependencies, not just language category.",
            "hinglish": "CPU machine bits execute karta; assembly human-readable mnemonics; high-level C/Python readable abstractions. Translation required. Assembly architecture-specific, high-level often portable.",
            "examples": [
              {
                "question": "Which language is closest to machine instruction representation?",
                "solution": "Assembly, via symbolic mnemonics; machine code is the encoded instruction form itself.",
                "solutionHi": "Assembly mnemonic, machine code binary encoding.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Compiler, interpreter and assembler",
            "summary": "A compiler translates source into a target representation, often object/machine code or bytecode.",
            "summaryHi": "Compiler code translate karta before/along execution; interpreter runtime evaluate; assembler assembly translate. Python/Java implementations mixed techniques use kar sakti hain, simple labels absolute nahi.",
            "english": "A compiler translates source into a target representation, often object/machine code or bytecode. An interpreter executes/evaluates a representation during runtime, possibly using compilation internally.\n\nAn assembler translates assembly into object/machine code. Modern implementations may combine these approaches (e.g. JIT).",
            "hinglish": "Compiler code translate karta before/along execution; interpreter runtime evaluate; assembler assembly translate. Python/Java implementations mixed techniques use kar sakti hain, simple labels absolute nahi.",
            "examples": [
              {
                "question": "What converts C source into object code in a conventional toolchain?",
                "solution": "The compiler/toolchain (often preprocessing, compilation and assembly stages).",
                "solutionHi": "C compiler toolchain source se object code.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Translator",
                "Conceptual input",
                "Output / role"
              ],
              [
                "Compiler",
                "Source code",
                "Target representation"
              ],
              [
                "Interpreter",
                "Program representation",
                "Evaluation / execution"
              ],
              [
                "Assembler",
                "Assembly",
                "Object/machine code"
              ]
            ]
          },
          {
            "title": "Compilation and program execution",
            "summary": "Typical C stages: preprocessing expands directives, compiler translates, assembler produces object code, linker resolves symbols and builds executable, loader maps it into a process for execution.",
            "summaryHi": "Source .c → preprocess → compile/assemble → object → link → executable → run. Header declaration aur library definition separate; unresolved symbol linker error.",
            "english": "Typical C stages: preprocessing expands directives, compiler translates, assembler produces object code, linker resolves symbols and builds executable, loader maps it into a process for execution. Compile errors differ from unresolved linker symbols and runtime failures. Libraries may be statically or dynamically linked.",
            "hinglish": "Source .c → preprocess → compile/assemble → object → link → executable → run. Header declaration aur library definition separate; unresolved symbol linker error. Runtime mein program behavior test karo.",
            "examples": [
              {
                "question": "A declared function has no linked definition. Which stage likely fails?",
                "solution": "Linking, if the function is referenced.",
                "solutionHi": "Declaration compile pass, missing definition linker error.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "C source",
              "Preprocessor",
              "Compiler / assembler",
              "Object file",
              "Linker",
              "Executable / loader"
            ]
          },
          {
            "title": "Syntax and logical errors",
            "summary": "Syntax errors violate language grammar and typically prevent compilation.",
            "summaryHi": "Semicolon missing syntax; wrong formula logic; invalid memory access runtime/undefined behavior. Compile successful matlab program correct nahi.",
            "english": "Syntax errors violate language grammar and typically prevent compilation. Semantic/constraint violations include invalid types and may require diagnostics.\n\nLogical errors produce incorrect results despite valid execution; runtime errors arise during execution, sometimes due to undefined behavior. Use tests to reveal logic bugs.",
            "hinglish": "Semicolon missing syntax; wrong formula logic; invalid memory access runtime/undefined behavior. Compile successful matlab program correct nahi. Expected vs actual compare.",
            "examples": [
              {
                "question": "Code uses area=2*3 instead of 2+3 for required sum. Error type?",
                "solution": "Logical error: valid expression, wrong computation.",
                "solutionHi": "Syntax valid, intention sum but multiplication.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Debugging",
            "summary": "Debugging is systematic diagnosis: reproduce issue, minimize input, inspect state with logs or debugger, form hypothesis, change one relevant cause and retest.",
            "summaryHi": "Bug reproduce, smallest example, variable values inspect, hypothesis test. Breakpoint par pause, step line by line.",
            "english": "Debugging is systematic diagnosis: reproduce issue, minimize input, inspect state with logs or debugger, form hypothesis, change one relevant cause and retest. Breakpoints pause execution; stepping traces statements; watches track variables.\n\nUnit tests prevent regressions. Avoid changing random lines without evidence.",
            "hinglish": "Bug reproduce, smallest example, variable values inspect, hypothesis test. Breakpoint par pause, step line by line.\n\nFix ke baad old tests bhi run. Debugging guesswork nahi.",
            "examples": [
              {
                "question": "A loop skips the last item. What inspect first?",
                "solution": "Loop initialization, condition, update and actual index values near boundary.",
                "solutionHi": "Index start/end condition aur update trace karo.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Reproduce bug",
              "Reduce failing example",
              "Inspect variables and flow",
              "Test hypothesis",
              "Fix and rerun tests"
            ],
            "meme": "The compiler: “No errors.” The test suite: “We need to talk.”"
          },
          {
            "title": "Structure of a C program",
            "summary": "A hosted C program typically includes preprocessing directives, declarations/prototypes, main function and optional helper definitions.",
            "summaryHi": "#include header, int main() entry, braces block, statements semicolon, return 0. Helper functions declaration/definition.",
            "english": "A hosted C program typically includes preprocessing directives, declarations/prototypes, main function and optional helper definitions. Standard main returns int; statements execute in blocks.\n\nHeaders declare library interfaces; return 0 indicates successful termination in typical hosted context. Separate source modules can be linked.",
            "hinglish": "#include header, int main() entry, braces block, statements semicolon, return 0. Helper functions declaration/definition. Header library ka interface deta hai.",
            "examples": [
              {
                "question": "Give a minimal standard C program.",
                "solution": "#include <stdio.h>\nint main(void) {\n    puts(\"Hello\");\n    return 0;\n}",
                "solutionHi": "stdio header puts declaration; main starts, prints Hello, returns 0.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    puts(\"Hello, SamX Notes!\");\n    return 0;\n}",
            "language": "C"
          }
        ]
      },
      {
        "id": "u3",
        "title": "C Programming Fundamentals",
        "chapters": [
          {
            "title": "History and features of C",
            "summary": "C was developed in the early 1970s at Bell Labs, associated with Dennis Ritchie, and became important for Unix and systems software.",
            "summaryHi": "C system programming ke liye powerful, procedural aur compiled toolchain common. Pointers memory control dete hain but misuse bugs.",
            "english": "C was developed in the early 1970s at Bell Labs, associated with Dennis Ritchie, and became important for Unix and systems software. It is a standardized procedural language with static types, functions, pointers and low-level memory access. Portability requires conforming code; undefined behavior and manual resource management demand care.",
            "hinglish": "C system programming ke liye powerful, procedural aur compiled toolchain common. Pointers memory control dete hain but misuse bugs. Standard C use karoge to platform portability better.",
            "examples": [
              {
                "question": "Why is C useful for systems programming?",
                "solution": "It offers efficient abstractions and explicit representation/memory control, with portability through standards.",
                "solutionHi": "Low-level control aur efficient code, but careful management.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Character sets and escape sequences",
            "summary": "C source uses a character set for letters, digits, punctuation and whitespace; execution character encoding may differ.",
            "summaryHi": "C literals mein newline direct break ki jagah \\n, tab \\t. '\\0' null terminator; 'A' character constant, \"A\" string with terminator. Backslash escape ka meaning context se.",
            "english": "C source uses a character set for letters, digits, punctuation and whitespace; execution character encoding may differ. Escape sequences represent special characters in literals: backslash-n newline, backslash-t tab, backslash-backslash literal slash, backslash-double-quote quotation mark, backslash-zero null character. A character literal and string literal have different types/representations.",
            "hinglish": "C literals mein newline direct break ki jagah \\n, tab \\t. '\\0' null terminator; 'A' character constant, \"A\" string with terminator. Backslash escape ka meaning context se.",
            "examples": [
              {
                "question": "What is the difference between '\\0' and '0'?",
                "solution": "'\\0' has value zero; '0' is the digit character with nonzero code in ordinary encodings.",
                "solutionHi": "Null byte aur printed digit zero different.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Format specifiers",
            "summary": "Formatted I/O uses conversion specifications matched to argument types. printf: %d int, %u unsigned int, %f double (float promoted), %c character value, %s null-terminated string, %zu size_t. scanf expects pointers to appropriate objects, e.g. %d int*, %f float*, %lf double*.",
            "summaryHi": "printf value print, scanf address receive. %d int, %c char, %s string. scanf float %f vs double %lf; printf %f double. Type match zaroori, input success check karo.",
            "english": "Formatted I/O uses conversion specifications matched to argument types. printf: %d int, %u unsigned int, %f double (float promoted), %c character value, %s null-terminated string, %zu size_t. scanf expects pointers to appropriate objects, e.g. %d int*, %f float*, %lf double*. Mismatched types can cause undefined behavior; check scanf return value.",
            "hinglish": "printf value print, scanf address receive. %d int, %c char, %s string. scanf float %f vs double %lf; printf %f double. Type match zaroori, input success check karo.",
            "examples": [
              {
                "question": "Which scanf format and argument read an int x?",
                "solution": "scanf(\"%d\", &x), checking return equals 1.",
                "solutionHi": "%d int conversion; &x address, success count 1.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Tokens, keywords and identifiers",
            "summary": "Tokens are lexical units: keywords, identifiers, constants, string literals, operators/punctuators.",
            "summaryHi": "Code ko tiny meaningful pieces tokens. int keyword, marks identifier, 10 constant, + operator. Name digit se start nahi; Marks and marks different.",
            "english": "Tokens are lexical units: keywords, identifiers, constants, string literals, operators/punctuators. Keywords such as int and return are reserved. Identifiers name objects/functions and normally use letters, digits and underscore, not beginning with a digit; case matters and some underscore names are reserved.",
            "hinglish": "Code ko tiny meaningful pieces tokens. int keyword, marks identifier, 10 constant, + operator. Name digit se start nahi; Marks and marks different. Reserved names avoid.",
            "examples": [
              {
                "question": "Identify tokens in int total=5;.",
                "solution": "int keyword, total identifier, = punctuator/operator, 5 constant, ; punctuator.",
                "solutionHi": "Keyword int, name total, assignment, constant, semicolon.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Variables, constants and data types",
            "summary": "A variable/object stores a typed value; declaration specifies type and name.",
            "summaryHi": "Variable labelled storage; type decides values/operations. int whole numbers, float/double approximate real, char small integer/character. int size always 4 bytes guarantee nahi. Uninitialized local read avoid.",
            "english": "A variable/object stores a typed value; declaration specifies type and name. Basic C types include char, integer types, float, double and void (no value).\n\nWidths depend on implementation within standard guarantees. Literals represent constants; const-qualified objects cannot be modified through that lvalue. Initialize local automatic objects before reading.",
            "hinglish": "Variable labelled storage; type decides values/operations. int whole numbers, float/double approximate real, char small integer/character. int size always 4 bytes guarantee nahi. Uninitialized local read avoid.",
            "examples": [
              {
                "question": "Why use double instead of int for 3.5?",
                "solution": "int cannot represent fractional part; double can approximate such real values.",
                "solutionHi": "int fractional part lose karega, double suitable.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Type conversion and type casting",
            "summary": "Implicit conversion occurs in assignments, promotions and arithmetic; usual arithmetic conversions select common operand type.",
            "summaryHi": "C type automatically change kar sakta; cast explicitly. 5/2 integer result 2; (double)5/2 gives 2.5. (double)(5/2) too late.",
            "english": "Implicit conversion occurs in assignments, promotions and arithmetic; usual arithmetic conversions select common operand type. Explicit cast (type)expression requests conversion.\n\nInteger division truncates toward zero; casting after division cannot recover lost fraction. Out-of-range conversions may be implementation-defined or undefined depending on types.",
            "hinglish": "C type automatically change kar sakta; cast explicitly. 5/2 integer result 2; (double)5/2 gives 2.5. (double)(5/2) too late. Narrowing conversion data lose kar sakta.",
            "examples": [
              {
                "question": "Compare (double)(7/2) and (double)7/2.",
                "solution": "First 3.0 because division integer; second 3.5.",
                "solutionHi": "Pehle cast inside? 7/2 already 3; operand cast before division gives 3.5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Arithmetic, relational and logical operators",
            "summary": "Arithmetic +,-,*,/,% compute numeric operations; % applies to integers.",
            "summaryHi": "Arithmetic calculations, relational compare, logical conditions combine. && first false ho to second evaluate nahi. == compare, = assign. Mod remainder, zero divisor invalid.",
            "english": "Arithmetic +,-,*,/,% compute numeric operations; % applies to integers. Relational <,<=,>,>=,==,!= produce int 0 or 1.\n\nLogical &&,||,! interpret zero as false and nonzero as true; && and || short-circuit left to right. Distinguish equality == from assignment =.",
            "hinglish": "Arithmetic calculations, relational compare, logical conditions combine. && first false ho to second evaluate nahi. == compare, = assign. Mod remainder, zero divisor invalid.",
            "examples": [
              {
                "question": "Evaluate 7%3 and (4>2 && 0).",
                "solution": "Remainder 1; logical result 0.",
                "solutionHi": "7 divide 3 remainder 1; true AND false=0.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Assignment, bitwise and conditional operators",
            "summary": "Assignment = stores converted RHS; compound += etc combines operation and assignment.",
            "summaryHi": "Assignment value store. Bitwise bits par kaam: AND common ones, XOR different.",
            "english": "Assignment = stores converted RHS; compound += etc combines operation and assignment. Bitwise &,|,^,~,<<,>> manipulate integer representations; use unsigned for predictable shifts and valid counts.\n\nConditional operator c?a:b evaluates only selected operand after condition. Do not confuse & with && or | with ||.",
            "hinglish": "Assignment value store. Bitwise bits par kaam: AND common ones, XOR different.\n\nLogical truth test alag. Ternary condition?yes:no concise selection. Shift valid width aur unsigned use helpful.",
            "examples": [
              {
                "question": "Evaluate 6 & 3 and 6 ^ 3.",
                "solution": "110 & 011=010=2; 110 XOR 011=101=5.",
                "solutionHi": "Bits align: AND 2, XOR 5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Operator precedence and associativity",
            "summary": "Precedence determines grouping (multiplication before addition, relational before &&); associativity breaks ties (most binary arithmetic left, assignment right).",
            "summaryHi": "Precedence ka matlab kaun bind pehle, evaluation order guarantee nahi. a+b*c = a+(b*c). Assignment right associative.",
            "english": "Precedence determines grouping (multiplication before addition, relational before &&); associativity breaks ties (most binary arithmetic left, assignment right). It does not generally specify evaluation order of operands.\n\nParentheses clarify intended grouping. Avoid expressions with conflicting unsequenced side effects.",
            "hinglish": "Precedence ka matlab kaun bind pehle, evaluation order guarantee nahi. a+b*c = a+(b*c). Assignment right associative. Complex expressions mein parentheses use karo.",
            "examples": [
              {
                "question": "Evaluate 2+3*4 and (2+3)*4.",
                "solution": "14 and 20.",
                "solutionHi": "Multiply pehle 12+2=14; parentheses first 5×4=20.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Input and output statements",
            "summary": "Standard I/O functions include printf, puts, scanf, fgets and getchar. printf uses format string; fgets reads bounded text into a buffer and may retain newline; scanf returns successful assignments.",
            "summaryHi": "Input read scanf/fgets, output printf/puts. scanf success return check; strings ke liye size-bound input. fgets newline store kar sakta. gets unsafe removed hai.",
            "english": "Standard I/O functions include printf, puts, scanf, fgets and getchar. printf uses format string; fgets reads bounded text into a buffer and may retain newline; scanf returns successful assignments. Validate input and buffer size, never use removed unsafe gets. EOF and errors must be considered.",
            "hinglish": "Input read scanf/fgets, output printf/puts. scanf success return check; strings ke liye size-bound input. fgets newline store kar sakta. gets unsafe removed hai.",
            "examples": [
              {
                "question": "How to check integer input succeeded?",
                "solution": "If scanf(\"%d\", &x) == 1, one integer conversion succeeded; otherwise handle invalid input/EOF.",
                "solutionHi": "Return count 1 means success, else error handling.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) {\n        puts(\"Invalid input\");\n        return 1;\n    }\n    printf(\"You entered %d\\n\", n);\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "if, if-else, nested if and else-if",
            "summary": "if executes a branch when scalar condition is nonzero. if-else selects exactly one of two branches. else-if chain checks conditions in order; first true branch runs, otherwise final else.",
            "summaryHi": "if decision gate. else alternative. else-if top se order matter, first match. Nested decision another decision ke andar.",
            "english": "if executes a branch when scalar condition is nonzero. if-else selects exactly one of two branches. else-if chain checks conditions in order; first true branch runs, otherwise final else. Nested if allows dependent decisions; braces avoid dangling-else confusion. Conditions should cover boundary values.",
            "hinglish": "if decision gate. else alternative. else-if top se order matter, first match. Nested decision another decision ke andar. Braces aur boundary test important.",
            "examples": [
              {
                "question": "Classify x=0 using if(x>0), else if(x<0), else.",
                "solution": "Final else executes: zero.",
                "solutionHi": "Positive false, negative false, else zero.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    int n = -4;\n    if (n > 0) puts(\"Positive\");\n    else if (n < 0) puts(\"Negative\");\n    else puts(\"Zero\");\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Switch statement",
            "summary": "switch selects a case using an integer/enum controlling expression and compile-time integer constant labels.",
            "summaryHi": "Menu choice jaisa switch. Case exact integer constant; break nahi to next case continue ho sakta. default unmatched.",
            "english": "switch selects a case using an integer/enum controlling expression and compile-time integer constant labels. Execution starts at matching case or default and may fall through to following statements unless break/return.\n\nIt is useful for discrete choices, not general range conditions. Duplicate case values invalid.",
            "hinglish": "Menu choice jaisa switch. Case exact integer constant; break nahi to next case continue ho sakta. default unmatched. Ranges ke liye if useful.",
            "examples": [
              {
                "question": "If case 1 prints A without break, followed by case 2 printing B then break, input 1 outputs?",
                "solution": "AB (fall-through).",
                "solutionHi": "Case 1 enter, break missing so case2 bhi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    int choice = 2;\n    switch (choice) {\n        case 1: puts(\"Summary\"); break;\n        case 2: puts(\"Full notes\"); break;\n        default: puts(\"Invalid option\");\n    }\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "For, while and do-while loops",
            "summary": "for(initialization; condition; update) suits counted iteration; while checks before each body execution; do-while checks after, so body executes at least once when reached.",
            "summaryHi": "for count known, while condition-based, do-while minimum once. Init, condition, update trace karo. i<n for n items starting zero.",
            "english": "for(initialization; condition; update) suits counted iteration; while checks before each body execution; do-while checks after, so body executes at least once when reached. Each loop needs progress toward termination unless intentionally infinite. Inspect off-by-one and update behavior.\n\nFor loop combines initialization, condition, update. While checks condition before execution; do-while checks after, so body runs at least once. For i=1 through 5, printing i produces 1 2 3 4 5. Avoid forgetting updates, off-by-one bounds or accidentally putting a semicolon immediately after loop header.",
            "hinglish": "for count known, while condition-based, do-while minimum once. Init, condition, update trace karo. i<n for n items starting zero.\n\nfor mein initialization, condition, update ek jagah. while condition pehle; do-while baad mein, body at least once. i=1 se 5 print: 1 2 3 4 5. Update bhoolna, off-by-one aur extra semicolon common bugs.",
            "examples": [
              {
                "question": "How many iterations of for(int i=0;i<5;i++)?",
                "solution": "Five: i=0,1,2,3,4.",
                "solutionHi": "0 se 4, total 5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Loop",
                "Condition checked",
                "Minimum body executions"
              ],
              [
                "for",
                "Before",
                "0"
              ],
              [
                "while",
                "Before",
                "0"
              ],
              [
                "do-while",
                "After",
                "1"
              ]
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) sum += i;\n    printf(\"%d\\n\", sum); /* 15 */\n    return 0;\n}",
            "language": "C",
            "diagramFlow": [
              "Initialize",
              "Check condition",
              "Execute body if true",
              "Update",
              "Repeat condition / exit"
            ]
          },
          {
            "title": "Nested loops",
            "summary": "A nested loop executes its inner iteration for each outer iteration.",
            "summaryHi": "Outer ek step par inner complete run. Rows-columns pattern useful. n×n loops n², but inner limit i ho to triangular count.",
            "english": "A nested loop executes its inner iteration for each outer iteration. Independent bounds m,n typically give mn inner executions.\n\nDependent bounds may require sums, e.g. triangular loop count n(n−1)/2. Inner counters must reset appropriately and avoid reuse bugs.",
            "hinglish": "Outer ek step par inner complete run. Rows-columns pattern useful. n×n loops n², but inner limit i ho to triangular count. Dry run small n.",
            "examples": [
              {
                "question": "Outer i=0…3, inner j=0…i−1. Total inner iterations?",
                "solution": "0+1+2+3=6.",
                "solutionHi": "Har outer count add, 6.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    for (int row = 1; row <= 3; row++) {\n        for (int col = 1; col <= row; col++) putchar('*');\n        putchar('\\n');\n    }\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Break and continue",
            "summary": "break exits nearest enclosing loop or switch. continue skips rest of nearest loop body and proceeds to its next iteration control: for update then condition, while condition, do-while condition.",
            "summaryHi": "break loop se bahar, continue current turn skip. Nested mein nearest loop. for mein continue ke baad update still execute. switch break switch exit karta.",
            "english": "break exits nearest enclosing loop or switch. continue skips rest of nearest loop body and proceeds to its next iteration control: for update then condition, while condition, do-while condition. In nested loops these do not automatically affect outer loops. Use carefully to preserve readable logic.",
            "hinglish": "break loop se bahar, continue current turn skip. Nested mein nearest loop. for mein continue ke baad update still execute. switch break switch exit karta.",
            "examples": [
              {
                "question": "Loop i=0…4 prints i except continue when i==2. Output?",
                "solution": "0 1 3 4.",
                "solutionHi": "2 par print skip, baaki normal.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "mnemonic": "Break exits; continue skips the current iteration."
          },
          {
            "title": "One-dimensional and multidimensional arrays",
            "summary": "An array is a contiguous sequence of elements of same type, indexed from 0 to n−1.",
            "summaryHi": "Array same-type boxes continuous memory. Index zero-based.",
            "english": "An array is a contiguous sequence of elements of same type, indexed from 0 to n−1. C multidimensional arrays are arrays of arrays in row-major layout; int a[2][3] has 2 rows, 3 columns.\n\nBounds are not automatically checked in ordinary C; out-of-bounds access is undefined. Arrays often decay to pointers to first element in expressions.",
            "hinglish": "Array same-type boxes continuous memory. Index zero-based.\n\n2D grid row-major, a[row][col]. a[n] invalid for length n. Function argument mein array often pointer ban jata, length separately pass.",
            "examples": [
              {
                "question": "How many elements in int a[3][4], valid last indices?",
                "solution": "12; a[2][3].",
                "solutionHi": "3×4=12; row max 2, column max 3.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int sum = 0;\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 3; j++) sum += a[i][j];\n    printf(\"%d\\n\", sum); /* 21 */\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Strings and string handling functions",
            "summary": "A C string is a sequence of chars terminated by null byte '\\0'. strlen counts bytes before terminator; strcmp compares lexicographically (zero equal); strcpy/strcat require destination capacity and valid nonoverlapping strings.",
            "summaryHi": "String char array + '\\0'. \"cat\" needs 4 bytes. strlen 3, sizeof array 4 if initialized directly. strcmp equal means 0 not 1. Copy/concat mein buffer capacity check essential.",
            "english": "A C string is a sequence of chars terminated by null byte '\\0'. strlen counts bytes before terminator; strcmp compares lexicographically (zero equal); strcpy/strcat require destination capacity and valid nonoverlapping strings. Use bounded input and verify storage, including terminator. Character arrays need not always contain a string.",
            "hinglish": "String char array + '\\0'. \"cat\" needs 4 bytes. strlen 3, sizeof array 4 if initialized directly. strcmp equal means 0 not 1. Copy/concat mein buffer capacity check essential.",
            "examples": [
              {
                "question": "For char s[]=\"abc\";, strlen(s) and sizeof s?",
                "solution": "3 and 4 bytes.",
                "solutionHi": "3 letters, fourth null terminator.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "meme": "Four bytes for “cat”? The invisible null terminator has arrived.",
            "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[] = \"notes\";\n    printf(\"Length: %zu\\n\", strlen(s));\n    printf(\"Equal: %d\\n\", strcmp(s, \"notes\") == 0);\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Linear search and binary search",
            "summary": "Linear search scans elements and works without sorting, worst-case O(n).",
            "summaryHi": "Unsorted list mein sequential check. Sorted list mein middle se half eliminate.",
            "english": "Linear search scans elements and works without sorting, worst-case O(n). Binary search requires sorted data and repeatedly compares middle, discarding half, O(log n) comparisons.\n\nMaintain interval invariant, adjust bounds without infinite loops, compute mid=lo+(hi−lo)/2 to avoid addition overflow for suitable indices. Duplicate matches may need a boundary variant.\n\nLinear search checks each element, worst-case O(n). Binary search needs sorted data; compare target with middle, retain only left or right interval. Use mid=low+(high−low)/2 to avoid addition overflow for valid nonnegative bounds. Return −1 when not found.",
            "hinglish": "Unsorted list mein sequential check. Sorted list mein middle se half eliminate.\n\nBinary search magic tabhi sorted. Bounds update carefully, absent target case handle.\n\nLinear search ek-ek element check O(n). Binary search sorted array chahiye: middle compare karo, half discard karo. mid=low+(high−low)/2 safer calculation. Not found par −1.",
            "examples": [
              {
                "question": "Search 7 in sorted [1,3,5,7,9] using indices 0..4.",
                "solution": "mid=2 value5, search 3..4; mid=3 value7, found index3.",
                "solutionHi": "Middle 5 small, right half; index3 value7.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Sorted interval (binary search)",
              "Compare middle value",
              "Discard impossible half",
              "Repeat or return result"
            ],
            "table": [
              [
                "Feature",
                "Linear",
                "Binary"
              ],
              [
                "Sorted required",
                "No",
                "Yes"
              ],
              [
                "Worst comparisons",
                "O(n)",
                "O(log n)"
              ],
              [
                "Method",
                "Sequential",
                "Halve interval"
              ]
            ],
            "code": "#include <stdio.h>\nint binary_search(const int a[], int n, int target) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) return mid;\n        if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {1, 3, 5, 7, 9};\n    printf(\"%d\\n\", binary_search(a, 5, 7)); /* 3 */\n    return 0;\n}",
            "language": "C",
            "simulation": "binary"
          },
          {
            "title": "Bubble sort",
            "summary": "Bubble sort repeatedly compares adjacent elements and swaps out-of-order pairs.",
            "summaryHi": "Adjacent pair compare, wrong order swap. Har pass largest bubble right.",
            "english": "Bubble sort repeatedly compares adjacent elements and swaps out-of-order pairs. After each ascending pass, largest remaining element reaches its final right-side position.\n\nWorst/average comparisons O(n²); early-exit variant best O(n) if already sorted. Stable when equal elements are not swapped; in-place with constant auxiliary storage.\n\nTrace [5,1,4,2]: compare adjacent pairs; swap to [1,5,4,2], [1,4,5,2], [1,4,2,5], then [1,2,4,5]. With an early-exit flag, best case O(n); average/worst O(n²); extra storage O(1).",
            "hinglish": "Adjacent pair compare, wrong order swap. Har pass largest bubble right.\n\nSwap flag false ho to stop. Small learning example, large datasets ke liye usually inefficient.\n\n[5,1,4,2] par adjacent values compare/swap karo: [1,5,4,2]→[1,4,5,2]→[1,4,2,5]→[1,2,4,5]. Early-exit optimized best O(n), worst O(n²), auxiliary O(1).",
            "examples": [
              {
                "question": "First pass on [4,1,3,2]?",
                "solution": "[1,4,3,2] → [1,3,4,2] → [1,3,2,4].",
                "solutionHi": "4 successive swaps se end tak pahunch gaya.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {4, 1, 3, 2};\n    int n = 4;\n    for (int pass = 0; pass < n - 1; pass++) {\n        int swapped = 0;\n        for (int j = 0; j < n - 1 - pass; j++) {\n            if (a[j] > a[j + 1]) {\n                int temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n    for (int j = 0; j < n; j++) printf(\"%d \", a[j]);\n    return 0;\n}",
            "language": "C",
            "simulation": "bubble"
          }
        ]
      },
      {
        "id": "u4",
        "title": "Advanced C Programming",
        "chapters": [
          {
            "title": "Function declaration, definition and calling",
            "summary": "A function declaration/prototype specifies name, return type and parameter types; definition includes body; call supplies arguments.",
            "summaryHi": "Function reusable task. Declaration signature, definition body, call use.",
            "english": "A function declaration/prototype specifies name, return type and parameter types; definition includes body; call supplies arguments. C passes argument values to parameters.\n\nA return transfers control and optional result. Prototypes enable type checking; void parameter list denotes no parameters in traditional C prototypes.",
            "hinglish": "Function reusable task. Declaration signature, definition body, call use.\n\nParameters local values receive. Return result caller ko. Prototype pehle compiler ko types batata.",
            "examples": [
              {
                "question": "Write prototype and call for int add(int,int).",
                "solution": "Prototype: int add(int a, int b); Call: int s=add(2,3); definition returns a+b.",
                "solutionHi": "Signature types int; call inputs 2,3, result 5 if implemented.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint add(int a, int b);\nint main(void) {\n    printf(\"%d\\n\", add(2, 3));\n    return 0;\n}\nint add(int a, int b) { return a + b; }",
            "language": "C"
          },
          {
            "title": "Library and user-defined functions",
            "summary": "Library functions provide standardized or platform-specific reusable facilities, declared in headers such as stdio.h or math.h.",
            "summaryHi": "printf library function; custom add user-defined. Header declaration, library code linking.",
            "english": "Library functions provide standardized or platform-specific reusable facilities, declared in headers such as stdio.h or math.h. User-defined functions implement program-specific tasks.\n\nDeclaration is not implementation; linking resolves referenced definitions. Use documented contracts, parameter types and return/error handling.",
            "hinglish": "printf library function; custom add user-defined. Header declaration, library code linking. Function contract check karo, wrong argument types avoid.",
            "examples": [
              {
                "question": "Classify sqrt and a custom factorial function.",
                "solution": "sqrt is standard math library function; factorial implementation is user-defined.",
                "solutionHi": "sqrt math.h interface, factorial apna code.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Call by value and reference through pointers",
            "summary": "C uses pass-by-value exclusively: each parameter receives a copy of argument value.",
            "summaryHi": "C mein true pass-by-reference nahi. Normal int copy change caller ko affect nahi; &x pass karo to *p se original object change possible.",
            "english": "C uses pass-by-value exclusively: each parameter receives a copy of argument value. Passing a pointer value allows the function to modify the pointed-to caller object, emulating reference-style behavior.\n\nPointer itself is copied; modifying caller pointer requires pointer-to-pointer or returned value. Ensure valid lifetime and nonnull as required.",
            "hinglish": "C mein true pass-by-reference nahi. Normal int copy change caller ko affect nahi; &x pass karo to *p se original object change possible. Pointer bhi copy hai, target shared.",
            "examples": [
              {
                "question": "Why doesn't void f(int x){x=5;} modify caller's int?",
                "solution": "x is a local parameter copy; use a valid pointer to modify caller object if intended.",
                "solutionHi": "Copy modify hui, original nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int t = *a; *a = *b; *b = t;\n}\nint main(void) {\n    int x = 3, y = 7;\n    swap(&x, &y);\n    printf(\"%d %d\\n\", x, y); /* 7 3 */\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Recursion",
            "summary": "Recursion occurs when a function calls itself directly or indirectly.",
            "summaryHi": "Function smaller version of same problem call karta. Base case stop; progress mandatory.",
            "english": "Recursion occurs when a function calls itself directly or indirectly. A base case returns without recursion; recursive case reduces problem toward base.\n\nEach active call has its own parameters/state (typically stack frames). Correctness follows by induction; excessive recursion can exhaust stack. Compare iterative alternative.",
            "hinglish": "Function smaller version of same problem call karta. Base case stop; progress mandatory.\n\nCalls stack par pending, return unwind. Base missing to infinite recursion/stack exhaustion.",
            "examples": [
              {
                "question": "Recursive sum S(n)=n+S(n−1), S(0)=0; find S(3).",
                "solution": "S(3)=3+S(2)=3+2+1+0=6.",
                "solutionHi": "3→2→1→0, unwind total 6.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Call with n",
              "Reduce to n−1",
              "Base case",
              "Return through pending calls"
            ],
            "mnemonic": "Base + progress + return."
          },
          {
            "title": "Factorial and Fibonacci using recursion",
            "summary": "For n≥0, factorial F(0)=1 and F(n)=nF(n−1).",
            "summaryHi": "Factorial base 0!=1, multiply smaller. Fibonacci two base cases, last two sum.",
            "english": "For n≥0, factorial F(0)=1 and F(n)=nF(n−1). Fibonacci f(0)=0, f(1)=1, f(n)=f(n−1)+f(n−2).\n\nNaive factorial recursion O(n) time/stack; naive Fibonacci repeats subproblems and exponential time, improved by memoization/iteration. Validate nonnegative input and integer overflow.\n\nFactorial recurrence f(n)=n f(n−1), f(0)=1. For n=5, expansion gives 5×4×3×2×1=120. Fibonacci F(n)=F(n−1)+F(n−2), F(0)=0,F(1)=1. Naive recursive Fibonacci repeats computations and has exponential runtime. Integer overflow limits input range.",
            "hinglish": "Factorial base 0!=1, multiply smaller. Fibonacci two base cases, last two sum.\n\nNaive Fibonacci repeatedly same calls, slow; loop or memoization better. Large numbers integer overflow.\n\nFactorial n×factorial(n−1), base 0!=1. 5!=5×4×3×2×1=120. Fibonacci F(n)=F(n−1)+F(n−2), F(0)=0,F(1)=1. Naive recursion same values repeatedly calculate karti hai. Large n par overflow possible.",
            "examples": [
              {
                "question": "Compute 4! and Fibonacci f(5).",
                "solution": "4!=4×3×2×1=24; sequence 0,1,1,2,3,5, so f(5)=5.",
                "solutionHi": "Factorial 24; Fibonacci index5=5.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\n/* Small nonnegative inputs only; large values may overflow. */\nunsigned long long factorial(unsigned n) {\n    return n < 2 ? 1 : n * factorial(n - 1);\n}\nunsigned long long fib(unsigned n) {\n    if (n < 2) return n;\n    return fib(n - 1) + fib(n - 2);\n}\nint main(void) {\n    printf(\"%llu %llu\\n\", factorial(5), fib(6));\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Preprocessor directives and macros",
            "summary": "Preprocessor handles directives before compilation: #include, #define, conditional compilation (#if/#ifdef).",
            "summaryHi": "Preprocessor compilation se pehle text/token processing. #include header, #define macro, #ifdef conditional. Macro function jaisa dikhta but type checking/argument eval different.",
            "english": "Preprocessor handles directives before compilation: #include, #define, conditional compilation (#if/#ifdef). Object-like macros substitute tokens; function-like macros substitute arguments textually, so parenthesize carefully and avoid repeated side effects.\n\nPrefer typed functions or constants where appropriate. Include guards prevent repeated declarations.",
            "hinglish": "Preprocessor compilation se pehle text/token processing. #include header, #define macro, #ifdef conditional. Macro function jaisa dikhta but type checking/argument eval different. Side-effect arguments avoid.",
            "examples": [
              {
                "question": "Why is #define SQR(x) x*x risky for SQR(1+2)?",
                "solution": "Expansion 1+2*1+2 evaluates 5, not 9; parenthesized macro ((x)*(x)) fixes grouping but still repeats argument.",
                "solutionHi": "Text substitution precedence bug; parentheses help, repeated evaluation risk remains.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Storage classes",
            "summary": "Storage-class specifiers include auto, register, static, extern and typedef (with distinct alias role), and thread-local support depending on C standard.",
            "summaryHi": "Scope kahan naam visible; lifetime kitni der object; linkage declarations same object? Local automatic per call, static local value retain, extern external definition refer kar sakta.",
            "english": "Storage-class specifiers include auto, register, static, extern and typedef (with distinct alias role), and thread-local support depending on C standard. Scope controls visibility; storage duration controls lifetime; linkage controls whether declarations refer to same entity. Local static retains value between calls; extern can declare an externally linked object.",
            "hinglish": "Scope kahan naam visible; lifetime kitni der object; linkage declarations same object? Local automatic per call, static local value retain, extern external definition refer kar sakta. In concepts ko mix mat karo.",
            "examples": [
              {
                "question": "A local static int count=0 incremented once per call; outputs first three calls?",
                "solution": "1,2,3 because same object persists.",
                "solutionHi": "Static local reinitialize har call nahi; count retain.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Structures and unions",
            "summary": "A struct aggregates named members of potentially different types, each with storage, plus possible padding.",
            "summaryHi": "Struct student record name/marks separately; union shared storage different alternatives. Struct size padding ki wajah sum se greater ho sakta.",
            "english": "A struct aggregates named members of potentially different types, each with storage, plus possible padding. A union overlays member storage; size supports largest member and alignment requirements, and active member interpretation must follow language rules.\n\nStruct member access uses . or -> through pointer. Useful for records and tagged variants.",
            "hinglish": "Struct student record name/marks separately; union shared storage different alternatives. Struct size padding ki wajah sum se greater ho sakta. Union mein all values independently retain nahi.",
            "examples": [
              {
                "question": "Which fits storing x and y coordinates simultaneously?",
                "solution": "struct, because both members have separate storage.",
                "solutionHi": "Dono values together chahiye, struct.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nstruct Student { int roll; double marks; };\nint main(void) {\n    struct Student s = {1, 85.5};\n    printf(\"%d %.1f\\n\", s.roll, s.marks);\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Pointers and pointer arithmetic",
            "summary": "A pointer value refers to an object/function or has a special null value. & obtains object address; * accesses pointed-to object when valid.",
            "summaryHi": "Pointer address store karta; & address, * dereference. int* p+1 next int element, byte size implementation-dependent. One-past allowed comparison/iteration but dereference nahi.",
            "english": "A pointer value refers to an object/function or has a special null value. & obtains object address; * accesses pointed-to object when valid. Adding k to a pointer advances by k elements within the same array (or one past end), not k bytes.\n\nDereferencing null, dangling or out-of-bounds pointers is undefined. Pointer lifetime and bounds matter.\n\nPointer arithmetic is valid only within the same array and one past its end. Never dereference a one-past or null pointer. In an int array, p+1 advances to the next int element, not necessarily one byte.",
            "hinglish": "Pointer address store karta; & address, * dereference. int* p+1 next int element, byte size implementation-dependent. One-past allowed comparison/iteration but dereference nahi. Null/dangling avoid.\n\nPointer arithmetic same array aur one-past tak valid. Null aur one-past pointer dereference mat karo. int array mein p+1 next int ko point karta hai, next byte zaroori nahi.",
            "examples": [
              {
                "question": "If p=&a[0], what does *(p+2) mean for a length≥3 array?",
                "solution": "a[2].",
                "solutionHi": "Pointer two elements advance, third value access.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    int a[] = {10, 20, 30};\n    int *p = a;\n    printf(\"%d\\n\", *(p + 2)); /* 30 */\n    return 0;\n}",
            "language": "C",
            "image": "assets/pointer.svg",
            "imageAlt": "Pointer and its referenced variable"
          },
          {
            "title": "Pointers with arrays and functions",
            "summary": "Array expressions often convert to pointer to first element; sizeof array in its defining scope and unary & are notable exceptions.",
            "summaryHi": "Array name most expressions mein first element pointer. Function mein int a[] actually int* parameter, sizeof se original length nahi.",
            "english": "Array expressions often convert to pointer to first element; sizeof array in its defining scope and unary & are notable exceptions. Function parameters declared as array adjust to pointer types, so length should be separate.\n\nFunction pointers refer to compatible functions and enable callbacks. Pointer types must match intended access.",
            "hinglish": "Array name most expressions mein first element pointer. Function mein int a[] actually int* parameter, sizeof se original length nahi. Function pointer callable function ka address, callbacks use.",
            "examples": [
              {
                "question": "Why pass n along with int a[] to a function?",
                "solution": "Parameter does not retain array length automatically.",
                "solutionHi": "Pointer only start address gives, length separately.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Generic pointers",
            "summary": "void* is a generic object pointer that can convert to/from object pointer types under C rules.",
            "summaryHi": "void* generic object address, type info absent. Dereference se pehle actual type pointer use. void* arithmetic standard C mein nahi.",
            "english": "void* is a generic object pointer that can convert to/from object pointer types under C rules. It cannot be directly dereferenced or portably used for pointer arithmetic because pointed-to object type/size unknown. Convert to appropriate typed pointer before access; function pointers are not generally interchangeable with void*.",
            "hinglish": "void* generic object address, type info absent. Dereference se pehle actual type pointer use. void* arithmetic standard C mein nahi. Generic APIs caller contract par rely.",
            "examples": [
              {
                "question": "Can *vp access an int when vp is void*?",
                "solution": "Not directly; convert to int* if it actually refers to a valid int.",
                "solutionHi": "Correct type cast/assignment then dereference valid target.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Self-referential structures",
            "summary": "A self-referential struct contains a pointer to another object of its own struct type, e.g. struct Node { int value; struct Node *next; };.",
            "summaryHi": "Node apne same type ka pointer rakhta hai. Direct another Node inside impossible finite size; pointer fixed-size reference possible. next pointer se chain ban sakti.",
            "english": "A self-referential struct contains a pointer to another object of its own struct type, e.g. struct Node { int value; struct Node *next; };. It cannot contain a complete member of its own type directly because size would be recursive/infinite. Such pointers represent linked structures and trees.",
            "hinglish": "Node apne same type ka pointer rakhta hai. Direct another Node inside impossible finite size; pointer fixed-size reference possible. next pointer se chain ban sakti.",
            "examples": [
              {
                "question": "Why is struct Node next; invalid inside same struct definition?",
                "solution": "It requires incomplete type and recursively unbounded object size.",
                "solutionHi": "Direct object endless nesting; pointer use.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Linked lists",
            "summary": "A linked list consists of nodes with data and link(s).",
            "summaryHi": "Train coaches nodes, next connection. Head first, null end.",
            "english": "A linked list consists of nodes with data and link(s). Singly linked nodes point to next; doubly linked include previous.\n\nTraversal O(n); insertion/removal at known suitable position can be O(1) excluding search/allocation. Empty list head null; update links carefully and free owned nodes once. Unlike arrays, random indexing not constant time.",
            "hinglish": "Train coaches nodes, next connection. Head first, null end.\n\nMiddle position find linear, known link update constant. Memory ownership aur lost nodes avoid. Array contiguous, linked list not necessarily.",
            "examples": [
              {
                "question": "Compare indexing array and singly linked list.",
                "solution": "Array indexing O(1); list kth element requires O(k) traversal.",
                "solutionHi": "Array direct address calculation, list links follow.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Head",
              "Node 1: data + next",
              "Node 2: data + next",
              "NULL"
            ],
            "code": "#include <stdio.h>\nstruct Node { int value; struct Node *next; };\nint main(void) {\n    struct Node second = {20, NULL};\n    struct Node first = {10, &second};\n    for (struct Node *p = &first; p != NULL; p = p->next)\n        printf(\"%d \", p->value);\n    return 0;\n}",
            "language": "C",
            "image": "assets/linked-list.svg",
            "imageAlt": "Singly linked list nodes and next pointers"
          },
          {
            "title": "File handling",
            "summary": "C standard file I/O uses FILE* handles from fopen, checked for failure; modes distinguish read/write/append and binary/text.",
            "summaryHi": "File open mode choose; fopen NULL fail, operations return check, fclose. \"w\" existing content truncate kar sakta. Text vs binary representation alag.",
            "english": "C standard file I/O uses FILE* handles from fopen, checked for failure; modes distinguish read/write/append and binary/text. Functions include fgets/fputs, fscanf/fprintf, fread/fwrite and fclose.\n\nCheck return values, EOF and errors; writing mode may truncate existing file. Close resources and avoid assuming binary struct layout portable.",
            "hinglish": "File open mode choose; fopen NULL fail, operations return check, fclose. \"w\" existing content truncate kar sakta. Text vs binary representation alag. EOF loop read return se control karo.",
            "examples": [
              {
                "question": "Why is while(!feof(fp)) often wrong for reading?",
                "solution": "EOF becomes set after an attempted read fails; check read function result instead.",
                "solutionHi": "EOF pehle se nahi pata, failed read ke baad flag; read result check.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\nint main(void) {\n    FILE *fp = tmpfile(); /* temporary file */\n    if (!fp) return 1;\n    if (fputs(\"Sample note\\n\", fp) == EOF) { fclose(fp); return 1; }\n    rewind(fp);\n    char line[80];\n    if (fgets(line, sizeof line, fp)) fputs(line, stdout);\n    int result = ferror(fp) ? 1 : 0;\n    if (fclose(fp) == EOF) result = 1;\n    return result;\n}",
            "language": "C"
          },
          {
            "title": "Dynamic memory allocation",
            "summary": "Dynamic allocation obtains storage at runtime with malloc/calloc/realloc and releases with free.",
            "summaryHi": "Runtime size input par memory allocate. Pointer NULL check, size overflow check, data initialize.",
            "english": "Dynamic allocation obtains storage at runtime with malloc/calloc/realloc and releases with free. Allocation may fail, size calculations can overflow, and allocated lifetime continues until freed.\n\nTrack ownership, initialize before reading and avoid use-after-free/double-free. Dynamic arrays can grow conceptually by reallocation.",
            "hinglish": "Runtime size input par memory allocate. Pointer NULL check, size overflow check, data initialize.\n\nOwner free kare exactly once. free ke baad pointer access nahi. Stack local aur allocated lifetime different.",
            "examples": [
              {
                "question": "Why allocate using n*sizeof *p rather than n*4?",
                "solution": "It uses actual pointed-to type size, portable across implementations; still check multiplication overflow.",
                "solutionHi": "Type size automatically correct, int always 4 guarantee nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "malloc(), calloc(), realloc() and free()",
            "summary": "malloc allocates uninitialized storage; calloc allocates array storage initialized to all bits zero (not universal null-pointer representation). realloc changes allocation size, may move it, and failure with nonzero requested size preserves original block; use temporary result. free releases allocated block; free(NULL) is harmless.",
            "summaryHi": "malloc raw memory, calloc zero bits, realloc resize may move, free release. realloc direct p=... failure par old pointer lose ho sakta, temp variable use. Allocation success check mandatory.",
            "english": "malloc allocates uninitialized storage; calloc allocates array storage initialized to all bits zero (not universal null-pointer representation). realloc changes allocation size, may move it, and failure with nonzero requested size preserves original block; use temporary result. free releases allocated block; free(NULL) is harmless. Avoid zero-size ambiguities and stale pointers.",
            "hinglish": "malloc raw memory, calloc zero bits, realloc resize may move, free release. realloc direct p=... failure par old pointer lose ho sakta, temp variable use. Allocation success check mandatory.",
            "examples": [
              {
                "question": "Why keep a temporary pointer for realloc?",
                "solution": "If allocation fails, original pointer remains valid; temporary prevents losing ownership.",
                "solutionHi": "Failure par original data still valid; temp se safe handling.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "code": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = calloc(3, sizeof *p);\n    if (!p) return 1;\n    p[0] = 10;\n    int *temp = realloc(p, 5 * sizeof *p);\n    if (!temp) { free(p); return 1; }\n    p = temp;\n    p[3] = 30; p[4] = 40;\n    printf(\"%d %d\\n\", p[0], p[4]);\n    free(p);\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Time and space complexity",
            "summary": "Complexity describes resource growth with input size n, independent of exact hardware constants.",
            "summaryHi": "n grow hone par time/memory ka growth. O(1) constant, O(log n) half repeatedly, O(n) scan, O(n²) pair loops.",
            "english": "Complexity describes resource growth with input size n, independent of exact hardware constants. O(g(n)) is asymptotic upper bound, Θ tight order, Ω lower bound.\n\nAnalyze loops, recursion and dominant terms; distinguish worst/average/best cases and auxiliary versus total space. Nested independent loops often multiply counts.\n\nBig-O is an asymptotic upper bound, not exact runtime. Array indexing O(1), binary search O(log n), linear search O(n), merge sort O(n log n), bubble sort worst O(n²). Distinguish auxiliary space from total input storage.",
            "hinglish": "n grow hone par time/memory ka growth. O(1) constant, O(log n) half repeatedly, O(n) scan, O(n²) pair loops. Constants/drop lower terms for asymptotic growth; actual time hardware dependent.\n\nBig-O growth bound hai, exact seconds nahi. Index O(1), binary search O(log n), linear O(n), merge O(n log n), bubble worst O(n²). Auxiliary memory aur total memory different.",
            "examples": [
              {
                "question": "A loop n times, each performs n constant operations; complexity?",
                "solution": "Θ(n²) time, O(1) auxiliary space if only counters used.",
                "solutionHi": "n×n operations, extra counters constant.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "A loop doubles i from 1 while i<n. Determine iteration growth assuming no overflow.",
                "solution": "After k updates i=2^k. Stop when 2^k≥n, so k=ceil(log₂n) for n≥1. Θ(log n) time, Θ(1) auxiliary space.",
                "solutionHi": "Har step double: 2^k >=n par stop, log₂n iterations. Extra counters constant.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "T(n)=\\Theta(n^2)",
            "simulation": "complexity"
          }
        ]
      }
    ]
  },
  {
    "id": "iot",
    "title": "Introduction to Internet of Things",
    "code": "25ESC-IOT-101H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Networking and IoT Sensing",
        "chapters": [
          {
            "title": "Introduction to computer networks",
            "summary": "A computer network connects devices to exchange data and share resources using communication links and protocols.",
            "summaryHi": "Network devices ko connect karta hai taaki messages/resources share ho. Protocol shared communication rules, address destination identify.",
            "english": "A computer network connects devices to exchange data and share resources using communication links and protocols. Nodes include hosts, switches, routers and access points.\n\nProtocols define formatting, addressing, transmission and error handling. Performance involves bandwidth, latency, loss and reliability; security involves authentication, integrity and confidentiality.",
            "hinglish": "Network devices ko connect karta hai taaki messages/resources share ho. Protocol shared communication rules, address destination identify.\n\nBandwidth capacity, latency delay, packet loss reliability affect. Security beginning se design karo.",
            "examples": [
              {
                "question": "Contrast bandwidth and latency.",
                "solution": "Bandwidth is transfer capacity per time; latency is delay for a message or operation.",
                "solutionHi": "Bandwidth road width jaisa, latency travel time.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "LAN, MAN and WAN",
            "summary": "LAN connects devices within a limited local area such as a campus building.",
            "summaryHi": "LAN local building/campus, MAN city scale, WAN regional/global. Distances strict universal limits nahi.",
            "english": "LAN connects devices within a limited local area such as a campus building. MAN spans a metropolitan area; WAN spans larger regions and often links LANs through provider infrastructure.\n\nThese are approximate scope categories, not fixed distance thresholds. The Internet is a global interconnection of networks.",
            "hinglish": "LAN local building/campus, MAN city scale, WAN regional/global. Distances strict universal limits nahi.\n\nInternet networks ka network. Local network hona automatically secure nahi.",
            "examples": [
              {
                "question": "A university links campuses in different states. Which category?",
                "solution": "WAN, because it connects geographically distant local networks.",
                "solutionHi": "Different states connect, wide area network.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Network topologies",
            "summary": "Topology describes physical or logical connectivity.",
            "summaryHi": "Bus one backbone, star centre switch, ring circle, mesh multiple paths, tree branches. Fault tolerance vs cable/cost tradeoff.",
            "english": "Topology describes physical or logical connectivity. Bus uses shared backbone; star central device; ring cyclic connection; mesh multiple interconnected paths; tree hierarchical branches.\n\nStar simplifies endpoint management but central failure matters; mesh redundancy increases complexity/cost. Physical and logical topologies may differ.",
            "hinglish": "Bus one backbone, star centre switch, ring circle, mesh multiple paths, tree branches. Fault tolerance vs cable/cost tradeoff. Star centre fail ho to many nodes affected.",
            "examples": [
              {
                "question": "Which topology naturally offers multiple alternative paths?",
                "solution": "Mesh, when sufficiently interconnected.",
                "solutionHi": "Mesh redundant links alternate route provide.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Layered network models",
            "summary": "Layering separates networking tasks into interfaces, allowing changes in one layer without redesigning everything.",
            "summaryHi": "Networking ko tasks mein divide: app data, transport delivery, network routing, link local frame. Har layer header add kar sakti; receiving side remove.",
            "english": "Layering separates networking tasks into interfaces, allowing changes in one layer without redesigning everything. Sender encapsulates payload with layer-specific headers/trailers; receiver decapsulates.\n\nEach layer offers services to above and uses below. Layer models are conceptual; real protocols can cross boundaries.",
            "hinglish": "Networking ko tasks mein divide: app data, transport delivery, network routing, link local frame. Har layer header add kar sakti; receiving side remove. Modular design troubleshooting easy.",
            "examples": [
              {
                "question": "What is encapsulation?",
                "solution": "Wrapping upper-layer data with lower-layer protocol information for transmission.",
                "solutionHi": "Payload ke around header/trailer add.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Application payload",
              "Transport segment/datagram",
              "Network packet",
              "Link frame",
              "Physical signal"
            ]
          },
          {
            "title": "OSI and TCP/IP models",
            "summary": "OSI has seven conceptual layers: physical, data link, network, transport, session, presentation, application.",
            "summaryHi": "OSI bottom se Physical, Data Link, Network, Transport, Session, Presentation, Application. TCP/IP practical stack fewer layers.",
            "english": "OSI has seven conceptual layers: physical, data link, network, transport, session, presentation, application. TCP/IP commonly uses link, internet, transport and application (some texts split physical/link).\n\nIP provides addressing/routing; TCP reliable ordered byte stream, UDP datagrams without built-in delivery guarantee; application protocols provide user-level services. Mapping is approximate.\n\nOSI layers top to bottom: Application, Presentation, Session, Transport, Network, Data Link, Physical. TCP/IP groups top three as application, then transport, internet, network access. Mnemonic: All People Seem To Need Data Processing.",
            "hinglish": "OSI bottom se Physical, Data Link, Network, Transport, Session, Presentation, Application. TCP/IP practical stack fewer layers.\n\nIP route, TCP reliable stream, UDP datagrams, HTTP app protocol. OSI vs TCP/IP one-to-one exact nahi.\n\nOSI top se: Application, Presentation, Session, Transport, Network, Data Link, Physical. TCP/IP top 3 ko application mein group karta; transport, internet, network access remaining. Mnemonic All People Seem To Need Data Processing.",
            "examples": [
              {
                "question": "At which layer does IP primarily operate?",
                "solution": "OSI network layer; TCP/IP internet layer.",
                "solutionHi": "IP addressing/routing network/internet layer.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "OSI",
                "TCP/IP",
                "Example role"
              ],
              [
                "Application/Presentation/Session",
                "Application",
                "HTTP/MQTT"
              ],
              [
                "Transport",
                "Transport",
                "TCP/UDP"
              ],
              [
                "Network",
                "Internet",
                "IP routing"
              ],
              [
                "Data Link/Physical",
                "Network access",
                "Ethernet/Wi-Fi"
              ]
            ],
            "mnemonic": "Please Do Not Throw Sausage Pizza Away (bottom to top).",
            "image": "assets/osi-tcp.svg",
            "imageAlt": "OSI and TCP/IP layers"
          },
          {
            "title": "Evolution of IoT",
            "summary": "IoT evolved from embedded sensing, telemetry, RFID, machine-to-machine communication, wireless networks and Internet-scale services.",
            "summaryHi": "Pehle isolated sensors/telemetry, phir connected machines, internet/cloud scale aur edge intelligence. IoT = physical world data plus network/services/action.",
            "english": "IoT evolved from embedded sensing, telemetry, RFID, machine-to-machine communication, wireless networks and Internet-scale services. Cheaper sensors, microcontrollers, networking and cloud platforms enabled connected devices at scale.\n\nModern deployments add edge computing, analytics and lifecycle security. IoT is broader than simply remote-controlled gadgets.",
            "hinglish": "Pehle isolated sensors/telemetry, phir connected machines, internet/cloud scale aur edge intelligence. IoT = physical world data plus network/services/action. Security old devices ki lifecycle mein important.",
            "examples": [
              {
                "question": "Why did low-cost sensors and connectivity accelerate IoT?",
                "solution": "They made deployment of many distributed data-producing devices economically practical.",
                "solutionHi": "Har location par affordable sensing/connectivity possible.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Characteristics of IoT",
            "summary": "IoT systems combine identification, sensing/actuation, connectivity, heterogeneity, context-awareness and scalable data handling.",
            "summaryHi": "IoT devices physical data collect, communicate aur action support. Different vendors/resources, changing network, battery limitations.",
            "english": "IoT systems combine identification, sensing/actuation, connectivity, heterogeneity, context-awareness and scalable data handling. Devices may have constrained power, memory and bandwidth and operate in changing environments. Interoperability, reliability, security and privacy are important characteristics and design goals.",
            "hinglish": "IoT devices physical data collect, communicate aur action support. Different vendors/resources, changing network, battery limitations. Scale thousands devices, secure identity, privacy, reliability plan karo.",
            "examples": [
              {
                "question": "Why is heterogeneity challenging?",
                "solution": "Different hardware, protocols and data formats complicate integration and management.",
                "solutionHi": "Devices alag standards use karte, compatibility issue.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "IoT architecture",
            "summary": "A common three-layer view has perception (sensors/actuators), network (communication/gateways) and application (services/user interaction).",
            "summaryHi": "Perception physical world sense, network data transfer, application value deliver. Platform storage/processing bhi layer ho sakti.",
            "english": "A common three-layer view has perception (sensors/actuators), network (communication/gateways) and application (services/user interaction). More detailed architectures add processing/platform and business layers.\n\nData flows upward from physical observations; authorized commands may flow downward. Security, identity and device management span layers.",
            "hinglish": "Perception physical world sense, network data transfer, application value deliver. Platform storage/processing bhi layer ho sakti.\n\nTemperature reading upward, authorized control downward. Security cross-layer.",
            "examples": [
              {
                "question": "Trace a smart-room temperature observation.",
                "solution": "Sensor measures; gateway/network sends data; platform stores/analyzes; dashboard displays it.",
                "solutionHi": "Sensor → gateway → processing → dashboard.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Perception / sensors",
              "Network / gateway",
              "Processing and storage",
              "Application / dashboard"
            ]
          },
          {
            "title": "IoT enabling technologies",
            "summary": "Enabling technologies include sensors, embedded processors, RFID/identification, wireless and wired communication, gateways, cloud/edge platforms, databases and analytics.",
            "summaryHi": "Sensor data, microcontroller process, connectivity transport, cloud/edge analytics. MQTT broker-based messaging, CoAP constrained REST-style resources.",
            "english": "Enabling technologies include sensors, embedded processors, RFID/identification, wireless and wired communication, gateways, cloud/edge platforms, databases and analytics. Protocols such as MQTT and CoAP serve different messaging/resource models. Choose technology based on power, range, bandwidth, latency and security, not novelty alone.",
            "hinglish": "Sensor data, microcontroller process, connectivity transport, cloud/edge analytics. MQTT broker-based messaging, CoAP constrained REST-style resources. Requirement decide tech, hype nahi.",
            "examples": [
              {
                "question": "Why might low-power connectivity be needed?",
                "solution": "Battery-powered devices must minimize communication energy and maintenance.",
                "solutionHi": "Battery life extend karne ke liye communication energy reduce.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "IoT networking components",
            "summary": "Endpoints sense or actuate; access points connect wireless devices; switches forward local frames; routers forward packets between networks; gateways may translate protocols or aggregate data; brokers mediate publish/subscribe messages.",
            "summaryHi": "Sensor node endpoint, switch local traffic, router different networks, gateway translation/aggregation, broker messages distribute. Router/gateway same box ho sakta but roles different.",
            "english": "Endpoints sense or actuate; access points connect wireless devices; switches forward local frames; routers forward packets between networks; gateways may translate protocols or aggregate data; brokers mediate publish/subscribe messages. Network roles can be combined in one device. Authentication and segmentation reduce unauthorized access.",
            "hinglish": "Sensor node endpoint, switch local traffic, router different networks, gateway translation/aggregation, broker messages distribute. Router/gateway same box ho sakta but roles different.",
            "examples": [
              {
                "question": "What is a gateway's distinctive role in many IoT deployments?",
                "solution": "Bridging different device networks/protocols and possibly preprocessing data.",
                "solutionHi": "Different protocols/network ko bridge, data aggregate.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Sensors and their types",
            "summary": "A sensor converts a physical quantity (measurand) into a usable signal.",
            "summaryHi": "Sensor real-world quantity ko signal mein convert. Temperature, light, humidity, motion types.",
            "english": "A sensor converts a physical quantity (measurand) into a usable signal. Examples: temperature, pressure, light, humidity, proximity, motion and chemical sensors.\n\nOutputs may be analog or digital; transduction uses electrical, optical or other mechanisms. Active/passive terminology depends on whether excitation or self-generation is meant, so state convention.",
            "hinglish": "Sensor real-world quantity ko signal mein convert. Temperature, light, humidity, motion types.\n\nAnalog continuous value, digital encoded output. Active/passive definitions context par vary, exam mein convention mention.",
            "examples": [
              {
                "question": "Which sensor category measures illumination?",
                "solution": "Light/optical sensor.",
                "solutionHi": "Light intensity detect optical sensor.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Sensor characteristics and selection",
            "summary": "Range is measurable interval; sensitivity output change/input change; resolution smallest distinguishable change; accuracy closeness to reference; precision repeatability; response time tracks dynamics; drift changes output over time.",
            "summaryHi": "Sensor choose karte waqt range, accuracy, precision, sensitivity, resolution, response, drift. Accurate target ke near, precise repeats close.",
            "english": "Range is measurable interval; sensitivity output change/input change; resolution smallest distinguishable change; accuracy closeness to reference; precision repeatability; response time tracks dynamics; drift changes output over time. Selection also considers calibration, environment, power, interface and cost. High resolution does not guarantee accuracy.\n\nSensitivity is output change per input change. Accuracy means closeness to reference; precision means repeatability. Resolution is the smallest distinguishable change. Drift is change over time. Choose range, calibration, environment, energy and connectivity based on requirements.",
            "hinglish": "Sensor choose karte waqt range, accuracy, precision, sensitivity, resolution, response, drift. Accurate target ke near, precise repeats close.\n\nHigh digits display means necessarily accurate nahi. Environment aur calibration check.\n\nSensitivity = output change/input change. Accuracy true/reference ke close; precision repeated readings close. Resolution smallest detectable change. Drift time ke saath shift. Range, calibration, environment aur energy ko requirements ke hisaab se choose karo.",
            "examples": [
              {
                "question": "A sensor repeats 30.0 consistently when reference is 28.0. Accurate or precise?",
                "solution": "Precise but inaccurate relative to reference; likely systematic bias.",
                "solutionHi": "Repeatability good, true reference se 2 off.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "0.2 V change for 10°C: sensitivity?",
                "solution": "S=0.2/10=0.02 V/°C.",
                "solutionHi": "0.2 ko 10 se divide karo: 0.02 V/°C.",
                "source": "Original worked example — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Sensing considerations",
            "summary": "Measurement quality depends on placement, sampling rate, calibration, noise, drift, environmental effects and missing data.",
            "summaryHi": "Sensor lagane ki position aur sampling important. Slow sampling fast changes miss/alias kar sakti.",
            "english": "Measurement quality depends on placement, sampling rate, calibration, noise, drift, environmental effects and missing data. Sampling below twice the highest frequency can cause aliasing for band-limited signals; filtering and appropriate sampling help.\n\nDocument units, timestamps and uncertainty. Protect sensitive sensed data.",
            "hinglish": "Sensor lagane ki position aur sampling important. Slow sampling fast changes miss/alias kar sakti.\n\nNoise random fluctuations, drift gradual shift. Units/time/calibration record karo, privacy bhi.",
            "examples": [
              {
                "question": "Why timestamp sensor readings?",
                "solution": "To order observations, correlate streams and analyze changes or stale data.",
                "solutionHi": "Time context ke bina sequence/latency confuse.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Actuators and their types",
            "summary": "An actuator converts a control signal and supplied energy into physical action, such as mechanical motion, fluid flow or light.",
            "summaryHi": "Sensor reads, actuator acts. Motor rotation, solenoid linear motion, valve flow control.",
            "english": "An actuator converts a control signal and supplied energy into physical action, such as mechanical motion, fluid flow or light. Types include electric motor, solenoid, pneumatic/hydraulic actuator and piezoelectric devices.\n\nSensors measure; actuators change state. Feedback compares measured state with target to improve control; safety limits remain necessary.",
            "hinglish": "Sensor reads, actuator acts. Motor rotation, solenoid linear motion, valve flow control.\n\nClosed loop mein sensor feedback se target compare. Physical equipment commands authorization/safety limits ke saath.",
            "examples": [
              {
                "question": "In a conceptual thermostat, what are sensor and actuator?",
                "solution": "Temperature sensor measures; heating/cooling control changes thermal state.",
                "solutionHi": "Sensor reading, actuator environment change.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "mnemonic": "Sensor senses; actuator acts.",
            "image": "assets/sensor-actuator.svg",
            "imageAlt": "Sensor-controller-actuator feedback loop"
          }
        ]
      },
      {
        "id": "u2",
        "title": "IoT Processing and Device Design",
        "chapters": [
          {
            "title": "IoT data formats",
            "summary": "IoT messages may use JSON (readable key/value), XML (tagged structure), CBOR (compact binary representation), CSV (tabular records) or protocol-specific binary encodings.",
            "summaryHi": "JSON human-readable keys, XML tags, CBOR compact binary, CSV rows. Data format payload structure, MQTT/HTTP transport/application messaging protocols.",
            "english": "IoT messages may use JSON (readable key/value), XML (tagged structure), CBOR (compact binary representation), CSV (tabular records) or protocol-specific binary encodings. A schema should define fields, types, units, timestamps and version.\n\nFormat differs from transport protocol. Compact formats reduce payload but can require tooling.",
            "hinglish": "JSON human-readable keys, XML tags, CBOR compact binary, CSV rows. Data format payload structure, MQTT/HTTP transport/application messaging protocols. Units/schema/version missing ho to interpretation errors.",
            "examples": [
              {
                "question": "Suggest fields for temperature observation.",
                "solution": "deviceId, timestamp, temperature, unit, quality/status; define schema types.",
                "solutionHi": "ID, time, value, unit, quality field.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Data collection and processing",
            "summary": "A pipeline acquires samples, validates ranges/schema, timestamps, filters/aggregates, stores and analyzes data, then presents results or triggers authorized decisions.",
            "summaryHi": "Collect → validate → clean/aggregate → store → analyze → display/action. Missing/duplicate/out-of-order readings handle.",
            "english": "A pipeline acquires samples, validates ranges/schema, timestamps, filters/aggregates, stores and analyzes data, then presents results or triggers authorized decisions. Handle duplicates, missing data, out-of-order arrivals and calibration. Raw versus processed retention depends on purpose and privacy.",
            "hinglish": "Collect → validate → clean/aggregate → store → analyze → display/action. Missing/duplicate/out-of-order readings handle.\n\nRaw data unnecessarily retain mat karo. Quality checks before conclusions.",
            "examples": [
              {
                "question": "Why use deduplication?",
                "solution": "Repeated delivery can otherwise inflate counts or duplicate actions.",
                "solutionHi": "Same event twice count/action avoid.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Acquire samples",
              "Validate and timestamp",
              "Filter / aggregate",
              "Store and analyze",
              "Display or authorized decision"
            ]
          },
          {
            "title": "Importance of IoT processing",
            "summary": "Processing converts raw high-volume measurements into useful information.",
            "summaryHi": "Raw numbers ka ocean useful nahi jab context missing. Filter noise, aggregate summary, detect unusual change.",
            "english": "Processing converts raw high-volume measurements into useful information. Filtering reduces noise, aggregation reduces bandwidth, anomaly detection highlights deviations, analytics supports decisions.\n\nProcessing near source may reduce latency and protect privacy, while central processing combines many devices. Quality and uncertainty limit decisions.",
            "hinglish": "Raw numbers ka ocean useful nahi jab context missing. Filter noise, aggregate summary, detect unusual change.\n\nEdge fast response, cloud combined analysis. Bad sensor input se bad decision.",
            "examples": [
              {
                "question": "Why aggregate every minute rather than send every sample?",
                "solution": "It can reduce bandwidth/storage when fine detail is unnecessary, at cost of losing detail.",
                "solutionHi": "Summary data smaller, but high-frequency detail lost.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Processing topologies",
            "summary": "Processing may be centralized at cloud/server, distributed among nodes, hierarchical through edge/gateway/cloud, or peer-to-peer.",
            "summaryHi": "Central all data server, distributed multiple nodes, hierarchy edge→fog→cloud, P2P peers. Latency, reliability, bandwidth, management tradeoff.",
            "english": "Processing may be centralized at cloud/server, distributed among nodes, hierarchical through edge/gateway/cloud, or peer-to-peer. Centralization simplifies global coordination but depends on connectivity; distributed processing can reduce latency and improve resilience but complicates consistency and updates. Topology depends on data flow and workload.",
            "hinglish": "Central all data server, distributed multiple nodes, hierarchy edge→fog→cloud, P2P peers. Latency, reliability, bandwidth, management tradeoff. Physical network topology se related but processing placement distinct.",
            "examples": [
              {
                "question": "Which topology suits local immediate decisions plus global reporting?",
                "solution": "Hierarchical: local/edge decision, upstream aggregation/reporting.",
                "solutionHi": "Near source fast, central historical view.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Edge, fog and cloud processing",
            "summary": "Edge processing occurs at or near devices, enabling low latency and local operation.",
            "summaryHi": "Edge device ke paas, fog intermediate gateway/local server, cloud remote scalable data centre. Fast local alerts edge, multiple rooms aggregation fog, long-term analytics cloud.",
            "english": "Edge processing occurs at or near devices, enabling low latency and local operation. Fog commonly refers to intermediate distributed computing between edge and cloud, such as gateways/local clusters.\n\nCloud offers centralized elastic resources and cross-device analytics. Boundaries vary by terminology; compare placement, latency, connectivity and capacity.\n\nEdge processes near source for low latency; fog aggregates at intermediate nodes; cloud handles elastic remote analytics. Example: local camera counts objects, gateway aggregates counts, cloud analyzes long-term trends.",
            "hinglish": "Edge device ke paas, fog intermediate gateway/local server, cloud remote scalable data centre. Fast local alerts edge, multiple rooms aggregation fog, long-term analytics cloud. Labels architecture-specific ho sakte hain.\n\nEdge source ke paas low latency; fog middle gateway par aggregation; cloud remote large analytics. Example camera count local, gateway combine, cloud long-term trends.",
            "examples": [
              {
                "question": "Where should a time-sensitive offline-capable safety alert be evaluated conceptually?",
                "solution": "Near the source/edge, with appropriate validated safety design; cloud can receive reports.",
                "solutionHi": "Local edge network outage mein bhi respond kar sakta.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Device / edge: local processing",
              "Fog gateway: regional aggregation",
              "Cloud: cross-device analytics"
            ],
            "table": [
              [
                "Feature",
                "Edge",
                "Fog",
                "Cloud"
              ],
              [
                "Location",
                "Device/nearby",
                "Intermediate",
                "Remote"
              ],
              [
                "Latency",
                "Typically low",
                "Intermediate",
                "Network-dependent"
              ],
              [
                "Role",
                "Local decisions",
                "Aggregation",
                "Long-term analytics"
              ]
            ],
            "meme": "Edge: “I can answer locally.” Cloud: “Send the historical data, then.”",
            "image": "assets/edge-fog-cloud.svg",
            "imageAlt": "Edge, fog and cloud architecture"
          },
          {
            "title": "IoT device design",
            "summary": "Device design starts with requirements: measurand, accuracy, environment, power, connectivity, latency, security and maintenance.",
            "summaryHi": "Pehle requirement: kya sense, kitna accurate, battery/range, environment. Blocks sensor→processor→communication plus power.",
            "english": "Device design starts with requirements: measurand, accuracy, environment, power, connectivity, latency, security and maintenance. Functional blocks include sensor/actuator interfaces, processor, memory, communication and power management; software handles sampling, protocols, diagnostics and updates. Validate against requirements and plan lifecycle support.",
            "hinglish": "Pehle requirement: kya sense, kitna accurate, battery/range, environment. Blocks sensor→processor→communication plus power.\n\nFirmware validation, secure update, failure handling. Component choose before requirement wrong approach.",
            "examples": [
              {
                "question": "Why define power budget early?",
                "solution": "It affects sensor choice, sampling, radio duty cycle and expected lifetime.",
                "solutionHi": "Power constraints architecture choices drive.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Hardware and software selection",
            "summary": "Hardware selection considers processor capacity, memory, interfaces, power, radio, environmental rating and cost.",
            "summaryHi": "Small constrained node microcontroller/RTOS, heavier gateway Linux possible. Hardware resources and software requirements match.",
            "english": "Hardware selection considers processor capacity, memory, interfaces, power, radio, environmental rating and cost. Software selection considers bare-metal/RTOS/Linux tradeoffs, drivers, protocol support, security updates and maintainability.\n\nMatch computational demand and real-time needs. Total lifecycle cost exceeds purchase price.",
            "hinglish": "Small constrained node microcontroller/RTOS, heavier gateway Linux possible. Hardware resources and software requirements match.\n\nDrivers, update support, security, cost. High specs alone best nahi.",
            "examples": [
              {
                "question": "Why might a small sensor use an RTOS rather than desktop OS?",
                "solution": "Lower resource overhead and predictable task scheduling can fit constrained requirements.",
                "solutionHi": "Limited memory/power, timing needs suit RTOS.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Device selection considerations",
            "summary": "Compare accuracy, range, sampling, latency, energy, connectivity coverage, interoperability, environmental durability, certification where applicable, secure update support and cost.",
            "summaryHi": "Device choose checklist: requirement meet? power/range/accuracy, weather, protocols, update, total cost. Cheapest device if unsupported insecure updates long term expensive.",
            "english": "Compare accuracy, range, sampling, latency, energy, connectivity coverage, interoperability, environmental durability, certification where applicable, secure update support and cost. Consider installation/maintenance and end-of-life. A weighted requirement matrix helps compare alternatives, but safety/privacy constraints may be mandatory rather than tradeable.",
            "hinglish": "Device choose checklist: requirement meet? power/range/accuracy, weather, protocols, update, total cost. Cheapest device if unsupported insecure updates long term expensive. Mandatory constraints pehle filter.",
            "examples": [
              {
                "question": "Why is lifecycle support important?",
                "solution": "Unsupported firmware may remain vulnerable or incompatible for years.",
                "solutionHi": "Updates/security and maintenance long-term matter.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Processing offloading",
            "summary": "Offloading transfers computation from a constrained device to gateway/cloud or another processor.",
            "summaryHi": "Heavy calculation remote bhejo to device compute save. But upload/download time, radio energy, network delay add.",
            "english": "Offloading transfers computation from a constrained device to gateway/cloud or another processor. End-to-end latency includes transfer, queue, execution and return; energy includes communication overhead.\n\nIt is useful when remote resources outweigh network costs but may fail under poor connectivity or privacy constraints. Keep essential local behavior when needed.",
            "hinglish": "Heavy calculation remote bhejo to device compute save. But upload/download time, radio energy, network delay add.\n\nTiny task local better ho sakta. Privacy and offline fallback consider.",
            "examples": [
              {
                "question": "Local compute 80 ms; remote compute 10 ms but transfer/queue 100 ms. Which is faster?",
                "solution": "Local 80 ms versus remote 110 ms, ignoring other overhead.",
                "solutionHi": "Remote compute fast but total 110 >80.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Cloud Computing and Sensor-Cloud",
        "chapters": [
          {
            "title": "Introduction to cloud computing",
            "summary": "Cloud computing provides on-demand network access to shared configurable computing resources that can be provisioned and released with limited management effort.",
            "summaryHi": "Cloud internet ke through configurable compute/storage/services on demand. Pool shared, scale up/down, usage measure.",
            "english": "Cloud computing provides on-demand network access to shared configurable computing resources that can be provisioned and released with limited management effort. Common characteristics are on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. It differs from merely hosting a single fixed server.",
            "hinglish": "Cloud internet ke through configurable compute/storage/services on demand. Pool shared, scale up/down, usage measure.\n\nSingle remote PC always cloud characteristics fulfill nahi karta. User needs resources without owning all infrastructure.",
            "examples": [
              {
                "question": "Why is elasticity valuable?",
                "solution": "Resources can adjust to changing demand rather than remaining fixed at peak size.",
                "solutionHi": "Traffic spikes par scale, low demand par reduce.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Cloud computing architecture",
            "summary": "Cloud architecture separates front-end clients/interfaces from back-end services, compute, storage, networking and management/control plane.",
            "summaryHi": "Frontend user/app, backend compute-storage-network. Orchestration resources allocate, identity permissions, monitoring health.",
            "english": "Cloud architecture separates front-end clients/interfaces from back-end services, compute, storage, networking and management/control plane. Virtualization or containers may isolate workloads; orchestration provisions resources; monitoring and identity enforce operations/security. Data plane handles workload traffic, control plane manages configuration.",
            "hinglish": "Frontend user/app, backend compute-storage-network. Orchestration resources allocate, identity permissions, monitoring health.\n\nControl plane manages, data plane actual requests process. Security shared responsibilities.",
            "examples": [
              {
                "question": "What does orchestration do?",
                "solution": "Coordinates provisioning, placement, scaling and lifecycle of resources/workloads.",
                "solutionHi": "Resources automatically manage/coordinate.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Cloud deployment models",
            "summary": "Deployment model describes who uses/controls infrastructure: public, private, community or hybrid.",
            "summaryHi": "Deployment = cloud kis organization/community ke liye. Service = kitna managed abstraction.",
            "english": "Deployment model describes who uses/controls infrastructure: public, private, community or hybrid. Service model instead describes abstraction level (IaaS/PaaS/SaaS).\n\nChoice depends on governance, control, cost, data location, integration and elasticity. Public/private distinction is not simply Internet access versus no Internet.",
            "hinglish": "Deployment = cloud kis organization/community ke liye. Service = kitna managed abstraction.\n\nPublic shared provider, private exclusive, community shared group, hybrid integrated distinct environments. Exam mein categories separate.",
            "examples": [
              {
                "question": "Is SaaS a deployment model?",
                "solution": "No; it is a service model.",
                "solutionHi": "SaaS service level, public/private deployment.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Public, private, hybrid and community cloud",
            "summary": "Public cloud is offered for open use by provider customers; private cloud serves exclusive organization use; community cloud serves organizations with shared concerns; hybrid combines distinct cloud infrastructures linked for portability/integration.",
            "summaryHi": "Public provider multi-customer, private one org exclusive, community common requirements group, hybrid connected distinct clouds. Private necessarily own building nahi.",
            "english": "Public cloud is offered for open use by provider customers; private cloud serves exclusive organization use; community cloud serves organizations with shared concerns; hybrid combines distinct cloud infrastructures linked for portability/integration. Private may be on/off premises; hybrid is not just using two unrelated services.",
            "hinglish": "Public provider multi-customer, private one org exclusive, community common requirements group, hybrid connected distinct clouds. Private necessarily own building nahi. Hybrid integration important.",
            "examples": [
              {
                "question": "A hospital group shares cloud dedicated to common governance needs. Which model?",
                "solution": "Community cloud, assuming exclusive shared community usage.",
                "solutionHi": "Similar organizations shared concerns, community.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Cloud service models",
            "summary": "Service models define responsibility boundaries.",
            "summaryHi": "IaaS infrastructure rent, OS/app tum manage. PaaS platform managed, code deploy.",
            "english": "Service models define responsibility boundaries. IaaS offers compute/network/storage primitives, customer manages OS/apps; PaaS provides managed application platform, customer focuses app/data; SaaS provides ready-to-use application with provider managing underlying stack. Customers still manage appropriate access, data handling and configuration.",
            "hinglish": "IaaS infrastructure rent, OS/app tum manage. PaaS platform managed, code deploy.\n\nSaaS ready software use. Responsibility disappear nahi hoti; account/data/security settings user side still.",
            "examples": [
              {
                "question": "Which model most directly offers a managed application runtime?",
                "solution": "PaaS.",
                "solutionHi": "Platform as a Service runtime manage karta.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "IaaS, PaaS and SaaS",
            "summary": "IaaS example is rented virtual compute; PaaS example is managed application hosting/runtime; SaaS example is hosted email or document application.",
            "summaryHi": "IaaS blank virtual machine jaisa, PaaS code-ready platform, SaaS finished application. Flexibility vs management burden tradeoff.",
            "english": "IaaS example is rented virtual compute; PaaS example is managed application hosting/runtime; SaaS example is hosted email or document application. Control generally decreases and provider management increases from IaaS to SaaS.\n\nActual product responsibilities vary by contract. Choose by control, skill, operations burden and portability.",
            "hinglish": "IaaS blank virtual machine jaisa, PaaS code-ready platform, SaaS finished application. Flexibility vs management burden tradeoff. PaaS mein OS patch mostly provider, app vulnerabilities customer concern.",
            "examples": [
              {
                "question": "A developer wants deploy code without managing OS patches. Likely model?",
                "solution": "PaaS, if required runtime and controls supported.",
                "solutionHi": "Platform managed, developer app focus.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Service",
                "User typically manages",
                "Provider typically manages"
              ],
              [
                "IaaS",
                "OS, apps, data",
                "Physical infrastructure and virtualization"
              ],
              [
                "PaaS",
                "Apps, data",
                "Runtime, OS, infrastructure"
              ],
              [
                "SaaS",
                "Usage, access and data governance",
                "Application and underlying stack"
              ]
            ]
          },
          {
            "title": "Virtualization",
            "summary": "Virtualization abstracts physical resources into logical environments.",
            "summaryHi": "Ek physical machine par multiple isolated logical machines. Hypervisor resource manager.",
            "english": "Virtualization abstracts physical resources into logical environments. A hypervisor allocates CPU, memory and devices to virtual machines, enabling isolation and consolidation; type 1 runs directly on host hardware, type 2 on host OS conceptually.\n\nOS-level containers share host kernel and differ from full VMs. Benefits include flexibility and utilization; overhead and isolation risks remain.",
            "hinglish": "Ek physical machine par multiple isolated logical machines. Hypervisor resource manager.\n\nType1 bare-metal, type2 hosted. Container full guest OS nahi, kernel share. Utilization improve, but resource contention/security consider.",
            "examples": [
              {
                "question": "Why does virtualization improve utilization?",
                "solution": "Multiple workloads can share hardware while maintaining logical separation, reducing idle capacity.",
                "solutionHi": "Idle resources different workloads use kar sakte.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Virtual machines",
            "summary": "A VM is a software-defined computer with virtual CPU, memory, disk/network devices and typically a guest operating system.",
            "summaryHi": "VM virtual computer, apna guest OS, virtual RAM/disk/CPU. Host hypervisor actual hardware share karata.",
            "english": "A VM is a software-defined computer with virtual CPU, memory, disk/network devices and typically a guest operating system. Hypervisor maps virtual resources onto physical host.\n\nSnapshots record VM state/storage depending on implementation; not a substitute for independent backups. VM isolation supports testing and multi-tenant systems.",
            "hinglish": "VM virtual computer, apna guest OS, virtual RAM/disk/CPU. Host hypervisor actual hardware share karata.\n\nSnapshot rollback useful, independent backup still needed. VM and container differences.",
            "examples": [
              {
                "question": "Can two VMs run different guest operating systems on same host?",
                "solution": "Yes, if hypervisor/hardware support them and resources suffice.",
                "solutionHi": "Virtual hardware separate guest OS allow karta.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Cloud implementation",
            "summary": "Implementation begins with requirements and workload/data classification, selects deployment/service models and architecture, plans identity/network/storage, monitoring, backups and disaster recovery, then migrates/tests and operates.",
            "summaryHi": "Cloud deploy sirf upload nahi. Requirements → model → architecture → identity/network/data → test → operate.",
            "english": "Implementation begins with requirements and workload/data classification, selects deployment/service models and architecture, plans identity/network/storage, monitoring, backups and disaster recovery, then migrates/tests and operates. Evaluate cost, performance, availability, privacy and vendor dependencies. Use staged validation and documented rollback.",
            "hinglish": "Cloud deploy sirf upload nahi. Requirements → model → architecture → identity/network/data → test → operate.\n\nBackup/restore, monitoring, cost budgets, access control. Rollback plan important.",
            "examples": [
              {
                "question": "Why test restore rather than only create backups?",
                "solution": "Backup existence does not prove recoverability or target recovery time.",
                "solutionHi": "Actual restore test se backup usable confirm.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Requirements and data classification",
              "Architecture and controls",
              "Staged migration and testing",
              "Operate, monitor and improve"
            ]
          },
          {
            "title": "Service Level Agreements (SLA)",
            "summary": "An SLA is an agreement defining service commitments, measurement methods, exclusions, responsibilities and remedies.",
            "summaryHi": "SLA provider-customer commitment. SLI actual measured metric, SLO target, SLA agreement/remedy.",
            "english": "An SLA is an agreement defining service commitments, measurement methods, exclusions, responsibilities and remedies. Metrics may include availability, latency or support response.\n\nSLI is measured indicator; SLO target; SLA contractual commitment. Availability percent depends on time window and allowed exclusions. 99.9% over 30 days corresponds arithmetically to 43.2 minutes downtime if all downtime counted.\n\nAvailability = (total time−downtime)/total time ×100. For 30 days total 43,200 minutes. At 99.9% availability, equivalent downtime is 43.2 minutes, subject to SLA exclusions and measurement windows.",
            "hinglish": "SLA provider-customer commitment. SLI actual measured metric, SLO target, SLA agreement/remedy.\n\n99.9% ka remaining 0.1% time downtime budget. Exclusions/window check karo.\n\n30 days = 43,200 min. 99.9% availability par 0.1% downtime = 43.2 min. Actual SLA contract ki exclusions/measurement period check karna chahiye.",
            "examples": [
              {
                "question": "Calculate allowable downtime for 99.9% in 30 days, no exclusions.",
                "solution": "30×24×60×0.001=43.2 min.",
                "solutionHi": "43200 min ka 0.1%=43.2 min.",
                "source": "Original exam-style practice — not a verified PYQ"
              },
              {
                "question": "A 24-hour service is unavailable for 6 minutes, with no exclusions. Calculate availability.",
                "solution": "Total 1440 minutes; availability=(1440−6)/1440×100≈99.583%.",
                "solutionHi": "1440 total, 1434 up; ratio ×100 =99.583%.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "A=\\frac{T-D}{T}\\times100\\%",
            "simulation": "sla"
          },
          {
            "title": "Sensor-cloud architecture",
            "summary": "Sensor-cloud integrates distributed physical sensors with cloud-managed data and services.",
            "summaryHi": "Physical sensors se data gateway/cloud ingestion, storage/analytics, virtual sensor API, multiple apps. Cloud physical devices replace nahi karta, logical access abstraction deta.",
            "english": "Sensor-cloud integrates distributed physical sensors with cloud-managed data and services. Layers often include physical nodes, gateway/network, ingestion, storage, processing, virtualized sensor abstraction/service registry and applications.\n\nMultiple consumers may access authorized streams through APIs. Quality metadata, access control, latency and device lifecycle management are central.",
            "hinglish": "Physical sensors se data gateway/cloud ingestion, storage/analytics, virtual sensor API, multiple apps. Cloud physical devices replace nahi karta, logical access abstraction deta. Access permissions aur freshness important.",
            "examples": [
              {
                "question": "Why virtualize sensors as cloud services?",
                "solution": "Applications can discover/use authorized data through consistent interfaces without tightly coupling to hardware.",
                "solutionHi": "Hardware-specific complexity API hide, reuse easier.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Physical sensors",
              "Gateway and ingestion",
              "Cloud storage / analytics",
              "Virtual sensor API",
              "Authorized application"
            ]
          },
          {
            "title": "Sensors-as-a-Service",
            "summary": "Sensors-as-a-Service offers access to sensor observations or sensing capabilities through service interfaces, rather than requiring every consumer to own/deploy all sensors.",
            "summaryHi": "Sensor data as service: app API se readings consume, har app ko own sensor install nahi. Stream/subscription/history possible.",
            "english": "Sensors-as-a-Service offers access to sensor observations or sensing capabilities through service interfaces, rather than requiring every consumer to own/deploy all sensors. Models may expose real-time streams, historical queries or subscriptions, with access policies, quality guarantees and metering. Ownership, consent and data provenance must be clear.",
            "hinglish": "Sensor data as service: app API se readings consume, har app ko own sensor install nahi. Stream/subscription/history possible. Data owner permission, accuracy, freshness, usage terms clear.",
            "examples": [
              {
                "question": "How differs from renting a VM?",
                "solution": "Sensor service supplies observations/capabilities; VM supplies generic computing infrastructure.",
                "solutionHi": "Physical-world data vs compute resources.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "IoT Applications and Analytics",
        "chapters": [
          {
            "title": "Smart agriculture",
            "summary": "Smart agriculture uses sensors, connectivity and analytics to support decisions about soil moisture, weather, crop conditions and resource use.",
            "summaryHi": "Field data moisture/weather/crop observe, analysis se farmer decision support. Technology local farming knowledge replace nahi.",
            "english": "Smart agriculture uses sensors, connectivity and analytics to support decisions about soil moisture, weather, crop conditions and resource use. Architecture combines field sensors, gateway/edge processing, data platform and farmer-facing decision support. Benefits include better timing and resource efficiency; limitations include connectivity, calibration, cost and local agronomic conditions.",
            "hinglish": "Field data moisture/weather/crop observe, analysis se farmer decision support. Technology local farming knowledge replace nahi. Rural network, power, sensor calibration, cost challenges.",
            "examples": [
              {
                "question": "What measurements might inform irrigation planning?",
                "solution": "Soil moisture, weather/rain forecast, crop type/stage and local field conditions.",
                "solutionHi": "Moisture plus weather/crop context, single sensor enough nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Agricultural IoT systems",
            "summary": "An agricultural system may integrate soil/environment sensors, low-power network, gateway, analytics and dashboard or controlled actuators.",
            "summaryHi": "Field nodes → gateway → platform → farmer dashboard. Zones different, timestamps/location important.",
            "english": "An agricultural system may integrate soil/environment sensors, low-power network, gateway, analytics and dashboard or controlled actuators. Data should include location, time, unit and quality; field zones vary. Design for offline operation, maintenance, ruggedness and safe manual override where actuation exists.",
            "hinglish": "Field nodes → gateway → platform → farmer dashboard. Zones different, timestamps/location important.\n\nOffline buffering aur manual override. Sensor failure par automatic action blindly nahi.",
            "examples": [
              {
                "question": "Why measure multiple field zones?",
                "solution": "Soil and moisture vary spatially; one reading may not represent entire field.",
                "solutionHi": "Different zones alag conditions, better sampling.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Smart irrigation",
            "summary": "Smart irrigation uses moisture/weather observations and crop requirements to guide water application.",
            "summaryHi": "Moisture sense, target compare, water decision, feedback. Hysteresis means on/off thresholds separate so chatter avoid.",
            "english": "Smart irrigation uses moisture/weather observations and crop requirements to guide water application. A conceptual feedback loop compares measured state with target range, makes a decision and observes response.\n\nHysteresis prevents rapid toggling; safeguards handle bad data and manual control. Actual agronomic thresholds depend on crop and soil.",
            "hinglish": "Moisture sense, target compare, water decision, feedback. Hysteresis means on/off thresholds separate so chatter avoid.\n\nWeather aur crop need consider. Real system qualified design and manual safety.",
            "examples": [
              {
                "question": "Why use hysteresis in threshold-based control?",
                "solution": "It reduces frequent state switching near a noisy boundary.",
                "solutionHi": "Threshold near readings fluctuate, separate bands reduce toggling.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Sense field conditions",
              "Compare with crop-specific requirements",
              "Decision support / authorized action",
              "Measure feedback"
            ]
          },
          {
            "title": "Agricultural case studies",
            "summary": "An illustrative case: a farm logs zone moisture and rainfall; dashboard shows trends and flags unusually dry zones for inspection.",
            "summaryHi": "Example hypothetical farm: zone moisture + rainfall dashboard, dry alert, farmer field verify. Before/after water use, yield, cost compare.",
            "english": "An illustrative case: a farm logs zone moisture and rainfall; dashboard shows trends and flags unusually dry zones for inspection. Farmer verifies sensor condition and crop needs before deciding. Evaluate baseline versus intervention using water use, crop outcomes, reliability and costs, not unverified success percentages.",
            "hinglish": "Example hypothetical farm: zone moisture + rainfall dashboard, dry alert, farmer field verify. Before/after water use, yield, cost compare. Fake percentage claim nahi.",
            "examples": [
              {
                "question": "What metrics evaluate this example?",
                "solution": "Water consumption, crop performance, alert accuracy, maintenance cost and system availability.",
                "solutionHi": "Water/yield plus reliability/cost, balanced evaluation.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Vehicular IoT",
            "summary": "Vehicular IoT connects vehicles, roadside systems and services for telemetry, diagnostics, navigation support and fleet management.",
            "summaryHi": "Vehicle sensors data collect, connectivity se fleet/cloud insights. V2V vehicle-to-vehicle, V2I infrastructure.",
            "english": "Vehicular IoT connects vehicles, roadside systems and services for telemetry, diagnostics, navigation support and fleet management. Communication may include vehicle-to-vehicle, infrastructure or cloud, collectively V2X in suitable contexts. Safety-critical functions require validated low-latency architectures; ordinary cloud telemetry is not a substitute for vehicle safety control.",
            "hinglish": "Vehicle sensors data collect, connectivity se fleet/cloud insights. V2V vehicle-to-vehicle, V2I infrastructure.\n\nSafety critical control strict reliability/latency; network loss handled. Privacy location data important.",
            "examples": [
              {
                "question": "Why is latency important for safety-related messages?",
                "solution": "Late information may no longer reflect relevant traffic conditions.",
                "solutionHi": "Delay se event stale ho sakta, safety design needs bounded latency.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Connected vehicles",
            "summary": "Connected vehicles exchange authorized data with external networks, other vehicles or infrastructure.",
            "summaryHi": "Connected car data communicate karta; autonomous means driving automation, same nahi. Traffic info, diagnostic alerts, authorized updates.",
            "english": "Connected vehicles exchange authorized data with external networks, other vehicles or infrastructure. Applications include traffic information, diagnostics and software services.\n\nDistinguish connectivity from autonomous driving: a connected car need not be self-driving. Secure identity, update integrity, data minimization and fail-safe separation matter.",
            "hinglish": "Connected car data communicate karta; autonomous means driving automation, same nahi. Traffic info, diagnostic alerts, authorized updates. Connectivity safety systems ko compromise na kare.",
            "examples": [
              {
                "question": "Can a connected vehicle be manually driven?",
                "solution": "Yes; connectivity does not imply driving automation.",
                "solutionHi": "Connected aur autonomous independent concepts.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Vehicle monitoring",
            "summary": "Vehicle monitoring collects indicators such as location (with consent), operating status, diagnostic codes or energy/fuel trends for maintenance and fleet planning.",
            "summaryHi": "Fleet monitoring readings/time trends, diagnostic flags. Alert means inspection required, definitive fault nahi.",
            "english": "Vehicle monitoring collects indicators such as location (with consent), operating status, diagnostic codes or energy/fuel trends for maintenance and fleet planning. Pipeline validates and timestamps telemetry, detects anomalies and shows trends. Avoid inferring faults solely from one noisy reading; privacy and authorized access are essential.",
            "hinglish": "Fleet monitoring readings/time trends, diagnostic flags. Alert means inspection required, definitive fault nahi.\n\nLocation sensitive, consent/access control. Data quality first.",
            "examples": [
              {
                "question": "Why combine diagnostic codes and historical trends?",
                "solution": "Multiple evidence sources help distinguish transient anomalies from persistent issues.",
                "solutionHi": "Single noisy reading false alert ho sakti.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Healthcare IoT",
            "summary": "Healthcare IoT links authorized medical or wellness devices to systems for observation, communication and workflow support.",
            "summaryHi": "Health IoT readings transmit karke care workflow support. Device→secure network→platform→authorized viewer.",
            "english": "Healthcare IoT links authorized medical or wellness devices to systems for observation, communication and workflow support. Architecture includes device, secure network, platform and appropriate clinician/user interface.\n\nAccuracy, clinical validation, consent, privacy, reliability and interoperability matter. Consumer readings are not substitutes for professional diagnosis.",
            "hinglish": "Health IoT readings transmit karke care workflow support. Device→secure network→platform→authorized viewer.\n\nValidation, privacy, alert responsibility critical. Single reading se diagnosis nahi.",
            "examples": [
              {
                "question": "What makes healthcare IoT different from ordinary home sensors?",
                "solution": "Higher stakes for data accuracy, privacy, reliability and clinical interpretation.",
                "solutionHi": "Health decisions impact high, stricter validation/permissions.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Remote patient monitoring",
            "summary": "Remote patient monitoring collects relevant patient measurements outside conventional in-person visits and communicates them to an authorized care team according to a clinical plan.",
            "summaryHi": "Patient readings remote device se care team tak, clinical plan decide karta kya review. Data freshness, missing readings, alert responsibility.",
            "english": "Remote patient monitoring collects relevant patient measurements outside conventional in-person visits and communicates them to an authorized care team according to a clinical plan. Workflows include device validation, identity, secure transmission, review and escalation protocols. Missing/stale data and false alerts require handling; emergencies need appropriate immediate care.",
            "hinglish": "Patient readings remote device se care team tak, clinical plan decide karta kya review. Data freshness, missing readings, alert responsibility. Device monitoring emergency response replacement nahi.",
            "examples": [
              {
                "question": "Why distinguish missing reading from normal reading?",
                "solution": "Missing data provides no evidence of normal status; it may indicate device or connectivity failure.",
                "solutionHi": "No data means unknown, normal assume mat karo.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Validated measurement device",
              "Secure transmission",
              "Quality and freshness checks",
              "Authorized care-team review"
            ]
          },
          {
            "title": "Wearable devices",
            "summary": "Wearables are body-worn devices sensing movement, physiological signals or environmental context.",
            "summaryHi": "Wearable wrist/body par sensors. Movement/physiological signals estimate; motion artifact noisy result cause.",
            "english": "Wearables are body-worn devices sensing movement, physiological signals or environmental context. Examples include activity trackers and validated medical wearable monitors.\n\nSensor contact, motion artifacts, calibration, battery and algorithm assumptions affect quality. Users should understand data permissions and limitations.",
            "hinglish": "Wearable wrist/body par sensors. Movement/physiological signals estimate; motion artifact noisy result cause.\n\nBattery, comfort, accuracy, privacy. Consumer estimate clinical measurement equivalent necessarily nahi.",
            "examples": [
              {
                "question": "Why can motion affect optical pulse sensing?",
                "solution": "Movement changes sensor contact and optical signal, creating artifacts.",
                "solutionHi": "Motion signal distort, algorithm may estimate inaccurately.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Healthcare case studies",
            "summary": "Illustrative scenario: a clinician-approved remote monitoring program receives device readings, checks timestamps and quality, flags predefined review criteria and enables care team follow-up.",
            "summaryHi": "Hypothetical program mein readings authorized care team ko; validation, alert review, follow-up. Metrics accuracy/missing data/false alert/privacy.",
            "english": "Illustrative scenario: a clinician-approved remote monitoring program receives device readings, checks timestamps and quality, flags predefined review criteria and enables care team follow-up. Evaluate measurement agreement, missing-data rate, alert burden, response workflow and patient privacy. Do not invent clinical outcomes or provide self-treatment instructions.",
            "hinglish": "Hypothetical program mein readings authorized care team ko; validation, alert review, follow-up. Metrics accuracy/missing data/false alert/privacy. No fake clinical results; medical decisions care team.",
            "examples": [
              {
                "question": "Why measure false-alert burden?",
                "solution": "Too many nonactionable alerts can overwhelm reviewers and reduce response quality.",
                "solutionHi": "Alert fatigue workflow harm kar sakta.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "IoT analytics",
            "summary": "IoT analytics converts streams into descriptive summaries (what happened), diagnostic analysis (why possibly), predictive estimates (what may happen) and prescriptive recommendations (possible actions).",
            "summaryHi": "Descriptive past summary, diagnostic possible reason, predictive future estimate, prescriptive action suggestion. Sensor quality aur model validation important.",
            "english": "IoT analytics converts streams into descriptive summaries (what happened), diagnostic analysis (why possibly), predictive estimates (what may happen) and prescriptive recommendations (possible actions). Methods include aggregation, trend analysis, anomaly detection and models. Validate on representative data; correlation is not causation, prediction is uncertain.",
            "hinglish": "Descriptive past summary, diagnostic possible reason, predictive future estimate, prescriptive action suggestion. Sensor quality aur model validation important. Correlation se cause automatically prove nahi.",
            "examples": [
              {
                "question": "Classify forecasting next week's average sensor load.",
                "solution": "Predictive analytics.",
                "solutionHi": "Future value estimate = predictive.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Data collection and analysis",
            "summary": "Collect data with documented sampling, schema, units, timestamps, consent and quality checks.",
            "summaryHi": "Data collect planned schema, time/unit, permission. Clean missing/outliers with reason, explore graph/statistics, model validate.",
            "english": "Collect data with documented sampling, schema, units, timestamps, consent and quality checks. Clean duplicates/missing values transparently, explore distributions and time trends, choose appropriate statistics/models, validate and communicate uncertainty.\n\nPreserve provenance and avoid leakage between training and testing. Analysis should answer a defined question.\n\nIllustrative temperature readings: 22,24,26,29,31,32,31,28 °C. Sum 223, count 8, mean 27.875°C. Analytics may also detect anomalies, visualize trends and model future behaviour.",
            "hinglish": "Data collect planned schema, time/unit, permission. Clean missing/outliers with reason, explore graph/statistics, model validate.\n\nTraining/test leak avoid. Insight with limitations report.\n\nExample readings 22,24,26,29,31,32,31,28 °C. Sum 223, n=8, mean 27.875°C. Ye illustrative data hai, real sensor readings nahi.",
            "examples": [
              {
                "question": "Given readings 20,22,24, find mean; what is limitation?",
                "solution": "Mean=(20+22+24)/3=22. Only three observations; trend/context and uncertainty not captured by mean alone.",
                "solutionHi": "Sum 66/3=22. Average alone variation/time context hide karta.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "formula": "\\bar x=\\frac1n\\sum_{i=1}^n x_i",
            "diagramFlow": [
              "Define question",
              "Collect and validate",
              "Explore and analyze",
              "Validate findings",
              "Communicate limitations"
            ],
            "simulation": "temperature"
          }
        ]
      }
    ]
  },
  {
    "id": "english",
    "title": "English",
    "code": "25HSMC-ENG-101H",
    "semester": 1,
    "description": "Topic-wise bilingual engineering notes • MDU H-Scheme recovered first-year syllabus. Semester allocation varies by branch.",
    "units": [
      {
        "id": "u1",
        "title": "Writing Skills and Common Errors",
        "chapters": [
          {
            "title": "Fundamentals of English grammar",
            "summary": "Grammar describes how words and phrases combine into meaningful sentences.",
            "summaryHi": "Grammar sentence ka rule system hai: words ka order, forms, agreement. Academic writing mein clear subject-verb, complete idea aur tense consistency.",
            "english": "Grammar describes how words and phrases combine into meaningful sentences. Syntax governs arrangement, morphology word forms, and agreement links grammatical features such as number.\n\nStandard academic English favors complete clauses, clear reference and consistent tense. Grammar rules interact with context and dialect; exam writing typically follows standard formal usage.",
            "hinglish": "Grammar sentence ka rule system hai: words ka order, forms, agreement. Academic writing mein clear subject-verb, complete idea aur tense consistency. Spoken casual style aur formal exam style different ho sakte.",
            "examples": [
              {
                "question": "Correct: She go to college every day.",
                "solution": "She goes to college every day. Singular third-person present verb takes -s.",
                "solutionHi": "She singular third person, go→goes.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Sentence construction",
            "summary": "A complete independent clause normally contains a subject and finite verb and expresses a complete thought.",
            "summaryHi": "Sentence mein who/what subject, action/state verb, rest details. Simple one main clause, compound two main, complex main+dependent.",
            "english": "A complete independent clause normally contains a subject and finite verb and expresses a complete thought. Objects receive action; complements complete meaning; modifiers add detail.\n\nSimple sentences have one independent clause, compound coordinate independent clauses, complex include subordinate clause. Avoid fragments and comma splices.",
            "hinglish": "Sentence mein who/what subject, action/state verb, rest details. Simple one main clause, compound two main, complex main+dependent. Fragment incomplete; comma alone two full clauses join nahi.",
            "examples": [
              {
                "question": "Correct: Because the class was cancelled.",
                "solution": "Because the class was cancelled, we studied at home. Add an independent clause.",
                "solutionHi": "Because clause dependent, main clause add.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Parts of speech",
            "summary": "Traditional categories include noun, pronoun, verb, adjective, adverb, preposition, conjunction and interjection; modern grammar may distinguish determiners.",
            "summaryHi": "Noun name, pronoun replace/refer, verb action/state, adjective noun modify, adverb verb/adjective/clause modify, preposition relation, conjunction join, interjection reaction. Same word role context se.",
            "english": "Traditional categories include noun, pronoun, verb, adjective, adverb, preposition, conjunction and interjection; modern grammar may distinguish determiners. Categories depend on grammatical function/context.\n\nOne word can serve different roles, e.g. light as noun, adjective or verb. Identify by sentence behavior rather than memorizing word list.",
            "hinglish": "Noun name, pronoun replace/refer, verb action/state, adjective noun modify, adverb verb/adjective/clause modify, preposition relation, conjunction join, interjection reaction. Same word role context se.",
            "examples": [
              {
                "question": "In 'We record the results', identify record.",
                "solution": "Verb: it expresses the action performed by subject we.",
                "solutionHi": "Record yahan action, verb.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Nouns, pronouns and verbs",
            "summary": "Nouns denote entities/concepts and can be count/noncount, common/proper.",
            "summaryHi": "Noun person/place/thing/idea; pronoun reference avoid repetition; verb action/state. Subject pronoun I, object me.",
            "english": "Nouns denote entities/concepts and can be count/noncount, common/proper. Pronouns refer to entities or antecedents (I, they, it, who); choose case and clear reference.\n\nVerbs express actions/states and may be finite/nonfinite, main/auxiliary. Subjects and finite verbs agree in relevant forms.",
            "hinglish": "Noun person/place/thing/idea; pronoun reference avoid repetition; verb action/state. Subject pronoun I, object me.\n\nFinite verb tense/agreement carry. Countable vs uncountable article/plural affect.",
            "examples": [
              {
                "question": "Correct: Me and Riya are studying.",
                "solution": "Riya and I are studying. Subject position uses I in standard formal English.",
                "solutionHi": "Subject mein I, not me; other person's name first conventional.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Adjectives and adverbs",
            "summary": "Adjectives describe nouns/pronouns (a careful engineer, the result is clear).",
            "summaryHi": "Adjective noun quality, adverb action ka manner/degree/time. 'She is careful' adjective after linking verb; 'works carefully' adverb. More better wrong double comparative.",
            "english": "Adjectives describe nouns/pronouns (a careful engineer, the result is clear). Adverbs modify verbs, adjectives, other adverbs or clauses (works carefully, very clear).\n\nLinking verbs commonly take adjective complements describing subject. Comparison forms include comparative/superlative; avoid double comparison.",
            "hinglish": "Adjective noun quality, adverb action ka manner/degree/time. 'She is careful' adjective after linking verb; 'works carefully' adverb. More better wrong double comparative.",
            "examples": [
              {
                "question": "Correct: He solved the problem quick.",
                "solution": "He solved the problem quickly (standard formal usage).",
                "solutionHi": "Solved verb modify, quickly adverb.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Prepositions",
            "summary": "Prepositions express relationships such as time, place, direction, cause or association.",
            "summaryHi": "At exact time/point, on day/surface, in month/inside generally. Collocations memorize through examples: depend on, interested in.",
            "english": "Prepositions express relationships such as time, place, direction, cause or association. Common patterns: at a point/time, on a day/surface, in a larger area/period; idiomatic collocations include interested in, depend on and responsible for. Preposition choice is context-sensitive; literal translation can mislead.",
            "hinglish": "At exact time/point, on day/surface, in month/inside generally. Collocations memorize through examples: depend on, interested in. Hindi ka ek postposition English mein multiple choices.",
            "examples": [
              {
                "question": "Fill: The lecture starts __ 10 a.m. __ Monday.",
                "solution": "at 10 a.m. on Monday.",
                "solutionHi": "Exact time at, day on.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Subject-verb agreement",
            "summary": "A finite verb agrees with subject in person/number where English marks it: he works, they work; singular is/has, plural are/have.",
            "summaryHi": "Verb actual subject se match, nearest noun hamesha subject nahi. 'List of topics is' because list singular. Each/everyone singular.",
            "english": "A finite verb agrees with subject in person/number where English marks it: he works, they work; singular is/has, plural are/have. Ignore intervening phrases.\n\nSubjects joined by and usually plural; with or/nor, standard classroom conventions often agree with nearer subject, though rewrite awkward cases. Indefinite pronouns such as each/everyone usually singular.\n\nThird-person singular simple present generally takes -s/-es: he works. Each/every normally takes singular agreement. A number of students are; the number of students is. Information is uncountable. With as well as, agree with the main subject.",
            "hinglish": "Verb actual subject se match, nearest noun hamesha subject nahi. 'List of topics is' because list singular. Each/everyone singular.\n\nAnd usually plural. Complex or/nor sentence rewrite for clarity.\n\nHe works, they work. Each/every ke saath generally singular. A number of students are, the number of students is. Information uncountable hai. As well as main subject ki agreement change nahi karta.",
            "examples": [
              {
                "question": "Correct: The list of experiments are ready.",
                "solution": "The list of experiments is ready. Head noun list is singular.",
                "solutionHi": "Experiments plural distractor; subject list singular so is.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "mnemonic": "Find the head subject, not just the closest noun.",
            "meme": "“The list of topics are…” The head noun list: “I am singular!”"
          },
          {
            "title": "Noun-pronoun agreement",
            "summary": "Pronouns should clearly refer to antecedents and match appropriate person/number.",
            "summaryHi": "Pronoun kis noun ko refer karta clear hona chahiye. Person/number consistent.",
            "english": "Pronouns should clearly refer to antecedents and match appropriate person/number. Singular they is standard for unknown/unspecified gender or a person's pronouns.\n\nAvoid ambiguous references and unnecessary shifts from one/you/they. Collective nouns vary by dialect and intended meaning.",
            "hinglish": "Pronoun kis noun ko refer karta clear hona chahiye. Person/number consistent.\n\nGender unknown ho to singular they valid. Ambiguous 'he/it' ko actual noun se clarify.",
            "examples": [
              {
                "question": "Rewrite: When Asha met Neha, she was late. (Neha was late.)",
                "solution": "When Asha met Neha, Neha was late. Or: Asha met Neha, who was late.",
                "solutionHi": "She ambiguous, Neha explicitly name.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Verb patterns",
            "summary": "English verbs select different complements: enjoy + -ing, decide + to-infinitive, suggest + -ing or that-clause, make + object + bare infinitive in active use.",
            "summaryHi": "Verb ke baad next verb ka form fixed pattern ho sakta. Enjoy studying, decide to study, suggest studying.",
            "english": "English verbs select different complements: enjoy + -ing, decide + to-infinitive, suggest + -ing or that-clause, make + object + bare infinitive in active use. Some verbs allow both forms with meaning change (stop doing vs stop to do). Learn patterns through context; not every verb accepts every complement.",
            "hinglish": "Verb ke baad next verb ka form fixed pattern ho sakta. Enjoy studying, decide to study, suggest studying. Stop studying = stop activity; stop to study = another activity stop in order to study.",
            "examples": [
              {
                "question": "Correct: I enjoy to read technical books.",
                "solution": "I enjoy reading technical books.",
                "solutionHi": "Enjoy ke baad gerund -ing.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Sentence structure",
            "summary": "Basic clause patterns include S–V (Birds fly), S–V–O (We study physics), S–V–C (The result is clear), S–V–IO–DO and S–V–O–C.",
            "summaryHi": "S subject, V verb, O object, C complement. 'We study physics' SVO. 'Result is clear' SVC. Modifier correct noun ke paas, list forms parallel.",
            "english": "Basic clause patterns include S–V (Birds fly), S–V–O (We study physics), S–V–C (The result is clear), S–V–IO–DO and S–V–O–C. Word order affects meaning. Place modifiers close to what they describe and use parallel forms in coordinated structures.",
            "hinglish": "S subject, V verb, O object, C complement. 'We study physics' SVO. 'Result is clear' SVC. Modifier correct noun ke paas, list forms parallel.",
            "examples": [
              {
                "question": "Identify pattern: The teacher gave us notes.",
                "solution": "S–V–IO–DO: teacher, gave, us (indirect), notes (direct).",
                "solutionHi": "Kisko us, kya notes.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Common grammatical errors",
            "summary": "Frequent exam errors include subject–verb mismatch, article misuse, incorrect prepositions, tense inconsistency, fragments, comma splices, double comparatives and unclear pronouns.",
            "summaryHi": "Proofreading stepwise: subject-verb, tense, article, preposition, punctuation, reference. Every mistake random vocabulary se fix nahi hota. 'An information' wrong because information noncount.",
            "english": "Frequent exam errors include subject–verb mismatch, article misuse, incorrect prepositions, tense inconsistency, fragments, comma splices, double comparatives and unclear pronouns. Proofread in passes: locate clauses, check agreement/tense, articles/prepositions, punctuation and meaning. Correct the smallest issue preserving intended meaning.",
            "hinglish": "Proofreading stepwise: subject-verb, tense, article, preposition, punctuation, reference. Every mistake random vocabulary se fix nahi hota. 'An information' wrong because information noncount.",
            "examples": [
              {
                "question": "Correct: He gave me an useful informations.",
                "solution": "He gave me useful information. Information is normally uncountable; useful starts with consonant sound /j/.",
                "solutionHi": "Information no plural here/no an; useful sound yoo.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u2",
        "title": "Vocabulary and Grammatical Cohesion",
        "chapters": [
          {
            "title": "Vocabulary development",
            "summary": "Vocabulary includes meaning, form, pronunciation, collocations, register and usage.",
            "summaryHi": "Word sirf Hindi translation nahi: usage, collocation, formal/informal, pronunciation. Sentence mein learn.",
            "english": "Vocabulary includes meaning, form, pronunciation, collocations, register and usage. Learn words in phrases and sentences, note synonyms with nuance and review through retrieval.\n\nTechnical terms require precise definitions; replacing every repeated term with a synonym may reduce clarity. Context clues help but verify uncertain meanings.",
            "hinglish": "Word sirf Hindi translation nahi: usage, collocation, formal/informal, pronunciation. Sentence mein learn.\n\nEngineering terms exact rakho. Synonyms always interchangeable nahi.",
            "examples": [
              {
                "question": "Distinguish accurate and precise in measurement.",
                "solution": "Accurate is close to reference; precise is repeatable or finely specified depending on context.",
                "solutionHi": "Accuracy true value near, precision repeatability; technical nuance.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Word formation",
            "summary": "Words form through affixation (prefix/suffix), compounding, conversion, clipping, blending and borrowing.",
            "summaryHi": "Root + prefix/suffix: unhappy, happiness. Compound keyboard, conversion email noun/verb.",
            "english": "Words form through affixation (prefix/suffix), compounding, conversion, clipping, blending and borrowing. Prefixes often alter meaning (un-, re-); suffixes may change category (-ness noun, -ly adverb).\n\nDerivational changes form new lexemes; inflection marks grammatical features without new lexeme. Not every apparent segment is productive.",
            "hinglish": "Root + prefix/suffix: unhappy, happiness. Compound keyboard, conversion email noun/verb.\n\nDerivation new word, inflection grammatical form (walked). Pattern exceptions context se.",
            "examples": [
              {
                "question": "Break down 'unavailability'.",
                "solution": "un- (negation) + available base with -ity nominal formation; meaning state of not being available.",
                "solutionHi": "un negative, available base, noun suffix -ity.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "One-word substitutions",
            "summary": "One-word substitutions replace longer phrases with a precise lexical item.",
            "summaryHi": "Long phrase ka exact one word. Two languages bilingual, name unknown anonymous, outdated no longer used obsolete.",
            "english": "One-word substitutions replace longer phrases with a precise lexical item. Choose by definition and grammatical category, not approximate sound. Examples: bilingual (using two languages), obsolete (no longer in general use), anonymous (identity/name unknown), biography (account of another person's life), autobiography (one's own life account).",
            "hinglish": "Long phrase ka exact one word. Two languages bilingual, name unknown anonymous, outdated no longer used obsolete.\n\nBiography vs autobiography writer/subject difference. Context check.",
            "examples": [
              {
                "question": "One word: a person who studies languages scientifically.",
                "solution": "Linguist.",
                "solutionHi": "Language scientific study karne wala linguist.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Idioms and phrases",
            "summary": "An idiom is a conventional expression whose meaning is not fully predictable from individual words, e.g. 'break the ice' means ease initial social tension.",
            "summaryHi": "Idioms literal translation se wrong ho sakte. Break the ice = initial awkwardness reduce, not actual ice.",
            "english": "An idiom is a conventional expression whose meaning is not fully predictable from individual words, e.g. 'break the ice' means ease initial social tension. Other fixed phrases/collocations may be transparent, e.g. make progress.\n\nRegister matters: idioms often suit informal communication more than technical reports. Learn meaning and example usage.",
            "hinglish": "Idioms literal translation se wrong ho sakte. Break the ice = initial awkwardness reduce, not actual ice.\n\nFormal engineering answer mein clear direct language preferred. Context phrase use.",
            "examples": [
              {
                "question": "Meaning of 'on the same page'?",
                "solution": "Sharing a common understanding or agreement.",
                "solutionHi": "Sabki understanding aligned.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Present, past and future tenses",
            "summary": "English combines time reference with aspect: simple, progressive, perfect and perfect progressive.",
            "summaryHi": "Simple habit/fact, continuous ongoing, perfect reference time se pehle connected result, perfect continuous duration. Past event vs earlier past, future will/going to.",
            "english": "English combines time reference with aspect: simple, progressive, perfect and perfect progressive. Present simple habits/facts, progressive ongoing; past simple completed past, past perfect earlier-than-past; future expressions include will, going to and scheduled present.\n\nPerfect connects earlier events to a reference time. Choose tense by intended timeline, not signal word alone.\n\nThe twelve commonly taught forms pair time reference and aspect. Simple: habit/completed event/future intention; continuous: in progress; perfect: prior event linked to reference time; perfect continuous: duration up to reference time. Since marks starting point; for marks duration.",
            "hinglish": "Simple habit/fact, continuous ongoing, perfect reference time se pehle connected result, perfect continuous duration. Past event vs earlier past, future will/going to. Context timeline draw karo.\n\n12 forms mein time aur aspect combine. Simple habit/event, continuous ongoing, perfect reference time se pehle ka link, perfect continuous duration. Since starting point, for duration.",
            "examples": [
              {
                "question": "Correct: By the time class started, I finished the assignment. (Earlier completion emphasized.)",
                "solution": "By the time class started, I had finished the assignment.",
                "solutionHi": "Assignment class start se pehle, past perfect had finished.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Form",
                "Pattern",
                "Example"
              ],
              [
                "Simple present",
                "S + V1/s",
                "I study."
              ],
              [
                "Present continuous",
                "am/is/are + V-ing",
                "I am studying."
              ],
              [
                "Present perfect",
                "has/have + V3",
                "I have studied."
              ],
              [
                "Present perfect continuous",
                "has/have been + V-ing",
                "I have been studying."
              ],
              [
                "Simple past",
                "V2",
                "I studied."
              ],
              [
                "Past continuous",
                "was/were + V-ing",
                "I was studying."
              ],
              [
                "Past perfect",
                "had + V3",
                "I had studied."
              ],
              [
                "Past perfect continuous",
                "had been + V-ing",
                "I had been studying."
              ],
              [
                "Simple future",
                "will + V1",
                "I will study."
              ],
              [
                "Future continuous",
                "will be + V-ing",
                "I will be studying."
              ],
              [
                "Future perfect",
                "will have + V3",
                "I will have studied."
              ],
              [
                "Future perfect continuous",
                "will have been + V-ing",
                "I will have been studying."
              ]
            ],
            "simulation": "tense",
            "image": "assets/tense-timeline.svg",
            "imageAlt": "Past, present and future timeline"
          },
          {
            "title": "Active and passive voice",
            "summary": "Active clause foregrounds actor: subject performs action.",
            "summaryHi": "Active doer subject, passive receiver subject. Object ko subject banao, tense-matched be + V3.",
            "english": "Active clause foregrounds actor: subject performs action. Passive foregrounds affected entity, typically be + past participle, with optional by-agent.\n\nPreserve tense/aspect and meaning: 'They tested the circuit' → 'The circuit was tested.' Only verbs with suitable object structures generally form ordinary passives. Passive useful in methods when agent irrelevant.\n\nPassive formation: object becomes subject; choose tense-appropriate be + past participle. Simple present: writes → is written; present continuous: is writing → is being written; present perfect: has written → has been written; past: wrote → was written; future: will write → will be written. Intransitive verbs usually do not have ordinary passive equivalents.",
            "hinglish": "Active doer subject, passive receiver subject. Object ko subject banao, tense-matched be + V3.\n\nAgent by optional. Technical report process emphasize kar sakta, but unclear responsibility avoid.\n\nObject ko subject banaao, tense ke according be + V3. Writes→is written, is writing→is being written, has written→has been written, wrote→was written, will write→will be written. Intransitive verb ka ordinary passive generally nahi.",
            "examples": [
              {
                "question": "Change: The students are writing the report.",
                "solution": "The report is being written by the students.",
                "solutionHi": "Present continuous passive is being + written.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "table": [
              [
                "Tense",
                "Active",
                "Passive"
              ],
              [
                "Simple present",
                "They test it.",
                "It is tested."
              ],
              [
                "Simple past",
                "They tested it.",
                "It was tested."
              ],
              [
                "Present continuous",
                "They are testing it.",
                "It is being tested."
              ],
              [
                "Present perfect",
                "They have tested it.",
                "It has been tested."
              ]
            ]
          },
          {
            "title": "Direct and indirect speech",
            "summary": "Direct speech quotes actual words; indirect reported speech conveys content in a reporting clause.",
            "summaryHi": "Direct quotation exact words; indirect meaning report. He said 'I am ready' → he said he was ready.",
            "english": "Direct speech quotes actual words; indirect reported speech conveys content in a reporting clause. Pronouns, time/place expressions and tense may shift relative to reporting context; backshift common after past reporting verb but not mandatory for still-true statements. Reported questions use statement word order; requests may use to-infinitive.",
            "hinglish": "Direct quotation exact words; indirect meaning report. He said 'I am ready' → he said he was ready.\n\nPronoun/context changes. Question indirect mein do/does order usually remove, statement order.",
            "examples": [
              {
                "question": "Report: She asked, 'Where are you going?'",
                "solution": "She asked where I was going (assuming reporter was addressee).",
                "solutionHi": "Where + subject I + was going; question order nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Grammatical cohesion",
            "summary": "Cohesion links text through reference (pronouns), substitution, ellipsis, conjunctions and lexical repetition/relations.",
            "summaryHi": "Paragraph ke sentences connected feel hon: pronoun clear, repeated key terms, logical connectors. Cohesion language links, coherence idea sense.",
            "english": "Cohesion links text through reference (pronouns), substitution, ellipsis, conjunctions and lexical repetition/relations. Coherence is logical meaning across ideas, not just connectors.\n\nUse clear antecedents and transitions expressing actual relation (however contrast, therefore result, furthermore addition). Avoid excessive connectors.",
            "hinglish": "Paragraph ke sentences connected feel hon: pronoun clear, repeated key terms, logical connectors. Cohesion language links, coherence idea sense. Therefore tabhi causal/result relation ho.",
            "examples": [
              {
                "question": "Join: The sensor was inexpensive. It was inaccurate.",
                "solution": "The sensor was inexpensive; however, it was inaccurate.",
                "solutionHi": "Contrast hai, however appropriate.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Sentence correction",
            "summary": "Correction identifies grammar, punctuation, spelling or usage errors while retaining meaning.",
            "summaryHi": "Sentence fix karne mein meaning preserve. Pehle error identify, rule apply.",
            "english": "Correction identifies grammar, punctuation, spelling or usage errors while retaining meaning. Locate subject/verb, test tense and agreement, inspect modifiers and parallelism, then punctuation.\n\nSome sentences have multiple acceptable revisions depending on intended meaning; state assumptions when ambiguous. Avoid rewriting into unrelated ideas.",
            "hinglish": "Sentence fix karne mein meaning preserve. Pehle error identify, rule apply.\n\nMultiple correct phrasings ho sakti. Word choice unnecessary change mat karo.",
            "examples": [
              {
                "question": "Correct: Each of the devices have a unique identifier.",
                "solution": "Each of the devices has a unique identifier.",
                "solutionHi": "Each singular head, has.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Appropriate word usage",
            "summary": "Appropriate usage selects words matching meaning, register, collocation and audience.",
            "summaryHi": "Right word right context. Affect influence, effect result usually.",
            "english": "Appropriate usage selects words matching meaning, register, collocation and audience. Common distinctions: affect usually verb/influence; effect usually noun/result; fewer countable items, less mass quantity in standard contexts; advice noun, advise verb; its possessive, it's contraction. Technical writing prioritizes precision and directness.",
            "hinglish": "Right word right context. Affect influence, effect result usually.\n\nAdvice noun, advise verb. Fewer errors, less water. Formal report slang avoid, technical term consistent.",
            "examples": [
              {
                "question": "Choose: The update may affect/effect performance.",
                "solution": "affect, meaning influence (verb).",
                "solutionHi": "May influence performance, affect verb.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Oral Communication and Phonetics",
        "chapters": [
          {
            "title": "Introduction to communication",
            "summary": "Communication is the exchange and interpretation of meaning through messages.",
            "summaryHi": "Sender idea encode, channel se message, receiver decode, feedback confirm. Noise physical ya misunderstanding.",
            "english": "Communication is the exchange and interpretation of meaning through messages. A basic model includes sender, encoding, message/channel, receiver, decoding, feedback and noise/context.\n\nEffective communication is two-way when feedback confirms understanding. Meaning depends on shared language, context and audience.",
            "hinglish": "Sender idea encode, channel se message, receiver decode, feedback confirm. Noise physical ya misunderstanding. Message send hona communication success guarantee nahi.",
            "examples": [
              {
                "question": "Why is feedback important?",
                "solution": "It helps sender verify interpretation and correct misunderstandings.",
                "solutionHi": "Receiver samjha ya nahi, feedback se check.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Sender encodes",
              "Message via channel",
              "Receiver decodes",
              "Feedback to sender"
            ],
            "image": "assets/communication.svg",
            "imageAlt": "Communication and feedback model"
          },
          {
            "title": "Verbal and non-verbal communication",
            "summary": "Verbal communication uses words in speech or writing; non-verbal communication uses gesture, posture, facial expression, eye contact, spacing and vocal qualities such as tone (paralanguage).",
            "summaryHi": "Verbal words, non-verbal body signals/tone. Words aur tone mismatch misunderstanding.",
            "english": "Verbal communication uses words in speech or writing; non-verbal communication uses gesture, posture, facial expression, eye contact, spacing and vocal qualities such as tone (paralanguage). Non-verbal meanings vary culturally and contextually; avoid assuming one gesture proves intent. Congruence supports clarity.",
            "hinglish": "Verbal words, non-verbal body signals/tone. Words aur tone mismatch misunderstanding. Culture/context vary, eye contact alone honesty proof nahi.",
            "examples": [
              {
                "question": "Give example of verbal and nonverbal cues in presentation.",
                "solution": "Words explain results; gesture points to chart and tone emphasizes key finding.",
                "solutionHi": "Speech content verbal, pointing/tone nonverbal.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Oral communication",
            "summary": "Oral communication uses spoken messages in conversation, interviews, presentations and meetings.",
            "summaryHi": "Speaking mein clear opening, main points, conclusion. Pace manageable, pauses, listen/respond.",
            "english": "Oral communication uses spoken messages in conversation, interviews, presentations and meetings. Effective speaking involves structure, clear language, appropriate pace, audience adaptation and active listening.\n\nFeedback permits clarification. Prepare key points rather than memorizing every word; support technical claims with examples.",
            "hinglish": "Speaking mein clear opening, main points, conclusion. Pace manageable, pauses, listen/respond.\n\nPresentation mein example and diagram help. Accent perfection necessary nahi; clarity goal.",
            "examples": [
              {
                "question": "How structure a one-minute technical explanation?",
                "solution": "State concept, explain mechanism, give example and summarize key implication.",
                "solutionHi": "Definition → working → example → takeaway.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Communication barriers",
            "summary": "Barriers include physical noise, language/semantic ambiguity, technical jargon, psychological stress, cultural assumptions, inaccessible formats and organizational filtering.",
            "summaryHi": "Noise sirf sound nahi; jargon, unclear words, poor channel, stress, accessibility. Audience level ke hisaab se explain, feedback ask, assumptions verify.",
            "english": "Barriers include physical noise, language/semantic ambiguity, technical jargon, psychological stress, cultural assumptions, inaccessible formats and organizational filtering. Reduce barriers by plain language, suitable channel, active listening, feedback, accessible presentation and checking shared meaning. Responsibility may be systemic, not solely individual.",
            "hinglish": "Noise sirf sound nahi; jargon, unclear words, poor channel, stress, accessibility. Audience level ke hisaab se explain, feedback ask, assumptions verify. System barriers bhi address.",
            "examples": [
              {
                "question": "How reduce semantic barrier in engineering class?",
                "solution": "Define unfamiliar terms and check understanding using an example.",
                "solutionHi": "Jargon define, example se verify.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Phonetics and speech sounds",
            "summary": "Phonetics studies physical speech sounds: articulatory (production), acoustic (sound properties) and auditory (perception).",
            "summaryHi": "Phonetics sound ka science: kaise produce, acoustic wave, kaise hear. IPA sound represent karta, spelling se same nahi.",
            "english": "Phonetics studies physical speech sounds: articulatory (production), acoustic (sound properties) and auditory (perception). IPA provides symbols for sounds, distinct from spelling.\n\nPhonology studies sound patterns and contrasts in languages. Speech varieties have different legitimate pronunciations.",
            "hinglish": "Phonetics sound ka science: kaise produce, acoustic wave, kaise hear. IPA sound represent karta, spelling se same nahi.\n\nPhonology sound system. Accents naturally differ.",
            "examples": [
              {
                "question": "Why can English spelling mislead pronunciation?",
                "solution": "Same letters can represent different sounds, and same sound different spellings.",
                "solutionHi": "Letters-to-sound one-to-one nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Vowels and consonants",
            "summary": "Vowels are typically produced with relatively open vocal tract and classified by tongue height/backness, lip rounding and length/quality; consonants involve constriction and are classified by place, manner and voicing.",
            "summaryHi": "Vowel airflow relatively open; tongue high/low/front/back. Consonant airflow constrict: place (lips/tongue), manner (stop/fricative), voiced/unvoiced.",
            "english": "Vowels are typically produced with relatively open vocal tract and classified by tongue height/backness, lip rounding and length/quality; consonants involve constriction and are classified by place, manner and voicing. Diphthongs involve a changing vowel quality. English vowel inventories vary by accent.",
            "hinglish": "Vowel airflow relatively open; tongue high/low/front/back. Consonant airflow constrict: place (lips/tongue), manner (stop/fricative), voiced/unvoiced. Diphthong quality glide.",
            "examples": [
              {
                "question": "Compare /p/ and /b/.",
                "solution": "Both bilabial stops; /p/ voiceless, /b/ voiced in conventional classification.",
                "solutionHi": "Dono lips stop, voicing difference.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Phonemes and syllables",
            "summary": "A phoneme is an abstract contrastive sound unit; minimal pairs show difference in meaning (pat/bat).",
            "summaryHi": "Phoneme sound difference meaning change, pat/bat /p/ vs /b/. Allophone variant same phoneme.",
            "english": "A phoneme is an abstract contrastive sound unit; minimal pairs show difference in meaning (pat/bat). Allophones are contextual variants not changing lexical contrast in that language.\n\nSyllables typically contain a nucleus (often vowel), optional onset and coda. Counting letters is not counting syllables.",
            "hinglish": "Phoneme sound difference meaning change, pat/bat /p/ vs /b/. Allophone variant same phoneme.\n\nSyllable beat around vowel nucleus; onset before, coda after. Spelling count different.",
            "examples": [
              {
                "question": "Identify syllable parts in 'cat' /kæt/.",
                "solution": "Onset /k/, nucleus /æ/, coda /t/.",
                "solutionHi": "k start, æ vowel centre, t end.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Word stress and sentence stress",
            "summary": "Word stress gives one syllable prominence through duration, pitch, intensity and vowel quality; patterns can distinguish words such as noun REcord and verb reCORD in common accents.",
            "summaryHi": "Word stress kaunsa syllable prominent. Sentence stress key information highlight. 'I wanted BLUE' color contrast; 'I wanted blue' different focus depending stress.",
            "english": "Word stress gives one syllable prominence through duration, pitch, intensity and vowel quality; patterns can distinguish words such as noun REcord and verb reCORD in common accents. Sentence stress highlights information focus, often content words, but context can shift prominence. Unstressed syllables may reduce vowels.",
            "hinglish": "Word stress kaunsa syllable prominent. Sentence stress key information highlight. 'I wanted BLUE' color contrast; 'I wanted blue' different focus depending stress. Accent variations normal.",
            "examples": [
              {
                "question": "Where is common stress in noun 'record' vs verb?",
                "solution": "Noun first syllable REcord; verb second reCORD.",
                "solutionHi": "Noun first, verb second typical.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Intonation",
            "summary": "Intonation is pitch movement over phrases, signaling discourse structure, focus, attitude or question/statement patterns.",
            "summaryHi": "Intonation voice pitch up/down pattern. Statements often fall, yes/no questions often rise, but context changes.",
            "english": "Intonation is pitch movement over phrases, signaling discourse structure, focus, attitude or question/statement patterns. Falling pitch commonly accompanies neutral statements, rising often yes/no questions, but patterns vary with context and dialect.\n\nPauses and stress interact with intonation. Do not treat one contour as universal meaning.",
            "hinglish": "Intonation voice pitch up/down pattern. Statements often fall, yes/no questions often rise, but context changes.\n\nImportant word stress + pitch helps meaning. Natural accent accepted.",
            "examples": [
              {
                "question": "What can rising intonation at end of utterance indicate?",
                "solution": "Often a question, uncertainty or continuation depending on context.",
                "solutionHi": "Rise question/continuation ho sakta, context decide.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Phonetic transcription",
            "summary": "IPA transcription represents sounds rather than letters.",
            "summaryHi": "IPA sound symbols. / / phoneme-level, [ ] actual detailed sound. ˈ stress marker. Accent specify when variants differ.",
            "english": "IPA transcription represents sounds rather than letters. Broad phonemic transcription uses slashes / /, narrow phonetic detail brackets [ ].\n\nStress marked with ˈ before stressed syllable. Choose an accent convention; e.g. common British-style broad 'cat' /kæt/, 'ship' /ʃɪp/. Pronunciation differences can change transcription legitimately.\n\nBroad British-model examples: cat /kæt/, book /bʊk/, school /skuːl/, student /ˈstjuːdənt/, computer /kəmˈpjuːtə/, teacher /ˈtiːtʃə/, science /ˈsaɪəns/, technology /tekˈnɒlədʒi/. Primary stress /ˈ/ and secondary /ˌ/ precede stressed syllables. Accent variation is normal.",
            "hinglish": "IPA sound symbols. / / phoneme-level, [ ] actual detailed sound. ˈ stress marker. Accent specify when variants differ. Letters count se symbols count necessarily same nahi.\n\nIPA spelling nahi, sound represent karta hai. Cat /kæt/, book /bʊk/, student /ˈstjuːdənt/, computer /kəmˈpjuːtə/, science /ˈsaɪəns/. /ˈ/ primary stress, /ˌ/ secondary. Accent variation normal hai.",
            "examples": [
              {
                "question": "Transcribe 'ship' broadly.",
                "solution": "/ʃɪp/ in common English accent conventions.",
                "solutionHi": "sh single /ʃ/, vowel /ɪ/, p.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Pronunciation skills",
            "summary": "Pronunciation practice targets intelligibility: sound contrasts, syllable stress, rhythm, intonation and clear articulation.",
            "summaryHi": "Clear speech goal, accent erase karna nahi. Minimal pair ship/sheep, stress and pauses.",
            "english": "Pronunciation practice targets intelligibility: sound contrasts, syllable stress, rhythm, intonation and clear articulation. Listen to reliable examples, compare minimal pairs, record one's own speech and seek constructive feedback.\n\nDifferent accents are valid; aim at being understood rather than eliminating identity. Practice short meaningful sentences.",
            "hinglish": "Clear speech goal, accent erase karna nahi. Minimal pair ship/sheep, stress and pauses.\n\nShort sentence practice, feedback. Slow enough to articulate, natural rhythm.",
            "examples": [
              {
                "question": "How practice /ɪ/ versus /iː/ contrast?",
                "solution": "Use minimal pairs such as ship/sheep and sit/seat, listen and repeat with focus on vowel quality and length.",
                "solutionHi": "Pairs compare karo, vowel quality/length notice.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Reading and Official Writing",
        "chapters": [
          {
            "title": "Reading comprehension",
            "summary": "Reading comprehension constructs meaning from text through identifying main idea, supporting details, inference, vocabulary and author's purpose.",
            "summaryHi": "Passage samajhna not just words decode. Main idea, details, inference, author purpose.",
            "english": "Reading comprehension constructs meaning from text through identifying main idea, supporting details, inference, vocabulary and author's purpose. Distinguish stated evidence from inference; answer using relevant passage information.\n\nRead question, locate evidence, paraphrase accurately and check scope. Avoid importing unsupported assumptions.",
            "hinglish": "Passage samajhna not just words decode. Main idea, details, inference, author purpose.\n\nAnswer passage evidence se, external facts assume nahi. Question asks what/why/how identify.",
            "examples": [
              {
                "question": "If a passage states 'Rain delayed testing', what is supported?",
                "solution": "Testing was delayed by rain; it does not establish cancellation or exact duration.",
                "solutionHi": "Delay stated, cancel/duration unsupported.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Reading techniques",
            "summary": "Skimming quickly identifies gist and structure; scanning locates specific information; intensive reading analyzes details and arguments; extensive reading builds fluency through larger amounts of material.",
            "summaryHi": "Skim overview, scan specific number/name, intensive deep read, extensive fluency broad reading. Exam passage mein first gist then targeted detail.",
            "english": "Skimming quickly identifies gist and structure; scanning locates specific information; intensive reading analyzes details and arguments; extensive reading builds fluency through larger amounts of material. Preview headings and purpose, select technique, then verify relevant evidence. Speed is secondary to accuracy when detail matters.",
            "hinglish": "Skim overview, scan specific number/name, intensive deep read, extensive fluency broad reading. Exam passage mein first gist then targeted detail. Important sentence carefully verify.",
            "examples": [
              {
                "question": "Which method finds a date in a long document?",
                "solution": "Scanning, followed by checking surrounding context.",
                "solutionHi": "Specific date locate scan.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Identifying main ideas",
            "summary": "The main idea is the central point a text or paragraph develops, sometimes in topic sentence, sometimes implicit.",
            "summaryHi": "Topic kya baare mein, main idea author kya keh raha. Details ka common message identify.",
            "english": "The main idea is the central point a text or paragraph develops, sometimes in topic sentence, sometimes implicit. Separate topic (subject) from claim about it.\n\nSummarize what most details support, avoiding too broad/narrow statements. Titles and repeated concepts provide clues but are not definitive.",
            "hinglish": "Topic kya baare mein, main idea author kya keh raha. Details ka common message identify.\n\nExample detail ko main idea mat samjho. One sentence accurate summary.",
            "examples": [
              {
                "question": "Paragraph describes sensors reducing waste through measurement and feedback. Main idea?",
                "solution": "Sensor-based feedback can support more efficient resource use.",
                "solutionHi": "All details efficiency via sensing support karte.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Supporting details",
            "summary": "Supporting details explain, illustrate, justify or qualify the main idea through examples, facts, reasons, definitions or data.",
            "summaryHi": "Main idea backbone, supporting details proof/examples. Har detail equally important nahi.",
            "english": "Supporting details explain, illustrate, justify or qualify the main idea through examples, facts, reasons, definitions or data. Relevant evidence must connect to claim; distinguish major supports from minor elaboration. In answer writing, cite or paraphrase passage details when asked for justification.",
            "hinglish": "Main idea backbone, supporting details proof/examples. Har detail equally important nahi. Question why ho to relevant reason select, unsupported fact add nahi.",
            "examples": [
              {
                "question": "Main claim: backups improve recovery. Name supporting detail.",
                "solution": "A tested backup can restore files after storage failure, subject to recovery process.",
                "solutionHi": "Recovery mechanism main claim support.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Vocabulary in context",
            "summary": "Context clues include definitions, examples, contrast, cause/effect and surrounding usage.",
            "summaryHi": "Unknown word ke around clues dekho. Synonym/definition/example/contrast.",
            "english": "Context clues include definitions, examples, contrast, cause/effect and surrounding usage. Infer a plausible meaning consistent with sentence grammar and tone; verify with dictionary when needed.\n\nPolysemous words have multiple senses (port in computing vs harbor). Do not choose a familiar meaning if context contradicts it.",
            "hinglish": "Unknown word ke around clues dekho. Synonym/definition/example/contrast.\n\nPort networking vs harbor, context meaning decide. Guess then sentence mein substitute to test.",
            "examples": [
              {
                "question": "'The device is compact, fitting in a small enclosure.' Compact means?",
                "solution": "Small and space-efficient.",
                "solutionHi": "Fitting small enclosure clue, compact = small size.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "The Secret of Work – Swami Vivekananda",
            "summary": "Study guide (original summary, not the assigned text): Vivekananda's Karma Yoga discussion of work emphasizes action, character shaped by repeated actions, freedom from attachment to results, and selfless service.",
            "summaryHi": "Work ka purpose sirf reward nahi; repeated actions character shape, duty/service aur result attachment se freedom themes. Nonattachment = careless work nahi.",
            "english": "Study guide (original summary, not the assigned text): Vivekananda's Karma Yoga discussion of work emphasizes action, character shaped by repeated actions, freedom from attachment to results, and selfless service. Distinguish nonattachment from laziness or indifference to quality: responsibility remains while egoistic fixation is questioned. For textual interpretation, use the actual assigned edition and identify supporting passages; no passage was supplied here.\n\nExam-ready summary: Vivekananda presents selfless action and non-attachment as means of character and spiritual development. Repeated actions shape character; knowledge and service can support lasting well-being. Sincere work does not require excessive attachment to personal rewards. This is a paraphrase, not a reproduction of the text.",
            "hinglish": "Work ka purpose sirf reward nahi; repeated actions character shape, duty/service aur result attachment se freedom themes. Nonattachment = careless work nahi. Exam mein theme explain karo with assigned text evidence; exact lines edition se verify.\n\nVivekananda ke according repeated actions character banate hain. Sincere work aur selfless service important hai. Non-attachment ka matlab responsibility ignore karna nahi, personal reward se excessive attachment avoid karna. Ye original text ka explanatory paraphrase hai.",
            "examples": [
              {
                "question": "Explain nonattachment to results as a theme.",
                "solution": "Act conscientiously and responsibly without making personal reward or ego the sole motive; distinguish from neglecting consequences.",
                "solutionHi": "Effort sincere, reward obsession nahi; quality/responsibility maintain.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Patriotism Beyond Politics and Religion – Dr. A.P.J. Abdul Kalam",
            "summary": "Study guide (thematic orientation based on supplied title; assigned text not available): explore inclusive patriotism as commitment to national well-being beyond party or religious divisions, civic responsibility, scientific/educational progress, unity with diversity and constructive service.",
            "summaryHi": "Title se study direction: patriotism = country aur people ke well-being mein constructive contribution, party/religion divisions se wider unity. Exact essay available nahi, isliye Kalam ki specific lines/arguments claim mat karo.",
            "english": "Study guide (thematic orientation based on supplied title; assigned text not available): explore inclusive patriotism as commitment to national well-being beyond party or religious divisions, civic responsibility, scientific/educational progress, unity with diversity and constructive service. Do not attribute particular arguments, quotations or anecdotes to Kalam without the assigned passage. In textual answers, ground claims in the edition provided by the university.\n\nExam-ready summary: Kalam emphasizes national unity and constructive development beyond narrow political and religious divisions. Citizens can cooperate despite differences; education, scientific thinking, innovation and ethical work help contribute to progress. This is a thematic paraphrase, not a reproduction of the essay.",
            "hinglish": "Title se study direction: patriotism = country aur people ke well-being mein constructive contribution, party/religion divisions se wider unity. Exact essay available nahi, isliye Kalam ki specific lines/arguments claim mat karo. Assigned text read karke examples confirm.\n\nKalam ka central theme unity aur development hai. Political/religious differences ke bawajood cooperation, education, scientific thinking, innovation aur responsible work national progress mein contribute karte hain. Ye thematic summary hai, original essay nahi.",
            "examples": [
              {
                "question": "Practice: How can a student demonstrate inclusive civic responsibility?",
                "solution": "Through honest work, respect for diverse communities, shared public resources and constructive problem solving. This is a thematic practice answer, not a quotation or verified textual interpretation.",
                "solutionHi": "Fairness, honesty, diversity respect, useful contribution; exact essay claim nahi.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Official letter writing",
            "summary": "An official letter uses formal purpose-focused structure: sender details if required, date, recipient designation/address, subject, salutation, concise body (purpose, relevant details, requested action), courteous closing and name/designation.",
            "summaryHi": "Formal letter: sender/date, receiver, subject, salutation, body why+details+request, closing/name. Short clear respectful.",
            "english": "An official letter uses formal purpose-focused structure: sender details if required, date, recipient designation/address, subject, salutation, concise body (purpose, relevant details, requested action), courteous closing and name/designation. Follow institution's format where specified. Avoid unnecessary emotional language; preserve facts and contact details appropriately.",
            "hinglish": "Formal letter: sender/date, receiver, subject, salutation, body why+details+request, closing/name. Short clear respectful.\n\nExam format institution ke rules follow. Personal sensitive details unnecessarily add nahi.",
            "examples": [
              {
                "question": "Outline a request for library access extension.",
                "solution": "Subject: Request for extended library access. Body: state student context, reason, requested date/arrangement, thanks; sign name/designation.",
                "solutionHi": "Subject clear, reason short, exact request, polite close.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Recipient + subject",
              "Salutation and purpose",
              "Relevant details",
              "Requested action",
              "Courteous closing"
            ]
          },
          {
            "title": "Formal correspondence",
            "summary": "Formal correspondence includes professional letters, emails, notices and replies.",
            "summaryHi": "Formal email mein subject specific, greeting, purpose first, details, action request, closing. Attachment mentioned ho to attach verify.",
            "english": "Formal correspondence includes professional letters, emails, notices and replies. Use clear subject, appropriate address/salutation, concise purpose, factual context, next action and signature; choose format/channel suited to audience.\n\nProofread names, dates, attachments and tone. Maintain confidentiality and avoid informal slang in official messages.",
            "hinglish": "Formal email mein subject specific, greeting, purpose first, details, action request, closing. Attachment mentioned ho to attach verify. Official tone respectful but overcomplicated nahi.",
            "examples": [
              {
                "question": "Improve subject 'Help please' for a lab rescheduling request.",
                "solution": "Request to Reschedule Programming Lab – [Date].",
                "solutionHi": "Specific action + session/date, recipient immediately understands.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          },
          {
            "title": "Academic writing",
            "summary": "Academic writing communicates a defensible claim or explanation through clear structure, evidence and reasoning.",
            "summaryHi": "Academic answer definition/claim, explanation, evidence/example, conclusion. Report method/results separate; evidence source cite, copied lines avoid.",
            "english": "Academic writing communicates a defensible claim or explanation through clear structure, evidence and reasoning. Paragraphs usually have topic sentence, development/evidence and connection to thesis.\n\nCite sources, distinguish paraphrase/quotation and avoid plagiarism. Technical reports often use introduction, method, results, discussion and conclusion; acknowledge limitations.",
            "hinglish": "Academic answer definition/claim, explanation, evidence/example, conclusion. Report method/results separate; evidence source cite, copied lines avoid. Formal precise language, limitations disclose.",
            "examples": [
              {
                "question": "What distinguishes results and discussion?",
                "solution": "Results report findings; discussion interprets them, connects to question and explains limitations.",
                "solutionHi": "Results what found, discussion what means.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ],
            "diagramFlow": [
              "Claim / topic sentence",
              "Evidence",
              "Reasoning",
              "Conclusion or transition"
            ]
          },
          {
            "title": "Social communication",
            "summary": "Social communication supports everyday interaction through greetings, turn-taking, active listening, clarification, appropriate politeness and context-sensitive language.",
            "summaryHi": "Everyday conversation mein listen, reply relevant, turn respect, clear request. Tone text mein unclear ho sakta, clarification useful.",
            "english": "Social communication supports everyday interaction through greetings, turn-taking, active listening, clarification, appropriate politeness and context-sensitive language. Respect boundaries, accessibility and cultural differences; avoid assuming intent from one cue. Digital messages benefit from concise context and clear requests, since tone can be ambiguous.",
            "hinglish": "Everyday conversation mein listen, reply relevant, turn respect, clear request. Tone text mein unclear ho sakta, clarification useful.\n\nDifferent culture/context, respectful boundaries. Effective communication sirf बोलना nahi, listening bhi.",
            "examples": [
              {
                "question": "How clarify an ambiguous message politely?",
                "solution": "Ask a specific neutral question: 'Do you mean we should submit today or tomorrow?'",
                "solutionHi": "Assume nahi, specific respectful clarification.",
                "source": "Original exam-style practice — not a verified PYQ"
              }
            ]
          }
        ]
      }
    ]
  }
];
