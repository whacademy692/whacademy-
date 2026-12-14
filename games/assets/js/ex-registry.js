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
        "count": 0,
        "file": null
       },
       {
        "key": "1.3",
        "label": "Ex 1.3",
        "title": "Factors, Quadratics and Systems",
        "count": 0,
        "file": null
       },
       {
        "key": "1.4",
        "label": "Ex 1.4",
        "title": "Polar Form and Applications",
        "count": 0,
        "file": null
       },
       {
        "key": "rev",
        "label": "Review",
        "title": "Review Exercise 1",
        "count": 0,
        "file": null
       }
      ],
      "notes": "/notes/class-11/math/complex-numbers.html"
     }
    ]
   }
  }
 }
};
