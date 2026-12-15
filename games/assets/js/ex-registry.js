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
        "title": "Book scenarios (from the Scholar guide)",
        "about": "The 4 scenarios at the end of the book: AC circuit, Mandelbrot set, FFT, impedance.",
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
     }
    ]
   }
  }
 }
};
