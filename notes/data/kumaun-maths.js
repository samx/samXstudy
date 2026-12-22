/* Original bilingual revision notes; source is linked in syllabus. */
window.SAMX_CONTENT.push({
  "id": "ku_math_dsc",
  "uni": "kumaun",
  "title": "Fundamental Mathematics-I",
  "code": "DSC Maths1",
  "semester": 1,
  "description": "Original bilingual revision notes and worked examples aligned to the available NEP syllabus outline.",
  "sourceSyllabus": "https://sdsuv.ac.in/Upload/Syllabus_2025/Maths/UG_PG%20Math%20Syllabus%20NEP-2020%20new%20format.pdf",
  "units": [
    {
      "id": "u1",
      "title": "Theory of Equations",
      "chapters": [
        {
          "id": "ku-math-1",
          "title": "Relationships between polynomial roots and coefficients",
          "english": "For a polynomial with leading coefficient a, the elementary symmetric sums of its roots equal alternating signed coefficient ratios. For a quadratic, the sum is −b/a and product c/a.",
          "hinglish": "Roots nikale bina sum aur product coefficients se milte hain. Sign alternate hota hai.",
          "summary": "α+β=−b/a, αβ=c/a",
          "summaryHi": "Roots nikale bina sum aur product coefficients se milte hain. Sign alternate hota hai.",
          "formula": "α+β=−b/a, αβ=c/a",
          "examples": [
            {
              "question": "Find the sum and product of roots of 2x²−7x+3=0.",
              "solution": "Sum = 7/2, product = 3/2.",
              "solutionHi": "Sum = 7/2, product = 3/2.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-2",
          "title": "Transforming polynomial equations",
          "english": "Replace x by y+k to shift roots by −k. Replace x by 1/y for reciprocal roots (provided roots are nonzero); multiply through to clear denominators.",
          "hinglish": "Naye roots chahiye? Purane x ko naye y ke relation se substitute karo.",
          "summary": "x=y+k",
          "summaryHi": "Naye roots chahiye? Purane x ko naye y ke relation se substitute karo.",
          "formula": "x=y+k",
          "examples": [
            {
              "question": "Transform x²−5x+6=0 to roots each one less.",
              "solution": "Put x=y+1: y²−3y+2=0.",
              "solutionHi": "Put x=y+1: y²−3y+2=0.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-3",
          "title": "Descartes’ sign rule",
          "english": "The number of positive real roots is the sign-change count of the nonzero coefficients or less by an even integer. Apply the rule to P(−x) for negative roots.",
          "hinglish": "Zero coefficients ignore karo. Sign change count upper bound hai, exact root count zaroori nahi.",
          "summary": "V(P), V(P(−x))",
          "summaryHi": "Zero coefficients ignore karo. Sign change count upper bound hai, exact root count zaroori nahi.",
          "formula": "V(P), V(P(−x))",
          "examples": [
            {
              "question": "Give possible positive roots of x³−3x²+2x−1.",
              "solution": "Three changes: 3 or 1 positive roots.",
              "solutionHi": "Three changes: 3 or 1 positive roots.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-4",
          "title": "Solving cubic equations",
          "english": "First remove the quadratic term with x=y−b/(3a). The depressed cubic y³+py+q=0 can be solved by Cardano; factor a known root when possible. Use compatible cube-root branches.",
          "hinglish": "Cubic mein pehle possible rational root check karo; nahi mile toh depressed cubic banake Cardano use karo.",
          "summary": "u³,v³=−q/2 ± √((q/2)²+(p/3)³), uv=−p/3",
          "summaryHi": "Cubic mein pehle possible rational root check karo; nahi mile toh depressed cubic banake Cardano use karo.",
          "formula": "u³,v³=−q/2 ± √((q/2)²+(p/3)³), uv=−p/3",
          "examples": [
            {
              "question": "Solve x³−6x²+11x−6=0.",
              "solution": "Test x=1, divide by x−1; x²−5x+6=(x−2)(x−3). Roots 1,2,3.",
              "solutionHi": "Test x=1, divide by x−1; x²−5x+6=(x−2)(x−3). Roots 1,2,3.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-5",
          "title": "Solving biquadratic equations",
          "english": "A quartic with only even powers is biquadratic: substitute y=x². For a general quartic depress it and factor using Ferrari’s method, matching coefficients of two quadratics.",
          "hinglish": "Sirf x⁴,x² aur constant ho toh y=x² rakho; y solve karke ± square roots lo.",
          "summary": "ax⁴+bx²+c=0 → ay²+by+c=0",
          "summaryHi": "Sirf x⁴,x² aur constant ho toh y=x² rakho; y solve karke ± square roots lo.",
          "formula": "ax⁴+bx²+c=0 → ay²+by+c=0",
          "examples": [
            {
              "question": "Solve x⁴−5x²+4=0.",
              "solution": "y²−5y+4=0, y=1,4; x=±1,±2.",
              "solutionHi": "y²−5y+4=0, y=1,4; x=±1,±2.",
              "source": "Original worked example"
            }
          ]
        }
      ]
    },
    {
      "id": "u2",
      "title": "Matrices",
      "chapters": [
        {
          "id": "ku-math-6",
          "title": "Matrix fundamentals and types",
          "english": "A matrix is a rectangular array. Square, diagonal, identity, zero, triangular and symmetric matrices are special cases. Matrix multiplication requires compatible dimensions.",
          "hinglish": "Matrix rows aur columns ka array hai. AB ke liye A ke columns = B ki rows.",
          "summary": "(AB)ᵢⱼ=Σₖ aᵢₖbₖⱼ",
          "summaryHi": "Matrix rows aur columns ka array hai. AB ke liye A ke columns = B ki rows.",
          "formula": "(AB)ᵢⱼ=Σₖ aᵢₖbₖⱼ",
          "examples": [
            {
              "question": "Classify [[2,0],[0,3]].",
              "solution": "Square, diagonal, symmetric, invertible.",
              "solutionHi": "Square, diagonal, symmetric, invertible.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-7",
          "title": "Transpose and trace",
          "english": "Transpose swaps rows and columns. Trace is the sum of diagonal entries of a square matrix.",
          "hinglish": "Rows columns ban jaati hain; trace sirf main diagonal ka sum hai.",
          "summary": "(AB)ᵀ=BᵀAᵀ; tr(A)=Σaᵢᵢ",
          "summaryHi": "Rows columns ban jaati hain; trace sirf main diagonal ka sum hai.",
          "formula": "(AB)ᵀ=BᵀAᵀ; tr(A)=Σaᵢᵢ",
          "examples": [
            {
              "question": "Trace of [[2,5],[7,3]]?",
              "solution": "2+3=5; transpose [[2,7],[5,3]].",
              "solutionHi": "2+3=5; transpose [[2,7],[5,3]].",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-8",
          "title": "Determinants",
          "english": "A determinant is a scalar for a square matrix; expansion by cofactors is valid along any row or column. A zero determinant means singular.",
          "hinglish": "2×2 mein ad−bc; bade matrix mein cofactor expansion ya row operations use karo.",
          "summary": "det([[a,b],[c,d]])=ad−bc",
          "summaryHi": "2×2 mein ad−bc; bade matrix mein cofactor expansion ya row operations use karo.",
          "formula": "det([[a,b],[c,d]])=ad−bc",
          "examples": [
            {
              "question": "Find det [[3,2],[1,4]].",
              "solution": "12−2=10.",
              "solutionHi": "12−2=10.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-9",
          "title": "Elementary row operations and RREF",
          "english": "Row exchange, nonzero scaling and adding a multiple of another row preserve system equivalence. RREF has leading ones with zeros elsewhere in each pivot column.",
          "hinglish": "Pivot ko 1 banao aur uske upar neeche zero. Row operation poori row par lagao.",
          "summary": "R₂ ← R₂−kR₁",
          "summaryHi": "Pivot ko 1 banao aur uske upar neeche zero. Row operation poori row par lagao.",
          "formula": "R₂ ← R₂−kR₁",
          "examples": [
            {
              "question": "RREF of [[1,2],[2,4]]?",
              "solution": "R₂−2R₁ gives [[1,2],[0,0]], already RREF.",
              "solutionHi": "R₂−2R₁ gives [[1,2],[0,0]], already RREF.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-10",
          "title": "Rank and normal form",
          "english": "Rank equals the number of pivots. Using invertible row and column operations, a matrix of rank r can be reduced to normal form diag(Iᵣ,0).",
          "hinglish": "Echelon form ki nonzero rows count karo. Normal form mein r identity pivots bachte hain.",
          "summary": "rank(A)=r",
          "summaryHi": "Echelon form ki nonzero rows count karo. Normal form mein r identity pivots bachte hain.",
          "formula": "rank(A)=r",
          "examples": [
            {
              "question": "Rank of [[1,2],[2,4]]?",
              "solution": "Rows dependent; one pivot, rank 1.",
              "solutionHi": "Rows dependent; one pivot, rank 1.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-11",
          "title": "Matrix inverse",
          "english": "A square matrix is invertible iff its determinant is nonzero. Augment with I and reduce to [I|A⁻¹].",
          "hinglish": "Det zero nahi? Inverse exists; A ke saath identity laga kar row operations karo.",
          "summary": "A⁻¹=adj(A)/det(A)",
          "summaryHi": "Det zero nahi? Inverse exists; A ke saath identity laga kar row operations karo.",
          "formula": "A⁻¹=adj(A)/det(A)",
          "examples": [
            {
              "question": "Inverse of [[2,1],[1,1]]?",
              "solution": "det=1; inverse [[1,−1],[−1,2]].",
              "solutionHi": "det=1; inverse [[1,−1],[−1,2]].",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-12",
          "title": "Systems of linear equations",
          "english": "For Ax=b compare rank of A and [A|b]. Different ranks imply no solution; equal ranks r give unique solution if r=n, infinitely many if r<n.",
          "hinglish": "Augmented matrix ka rank compare karo. Equal rank aur variables ke equal ho toh unique.",
          "summary": "rank(A)=rank([A|b])",
          "summaryHi": "Augmented matrix ka rank compare karo. Equal rank aur variables ke equal ho toh unique.",
          "formula": "rank(A)=rank([A|b])",
          "examples": [
            {
              "question": "Solve x+y=3, x−y=1.",
              "solution": "Add equations: 2x=4, x=2; y=1.",
              "solutionHi": "Add equations: 2x=4, x=2; y=1.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-13",
          "title": "Characteristic polynomial, eigenvalues and eigenvectors",
          "english": "An eigenvector v is nonzero with Av=λv. Eigenvalues solve det(A−λI)=0; solve the homogeneous system for each λ.",
          "hinglish": "Eigenvector ka direction multiplication se same line par rehta hai, eigenvalue scaling hai.",
          "summary": "det(A−λI)=0",
          "summaryHi": "Eigenvector ka direction multiplication se same line par rehta hai, eigenvalue scaling hai.",
          "formula": "det(A−λI)=0",
          "examples": [
            {
              "question": "Find eigenvalues of diag(3,5).",
              "solution": "(3−λ)(5−λ)=0; λ=3,5; eigenvectors e₁,e₂.",
              "solutionHi": "(3−λ)(5−λ)=0; λ=3,5; eigenvectors e₁,e₂.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-14",
          "title": "Cayley–Hamilton theorem",
          "english": "Every square matrix satisfies its own characteristic polynomial. This can simplify matrix powers or express the inverse when invertible.",
          "hinglish": "Characteristic equation mein scalar λ ke jagah A aur constant ke saath I rakho.",
          "summary": "p(A)=0",
          "summaryHi": "Characteristic equation mein scalar λ ke jagah A aur constant ke saath I rakho.",
          "formula": "p(A)=0",
          "examples": [
            {
              "question": "For A=diag(2,3), verify p(A)=0.",
              "solution": "p(λ)=λ²−5λ+6; A²−5A+6I=diag(4−10+6,9−15+6)=0.",
              "solutionHi": "p(λ)=λ²−5λ+6; A²−5A+6I=diag(4−10+6,9−15+6)=0.",
              "source": "Original worked example"
            }
          ]
        }
      ]
    },
    {
      "id": "u3",
      "title": "Trigonometry",
      "chapters": [
        {
          "id": "ku-math-15",
          "title": "Complex numbers and their properties",
          "english": "A complex number is a+ib, i²=−1. Conjugation replaces i by −i; modulus is √(a²+b²), argument gives direction.",
          "hinglish": "Real aur imaginary part alag. Modulus distance, argument angle hai.",
          "summary": "z z̄=|z|²",
          "summaryHi": "Real aur imaginary part alag. Modulus distance, argument angle hai.",
          "formula": "z z̄=|z|²",
          "examples": [
            {
              "question": "Compute (2+i)(2−i).",
              "solution": "4−i²=5.",
              "solutionHi": "4−i²=5.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-16",
          "title": "De Moivre’s theorem",
          "english": "For integer n, raising a unit complex number to n multiplies its argument by n. To find nth roots use all n arguments differing by 2π/n.",
          "hinglish": "Power mein angle multiply, modulus power; roots mein sab angles include karo.",
          "summary": "(cosθ+i sinθ)ⁿ=cos(nθ)+i sin(nθ)",
          "summaryHi": "Power mein angle multiply, modulus power; roots mein sab angles include karo.",
          "formula": "(cosθ+i sinθ)ⁿ=cos(nθ)+i sin(nθ)",
          "examples": [
            {
              "question": "Compute (cos π/4+i sin π/4)⁴.",
              "solution": "cos π+i sin π=−1.",
              "solutionHi": "cos π+i sin π=−1.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-17",
          "title": "Exponential and Euler formulas",
          "english": "The complex exponential satisfies e^(x+iy)=eˣ(cos y+i sin y). Euler’s formula connects exponential and trigonometric functions.",
          "hinglish": "Euler formula se complex number polar form mein easy ho jaata hai.",
          "summary": "e^(iθ)=cosθ+i sinθ",
          "summaryHi": "Euler formula se complex number polar form mein easy ho jaata hai.",
          "formula": "e^(iθ)=cosθ+i sinθ",
          "examples": [
            {
              "question": "Evaluate e^(iπ).",
              "solution": "cos π+i sin π=−1.",
              "solutionHi": "cos π+i sin π=−1.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-18",
          "title": "Complex circular and hyperbolic functions and inverses",
          "english": "Complex sin and cos use exponentials; hyperbolic functions use eᶻ and e⁻ᶻ. Inverses can be expressed via complex logarithms and require branch choices.",
          "hinglish": "Circular aur hyperbolic functions exponentials se bante hain; inverse mein branches ka dhyan.",
          "summary": "sin z=(e^(iz)−e^(−iz))/(2i); cosh z=(e^z+e^(−z))/2",
          "summaryHi": "Circular aur hyperbolic functions exponentials se bante hain; inverse mein branches ka dhyan.",
          "formula": "sin z=(e^(iz)−e^(−iz))/(2i); cosh z=(e^z+e^(−z))/2",
          "examples": [
            {
              "question": "Evaluate sin(i).",
              "solution": "(e⁻¹−e)/(2i)=i sinh(1).",
              "solutionHi": "(e⁻¹−e)/(2i)=i sinh(1).",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-19",
          "title": "Complex logarithms",
          "english": "For z≠0 its logarithms are ln|z|+i(arg z+2πk), k integer. The principal value follows a specified argument interval.",
          "hinglish": "Complex log mein angle mein 2πk add hota hai; principal value ek branch hai.",
          "summary": "log z=ln|z|+i(θ+2πk)",
          "summaryHi": "Complex log mein angle mein 2πk add hota hai; principal value ek branch hai.",
          "formula": "log z=ln|z|+i(θ+2πk)",
          "examples": [
            {
              "question": "Principal log of −1?",
              "solution": "Using Arg in (−π,π], log(−1)=iπ.",
              "solutionHi": "Using Arg in (−π,π], log(−1)=iπ.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-20",
          "title": "Gregory series",
          "english": "Integrate the geometric series of 1/(1+x²) to obtain arctan x for |x|≤1, with endpoint convergence by alternating series.",
          "hinglish": "1−x²+x⁴… integrate karo, Gregory series milti hai.",
          "summary": "arctan x=x−x³/3+x⁵/5−⋯",
          "summaryHi": "1−x²+x⁴… integrate karo, Gregory series milti hai.",
          "formula": "arctan x=x−x³/3+x⁵/5−⋯",
          "examples": [
            {
              "question": "Express π/4 as a series.",
              "solution": "Put x=1: π/4=1−1/3+1/5−1/7+⋯.",
              "solutionHi": "Put x=1: π/4=1−1/3+1/5−1/7+⋯.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-21",
          "title": "Summation of trigonometric series",
          "english": "Use a complex geometric progression and take real or imaginary parts to sum equally spaced cosines or sines; handle ratio 1 separately.",
          "hinglish": "cos+isin ko e^(iθ) bana kar GP sum lo, real part cosine sum hai.",
          "summary": "Σₖ₌₀ⁿ⁻¹ rᵏ=(1−rⁿ)/(1−r)",
          "summaryHi": "cos+isin ko e^(iθ) bana kar GP sum lo, real part cosine sum hai.",
          "formula": "Σₖ₌₀ⁿ⁻¹ rᵏ=(1−rⁿ)/(1−r)",
          "examples": [
            {
              "question": "Sum 1+cos(π/2)+cos π+cos(3π/2).",
              "solution": "1+0−1+0=0.",
              "solutionHi": "1+0−1+0=0.",
              "source": "Original worked example"
            }
          ]
        }
      ]
    },
    {
      "id": "u4",
      "title": "Vector Calculus",
      "chapters": [
        {
          "id": "ku-math-22",
          "title": "Scalar and vector products; geometry",
          "english": "Dot product measures alignment; cross product gives an oriented vector perpendicular to both inputs with magnitude equal to parallelogram area.",
          "hinglish": "Dot scalar deta hai, cross vector; area ke liye cross magnitude.",
          "summary": "a·b=|a||b|cosθ; |a×b|=|a||b|sinθ",
          "summaryHi": "Dot scalar deta hai, cross vector; area ke liye cross magnitude.",
          "formula": "a·b=|a||b|cosθ; |a×b|=|a||b|sinθ",
          "examples": [
            {
              "question": "Find i×j and i·j.",
              "solution": "i×j=k; i·j=0.",
              "solutionHi": "i×j=k; i·j=0.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-23",
          "title": "Scalar and vector triple products",
          "english": "The scalar triple product gives signed volume; the vector triple product expands using BAC–CAB.",
          "hinglish": "Scalar triple product volume, vector triple product ek vector deta hai.",
          "summary": "a·(b×c); a×(b×c)=b(a·c)−c(a·b)",
          "summaryHi": "Scalar triple product volume, vector triple product ek vector deta hai.",
          "formula": "a·(b×c); a×(b×c)=b(a·c)−c(a·b)",
          "examples": [
            {
              "question": "Compute i·(j×k).",
              "solution": "j×k=i, then i·i=1.",
              "solutionHi": "j×k=i, then i·i=1.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-24",
          "title": "Reciprocal vectors",
          "english": "For independent vectors a,b,c, the reciprocal basis is a*=(b×c)/(a·(b×c)), and cyclic analogues. Its dot products with original basis give Kronecker delta.",
          "hinglish": "Reciprocal vectors ka apne basis vector se dot 1, baaki se 0.",
          "summary": "a*·a=1, a*·b=a*·c=0",
          "summaryHi": "Reciprocal vectors ka apne basis vector se dot 1, baaki se 0.",
          "formula": "a*·a=1, a*·b=a*·c=0",
          "examples": [
            {
              "question": "Reciprocal of (2i,3j,4k)?",
              "solution": "i/2, j/3, k/4.",
              "solutionHi": "i/2, j/3, k/4.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-25",
          "title": "Differentiating vectors",
          "english": "Differentiate vector functions componentwise; product rules apply to dot and cross products. Velocity and acceleration are derivatives of position.",
          "hinglish": "Har component ko t ke respect mein differentiate karo.",
          "summary": "v=dr/dt; a=d²r/dt²",
          "summaryHi": "Har component ko t ke respect mein differentiate karo.",
          "formula": "v=dr/dt; a=d²r/dt²",
          "examples": [
            {
              "question": "If r=t²i+t³j, find velocity.",
              "solution": "v=2ti+3t²j.",
              "solutionHi": "v=2ti+3t²j.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-26",
          "title": "Del, gradient, divergence and curl",
          "english": "Gradient is the vector of scalar partial derivatives; divergence sums corresponding partial derivatives of a vector; curl measures local rotation.",
          "hinglish": "Grad scalar se vector, div vector se scalar, curl vector se vector.",
          "summary": "∇f=(fₓ,fᵧ,f_z); ∇·F=∂Fₓ/∂x+∂Fᵧ/∂y+∂F_z/∂z",
          "summaryHi": "Grad scalar se vector, div vector se scalar, curl vector se vector.",
          "formula": "∇f=(fₓ,fᵧ,f_z); ∇·F=∂Fₓ/∂x+∂Fᵧ/∂y+∂F_z/∂z",
          "examples": [
            {
              "question": "Find grad(x²+y²+z²).",
              "solution": "(2x,2y,2z).",
              "solutionHi": "(2x,2y,2z).",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-27",
          "title": "Line, surface and volume integrals",
          "english": "Line integrals accumulate along curves; surface integrals accumulate over surfaces, and volume integrals through regions. Parametrize and include the appropriate length, area or volume factor.",
          "hinglish": "Curve par ds, surface par dS, region par dV; flux mein normal ka dot product.",
          "summary": "∫C F·dr; ∬S F·n dS; ∭V f dV",
          "summaryHi": "Curve par ds, surface par dS, region par dV; flux mein normal ka dot product.",
          "formula": "∫C F·dr; ∬S F·n dS; ∭V f dV",
          "examples": [
            {
              "question": "Integrate F=(1,0,0) along x from 0 to 3.",
              "solution": "dr=(dx,0,0), integral ∫₀³ dx=3.",
              "solutionHi": "dr=(dx,0,0), integral ∫₀³ dx=3.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-28",
          "title": "Gauss divergence theorem",
          "english": "For a continuously differentiable vector field on a suitable closed region, outward flux across its boundary equals the integral of divergence inside.",
          "hinglish": "Closed surface ki total outward flux andar ke divergence ke integral ke equal.",
          "summary": "∯∂V F·n dS=∭V ∇·F dV",
          "summaryHi": "Closed surface ki total outward flux andar ke divergence ke integral ke equal.",
          "formula": "∯∂V F·n dS=∭V ∇·F dV",
          "examples": [
            {
              "question": "Flux of F=(x,y,z) through unit sphere?",
              "solution": "Divergence=3, volume=4π/3, flux=4π.",
              "solutionHi": "Divergence=3, volume=4π/3, flux=4π.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-29",
          "title": "Green’s theorem",
          "english": "For a positively oriented simple closed plane curve, circulation equals the double integral of ∂Q/∂x−∂P/∂y over the enclosed region under standard smoothness conditions.",
          "hinglish": "Boundary integral ko area integral bana do; anticlockwise positive orientation.",
          "summary": "∮(P dx+Q dy)=∬(Qₓ−Pᵧ)dA",
          "summaryHi": "Boundary integral ko area integral bana do; anticlockwise positive orientation.",
          "formula": "∮(P dx+Q dy)=∬(Qₓ−Pᵧ)dA",
          "examples": [
            {
              "question": "Circulation of (−y,x) on the unit circle?",
              "solution": "Qₓ−Pᵧ=2; area=π; circulation=2π.",
              "solutionHi": "Qₓ−Pᵧ=2; area=π; circulation=2π.",
              "source": "Original worked example"
            }
          ]
        },
        {
          "id": "ku-math-30",
          "title": "Stokes’ theorem",
          "english": "Stokes’ theorem equates circulation around an oriented boundary to the flux of curl across its spanning surface, with consistent orientation and smoothness.",
          "hinglish": "Boundary ka line integral surface ke curl flux ke equal hai; right-hand rule follow karo.",
          "summary": "∮∂S F·dr=∬S (∇×F)·n dS",
          "summaryHi": "Boundary ka line integral surface ke curl flux ke equal hai; right-hand rule follow karo.",
          "formula": "∮∂S F·dr=∬S (∇×F)·n dS",
          "examples": [
            {
              "question": "Find circulation of (−y,x,0) around unit circle counterclockwise.",
              "solution": "Curl=(0,0,2); flux through disk=2π.",
              "solutionHi": "Curl=(0,0,2); flux through disk=2π.",
              "source": "Original worked example"
            }
          ]
        }
      ]
    }
  ]
});
