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
      "weeks": 2,
      "game": "chapter.html?ch=11/math/vectors",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Vectors and Geometry",
        "video": null,
        "groups": [
         {
          "ex": "3.1",
          "file": "exercise-data/federal/11/math/ch3/ex3-1.json",
          "title": "Vectors and Geometry",
          "label": "Ex 3.1",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "2:i",
           "2:ii",
           "3:i",
           "3:ii",
           "3:iii",
           "4:i",
           "4:ii",
           "5:i"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Vectors and Geometry (continued)",
        "video": null,
        "groups": [
         {
          "ex": "3.1",
          "file": "exercise-data/federal/11/math/ch3/ex3-1.json",
          "title": "Vectors and Geometry",
          "label": "Ex 3.1",
          "q": [
           "5:ii",
           "6:i",
           "6:ii",
           "7:i",
           "7:ii",
           "8:i",
           "8:ii",
           "9:i",
           "9:ii",
           "10:i",
           "10:ii",
           "11:",
           "12:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Vectors and Geometry (continued) + Dot Product",
        "video": null,
        "groups": [
         {
          "ex": "3.1",
          "file": "exercise-data/federal/11/math/ch3/ex3-1.json",
          "title": "Vectors and Geometry",
          "label": "Ex 3.1",
          "q": [
           "13:",
           "14:i",
           "14:ii",
           "15:",
           "16:"
          ]
         },
         {
          "ex": "3.2",
          "file": "exercise-data/federal/11/math/ch3/ex3-2.json",
          "title": "Dot Product",
          "label": "Ex 3.2",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "2:i",
           "2:ii",
           "2:iii"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Dot Product (continued)",
        "video": null,
        "groups": [
         {
          "ex": "3.2",
          "file": "exercise-data/federal/11/math/ch3/ex3-2.json",
          "title": "Dot Product",
          "label": "Ex 3.2",
          "q": [
           "2:iv",
           "2:v",
           "3:i",
           "3:ii",
           "3:iii",
           "4:",
           "5:i",
           "5:ii",
           "6:i",
           "6:ii",
           "7:i",
           "7:ii",
           "8:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Dot Product (continued)",
        "video": null,
        "groups": [
         {
          "ex": "3.2",
          "file": "exercise-data/federal/11/math/ch3/ex3-2.json",
          "title": "Dot Product",
          "label": "Ex 3.2",
          "q": [
           "9:i",
           "9:ii",
           "10:i",
           "10:ii",
           "11:i",
           "11:ii",
           "12:i",
           "12:ii",
           "13:i",
           "13:ii",
           "14:",
           "15:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Dot Product (continued) + Cross Product",
        "video": null,
        "groups": [
         {
          "ex": "3.2",
          "file": "exercise-data/federal/11/math/ch3/ex3-2.json",
          "title": "Dot Product",
          "label": "Ex 3.2",
          "q": [
           "16:"
          ]
         },
         {
          "ex": "3.3",
          "file": "exercise-data/federal/11/math/ch3/ex3-3.json",
          "title": "Cross Product",
          "label": "Ex 3.3",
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
           "5:i",
           "5:ii",
           "6:i"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Cross Product (continued)",
        "video": null,
        "groups": [
         {
          "ex": "3.3",
          "file": "exercise-data/federal/11/math/ch3/ex3-3.json",
          "title": "Cross Product",
          "label": "Ex 3.3",
          "q": [
           "6:ii",
           "7:i",
           "7:ii",
           "8:i",
           "8:ii",
           "9:i",
           "9:ii",
           "10:i",
           "10:ii",
           "11:i",
           "11:ii",
           "12:",
           "13:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Cross Product (continued) + Scalar Triple Product",
        "video": null,
        "groups": [
         {
          "ex": "3.3",
          "file": "exercise-data/federal/11/math/ch3/ex3-3.json",
          "title": "Cross Product",
          "label": "Ex 3.3",
          "q": [
           "14:i",
           "14:ii",
           "15:i",
           "15:ii",
           "16:",
           "17:"
          ]
         },
         {
          "ex": "3.4",
          "file": "exercise-data/federal/11/math/ch3/ex3-4.json",
          "title": "Scalar Triple Product",
          "label": "Ex 3.4",
          "q": [
           "1:i",
           "1:ii",
           "2:i",
           "2:ii",
           "3:i",
           "3:ii",
           "4:i"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Scalar Triple Product (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "3.4",
          "file": "exercise-data/federal/11/math/ch3/ex3-4.json",
          "title": "Scalar Triple Product",
          "label": "Ex 3.4",
          "q": [
           "4:ii",
           "5:i",
           "5:ii",
           "6:i",
           "6:ii",
           "7:i",
           "7:ii"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch3/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi"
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
          "file": "exercise-data/federal/11/math/ch3/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:vii",
           "1:viii",
           "1:ix",
           "1:x",
           "2:i",
           "2:ii",
           "3:",
           "4:",
           "5:",
           "6:",
           "7:",
           "8:",
           "9:"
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
         "title": "Vectors and geometry",
         "file": "exercise-data/federal/11/math/ch3/tests/test2.json",
         "count": 16
        },
        {
         "key": "3",
         "label": "Test 3",
         "title": "The dot product",
         "file": "exercise-data/federal/11/math/ch3/tests/test3.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "4",
         "label": "Test 4",
         "title": "The cross product",
         "file": "exercise-data/federal/11/math/ch3/tests/test4.json",
         "count": 16
        },
        {
         "key": "5",
         "label": "Test 5",
         "title": "Triple products and review",
         "file": "exercise-data/federal/11/math/ch3/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch3/tests/test1.json",
         "count": 16
        }
       ]
      }
     },
     {
      "n": 4,
      "title": "Sequences and Series",
      "weeks": 3,
      "game": "chapter.html?ch=11/math/sequences_and_series",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Sequences",
        "video": null,
        "groups": [
         {
          "ex": "4.1",
          "file": "exercise-data/federal/11/math/ch4/ex4-1.json",
          "title": "Sequences",
          "label": "Ex 4.1",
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
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Sequences (continued) + Arithmetic Sequence",
        "video": null,
        "groups": [
         {
          "ex": "4.1",
          "file": "exercise-data/federal/11/math/ch4/ex4-1.json",
          "title": "Sequences",
          "label": "Ex 4.1",
          "q": [
           "2:v",
           "2:vi",
           "2:vii",
           "2:viii",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv"
          ]
         },
         {
          "ex": "4.2",
          "file": "exercise-data/federal/11/math/ch4/ex4-2.json",
          "title": "Arithmetic Sequence",
          "label": "Ex 4.2",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "2:i"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Arithmetic Sequence (continued)",
        "video": null,
        "groups": [
         {
          "ex": "4.2",
          "file": "exercise-data/federal/11/math/ch4/ex4-2.json",
          "title": "Arithmetic Sequence",
          "label": "Ex 4.2",
          "q": [
           "2:ii",
           "2:iii",
           "2:iv",
           "3:",
           "4:",
           "5:",
           "6:",
           "7:",
           "8:",
           "9:",
           "10:",
           "11:",
           "12:",
           "13:i"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Arithmetic Sequence (continued) + Arithmetic Series",
        "video": null,
        "groups": [
         {
          "ex": "4.2",
          "file": "exercise-data/federal/11/math/ch4/ex4-2.json",
          "title": "Arithmetic Sequence",
          "label": "Ex 4.2",
          "q": [
           "13:ii",
           "13:iii",
           "13:iv",
           "14:",
           "15:",
           "16:",
           "17:"
          ]
         },
         {
          "ex": "4.3",
          "file": "exercise-data/federal/11/math/ch4/ex4-3.json",
          "title": "Arithmetic Series",
          "label": "Ex 4.3",
          "q": [
           "1:",
           "2:",
           "3:",
           "4:",
           "5:",
           "6:",
           "7:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Arithmetic Series (continued)",
        "video": null,
        "groups": [
         {
          "ex": "4.3",
          "file": "exercise-data/federal/11/math/ch4/ex4-3.json",
          "title": "Arithmetic Series",
          "label": "Ex 4.3",
          "q": [
           "8:",
           "9:",
           "10:",
           "11:",
           "12:",
           "13:",
           "14:",
           "15:",
           "16:",
           "17:",
           "18:",
           "19:",
           "20:",
           "21:",
           "22:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Arithmetic Series (continued) + Geometric Sequence",
        "video": null,
        "groups": [
         {
          "ex": "4.3",
          "file": "exercise-data/federal/11/math/ch4/ex4-3.json",
          "title": "Arithmetic Series",
          "label": "Ex 4.3",
          "q": [
           "23:",
           "24:",
           "25:",
           "26:"
          ]
         },
         {
          "ex": "4.4",
          "file": "exercise-data/federal/11/math/ch4/ex4-4.json",
          "title": "Geometric Sequence",
          "label": "Ex 4.4",
          "q": [
           "1:",
           "2:",
           "3:",
           "4:",
           "5:",
           "6:",
           "7:",
           "8:",
           "9:",
           "10:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Geometric Sequence (continued)",
        "video": null,
        "groups": [
         {
          "ex": "4.4",
          "file": "exercise-data/federal/11/math/ch4/ex4-4.json",
          "title": "Geometric Sequence",
          "label": "Ex 4.4",
          "q": [
           "11:",
           "12:",
           "13:",
           "14:",
           "15:",
           "16:",
           "17:",
           "18:",
           "19:",
           "20:",
           "21:",
           "22:",
           "23:",
           "24:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Geometric Sequence (continued) + Geometric Series",
        "video": null,
        "groups": [
         {
          "ex": "4.4",
          "file": "exercise-data/federal/11/math/ch4/ex4-4.json",
          "title": "Geometric Sequence",
          "label": "Ex 4.4",
          "q": [
           "25:",
           "26:",
           "27:",
           "28:",
           "29:",
           "30:"
          ]
         },
         {
          "ex": "4.5",
          "file": "exercise-data/federal/11/math/ch4/ex4-5.json",
          "title": "Geometric Series",
          "label": "Ex 4.5",
          "q": [
           "1:",
           "2:",
           "3:",
           "4:",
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
        "week": 2,
        "day": "Thursday",
        "title": "Geometric Series (continued) + Harmonic Sequence",
        "video": null,
        "groups": [
         {
          "ex": "4.5",
          "file": "exercise-data/federal/11/math/ch4/ex4-5.json",
          "title": "Geometric Series",
          "label": "Ex 4.5",
          "q": [
           "10:",
           "11:",
           "12:",
           "13:",
           "14:i",
           "14:ii",
           "14:iii",
           "14:iv",
           "14:v",
           "14:vi",
           "15:",
           "16:"
          ]
         },
         {
          "ex": "4.6",
          "file": "exercise-data/federal/11/math/ch4/ex4-6.json",
          "title": "Harmonic Sequence",
          "label": "Ex 4.6",
          "q": [
           "1:",
           "2:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Harmonic Sequence (continued) + Sigma Notation and Series",
        "video": null,
        "groups": [
         {
          "ex": "4.6",
          "file": "exercise-data/federal/11/math/ch4/ex4-6.json",
          "title": "Harmonic Sequence",
          "label": "Ex 4.6",
          "q": [
           "3:",
           "4:",
           "5:",
           "6:",
           "7:",
           "8:",
           "9:",
           "10:",
           "11:",
           "12:"
          ]
         },
         {
          "ex": "4.7",
          "file": "exercise-data/federal/11/math/ch4/ex4-7.json",
          "title": "Sigma Notation and Series",
          "label": "Ex 4.7",
          "q": [
           "1:",
           "2:",
           "3:",
           "4:"
          ]
         }
        ]
       },
       {
        "week": 3,
        "day": "Monday",
        "title": "Sigma Notation and Series (continued)",
        "video": null,
        "groups": [
         {
          "ex": "4.7",
          "file": "exercise-data/federal/11/math/ch4/ex4-7.json",
          "title": "Sigma Notation and Series",
          "label": "Ex 4.7",
          "q": [
           "5:",
           "6:",
           "7:",
           "8:",
           "9:",
           "10:",
           "11:",
           "12:",
           "13:",
           "14:",
           "15:",
           "16:",
           "17:",
           "18:",
           "19:"
          ]
         }
        ]
       },
       {
        "week": 3,
        "day": "Tuesday",
        "title": "Sigma Notation and Series (continued) + Applications",
        "video": null,
        "groups": [
         {
          "ex": "4.7",
          "file": "exercise-data/federal/11/math/ch4/ex4-7.json",
          "title": "Sigma Notation and Series",
          "label": "Ex 4.7",
          "q": [
           "20:",
           "21:",
           "22:",
           "23:",
           "24:",
           "25:",
           "26:",
           "27:",
           "28:",
           "29:",
           "30:"
          ]
         },
         {
          "ex": "4.8",
          "file": "exercise-data/federal/11/math/ch4/ex4-8.json",
          "title": "Applications",
          "label": "Ex 4.8",
          "q": [
           "1:",
           "2:",
           "3:"
          ]
         }
        ]
       },
       {
        "week": 3,
        "day": "Wednesday",
        "title": "Applications (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "4.8",
          "file": "exercise-data/federal/11/math/ch4/ex4-8.json",
          "title": "Applications",
          "label": "Ex 4.8",
          "q": [
           "4:",
           "5:",
           "6:",
           "7:",
           "8:",
           "9:",
           "10:",
           "11:",
           "12:",
           "13:",
           "14:"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch4/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:i",
           "1:ii",
           "1:iii"
          ]
         }
        ]
       },
       {
        "week": 3,
        "day": "Thursday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch4/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:iv",
           "1:v",
           "1:vi",
           "1:vii",
           "1:viii",
           "1:ix",
           "1:x",
           "1:xi",
           "1:xii",
           "1:xiii",
           "1:xiv",
           "1:xv",
           "1:xvi",
           "1:xvii",
           "1:xviii"
          ]
         }
        ]
       },
       {
        "week": 3,
        "day": "Friday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch4/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:xix",
           "1:xx",
           "2:",
           "3:",
           "4:",
           "5:",
           "6:",
           "7:",
           "8:",
           "9:",
           "10:i",
           "10:ii",
           "11:",
           "12:"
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
         "title": "Sequences and arithmetic sequences",
         "file": "exercise-data/federal/11/math/ch4/tests/test2.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "3",
         "label": "Test 3",
         "title": "Arithmetic series and geometric sequences",
         "file": "exercise-data/federal/11/math/ch4/tests/test3.json",
         "count": 16
        },
        {
         "key": "4",
         "label": "Test 4",
         "title": "Geometric series and harmonic sequences",
         "file": "exercise-data/federal/11/math/ch4/tests/test4.json",
         "count": 16
        }
       ],
       "3": [
        {
         "key": "5",
         "label": "Test 5",
         "title": "Sigma notation and applications",
         "file": "exercise-data/federal/11/math/ch4/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Book scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch4/tests/test1.json",
         "count": 16
        }
       ]
      }
     },
     {
      "n": 5,
      "title": "Division of Polynomials",
      "weeks": 1,
      "game": "chapter.html?ch=11/math/division_of_polynomials",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Remainder, Zeros and Factors",
        "video": null,
        "groups": [
         {
          "ex": "5.1",
          "file": "exercise-data/federal/11/math/ch5/ex5-1.json",
          "title": "Remainder, Zeros and Factors",
          "label": "Ex 5.1",
          "q": [
           "1:i",
           "1:ii",
           "2:",
           "3:",
           "4:",
           "5:",
           "6:",
           "7:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Remainder, Zeros and Factors (continued) + Factorization of a Cubic",
        "video": null,
        "groups": [
         {
          "ex": "5.1",
          "file": "exercise-data/federal/11/math/ch5/ex5-1.json",
          "title": "Remainder, Zeros and Factors",
          "label": "Ex 5.1",
          "q": [
           "8:",
           "9:",
           "10:"
          ]
         },
         {
          "ex": "5.2",
          "file": "exercise-data/federal/11/math/ch5/ex5-2.json",
          "title": "Factorization of a Cubic",
          "label": "Ex 5.2",
          "q": [
           "1:",
           "2:",
           "3:",
           "4:",
           "5:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Factorization of a Cubic (continued) + Applications",
        "video": null,
        "groups": [
         {
          "ex": "5.2",
          "file": "exercise-data/federal/11/math/ch5/ex5-2.json",
          "title": "Factorization of a Cubic",
          "label": "Ex 5.2",
          "q": [
           "6:",
           "7:",
           "8:"
          ]
         },
         {
          "ex": "5.3",
          "file": "exercise-data/federal/11/math/ch5/ex5-3.json",
          "title": "Applications",
          "label": "Ex 5.3",
          "q": [
           "1:",
           "2:",
           "3:",
           "4:",
           "5:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Applications (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "5.3",
          "file": "exercise-data/federal/11/math/ch5/ex5-3.json",
          "title": "Applications",
          "label": "Ex 5.3",
          "q": [
           "6:"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch5/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "1:vii"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch5/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:viii",
           "2:",
           "3:",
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
         "title": "Division and Remainder Theorem",
         "file": "exercise-data/federal/11/math/ch5/tests/test2.json",
         "count": 16
        },
        {
         "key": "3",
         "label": "Test 3",
         "title": "Factor Theorem and unknown constants",
         "file": "exercise-data/federal/11/math/ch5/tests/test3.json",
         "count": 16
        },
        {
         "key": "4",
         "label": "Test 4",
         "title": "Zeros and cubic factorisation",
         "file": "exercise-data/federal/11/math/ch5/tests/test4.json",
         "count": 16
        },
        {
         "key": "5",
         "label": "Test 5",
         "title": "Applications and review",
         "file": "exercise-data/federal/11/math/ch5/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch5/tests/test1.json",
         "count": 16
        }
       ]
      }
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
