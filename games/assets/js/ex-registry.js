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
      "notes": "/notes/class-11/math/matrices-and-determinants.html"
     }
    ]
   }
  }
 }
};
