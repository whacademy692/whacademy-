/**
 * ex-registry.js - W.H. Academy - catalogue of the "Exercise Solutions" tab.
 * SAME shape as anim-registry.js (classes -> subject -> chapters) so scope.js gates it the same way.
 * Written by tools/build_exsol.py (one call per exercise). An exercise with file:null is shown as "Coming soon".
 * theory[] = buttons to the related theory (notes page sections); animTheory is added automatically from anim-registry.
 */
window.WHA_EXSOL = {
 "version": 1,
 "classes": {
  "11": {
   "math": {
    "name": "Mathematics",
    "code": "MATH",
    "chapters": [
     {
      "n": 1,
      "title": "Complex Numbers",
      "exercises": [
       {
        "key": "1.1",
        "label": "Ex 1.1",
        "title": "Operations, Conjugate and Modulus",
        "count": 32,
        "file": "exercise-data/federal/11/math/ch1/ex1-1.json",
        "theory": [
         {
          "label": "Powers of i and roots of negatives",
          "href": "/notes/class-11/math/complex-numbers.html#s10b"
         },
         {
          "label": "The complex number",
          "href": "/notes/class-11/math/complex-numbers.html#s11"
         },
         {
          "label": "Basic operations",
          "href": "/notes/class-11/math/complex-numbers.html#s12"
         },
         {
          "label": "The conjugate",
          "href": "/notes/class-11/math/complex-numbers.html#s13"
         },
         {
          "label": "Modulus",
          "href": "/notes/class-11/math/complex-numbers.html#s14"
         }
        ]
       },
       {
        "key": "1.2",
        "label": "Ex 1.2",
        "title": "Properties, Parts and Loci",
        "count": 28,
        "file": "exercise-data/federal/11/math/ch1/ex1-2.json",
        "theory": [
         {
          "label": "The complex number",
          "href": "/notes/class-11/math/complex-numbers.html#s11"
         },
         {
          "label": "Basic operations",
          "href": "/notes/class-11/math/complex-numbers.html#s12"
         },
         {
          "label": "The conjugate",
          "href": "/notes/class-11/math/complex-numbers.html#s13"
         },
         {
          "label": "Modulus",
          "href": "/notes/class-11/math/complex-numbers.html#s14"
         },
         {
          "label": "Real and imaginary parts of powers and quotients",
          "href": "/notes/class-11/math/complex-numbers.html#s15"
         }
        ]
       },
       {
        "key": "1.3",
        "label": "Ex 1.3",
        "title": "Factors, Quadratics and Systems",
        "count": 22,
        "file": "exercise-data/federal/11/math/ch1/ex1-3.json",
        "theory": [
         {
          "label": "Solving equations",
          "href": "/notes/class-11/math/complex-numbers.html#s16"
         },
         {
          "label": "Complex polynomials",
          "href": "/notes/class-11/math/complex-numbers.html#s17"
         },
         {
          "label": "Basic operations",
          "href": "/notes/class-11/math/complex-numbers.html#s12"
         }
        ]
       },
       {
        "key": "1.4",
        "label": "Ex 1.4",
        "title": "Polar Form and Applications",
        "count": 32,
        "file": "exercise-data/federal/11/math/ch1/ex1-4.json",
        "theory": [
         {
          "label": "The polar coordinate system",
          "href": "/notes/class-11/math/complex-numbers.html#s18"
         },
         {
          "label": "Complex numbers in polar form",
          "href": "/notes/class-11/math/complex-numbers.html#s19"
         },
         {
          "label": "Applications in the real world",
          "href": "/notes/class-11/math/complex-numbers.html#s110"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 1",
        "count": 21,
        "file": "exercise-data/federal/11/math/ch1/exrev.json",
        "theory": [
         {
          "label": "The complex number",
          "href": "/notes/class-11/math/complex-numbers.html#s11"
         },
         {
          "label": "Modulus",
          "href": "/notes/class-11/math/complex-numbers.html#s14"
         },
         {
          "label": "Solving equations",
          "href": "/notes/class-11/math/complex-numbers.html#s16"
         },
         {
          "label": "Complex numbers in polar form",
          "href": "/notes/class-11/math/complex-numbers.html#s19"
         }
        ]
       }
      ],
      "notes": "/notes/class-11/math/complex-numbers.html",
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Real-life scenarios",
        "about": "Four real-life scenarios: AC circuit, Mandelbrot set, FFT, impedance.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch1/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Number basics (Ex 1.1)",
        "about": "Powers of i, the four operations, conjugate, modulus, equality (Ex 1.1).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch1/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "Properties, parts and loci (Ex 1.2)",
        "about": "Conjugate and modulus rules, real and imaginary parts, loci (Ex 1.2).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch1/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "Quadratic equations and systems (Ex 1.3)",
        "about": "Complex roots, factorising, completing the square, cubics, systems (Ex 1.3).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch1/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Polar form, Argand diagram and phasors (Ex 1.4)",
        "about": "Arguments, polar form, rotation and scaling, phasors, SHM (Ex 1.4).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch1/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 6 scenarios, whole chapter",
        "about": "Six scenarios that mix the whole chapter: circuits, fractals, DSP, graphics, control, waves.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch1/tests/practice.json"
       }
      ]
     },
     {
      "n": 2,
      "title": "Matrices and Determinants",
      "exercises": [
       {
        "key": "2.1",
        "label": "Ex 2.1",
        "title": "Matrices and Types",
        "count": 26,
        "file": "exercise-data/federal/11/math/ch2/ex2-1.json",
        "theory": [
         {
          "label": "Matrices and types",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s21"
         }
        ]
       },
       {
        "key": "2.2",
        "label": "Ex 2.2",
        "title": "Matrix Algebra",
        "count": 24,
        "file": "exercise-data/federal/11/math/ch2/ex2-2.json",
        "theory": [
         {
          "label": "Matrix algebra",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s22"
         },
         {
          "label": "Transpose and symmetry",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s21"
         }
        ]
       },
       {
        "key": "2.3",
        "label": "Ex 2.3",
        "title": "Determinants, Adjoint and Inverse",
        "count": 25,
        "file": "exercise-data/federal/11/math/ch2/ex2-3.json",
        "theory": [
         {
          "label": "Determinants, minors and cofactors",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s23"
         },
         {
          "label": "Adjoint and inverse",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s25"
         }
        ]
       },
       {
        "key": "2.4",
        "label": "Ex 2.4",
        "title": "Properties of Determinants",
        "count": 17,
        "file": "exercise-data/federal/11/math/ch2/ex2-4.json",
        "theory": [
         {
          "label": "Properties of determinants",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s24"
         }
        ]
       },
       {
        "key": "2.5",
        "label": "Ex 2.5",
        "title": "Echelon Form, Rank and Inverse",
        "count": 14,
        "file": "exercise-data/federal/11/math/ch2/ex2-5.json",
        "theory": [
         {
          "label": "Row operations, echelon form and rank",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s26"
         }
        ]
       },
       {
        "key": "2.6",
        "label": "Ex 2.6",
        "title": "Systems and Applications",
        "count": 32,
        "file": "exercise-data/federal/11/math/ch2/ex2-6.json",
        "theory": [
         {
          "label": "Systems of linear equations",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s27"
         },
         {
          "label": "Applications of matrices",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s28"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 2",
        "count": 14,
        "file": "exercise-data/federal/11/math/ch2/exrev.json",
        "theory": [
         {
          "label": "Determinants, minors and cofactors",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s23"
         },
         {
          "label": "Adjoint and inverse",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s25"
         },
         {
          "label": "Systems of linear equations",
          "href": "/notes/class-11/math/matrices-and-determinants.html#s27"
         }
        ]
       }
      ],
      "notes": "/notes/class-11/math/matrices-and-determinants.html",
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Real-life scenarios",
        "about": "Four real-life scenarios: a matrix cipher, graphics transformations, a traffic network and factory sales.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch2/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Matrices and types (Ex 2.1)",
        "about": "Order, entries, types of matrices, equality, transpose, symmetric and skew-symmetric (Ex 2.1).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch2/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "Matrix algebra (Ex 2.2)",
        "about": "Building matrices from a rule, sums, scalar multiples, products, A B and B A, identities (Ex 2.2).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch2/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "Determinants, adjoint and inverse (Ex 2.3)",
        "about": "Determinants, singular matrices and lambda, cofactors, adjoint and inverse (Ex 2.3).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch2/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Properties, rank and systems (Ex 2.4 to 2.6)",
        "about": "Determinant rules, rank and echelon form, Cramer's rule and consistency (Ex 2.4 to 2.6).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch2/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 6 scenarios, whole chapter",
        "about": "Six scenarios that mix the whole chapter: stock and sales, ciphers, graphics, systems, determinants, rank.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch2/tests/practice.json"
       }
      ]
     },
     {
      "n": 3,
      "title": "Vectors in Space",
      "exercises": [
       {
        "key": "3.1",
        "label": "Ex 3.1",
        "title": "Vectors and Geometry",
        "count": 31,
        "file": "exercise-data/federal/11/math/ch3/ex3-1.json",
        "theory": [
         {
          "label": "Vectors: arrows with direction",
          "href": "/notes/class-11/math/vectors.html#s31"
         },
         {
          "label": "Section formula and geometry with vectors",
          "href": "/notes/class-11/math/vectors.html#s314"
         },
         {
          "label": "Vectors in three-dimensional space",
          "href": "/notes/class-11/math/vectors.html#s32"
         },
         {
          "label": "Properties of addition and scalar multiplication",
          "href": "/notes/class-11/math/vectors.html#s334"
         }
        ]
       },
       {
        "key": "3.2",
        "label": "Ex 3.2",
        "title": "Dot Product",
        "count": 34,
        "file": "exercise-data/federal/11/math/ch3/ex3-2.json",
        "theory": [
         {
          "label": "The dot or scalar product",
          "href": "/notes/class-11/math/vectors.html#s35"
         }
        ]
       },
       {
        "key": "3.3",
        "label": "Ex 3.3",
        "title": "Cross Product",
        "count": 31,
        "file": "exercise-data/federal/11/math/ch3/ex3-3.json",
        "theory": [
         {
          "label": "The cross or vector product",
          "href": "/notes/class-11/math/vectors.html#s36"
         }
        ]
       },
       {
        "key": "3.4",
        "label": "Ex 3.4",
        "title": "Scalar Triple Product",
        "count": 14,
        "file": "exercise-data/federal/11/math/ch3/ex3-4.json",
        "theory": [
         {
          "label": "The scalar triple product",
          "href": "/notes/class-11/math/vectors.html#s37"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 3",
        "count": 19,
        "file": "exercise-data/federal/11/math/ch3/exrev.json",
        "theory": [
         {
          "label": "Applications of vectors",
          "href": "/notes/class-11/math/vectors.html#s38"
         }
        ]
       }
      ],
      "notes": "/notes/class-11/math/vectors.html",
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Real-life scenarios",
        "about": "Four real-life scenarios: a boat in a current, work done by a force, a spanner and a drone flight, all solved with vectors.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch3/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Vectors and geometry",
        "about": "Magnitude and unit vectors, points and position vectors, parallel and collinear vectors (Ex 3.1).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch3/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "The dot product",
        "about": "The dot product, the angle between vectors, perpendicular vectors, projections and work done (Ex 3.2).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch3/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "The cross product",
        "about": "The cross product, areas, perpendicular vectors, the sine of the angle and torque (Ex 3.3).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch3/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Triple products and review",
        "about": "The scalar triple product, volumes, coplanar vectors and a mixed review of the whole chapter (Ex 3.4 and Review).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch3/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 6 scenarios, whole chapter",
        "about": "Six scenarios that mix the whole chapter: lengths, points, dot and cross products, triple products and forces.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch3/tests/practice.json"
       }
      ]
     },
     {
      "n": 4,
      "title": "Sequences and Series",
      "exercises": [
       {
        "key": "4.1",
        "label": "Ex 4.1",
        "title": "Sequences",
        "count": 22,
        "file": "exercise-data/federal/11/math/ch4/ex4-1.json",
        "theory": [
         {
          "label": "Sequence and its types",
          "href": "/notes/class-11/math/sequences-and-series.html#s41"
         }
        ]
       },
       {
        "key": "4.2",
        "label": "Ex 4.2",
        "title": "Arithmetic Sequence",
        "count": 28,
        "file": "exercise-data/federal/11/math/ch4/ex4-2.json",
        "theory": [
         {
          "label": "Arithmetic sequence (A.P.) and A.M.",
          "href": "/notes/class-11/math/sequences-and-series.html#s42"
         }
        ]
       },
       {
        "key": "4.3",
        "label": "Ex 4.3",
        "title": "Arithmetic Series",
        "count": 26,
        "file": "exercise-data/federal/11/math/ch4/ex4-3.json",
        "theory": [
         {
          "label": "Arithmetic series",
          "href": "/notes/class-11/math/sequences-and-series.html#s43"
         }
        ]
       },
       {
        "key": "4.4",
        "label": "Ex 4.4",
        "title": "Geometric Sequence",
        "count": 30,
        "file": "exercise-data/federal/11/math/ch4/ex4-4.json",
        "theory": [
         {
          "label": "Geometric sequence (G.P.) and G.M.",
          "href": "/notes/class-11/math/sequences-and-series.html#s44"
         }
        ]
       },
       {
        "key": "4.5",
        "label": "Ex 4.5",
        "title": "Geometric Series",
        "count": 21,
        "file": "exercise-data/federal/11/math/ch4/ex4-5.json",
        "theory": [
         {
          "label": "Geometric series",
          "href": "/notes/class-11/math/sequences-and-series.html#s46"
         }
        ]
       },
       {
        "key": "4.6",
        "label": "Ex 4.6",
        "title": "Harmonic Sequence",
        "count": 12,
        "file": "exercise-data/federal/11/math/ch4/ex4-6.json",
        "theory": [
         {
          "label": "Harmonic progression (H.P.)",
          "href": "/notes/class-11/math/sequences-and-series.html#s47"
         }
        ]
       },
       {
        "key": "4.7",
        "label": "Ex 4.7",
        "title": "Sigma Notation and Series",
        "count": 30,
        "file": "exercise-data/federal/11/math/ch4/ex4-7.json",
        "theory": [
         {
          "label": "Sigma notation and standard sums",
          "href": "/notes/class-11/math/sequences-and-series.html#s48"
         },
         {
          "label": "Arithmetico-geometric series",
          "href": "/notes/class-11/math/sequences-and-series.html#s49"
         }
        ]
       },
       {
        "key": "4.8",
        "label": "Ex 4.8",
        "title": "Applications",
        "count": 14,
        "file": "exercise-data/federal/11/math/ch4/ex4-8.json",
        "theory": [
         {
          "label": "Uses of sequences and series",
          "href": "/notes/class-11/math/sequences-and-series.html#s410"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 4",
        "count": 32,
        "file": "exercise-data/federal/11/math/ch4/exrev.json"
       }
      ],
      "notes": "/notes/class-11/math/sequences-and-series.html",
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Book scenarios",
        "about": "Four real-life scenarios: concert seating, a bacteria culture, an algorithm and motion with waves.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch4/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Sequences and A.P. (Ex 4.1, 4.2)",
        "about": "Sequences, general terms, recursion, A.P., n-th term and arithmetic means (Ex 4.1 and 4.2).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch4/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "A.P. series and G.P. (Ex 4.3, 4.4)",
        "about": "Sum of an A.P., savings and salary problems, G.P., n-th term and geometric means (Ex 4.3 and 4.4).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch4/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "G.P. series and H.P. (Ex 4.5, 4.6)",
        "about": "Sum of a G.P., infinite series, recurring decimals, H.P. and the A.M., G.M., H.M. relation (Ex 4.5 and 4.6).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch4/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Series and applications (Ex 4.7, 4.8)",
        "about": "Sigma notation, sums of squares and cubes, telescoping sums, money and loan problems (Ex 4.7 and 4.8).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch4/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 6 scenarios, whole chapter",
        "about": "Six scenarios that mix the whole chapter: sequences, A.P., G.P., recurring decimals, means and sigma sums.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch4/tests/practice.json"
       }
      ]
     },
     {
      "n": 5,
      "title": "Division of Polynomials",
      "exercises": [
       {
        "key": "5.1",
        "label": "Ex 5.1",
        "title": "Remainder, Zeros and Factors",
        "count": 11,
        "file": "exercise-data/federal/11/math/ch5/ex5-1.json",
        "theory": [
         {
          "label": "Division of a polynomial",
          "href": "/notes/class-11/math/division-of-polynomials.html#s52"
         },
         {
          "label": "Remainder Theorem",
          "href": "/notes/class-11/math/division-of-polynomials.html#s53"
         },
         {
          "label": "Zeros of a polynomial",
          "href": "/notes/class-11/math/division-of-polynomials.html#s531"
         },
         {
          "label": "Factor Theorem",
          "href": "/notes/class-11/math/division-of-polynomials.html#s54"
         }
        ]
       },
       {
        "key": "5.2",
        "label": "Ex 5.2",
        "title": "Factorization of a Cubic",
        "count": 8,
        "file": "exercise-data/federal/11/math/ch5/ex5-2.json",
        "theory": [
         {
          "label": "Division of a polynomial",
          "href": "/notes/class-11/math/division-of-polynomials.html#s52"
         },
         {
          "label": "Factor Theorem",
          "href": "/notes/class-11/math/division-of-polynomials.html#s54"
         },
         {
          "label": "Factorization of a cubic polynomial",
          "href": "/notes/class-11/math/division-of-polynomials.html#s55"
         }
        ]
       },
       {
        "key": "5.3",
        "label": "Ex 5.3",
        "title": "Applications",
        "count": 6,
        "file": "exercise-data/federal/11/math/ch5/ex5-3.json",
        "theory": [
         {
          "label": "Division of a polynomial",
          "href": "/notes/class-11/math/division-of-polynomials.html#s52"
         },
         {
          "label": "Remainder Theorem",
          "href": "/notes/class-11/math/division-of-polynomials.html#s53"
         },
         {
          "label": "Applications of the Remainder Theorem",
          "href": "/notes/class-11/math/division-of-polynomials.html#s56"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 5",
        "count": 15,
        "file": "exercise-data/federal/11/math/ch5/exrev.json",
        "theory": [
         {
          "label": "Division of a polynomial",
          "href": "/notes/class-11/math/division-of-polynomials.html#s52"
         },
         {
          "label": "Remainder Theorem",
          "href": "/notes/class-11/math/division-of-polynomials.html#s53"
         },
         {
          "label": "Factor Theorem",
          "href": "/notes/class-11/math/division-of-polynomials.html#s54"
         },
         {
          "label": "Factorization of a cubic polynomial",
          "href": "/notes/class-11/math/division-of-polynomials.html#s55"
         }
        ]
       }
      ],
      "notes": "/notes/class-11/math/division-of-polynomials.html",
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Real-life scenarios",
        "about": "Four real-life scenarios: a packaging box, ticket sales, garden plots and a bridge-load model, solved with division of polynomials.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch5/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Division and Remainder Theorem",
        "about": "Long division, quotient and remainder, writing f(x) = (x - a)q(x) + r and the Remainder Theorem (Ex 5.1).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch5/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "Factor Theorem and unknown constants",
        "about": "The Factor Theorem, testing factors and finding unknown constants (Ex 5.1).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch5/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "Zeros and cubic factorisation",
        "about": "Zeros of polynomials, other factors of a cubic and factorising cubics (Ex 5.1 and 5.2).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch5/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Applications and review",
        "about": "Applications, models and a mixed review of the whole chapter (Ex 5.3 and the Review Exercise).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch5/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 6 scenarios, whole chapter",
        "about": "Six scenarios that mix the whole chapter: division, remainders, the Factor Theorem, zeros and cubic factorisation.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch5/tests/practice.json"
       }
      ]
     },
     {
      "n": 6,
      "title": "Permutation and Combination",
      "exercises": [
       {
        "key": "6.1",
        "label": "Ex 6.1",
        "title": "Factorial",
        "count": 31,
        "file": "exercise-data/federal/11/math/ch6/ex6-1.json",
        "theory": [
         {
          "label": "Rule of product",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-1"
         },
         {
          "label": "Factorial",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-2"
         }
        ]
       },
       {
        "key": "6.2",
        "label": "Ex 6.2",
        "title": "Permutation",
        "count": 44,
        "file": "exercise-data/federal/11/math/ch6/ex6-2.json",
        "theory": [
         {
          "label": "Rule of product",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-1"
         },
         {
          "label": "Factorial",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-2"
         },
         {
          "label": "Permutation",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-3"
         }
        ]
       },
       {
        "key": "6.3",
        "label": "Ex 6.3",
        "title": "Combination",
        "count": 38,
        "file": "exercise-data/federal/11/math/ch6/ex6-3.json",
        "theory": [
         {
          "label": "Combination",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-4"
         },
         {
          "label": "Choosing the tool",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-5"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 6",
        "count": 15,
        "file": "exercise-data/federal/11/math/ch6/exrev.json",
        "theory": [
         {
          "label": "Choosing the tool",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-5"
         },
         {
          "label": "Combination",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-4"
         },
         {
          "label": "Permutation",
          "href": "/notes/class-11/math/permutation-and-combination.html#part-3"
         }
        ]
       }
      ],
      "notes": "/notes/class-11/math/permutation-and-combination.html",
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Real-life scenarios",
        "about": "Four real-life scenarios: PINs and number plates, a wedding dinner, a school team and roads with a league, solved with counting methods.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch6/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Factorials and the rule of product",
        "about": "Factorial values and ratios, factorial form, equations with factorials and the counting principle (Ex 6.1).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch6/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "Permutations",
        "about": "Values of nPr, equations with nPr, arrangements of letters and numbers made from digits (Ex 6.2).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch6/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "Combinations",
        "about": "Values of nCr, equations with nCr, committees, and lines, triangles and diagonals (Ex 6.3).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch6/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Review and mixed problems",
        "about": "A mixed review of the chapter: rows and circles, repeated objects, select-and-arrange problems and identities.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch6/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 6 scenarios, whole chapter",
        "about": "Six scenarios that mix the whole chapter: factorials, the rule of product, permutations, circular arrangements and combinations.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch6/tests/practice.json"
       }
      ]
     },
     {
      "n": 7,
      "title": "Mathematical Induction and Binomial Theorem",
      "exercises": [
       {
        "key": "7.1",
        "label": "Ex 7.1",
        "title": "Mathematical Induction",
        "count": 32,
        "file": "exercise-data/federal/11/math/ch7/ex7-1.json",
        "theory": [
         {
          "label": "Mathematical induction",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-1"
         }
        ]
       },
       {
        "key": "7.2",
        "label": "Ex 7.2",
        "title": "The Binomial Theorem",
        "count": 40,
        "file": "exercise-data/federal/11/math/ch7/ex7-2.json",
        "theory": [
         {
          "label": "The binomial theorem",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-2"
         }
        ]
       },
       {
        "key": "7.3",
        "label": "Ex 7.3",
        "title": "Binomial Series",
        "count": 26,
        "file": "exercise-data/federal/11/math/ch7/ex7-3.json",
        "theory": [
         {
          "label": "The binomial series",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-3"
         }
        ]
       },
       {
        "key": "7.4",
        "label": "Ex 7.4",
        "title": "Applications of the Binomial Theorem",
        "count": 20,
        "file": "exercise-data/federal/11/math/ch7/ex7-4.json",
        "theory": [
         {
          "label": "Applications of the binomial theorem",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-4"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 7",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch7/exrev.json",
        "theory": [
         {
          "label": "Mathematical induction",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-1"
         },
         {
          "label": "The binomial theorem",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-2"
         },
         {
          "label": "The binomial series",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-3"
         },
         {
          "label": "Applications",
          "href": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html#part-4"
         }
        ]
       }
      ],
      "notes": "/notes/class-11/math/mathematical-induction-and-binomial-theorem.html",
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Real-life scenarios",
        "about": "Four real-life scenarios: encrypted keys, an error-correcting code, an aerospace model and small measurements.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch7/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Mathematical induction",
        "about": "Sum formulas, induction steps, divisibility and inequalities (Ex 7.1).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch7/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "The binomial theorem",
        "about": "Terms, coefficients, constant terms, middle terms and sums of coefficients (Ex 7.2).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch7/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "The binomial series",
        "about": "Binomial series expansions, validity, coefficients and estimates of roots (Ex 7.3).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch7/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Applications and review",
        "about": "Remainders, last digits, comparisons and a short review of the chapter (Ex 7.4).",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch7/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 100 MCQs, whole chapter",
        "about": "Six sets that mix the whole chapter: induction, binomial theorem, binomial series and applications.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch7/tests/practice.json"
       }
      ]
     },
     {
      "n": 9,
      "title": "Trigonometric Functions",
      "notes": "../notes/class-11/math/trigonometric-functions.html",
      "exercises": [
       {
        "key": "9.1",
        "label": "Ex 9.1",
        "title": "Domain, range, period, maximum and minimum",
        "count": 20,
        "file": "exercise-data/federal/11/math/ch9/ex9-1.json",
        "theory": [
         {
          "label": "Domain and range",
          "href": "../notes/class-11/math/trigonometric-functions.html#s91"
         },
         {
          "label": "Periodicity",
          "href": "../notes/class-11/math/trigonometric-functions.html#s92"
         },
         {
          "label": "Maximum and minimum",
          "href": "../notes/class-11/math/trigonometric-functions.html#s93"
         }
        ]
       },
       {
        "key": "9.2",
        "label": "Ex 9.2",
        "title": "Even and odd functions, graphs and applications",
        "count": 27,
        "file": "exercise-data/federal/11/math/ch9/ex9-2.json",
        "theory": [
         {
          "label": "Even and odd",
          "href": "../notes/class-11/math/trigonometric-functions.html#s95"
         },
         {
          "label": "Graphs",
          "href": "../notes/class-11/math/trigonometric-functions.html#s94"
         },
         {
          "label": "Applications",
          "href": "../notes/class-11/math/trigonometric-functions.html#s96"
         }
        ]
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "MCQs, identities, models, domain, range and period",
        "count": 45,
        "file": "exercise-data/federal/11/math/ch9/exrev.json",
        "theory": [
         {
          "label": "Toolkit",
          "href": "../notes/class-11/math/trigonometric-functions.html#s90"
         },
         {
          "label": "Applications",
          "href": "../notes/class-11/math/trigonometric-functions.html#s96"
         }
        ]
       }
      ],
      "tests": [
       {
        "key": "t1",
        "label": "Test 1",
        "title": "Real-life scenarios",
        "about": "Four scenarios: a rotating sensor, a lighthouse beam, a robotic arm and a Ferris wheel.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch9/tests/test1.json"
       },
       {
        "key": "t2",
        "label": "Test 2",
        "title": "Maximum, range and period",
        "about": "Maximum and minimum, reciprocal functions, domain, range and period.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch9/tests/test2.json"
       },
       {
        "key": "t3",
        "label": "Test 3",
        "title": "Graphs, symmetry and models",
        "about": "Even and odd functions, graph facts, AC voltage and a Ferris wheel.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch9/tests/test3.json"
       },
       {
        "key": "t4",
        "label": "Test 4",
        "title": "Waves and constants",
        "about": "Symmetry, range from constants, period of sums and combined waves.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch9/tests/test4.json"
       },
       {
        "key": "t5",
        "label": "Test 5",
        "title": "Applications and exam mix",
        "about": "A swaying pole, an observation wheel, signals and an exam mix.",
        "count": 16,
        "file": "exercise-data/federal/11/math/ch9/tests/test5.json"
       },
       {
        "key": "p",
        "label": "Practice",
        "title": "Practice set: 10 short sets, whole chapter",
        "about": "100 questions for practice, in ten short sets.",
        "count": 100,
        "file": "exercise-data/federal/11/math/ch9/tests/practice.json"
       }
      ]
     }
    ]
   }
  }
 }
};
