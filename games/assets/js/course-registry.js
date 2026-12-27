/**
 * course-registry.js - W.H. Academy - data of the "Courses" tab. The engine is courses.js.
 * Same shape as ex-registry.js, so scope.js decides who sees which course.
 * A chapter with `days` is open; without it, it shows "Coming soon".
 * To add a lecture, put its YouTube address in that day's "video".
 */
window.WHA_COURSES = {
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
      "weeks": 2,
      "game": "chapter.html?ch=11/math/complex_numbers",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Operations, Conjugate and Modulus",
        "video": null,
        "groups": [
         {
          "ex": "1.1",
          "file": "exercise-data/federal/11/math/ch1/ex1-1.json",
          "title": "Operations, Conjugate and Modulus",
          "label": "Ex 1.1",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "2:v",
           "2:vi",
           "2:vii",
           "2:viii",
           "3:i"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Operations, Conjugate and Modulus (continued)",
        "video": null,
        "groups": [
         {
          "ex": "1.1",
          "file": "exercise-data/federal/11/math/ch1/ex1-1.json",
          "title": "Operations, Conjugate and Modulus",
          "label": "Ex 1.1",
          "q": [
           "3:ii",
           "3:iii",
           "3:iv",
           "3:v",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "5:",
           "6:i",
           "6:ii",
           "6:iii",
           "6:iv"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Operations, Conjugate and Modulus (continued) + Properties, Parts and Loci",
        "video": null,
        "groups": [
         {
          "ex": "1.1",
          "file": "exercise-data/federal/11/math/ch1/ex1-1.json",
          "title": "Operations, Conjugate and Modulus",
          "label": "Ex 1.1",
          "q": [
           "7:i",
           "7:ii",
           "7:iii",
           "7:iv",
           "7:v"
          ]
         },
         {
          "ex": "1.2",
          "file": "exercise-data/federal/11/math/ch1/ex1-2.json",
          "title": "Properties, Parts and Loci",
          "label": "Ex 1.2",
          "q": [
           "1:i",
           "1:ii",
           "2:",
           "3:i",
           "3:ii",
           "3:iii",
           "4:",
           "5:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Properties, Parts and Loci (continued)",
        "video": null,
        "groups": [
         {
          "ex": "1.2",
          "file": "exercise-data/federal/11/math/ch1/ex1-2.json",
          "title": "Properties, Parts and Loci",
          "label": "Ex 1.2",
          "q": [
           "6:",
           "7:",
           "8:i",
           "8:ii",
           "8:iii",
           "8:iv",
           "8:v",
           "8:vi",
           "9:i",
           "9:ii",
           "9:iii",
           "9:iv",
           "9:v",
           "9:vi"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Properties, Parts and Loci (continued) + Factors, Quadratics and Systems",
        "video": null,
        "groups": [
         {
          "ex": "1.2",
          "file": "exercise-data/federal/11/math/ch1/ex1-2.json",
          "title": "Properties, Parts and Loci",
          "label": "Ex 1.2",
          "q": [
           "10:i",
           "10:ii",
           "10:iii",
           "10:iv",
           "10:v",
           "10:vi"
          ]
         },
         {
          "ex": "1.3",
          "file": "exercise-data/federal/11/math/ch1/ex1-3.json",
          "title": "Factors, Quadratics and Systems",
          "label": "Ex 1.3",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "1:vii",
           "1:viii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Factors, Quadratics and Systems (continued)",
        "video": null,
        "groups": [
         {
          "ex": "1.3",
          "file": "exercise-data/federal/11/math/ch1/ex1-3.json",
          "title": "Factors, Quadratics and Systems",
          "label": "Ex 1.3",
          "q": [
           "1:ix",
           "1:x",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv",
           "4:i",
           "4:ii",
           "4:iii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Factors, Quadratics and Systems (continued) + Polar Form and Applications",
        "video": null,
        "groups": [
         {
          "ex": "1.3",
          "file": "exercise-data/federal/11/math/ch1/ex1-3.json",
          "title": "Factors, Quadratics and Systems",
          "label": "Ex 1.3",
          "q": [
           "4:iv"
          ]
         },
         {
          "ex": "1.4",
          "file": "exercise-data/federal/11/math/ch1/ex1-4.json",
          "title": "Polar Form and Applications",
          "label": "Ex 1.4",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "2:i",
           "2:ii",
           "3:i",
           "3:ii",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "4:v"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Polar Form and Applications (continued)",
        "video": null,
        "groups": [
         {
          "ex": "1.4",
          "file": "exercise-data/federal/11/math/ch1/ex1-4.json",
          "title": "Polar Form and Applications",
          "label": "Ex 1.4",
          "q": [
           "4:vi",
           "4:vii",
           "4:viii",
           "5:i",
           "5:ii",
           "5:iii",
           "5:iv",
           "5:v",
           "5:vi",
           "6:i",
           "6:ii",
           "6:iii",
           "7:i",
           "7:ii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Polar Form and Applications (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "1.4",
          "file": "exercise-data/federal/11/math/ch1/ex1-4.json",
          "title": "Polar Form and Applications",
          "label": "Ex 1.4",
          "q": [
           "8:i",
           "8:ii",
           "9:",
           "10:",
           "11:",
           "12:"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch1/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "1:vii",
           "1:viii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch1/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:ix",
           "1:x",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "3:i",
           "3:ii",
           "4:",
           "5:",
           "6:",
           "7:",
           "8:"
          ]
         }
        ]
       }
      ],
      "weekTests": {
       "1": [
        {
         "key": "2",
         "label": "Test 2",
         "title": "Number basics",
         "file": "exercise-data/federal/11/math/ch1/tests/test2.json",
         "count": 16
        },
        {
         "key": "3",
         "label": "Test 3",
         "title": "Properties, parts and loci",
         "file": "exercise-data/federal/11/math/ch1/tests/test3.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "4",
         "label": "Test 4",
         "title": "Quadratic equations and systems",
         "file": "exercise-data/federal/11/math/ch1/tests/test4.json",
         "count": 16
        },
        {
         "key": "5",
         "label": "Test 5",
         "title": "Polar form and phasors",
         "file": "exercise-data/federal/11/math/ch1/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch1/tests/test1.json",
         "count": 16
        }
       ]
      }
     },
     {
      "n": 2,
      "title": "Matrices and Determinants",
      "weeks": 2,
      "game": "chapter.html?ch=11/math/matrices_and_determinants",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Matrices and Types",
        "video": null,
        "groups": [
         {
          "ex": "2.1",
          "file": "exercise-data/federal/11/math/ch2/ex2-1.json",
          "title": "Matrices and Types",
          "label": "Ex 2.1",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "2:v",
           "2:vi",
           "3:i",
           "3:ii",
           "3:iii"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Matrices and Types (continued) + Matrix Algebra",
        "video": null,
        "groups": [
         {
          "ex": "2.1",
          "file": "exercise-data/federal/11/math/ch2/ex2-1.json",
          "title": "Matrices and Types",
          "label": "Ex 2.1",
          "q": [
           "3:iv",
           "3:v",
           "3:vi",
           "3:vii",
           "3:viii",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "4:v",
           "4:vi"
          ]
         },
         {
          "ex": "2.2",
          "file": "exercise-data/federal/11/math/ch2/ex2-2.json",
          "title": "Matrix Algebra",
          "label": "Ex 2.2",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Matrix Algebra (continued)",
        "video": null,
        "groups": [
         {
          "ex": "2.2",
          "file": "exercise-data/federal/11/math/ch2/ex2-2.json",
          "title": "Matrix Algebra",
          "label": "Ex 2.2",
          "q": [
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "3:",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "4:v",
           "4:vi",
           "5:",
           "6:",
           "7:",
           "8:",
           "9:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Matrix Algebra (continued) + Determinants, Adjoint and Inverse",
        "video": null,
        "groups": [
         {
          "ex": "2.2",
          "file": "exercise-data/federal/11/math/ch2/ex2-2.json",
          "title": "Matrix Algebra",
          "label": "Ex 2.2",
          "q": [
           "10:",
           "11:",
           "12:",
           "13:"
          ]
         },
         {
          "ex": "2.3",
          "file": "exercise-data/federal/11/math/ch2/ex2-3.json",
          "title": "Determinants, Adjoint and Inverse",
          "label": "Ex 2.3",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "3:i",
           "3:ii",
           "3:iii"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Determinants, Adjoint and Inverse (continued) + Properties of Determinants",
        "video": null,
        "groups": [
         {
          "ex": "2.3",
          "file": "exercise-data/federal/11/math/ch2/ex2-3.json",
          "title": "Determinants, Adjoint and Inverse",
          "label": "Ex 2.3",
          "q": [
           "3:iv",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "5:i",
           "5:ii",
           "5:iii",
           "5:iv",
           "6:",
           "7:i",
           "7:ii",
           "7:iii",
           "7:iv"
          ]
         },
         {
          "ex": "2.4",
          "file": "exercise-data/federal/11/math/ch2/ex2-4.json",
          "title": "Properties of Determinants",
          "label": "Ex 2.4",
          "q": [
           "1:i"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Properties of Determinants (continued)",
        "video": null,
        "groups": [
         {
          "ex": "2.4",
          "file": "exercise-data/federal/11/math/ch2/ex2-4.json",
          "title": "Properties of Determinants",
          "label": "Ex 2.4",
          "q": [
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "1:vii",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "2:v",
           "2:vi",
           "2:vii",
           "2:viii",
           "2:ix"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Properties of Determinants (continued) + Echelon Form, Rank and Inverse",
        "video": null,
        "groups": [
         {
          "ex": "2.4",
          "file": "exercise-data/federal/11/math/ch2/ex2-4.json",
          "title": "Properties of Determinants",
          "label": "Ex 2.4",
          "q": [
           "2:x"
          ]
         },
         {
          "ex": "2.5",
          "file": "exercise-data/federal/11/math/ch2/ex2-5.json",
          "title": "Echelon Form, Rank and Inverse",
          "label": "Ex 2.5",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Systems and Applications",
        "video": null,
        "groups": [
         {
          "ex": "2.6",
          "file": "exercise-data/federal/11/math/ch2/ex2-6.json",
          "title": "Systems and Applications",
          "label": "Ex 2.6",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "2:i",
           "2:ii",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "5:i",
           "5:ii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Systems and Applications (continued)",
        "video": null,
        "groups": [
         {
          "ex": "2.6",
          "file": "exercise-data/federal/11/math/ch2/ex2-6.json",
          "title": "Systems and Applications",
          "label": "Ex 2.6",
          "q": [
           "5:iii",
           "5:iv",
           "6:",
           "7:",
           "8:",
           "9:a",
           "9:b",
           "9:c",
           "10:",
           "11:",
           "12:",
           "13:",
           "14:i",
           "14:ii",
           "14:iii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Systems and Applications (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "2.6",
          "file": "exercise-data/federal/11/math/ch2/ex2-6.json",
          "title": "Systems and Applications",
          "label": "Ex 2.6",
          "q": [
           "14:iv"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch2/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "1:vii",
           "1:viii",
           "1:ix",
           "1:x",
           "2:",
           "3:",
           "4:",
           "5:"
          ]
         }
        ]
       }
      ],
      "weekTests": {
       "1": [
        {
         "key": "2",
         "label": "Test 2",
         "title": "Matrices and types",
         "file": "exercise-data/federal/11/math/ch2/tests/test2.json",
         "count": 16
        },
        {
         "key": "3",
         "label": "Test 3",
         "title": "Matrix algebra",
         "file": "exercise-data/federal/11/math/ch2/tests/test3.json",
         "count": 16
        },
        {
         "key": "4",
         "label": "Test 4",
         "title": "Determinants, adjoint and inverse",
         "file": "exercise-data/federal/11/math/ch2/tests/test4.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "5",
         "label": "Test 5",
         "title": "Properties, rank and systems",
         "file": "exercise-data/federal/11/math/ch2/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch2/tests/test1.json",
         "count": 16
        }
       ]
      }
     },
     {
      "n": 3,
      "title": "Vectors",
      "weeks": 2
     },
     {
      "n": 4,
      "title": "Sequences and Series",
      "weeks": 3
     },
     {
      "n": 5,
      "title": "Division of Polynomials",
      "weeks": 1
     },
     {
      "n": 6,
      "title": "Permutation and Combination",
      "weeks": 2
     },
     {
      "n": 7,
      "title": "Mathematical Induction and Binomial Theorem",
      "weeks": 2
     },
     {
      "n": 8,
      "title": "Fundamental Laws of Trigonometry",
      "weeks": 2.5
     },
     {
      "n": 9,
      "title": "Trigonometric Functions",
      "weeks": 2
     }
    ],
    "plusUpTo": 4
   }
  }
 }
};
