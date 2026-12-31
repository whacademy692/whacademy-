/**
 * course-registry.js - W.H. Academy - data of the "Courses" tab. The engine is courses.js.
 * Same shape as ex-registry.js, so scope.js decides who sees which course.
 * A chapter with `days` is open; without it, it shows "Coming soon".
 * To add a lecture, put its YouTube address in that day's "video".
 */
window.WHA_COURSES = {
 "version": 1,
 "classes": {
  "9": {
   "math": {
    "name": "Mathematics",
    "code": "MATH",
    "chapters": [
     {
      "n": 1,
      "title": "Real Numbers",
      "weeks": 1,
      "game": "chapter.html?ch=9/math/real_numbers",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start, History of Numbers + Exercise 1.1",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/real-numbers.html#s10"
         },
         {
          "label": "History of Numbers",
          "href": "../notes/class-9/math/real-numbers.html#s11"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c1-th-sort",
          "label": "Sort a number into its sets"
         },
         {
          "id": "g9-math-c1-th-decimals",
          "label": "Make your own decimal"
         },
         {
          "id": "g9-math-c1-e11-q1i",
          "label": "Ex 1.1 · Q1 (i)"
         },
         {
          "id": "g9-math-c1-e11-q1ii",
          "label": "Ex 1.1 · Q1 (ii)"
         },
         {
          "id": "g9-math-c1-e11-q1iii",
          "label": "Ex 1.1 · Q1 (iii)"
         },
         {
          "id": "g9-math-c1-e11-q1iv",
          "label": "Ex 1.1 · Q1 (iv)"
         },
         {
          "id": "g9-math-c1-e11-q1v",
          "label": "Ex 1.1 · Q1 (v)"
         },
         {
          "id": "g9-math-c1-e11-q1vi",
          "label": "Ex 1.1 · Q1 (vi)"
         },
         {
          "id": "g9-math-c1-e11-q1vii",
          "label": "Ex 1.1 · Q1 (vii)"
         },
         {
          "id": "g9-math-c1-e11-q1viii",
          "label": "Ex 1.1 · Q1 (viii)"
         },
         {
          "id": "g9-math-c1-e11-q2i",
          "label": "Ex 1.1 · Q2 (i)"
         },
         {
          "id": "g9-math-c1-e11-q2ii",
          "label": "Ex 1.1 · Q2 (ii)"
         },
         {
          "id": "g9-math-c1-e11-q2iii",
          "label": "Ex 1.1 · Q2 (iii)"
         },
         {
          "id": "g9-math-c1-e11-q2iv",
          "label": "Ex 1.1 · Q2 (iv)"
         },
         {
          "id": "g9-math-c1-e11-q2v",
          "label": "Ex 1.1 · Q2 (v)"
         },
         {
          "id": "g9-math-c1-e11-q2vi",
          "label": "Ex 1.1 · Q2 (vi)"
         },
         {
          "id": "g9-math-c1-e11-q3i",
          "label": "Ex 1.1 · Q3 (i)"
         },
         {
          "id": "g9-math-c1-e11-q3ii",
          "label": "Ex 1.1 · Q3 (ii)"
         },
         {
          "id": "g9-math-c1-e11-q3iii",
          "label": "Ex 1.1 · Q3 (iii)"
         },
         {
          "id": "g9-math-c1-e11-q3iv",
          "label": "Ex 1.1 · Q3 (iv)"
         },
         {
          "id": "g9-math-c1-e11-q3v",
          "label": "Ex 1.1 · Q3 (v)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "The Real Number Family, Properties of Real Numbers + Exercise 1.1, Exercise 1.2",
        "video": null,
        "read": [
         {
          "label": "The Real Number Family",
          "href": "../notes/class-9/math/real-numbers.html#s12"
         },
         {
          "label": "Properties of Real Numbers",
          "href": "../notes/class-9/math/real-numbers.html#s13"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c1-th-sqrt-line",
          "label": "A square root on the number line"
         },
         {
          "id": "g9-math-c1-e11-q3vi",
          "label": "Ex 1.1 · Q3 (vi)"
         },
         {
          "id": "g9-math-c1-e11-q4i",
          "label": "Ex 1.1 · Q4 (i)"
         },
         {
          "id": "g9-math-c1-e11-q4ii",
          "label": "Ex 1.1 · Q4 (ii)"
         },
         {
          "id": "g9-math-c1-e11-q4iii",
          "label": "Ex 1.1 · Q4 (iii)"
         },
         {
          "id": "g9-math-c1-e11-q4iv",
          "label": "Ex 1.1 · Q4 (iv)"
         },
         {
          "id": "g9-math-c1-e11-q4v",
          "label": "Ex 1.1 · Q4 (v)"
         },
         {
          "id": "g9-math-c1-e11-q4vi",
          "label": "Ex 1.1 · Q4 (vi)"
         },
         {
          "id": "g9-math-c1-e11-q4vii",
          "label": "Ex 1.1 · Q4 (vii)"
         },
         {
          "id": "g9-math-c1-e11-q4viii",
          "label": "Ex 1.1 · Q4 (viii)"
         },
         {
          "id": "g9-math-c1-e12-q1i",
          "label": "Ex 1.2 · Q1 (i)"
         },
         {
          "id": "g9-math-c1-e12-q1ii",
          "label": "Ex 1.2 · Q1 (ii)"
         },
         {
          "id": "g9-math-c1-e12-q1iii",
          "label": "Ex 1.2 · Q1 (iii)"
         },
         {
          "id": "g9-math-c1-e12-q1iv",
          "label": "Ex 1.2 · Q1 (iv)"
         },
         {
          "id": "g9-math-c1-e12-q1v",
          "label": "Ex 1.2 · Q1 (v)"
         },
         {
          "id": "g9-math-c1-e12-q1vi",
          "label": "Ex 1.2 · Q1 (vi)"
         },
         {
          "id": "g9-math-c1-e12-q1vii",
          "label": "Ex 1.2 · Q1 (vii)"
         },
         {
          "id": "g9-math-c1-e12-q1viii",
          "label": "Ex 1.2 · Q1 (viii)"
         },
         {
          "id": "g9-math-c1-e12-q2i",
          "label": "Ex 1.2 · Q2 (i)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Radicals and Radicands, Laws of Exponents + Exercise 1.2",
        "video": null,
        "read": [
         {
          "label": "Radicals and Radicands",
          "href": "../notes/class-9/math/real-numbers.html#s14"
         },
         {
          "label": "Laws of Exponents",
          "href": "../notes/class-9/math/real-numbers.html#s15"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c1-th-flip",
          "label": "Why the sign turns round"
         },
         {
          "id": "g9-math-c1-th-interval",
          "label": "Draw an interval"
         },
         {
          "id": "g9-math-c1-e12-q2ii",
          "label": "Ex 1.2 · Q2 (ii)"
         },
         {
          "id": "g9-math-c1-e12-q2iii",
          "label": "Ex 1.2 · Q2 (iii)"
         },
         {
          "id": "g9-math-c1-e12-q2iv",
          "label": "Ex 1.2 · Q2 (iv)"
         },
         {
          "id": "g9-math-c1-e12-q2v",
          "label": "Ex 1.2 · Q2 (v)"
         },
         {
          "id": "g9-math-c1-e12-q2vi",
          "label": "Ex 1.2 · Q2 (vi)"
         },
         {
          "id": "g9-math-c1-e12-q3i",
          "label": "Ex 1.2 · Q3 (i)"
         },
         {
          "id": "g9-math-c1-e12-q3ii",
          "label": "Ex 1.2 · Q3 (ii)"
         },
         {
          "id": "g9-math-c1-e12-q3iii",
          "label": "Ex 1.2 · Q3 (iii)"
         },
         {
          "id": "g9-math-c1-e12-q3iv",
          "label": "Ex 1.2 · Q3 (iv)"
         },
         {
          "id": "g9-math-c1-e12-q3v",
          "label": "Ex 1.2 · Q3 (v)"
         },
         {
          "id": "g9-math-c1-e12-q3vi",
          "label": "Ex 1.2 · Q3 (vi)"
         },
         {
          "id": "g9-math-c1-e12-q4i",
          "label": "Ex 1.2 · Q4 (i)"
         },
         {
          "id": "g9-math-c1-e12-q4ii",
          "label": "Ex 1.2 · Q4 (ii)"
         },
         {
          "id": "g9-math-c1-e12-q4iii",
          "label": "Ex 1.2 · Q4 (iii)"
         },
         {
          "id": "g9-math-c1-e12-q4iv",
          "label": "Ex 1.2 · Q4 (iv)"
         },
         {
          "id": "g9-math-c1-e12-q4v",
          "label": "Ex 1.2 · Q4 (v)"
         },
         {
          "id": "g9-math-c1-e12-q4vi",
          "label": "Ex 1.2 · Q4 (vi)"
         },
         {
          "id": "g9-math-c1-e12-q4vii",
          "label": "Ex 1.2 · Q4 (vii)"
         },
         {
          "id": "g9-math-c1-e12-q5",
          "label": "Ex 1.2 · Q5"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Real Numbers in Daily Life, Chapter Summary + Exercise 1.3, Misc. Exercise 1",
        "video": null,
        "read": [
         {
          "label": "Real Numbers in Daily Life",
          "href": "../notes/class-9/math/real-numbers.html#s16"
         },
         {
          "label": "Chapter Summary",
          "href": "../notes/class-9/math/real-numbers.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c1-th-mn",
          "label": "What does b^(m/n) mean?"
         },
         {
          "id": "g9-math-c1-e13-q1",
          "label": "Ex 1.3 · Q1"
         },
         {
          "id": "g9-math-c1-e13-q2",
          "label": "Ex 1.3 · Q2"
         },
         {
          "id": "g9-math-c1-e13-q3",
          "label": "Ex 1.3 · Q3"
         },
         {
          "id": "g9-math-c1-e13-q4",
          "label": "Ex 1.3 · Q4"
         },
         {
          "id": "g9-math-c1-e13-q5",
          "label": "Ex 1.3 · Q5"
         },
         {
          "id": "g9-math-c1-e13-q6",
          "label": "Ex 1.3 · Q6"
         },
         {
          "id": "g9-math-c1-e13-q7",
          "label": "Ex 1.3 · Q7"
         },
         {
          "id": "g9-math-c1-e13-q8",
          "label": "Ex 1.3 · Q8"
         },
         {
          "id": "g9-math-c1-e13-q9",
          "label": "Ex 1.3 · Q9"
         },
         {
          "id": "g9-math-c1-e13-q10",
          "label": "Ex 1.3 · Q10"
         },
         {
          "id": "g9-math-c1-emisc-q1i",
          "label": "Q1 (i)"
         },
         {
          "id": "g9-math-c1-emisc-q1ii",
          "label": "Q1 (ii)"
         },
         {
          "id": "g9-math-c1-emisc-q1iii",
          "label": "Q1 (iii)"
         },
         {
          "id": "g9-math-c1-emisc-q1iv",
          "label": "Q1 (iv)"
         },
         {
          "id": "g9-math-c1-emisc-q1v",
          "label": "Q1 (v)"
         },
         {
          "id": "g9-math-c1-emisc-q1vi",
          "label": "Q1 (vi)"
         },
         {
          "id": "g9-math-c1-emisc-q1vii",
          "label": "Q1 (vii)"
         },
         {
          "id": "g9-math-c1-emisc-q1viii",
          "label": "Q1 (viii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Formula Sheet + Misc. Exercise 1",
        "video": null,
        "read": [
         {
          "label": "Formula Sheet",
          "href": "../notes/class-9/math/real-numbers.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c1-th-exp-laws",
          "label": "Laws of exponents with boxes"
         },
         {
          "id": "g9-math-c1-emisc-q1ix",
          "label": "Q1 (ix)"
         },
         {
          "id": "g9-math-c1-emisc-q1x",
          "label": "Q1 (x)"
         },
         {
          "id": "g9-math-c1-emisc-q1xi",
          "label": "Q1 (xi)"
         },
         {
          "id": "g9-math-c1-emisc-q2i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c1-emisc-q2ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c1-emisc-q2iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c1-emisc-q2iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c1-emisc-q3i",
          "label": "Q3 (i)"
         },
         {
          "id": "g9-math-c1-emisc-q3ii",
          "label": "Q3 (ii)"
         },
         {
          "id": "g9-math-c1-emisc-q3iii",
          "label": "Q3 (iii)"
         },
         {
          "id": "g9-math-c1-emisc-q3iv",
          "label": "Q3 (iv)"
         },
         {
          "id": "g9-math-c1-emisc-q3v",
          "label": "Q3 (v)"
         },
         {
          "id": "g9-math-c1-emisc-q4i",
          "label": "Q4 (i)"
         },
         {
          "id": "g9-math-c1-emisc-q4ii",
          "label": "Q4 (ii)"
         },
         {
          "id": "g9-math-c1-emisc-q5a",
          "label": "Q5 (a)"
         },
         {
          "id": "g9-math-c1-emisc-q5b",
          "label": "Q5 (b)"
         },
         {
          "id": "g9-math-c1-emisc-q5c",
          "label": "Q5 (c)"
         },
         {
          "id": "g9-math-c1-emisc-q5d",
          "label": "Q5 (d)"
         },
         {
          "id": "g9-math-c1-emisc-q5e",
          "label": "Q5 (e)"
         }
        ]
       }
      ]
     },
     {
      "n": 2,
      "title": "Logarithms",
      "weeks": 2,
      "game": "chapter.html?ch=9/math/logarithms",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "What You Need First + Book examples",
        "video": null,
        "read": [
         {
          "label": "What You Need First",
          "href": "../notes/class-9/math/logarithms.html#s20"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-pointjump",
          "label": "2.1 Decimal"
         },
         {
          "id": "g9-math-c2-ex1",
          "label": "Example 1"
         },
         {
          "id": "g9-math-c2-ex2",
          "label": "Example 2"
         },
         {
          "id": "g9-math-c2-ex3",
          "label": "Example 3"
         },
         {
          "id": "g9-math-c2-ex4",
          "label": "Example 4"
         },
         {
          "id": "g9-math-c2-ex5",
          "label": "Example 5"
         },
         {
          "id": "g9-math-c2-ex6",
          "label": "Example 6"
         },
         {
          "id": "g9-math-c2-ex7",
          "label": "Example 7"
         },
         {
          "id": "g9-math-c2-ex8",
          "label": "Example 8"
         },
         {
          "id": "g9-math-c2-ex9",
          "label": "Example 9"
         },
         {
          "id": "g9-math-c2-ex10",
          "label": "Example 10"
         },
         {
          "id": "g9-math-c2-ex11",
          "label": "Example 11"
         },
         {
          "id": "g9-math-c2-ex12",
          "label": "Example 12"
         },
         {
          "id": "g9-math-c2-ex13",
          "label": "Example 13"
         },
         {
          "id": "g9-math-c2-ex14",
          "label": "Example 14"
         },
         {
          "id": "g9-math-c2-ex15",
          "label": "Example 15"
         },
         {
          "id": "g9-math-c2-ex16",
          "label": "Example 16"
         },
         {
          "id": "g9-math-c2-ex17",
          "label": "Example 17"
         },
         {
          "id": "g9-math-c2-ex18",
          "label": "Example 18"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Scientific Notation + Book examples, Exercise 2.1, Exercise 2.2",
        "video": null,
        "read": [
         {
          "label": "Scientific Notation",
          "href": "../notes/class-9/math/logarithms.html#s21"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-mirror",
          "label": "2.2 Power"
         },
         {
          "id": "g9-math-c2-ex19",
          "label": "Example 19"
         },
         {
          "id": "g9-math-c2-ex20",
          "label": "Example 20"
         },
         {
          "id": "g9-math-c2-e21-q1-i",
          "label": "Q1 (i)"
         },
         {
          "id": "g9-math-c2-e21-q1-ii",
          "label": "Q1 (ii)"
         },
         {
          "id": "g9-math-c2-e21-q1-iii",
          "label": "Q1 (iii)"
         },
         {
          "id": "g9-math-c2-e21-q1-iv",
          "label": "Q1 (iv)"
         },
         {
          "id": "g9-math-c2-e21-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c2-e21-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c2-e21-q2-iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c2-e21-q2-iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c2-e21-q3-i",
          "label": "Q3 (i)"
         },
         {
          "id": "g9-math-c2-e21-q3-ii",
          "label": "Q3 (ii)"
         },
         {
          "id": "g9-math-c2-e21-q3-iii",
          "label": "Q3 (iii)"
         },
         {
          "id": "g9-math-c2-e21-q3-iv",
          "label": "Q3 (iv)"
         },
         {
          "id": "g9-math-c2-e21-q4",
          "label": "Q4"
         },
         {
          "id": "g9-math-c2-e21-q5",
          "label": "Q5"
         },
         {
          "id": "g9-math-c2-e22-q1-i",
          "label": "Q1 (i)"
         },
         {
          "id": "g9-math-c2-e22-q1-ii",
          "label": "Q1 (ii)"
         },
         {
          "id": "g9-math-c2-e22-q1-iii",
          "label": "Q1 (iii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Logarithms and Antilogarithms + Exercise 2.2",
        "video": null,
        "read": [
         {
          "label": "Logarithms and Antilogarithms",
          "href": "../notes/class-9/math/logarithms.html#s22"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-e22-q1-iv",
          "label": "Q1 (iv)"
         },
         {
          "id": "g9-math-c2-e22-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c2-e22-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c2-e22-q2-iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c2-e22-q2-iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c2-e22-q2-v",
          "label": "Q2 (v)"
         },
         {
          "id": "g9-math-c2-e22-q2-vi",
          "label": "Q2 (vi)"
         },
         {
          "id": "g9-math-c2-e22-q2-vii",
          "label": "Q2 (vii)"
         },
         {
          "id": "g9-math-c2-e22-q2-viii",
          "label": "Q2 (viii)"
         },
         {
          "id": "g9-math-c2-e22-q2-ix",
          "label": "Q2 (ix)"
         },
         {
          "id": "g9-math-c2-e22-q2-x",
          "label": "Q2 (x)"
         },
         {
          "id": "g9-math-c2-e22-q3-i",
          "label": "Q3 (i)"
         },
         {
          "id": "g9-math-c2-e22-q3-ii",
          "label": "Q3 (ii)"
         },
         {
          "id": "g9-math-c2-e22-q3-iii",
          "label": "Q3 (iii)"
         },
         {
          "id": "g9-math-c2-e22-q3-iv",
          "label": "Q3 (iv)"
         },
         {
          "id": "g9-math-c2-e22-q3-v",
          "label": "Q3 (v)"
         },
         {
          "id": "g9-math-c2-e22-q3-vi",
          "label": "Q3 (vi)"
         },
         {
          "id": "g9-math-c2-e22-q4-iii",
          "label": "Q4 (iii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Common and Natural Logarithms + Exercise 2.2, Exercise 2.3",
        "video": null,
        "read": [
         {
          "label": "Common and Natural Logarithms",
          "href": "../notes/class-9/math/logarithms.html#s23"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-tables",
          "label": "2.2 Log"
         },
         {
          "id": "g9-math-c2-e22-q4-iv",
          "label": "Q4 (iv)"
         },
         {
          "id": "g9-math-c2-e22-q4-v",
          "label": "Q4 (v)"
         },
         {
          "id": "g9-math-c2-e22-q4-vi",
          "label": "Q4 (vi)"
         },
         {
          "id": "g9-math-c2-e22-q4-vii",
          "label": "Q4 (vii)"
         },
         {
          "id": "g9-math-c2-e22-q4-viii",
          "label": "Q4 (viii)"
         },
         {
          "id": "g9-math-c2-e22-q4-ix",
          "label": "Q4 (ix)"
         },
         {
          "id": "g9-math-c2-e22-q4-x",
          "label": "Q4 (x)"
         },
         {
          "id": "g9-math-c2-e23-q1",
          "label": "Q1"
         },
         {
          "id": "g9-math-c2-e23-q2",
          "label": "Q2"
         },
         {
          "id": "g9-math-c2-e23-q3",
          "label": "Q3"
         },
         {
          "id": "g9-math-c2-e23-q4",
          "label": "Q4"
         },
         {
          "id": "g9-math-c2-e23-q5",
          "label": "Q5"
         },
         {
          "id": "g9-math-c2-e23-q6",
          "label": "Q6"
         },
         {
          "id": "g9-math-c2-e23-q7",
          "label": "Q7"
         },
         {
          "id": "g9-math-c2-e23-q8",
          "label": "Q8"
         },
         {
          "id": "g9-math-c2-e23-q9",
          "label": "Q9"
         },
         {
          "id": "g9-math-c2-e23-q10",
          "label": "Q10"
         },
         {
          "id": "g9-math-c2-e23-q11",
          "label": "Q11"
         },
         {
          "id": "g9-math-c2-e23-q12",
          "label": "Q12"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Exercise 2.3, Exercise 2.4",
        "video": null,
        "read": [],
        "anims": [
         {
          "id": "g9-math-c2-e23-q13",
          "label": "Q13"
         },
         {
          "id": "g9-math-c2-e23-q14",
          "label": "Q14"
         },
         {
          "id": "g9-math-c2-e23-q15",
          "label": "Q15"
         },
         {
          "id": "g9-math-c2-e24-q1",
          "label": "Q1"
         },
         {
          "id": "g9-math-c2-e24-q2",
          "label": "Q2"
         },
         {
          "id": "g9-math-c2-e24-q3",
          "label": "Q3"
         },
         {
          "id": "g9-math-c2-e24-q4",
          "label": "Q4"
         },
         {
          "id": "g9-math-c2-e24-q5",
          "label": "Q5"
         },
         {
          "id": "g9-math-c2-e24-q6",
          "label": "Q6"
         },
         {
          "id": "g9-math-c2-e24-q7",
          "label": "Q7"
         },
         {
          "id": "g9-math-c2-e24-q8",
          "label": "Q8"
         },
         {
          "id": "g9-math-c2-e24-q9",
          "label": "Q9"
         },
         {
          "id": "g9-math-c2-e24-q10",
          "label": "Q10"
         },
         {
          "id": "g9-math-c2-e24-q11",
          "label": "Q11"
         },
         {
          "id": "g9-math-c2-e24-q12",
          "label": "Q12"
         },
         {
          "id": "g9-math-c2-e24-q13",
          "label": "Q13"
         },
         {
          "id": "g9-math-c2-e24-q14",
          "label": "Q14"
         },
         {
          "id": "g9-math-c2-e24-q15",
          "label": "Q15"
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Laws of Logarithms + Exercise 2.5",
        "video": null,
        "read": [
         {
          "label": "Laws of Logarithms",
          "href": "../notes/class-9/math/logarithms.html#s24"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-sliderule",
          "label": "2.3 Slide"
         },
         {
          "id": "g9-math-c2-e25-q1-i",
          "label": "Q1 (i)"
         },
         {
          "id": "g9-math-c2-e25-q1-ii",
          "label": "Q1 (ii)"
         },
         {
          "id": "g9-math-c2-e25-q1-iii",
          "label": "Q1 (iii)"
         },
         {
          "id": "g9-math-c2-e25-q1-iv",
          "label": "Q1 (iv)"
         },
         {
          "id": "g9-math-c2-e25-q1-v",
          "label": "Q1 (v)"
         },
         {
          "id": "g9-math-c2-e25-q1-vi",
          "label": "Q1 (vi)"
         },
         {
          "id": "g9-math-c2-e25-q1-vii",
          "label": "Q1 (vii)"
         },
         {
          "id": "g9-math-c2-e25-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c2-e25-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c2-e25-q2-iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c2-e25-q2-iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c2-e25-q2-v",
          "label": "Q2 (v)"
         },
         {
          "id": "g9-math-c2-e25-q3-i",
          "label": "Q3 (i)"
         },
         {
          "id": "g9-math-c2-e25-q3-ii",
          "label": "Q3 (ii)"
         },
         {
          "id": "g9-math-c2-e25-q3-iii",
          "label": "Q3 (iii)"
         },
         {
          "id": "g9-math-c2-e25-q3-iv",
          "label": "Q3 (iv)"
         },
         {
          "id": "g9-math-c2-e25-q3-v",
          "label": "Q3 (v)"
         },
         {
          "id": "g9-math-c2-e25-q4-i",
          "label": "Q4 (i)"
         },
         {
          "id": "g9-math-c2-e25-q4-ii",
          "label": "Q4 (ii)"
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Applications of Logarithms + Exercise 2.5, Exercise 2.6",
        "video": null,
        "read": [
         {
          "label": "Applications of Logarithms",
          "href": "../notes/class-9/math/logarithms.html#s25"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-richter",
          "label": "2.5 Richter"
         },
         {
          "id": "g9-math-c2-e25-q4-iii",
          "label": "Q4 (iii)"
         },
         {
          "id": "g9-math-c2-e25-q4-iv",
          "label": "Q4 (iv)"
         },
         {
          "id": "g9-math-c2-e25-q4-v",
          "label": "Q4 (v)"
         },
         {
          "id": "g9-math-c2-e26-q1-i",
          "label": "Q1 (i)"
         },
         {
          "id": "g9-math-c2-e26-q1-ii",
          "label": "Q1 (ii)"
         },
         {
          "id": "g9-math-c2-e26-q1-iii",
          "label": "Q1 (iii)"
         },
         {
          "id": "g9-math-c2-e26-q1-iv",
          "label": "Q1 (iv)"
         },
         {
          "id": "g9-math-c2-e26-q1-v",
          "label": "Q1 (v)"
         },
         {
          "id": "g9-math-c2-e26-q1-vi",
          "label": "Q1 (vi)"
         },
         {
          "id": "g9-math-c2-e26-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c2-e26-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c2-e26-q2-iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c2-e26-q2-iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c2-e26-q2-v",
          "label": "Q2 (v)"
         },
         {
          "id": "g9-math-c2-e26-q2-vi",
          "label": "Q2 (vi)"
         },
         {
          "id": "g9-math-c2-e26-q2-vii",
          "label": "Q2 (vii)"
         },
         {
          "id": "g9-math-c2-e26-q2-viii",
          "label": "Q2 (viii)"
         },
         {
          "id": "g9-math-c2-e26-q3",
          "label": "Q3"
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Key Points + Miscellaneous Exercise 2",
        "video": null,
        "read": [
         {
          "label": "Key Points",
          "href": "../notes/class-9/math/logarithms.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-misc-q1-i",
          "label": "Q1 (i)"
         },
         {
          "id": "g9-math-c2-misc-q1-ii",
          "label": "Q1 (ii)"
         },
         {
          "id": "g9-math-c2-misc-q1-iii",
          "label": "Q1 (iii)"
         },
         {
          "id": "g9-math-c2-misc-q1-iv",
          "label": "Q1 (iv)"
         },
         {
          "id": "g9-math-c2-misc-q1-v",
          "label": "Q1 (v)"
         },
         {
          "id": "g9-math-c2-misc-q1-vi",
          "label": "Q1 (vi)"
         },
         {
          "id": "g9-math-c2-misc-q1-vii",
          "label": "Q1 (vii)"
         },
         {
          "id": "g9-math-c2-misc-q1-viii",
          "label": "Q1 (viii)"
         },
         {
          "id": "g9-math-c2-misc-q1-ix",
          "label": "Q1 (ix)"
         },
         {
          "id": "g9-math-c2-misc-q1-x",
          "label": "Q1 (x)"
         },
         {
          "id": "g9-math-c2-misc-q1-xi",
          "label": "Q1 (xi)"
         },
         {
          "id": "g9-math-c2-misc-q1-xii",
          "label": "Q1 (xii)"
         },
         {
          "id": "g9-math-c2-misc-q1-xiii",
          "label": "Q1 (xiii)"
         },
         {
          "id": "g9-math-c2-misc-q1-xiv",
          "label": "Q1 (xiv)"
         },
         {
          "id": "g9-math-c2-misc-q1-xv",
          "label": "Q1 (xv)"
         },
         {
          "id": "g9-math-c2-misc-q1-xvi",
          "label": "Q1 (xvi)"
         },
         {
          "id": "g9-math-c2-misc-q1-xvii",
          "label": "Q1 (xvii)"
         },
         {
          "id": "g9-math-c2-misc-q1-xviii",
          "label": "Q1 (xviii)"
         },
         {
          "id": "g9-math-c2-misc-q2-i",
          "label": "Q2 (i)"
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Formula Sheet + Miscellaneous Exercise 2, Practice set",
        "video": null,
        "read": [
         {
          "label": "Formula Sheet",
          "href": "../notes/class-9/math/logarithms.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c2-pipeline",
          "label": "2.4 Calculate"
         },
         {
          "id": "g9-math-c2-misc-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c2-misc-q2-iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c2-misc-q3-i",
          "label": "Q3 (i)"
         },
         {
          "id": "g9-math-c2-misc-q3-ii",
          "label": "Q3 (ii)"
         },
         {
          "id": "g9-math-c2-misc-q3-iii",
          "label": "Q3 (iii)"
         },
         {
          "id": "g9-math-c2-misc-q4-i",
          "label": "Q4 (i)"
         },
         {
          "id": "g9-math-c2-misc-q4-ii",
          "label": "Q4 (ii)"
         },
         {
          "id": "g9-math-c2-misc-q4-iii",
          "label": "Q4 (iii)"
         },
         {
          "id": "g9-math-c2-misc-q5-i",
          "label": "Q5 (i)"
         },
         {
          "id": "g9-math-c2-misc-q5-ii",
          "label": "Q5 (ii)"
         },
         {
          "id": "g9-math-c2-misc-q5-iii",
          "label": "Q5 (iii)"
         },
         {
          "id": "g9-math-c2-misc-q5-iv",
          "label": "Q5 (iv)"
         },
         {
          "id": "g9-math-c2-misc-q6-i",
          "label": "Q6 (i)"
         },
         {
          "id": "g9-math-c2-misc-q6-ii",
          "label": "Q6 (ii)"
         },
         {
          "id": "g9-math-c2-misc-q6-iii",
          "label": "Q6 (iii)"
         },
         {
          "id": "g9-math-c2-misc-q7",
          "label": "Q7"
         },
         {
          "id": "g9-math-c2-misc-q8",
          "label": "Q8"
         },
         {
          "id": "g9-math-c2-p1",
          "label": "P1"
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Practice set",
        "video": null,
        "read": [],
        "anims": [
         {
          "id": "g9-math-c2-p2",
          "label": "P2"
         },
         {
          "id": "g9-math-c2-p3",
          "label": "P3"
         },
         {
          "id": "g9-math-c2-p4",
          "label": "P4"
         },
         {
          "id": "g9-math-c2-p5",
          "label": "P5"
         },
         {
          "id": "g9-math-c2-p6",
          "label": "P6"
         },
         {
          "id": "g9-math-c2-p7",
          "label": "P7"
         },
         {
          "id": "g9-math-c2-p8",
          "label": "P8"
         },
         {
          "id": "g9-math-c2-p9",
          "label": "P9"
         },
         {
          "id": "g9-math-c2-p10",
          "label": "P10"
         },
         {
          "id": "g9-math-c2-p11",
          "label": "P11"
         },
         {
          "id": "g9-math-c2-p12",
          "label": "P12"
         },
         {
          "id": "g9-math-c2-p13",
          "label": "P13"
         },
         {
          "id": "g9-math-c2-p14",
          "label": "P14"
         },
         {
          "id": "g9-math-c2-p15",
          "label": "P15"
         },
         {
          "id": "g9-math-c2-p16",
          "label": "P16"
         },
         {
          "id": "g9-math-c2-p17",
          "label": "P17"
         },
         {
          "id": "g9-math-c2-p18",
          "label": "P18"
         },
         {
          "id": "g9-math-c2-p19",
          "label": "P19"
         },
         {
          "id": "g9-math-c2-p20",
          "label": "P20"
         }
        ]
       }
      ]
     },
     {
      "n": 3,
      "title": "Sets and Relations",
      "weeks": 1,
      "game": "chapter.html?ch=9/math/sets_and_relations",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start, Sets and How to Write Them + Exercise 3.1",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/sets-and-relations.html#s30"
         },
         {
          "label": "Sets and How to Write Them",
          "href": "../notes/class-9/math/sets-and-relations.html#s31"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c3-set-operations",
          "label": "Lab 1"
         },
         {
          "id": "g9-math-c3-region-tester",
          "label": "Lab 2"
         },
         {
          "id": "g9-math-c3-e31-q1i",
          "label": "Ex 3.1 · Q1 (i)"
         },
         {
          "id": "g9-math-c3-e31-q1ii",
          "label": "Ex 3.1 · Q1 (ii)"
         },
         {
          "id": "g9-math-c3-e31-q1iii",
          "label": "Ex 3.1 · Q1 (iii)"
         },
         {
          "id": "g9-math-c3-e31-q1iv",
          "label": "Ex 3.1 · Q1 (iv)"
         },
         {
          "id": "g9-math-c3-e31-q2i",
          "label": "Ex 3.1 · Q2 (i)"
         },
         {
          "id": "g9-math-c3-e31-q2ii",
          "label": "Ex 3.1 · Q2 (ii)"
         },
         {
          "id": "g9-math-c3-e31-q2iii",
          "label": "Ex 3.1 · Q2 (iii)"
         },
         {
          "id": "g9-math-c3-e31-q2iv",
          "label": "Ex 3.1 · Q2 (iv)"
         },
         {
          "id": "g9-math-c3-e31-q2v",
          "label": "Ex 3.1 · Q2 (v)"
         },
         {
          "id": "g9-math-c3-e31-q2vi",
          "label": "Ex 3.1 · Q2 (vi)"
         },
         {
          "id": "g9-math-c3-e31-q3i",
          "label": "Ex 3.1 · Q3 (i)"
         },
         {
          "id": "g9-math-c3-e31-q3ii",
          "label": "Ex 3.1 · Q3 (ii)"
         },
         {
          "id": "g9-math-c3-e31-q3iii",
          "label": "Ex 3.1 · Q3 (iii)"
         },
         {
          "id": "g9-math-c3-e31-q3iv",
          "label": "Ex 3.1 · Q3 (iv)"
         },
         {
          "id": "g9-math-c3-e31-q4i",
          "label": "Ex 3.1 · Q4 (i)"
         },
         {
          "id": "g9-math-c3-e31-q4ii",
          "label": "Ex 3.1 · Q4 (ii)"
         },
         {
          "id": "g9-math-c3-e31-q4iii",
          "label": "Ex 3.1 · Q4 (iii)"
         },
         {
          "id": "g9-math-c3-e31-q4iv",
          "label": "Ex 3.1 · Q4 (iv)"
         },
         {
          "id": "g9-math-c3-e31-q5i",
          "label": "Ex 3.1 · Q5 (i)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Venn Picture and Set Operations, Two Sets and Three Sets + Exercise 3.1, Exercise 3.2, Exercise 3.3",
        "video": null,
        "read": [
         {
          "label": "Venn Picture and Set Operations",
          "href": "../notes/class-9/math/sets-and-relations.html#s32"
         },
         {
          "label": "Two Sets and Three Sets",
          "href": "../notes/class-9/math/sets-and-relations.html#s33"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c3-law-overlay",
          "label": "Lab 3"
         },
         {
          "id": "g9-math-c3-e31-q5ii",
          "label": "Ex 3.1 · Q5 (ii)"
         },
         {
          "id": "g9-math-c3-e31-q6",
          "label": "Ex 3.1 · Q6"
         },
         {
          "id": "g9-math-c3-e31-q7",
          "label": "Ex 3.1 · Q7"
         },
         {
          "id": "g9-math-c3-e32-q1",
          "label": "Ex 3.2 · Q1"
         },
         {
          "id": "g9-math-c3-e32-q2",
          "label": "Ex 3.2 · Q2"
         },
         {
          "id": "g9-math-c3-e32-q3",
          "label": "Ex 3.2 · Q3"
         },
         {
          "id": "g9-math-c3-e32-q4",
          "label": "Ex 3.2 · Q4"
         },
         {
          "id": "g9-math-c3-e32-q5",
          "label": "Ex 3.2 · Q5"
         },
         {
          "id": "g9-math-c3-e32-q6",
          "label": "Ex 3.2 · Q6"
         },
         {
          "id": "g9-math-c3-e32-q7",
          "label": "Ex 3.2 · Q7"
         },
         {
          "id": "g9-math-c3-e32-q8",
          "label": "Ex 3.2 · Q8"
         },
         {
          "id": "g9-math-c3-e32-q9",
          "label": "Ex 3.2 · Q9"
         },
         {
          "id": "g9-math-c3-e32-q10",
          "label": "Ex 3.2 · Q10"
         },
         {
          "id": "g9-math-c3-e32-q11",
          "label": "Ex 3.2 · Q11"
         },
         {
          "id": "g9-math-c3-e32-q12",
          "label": "Ex 3.2 · Q12"
         },
         {
          "id": "g9-math-c3-e32-q13",
          "label": "Ex 3.2 · Q13"
         },
         {
          "id": "g9-math-c3-e32-q14",
          "label": "Ex 3.2 · Q14"
         },
         {
          "id": "g9-math-c3-e33-q1i",
          "label": "Ex 3.3 · Q1 (i)"
         },
         {
          "id": "g9-math-c3-e33-q1ii",
          "label": "Ex 3.3 · Q1 (ii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Associative and Distributive Laws, Real Problems with Venn Diagrams + Exercise 3.3, Exercise 3.4",
        "video": null,
        "read": [
         {
          "label": "Associative and Distributive Laws",
          "href": "../notes/class-9/math/sets-and-relations.html#s34"
         },
         {
          "label": "Real Problems with Venn Diagrams",
          "href": "../notes/class-9/math/sets-and-relations.html#s35"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c3-survey-filler",
          "label": "Lab 4"
         },
         {
          "id": "g9-math-c3-e33-q1iii",
          "label": "Ex 3.3 · Q1 (iii)"
         },
         {
          "id": "g9-math-c3-e33-q1iv",
          "label": "Ex 3.3 · Q1 (iv)"
         },
         {
          "id": "g9-math-c3-e33-q1v",
          "label": "Ex 3.3 · Q1 (v)"
         },
         {
          "id": "g9-math-c3-e33-q1vi",
          "label": "Ex 3.3 · Q1 (vi)"
         },
         {
          "id": "g9-math-c3-e33-q1vii",
          "label": "Ex 3.3 · Q1 (vii)"
         },
         {
          "id": "g9-math-c3-e33-q2i",
          "label": "Ex 3.3 · Q2 (i)"
         },
         {
          "id": "g9-math-c3-e33-q2ii",
          "label": "Ex 3.3 · Q2 (ii)"
         },
         {
          "id": "g9-math-c3-e33-q2iii",
          "label": "Ex 3.3 · Q2 (iii)"
         },
         {
          "id": "g9-math-c3-e33-q2iv",
          "label": "Ex 3.3 · Q2 (iv)"
         },
         {
          "id": "g9-math-c3-e33-q3",
          "label": "Ex 3.3 · Q3"
         },
         {
          "id": "g9-math-c3-e33-q4",
          "label": "Ex 3.3 · Q4"
         },
         {
          "id": "g9-math-c3-e33-q5i",
          "label": "Ex 3.3 · Q5 (i)"
         },
         {
          "id": "g9-math-c3-e33-q5ii",
          "label": "Ex 3.3 · Q5 (ii)"
         },
         {
          "id": "g9-math-c3-e33-q5iii",
          "label": "Ex 3.3 · Q5 (iii)"
         },
         {
          "id": "g9-math-c3-e33-q6i",
          "label": "Ex 3.3 · Q6 (i)"
         },
         {
          "id": "g9-math-c3-e33-q6ii",
          "label": "Ex 3.3 · Q6 (ii)"
         },
         {
          "id": "g9-math-c3-e33-q6iii",
          "label": "Ex 3.3 · Q6 (iii)"
         },
         {
          "id": "g9-math-c3-e33-q7i",
          "label": "Ex 3.3 · Q7 (i)"
         },
         {
          "id": "g9-math-c3-e33-q7ii",
          "label": "Ex 3.3 · Q7 (ii)"
         },
         {
          "id": "g9-math-c3-e33-q8",
          "label": "Ex 3.3 · Q8"
         },
         {
          "id": "g9-math-c3-e34-q1i",
          "label": "Ex 3.4 · Q1 (i)"
         },
         {
          "id": "g9-math-c3-e34-q1ii",
          "label": "Ex 3.4 · Q1 (ii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Ordered Pairs and Cartesian Product, Binary Relations + Exercise 3.4, Miscellaneous Exercise 3",
        "video": null,
        "read": [
         {
          "label": "Ordered Pairs and Cartesian Product",
          "href": "../notes/class-9/math/sets-and-relations.html#s36"
         },
         {
          "label": "Binary Relations",
          "href": "../notes/class-9/math/sets-and-relations.html#s37"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c3-pair-plotter",
          "label": "Lab 5"
         },
         {
          "id": "g9-math-c3-e34-q1iii",
          "label": "Ex 3.4 · Q1 (iii)"
         },
         {
          "id": "g9-math-c3-e34-q2i",
          "label": "Ex 3.4 · Q2 (i)"
         },
         {
          "id": "g9-math-c3-e34-q2ii",
          "label": "Ex 3.4 · Q2 (ii)"
         },
         {
          "id": "g9-math-c3-e34-q2iii",
          "label": "Ex 3.4 · Q2 (iii)"
         },
         {
          "id": "g9-math-c3-e34-q3",
          "label": "Ex 3.4 · Q3"
         },
         {
          "id": "g9-math-c3-e34-q4i",
          "label": "Ex 3.4 · Q4 (i)"
         },
         {
          "id": "g9-math-c3-e34-q4ii",
          "label": "Ex 3.4 · Q4 (ii)"
         },
         {
          "id": "g9-math-c3-e34-q4iii",
          "label": "Ex 3.4 · Q4 (iii)"
         },
         {
          "id": "g9-math-c3-e34-q4iv",
          "label": "Ex 3.4 · Q4 (iv)"
         },
         {
          "id": "g9-math-c3-e34-q4v",
          "label": "Ex 3.4 · Q4 (v)"
         },
         {
          "id": "g9-math-c3-e34-q4vi",
          "label": "Ex 3.4 · Q4 (vi)"
         },
         {
          "id": "g9-math-c3-e34-q5",
          "label": "Ex 3.4 · Q5"
         },
         {
          "id": "g9-math-c3-e34-q6",
          "label": "Ex 3.4 · Q6"
         },
         {
          "id": "g9-math-c3-e34-q7",
          "label": "Ex 3.4 · Q7"
         },
         {
          "id": "g9-math-c3-e34-q8i",
          "label": "Ex 3.4 · Q8 & Q9 (i)"
         },
         {
          "id": "g9-math-c3-e34-q8ii",
          "label": "Ex 3.4 · Q8 & Q9 (ii)"
         },
         {
          "id": "g9-math-c3-e34-q8iii",
          "label": "Ex 3.4 · Q8 & Q9 (iii)"
         },
         {
          "id": "g9-math-c3-e34-q8iv",
          "label": "Ex 3.4 · Q8 & Q9 (iv)"
         },
         {
          "id": "g9-math-c3-e34-q8v",
          "label": "Ex 3.4 · Q8 & Q9 (v)"
         },
         {
          "id": "g9-math-c3-misc-q1i",
          "label": "Misc · Q1 (i)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Chapter Summary, Key Points and Formulas + Miscellaneous Exercise 3",
        "video": null,
        "read": [
         {
          "label": "Chapter Summary",
          "href": "../notes/class-9/math/sets-and-relations.html#summary"
         },
         {
          "label": "Key Points and Formulas",
          "href": "../notes/class-9/math/sets-and-relations.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c3-relation-rule",
          "label": "Lab 6"
         },
         {
          "id": "g9-math-c3-misc-q1ii",
          "label": "Misc · Q1 (ii)"
         },
         {
          "id": "g9-math-c3-misc-q1iii",
          "label": "Misc · Q1 (iii)"
         },
         {
          "id": "g9-math-c3-misc-q1iv",
          "label": "Misc · Q1 (iv)"
         },
         {
          "id": "g9-math-c3-misc-q1v",
          "label": "Misc · Q1 (v)"
         },
         {
          "id": "g9-math-c3-misc-q1vi",
          "label": "Misc · Q1 (vi)"
         },
         {
          "id": "g9-math-c3-misc-q1vii",
          "label": "Misc · Q1 (vii)"
         },
         {
          "id": "g9-math-c3-misc-q1viii",
          "label": "Misc · Q1 (viii)"
         },
         {
          "id": "g9-math-c3-misc-q1ix",
          "label": "Misc · Q1 (ix)"
         },
         {
          "id": "g9-math-c3-misc-q1x",
          "label": "Misc · Q1 (x)"
         },
         {
          "id": "g9-math-c3-misc-q1xi",
          "label": "Misc · Q1 (xi)"
         },
         {
          "id": "g9-math-c3-misc-q2i",
          "label": "Misc · Q2 (i)"
         },
         {
          "id": "g9-math-c3-misc-q2ii",
          "label": "Misc · Q2 (ii)"
         },
         {
          "id": "g9-math-c3-misc-q2iii",
          "label": "Misc · Q2 (iii)"
         },
         {
          "id": "g9-math-c3-misc-q2iv",
          "label": "Misc · Q2 (iv)"
         },
         {
          "id": "g9-math-c3-misc-q2v",
          "label": "Misc · Q2 (v)"
         },
         {
          "id": "g9-math-c3-misc-q3",
          "label": "Misc · Q3"
         },
         {
          "id": "g9-math-c3-misc-q4",
          "label": "Misc · Q4"
         },
         {
          "id": "g9-math-c3-misc-q5",
          "label": "Misc · Q5"
         },
         {
          "id": "g9-math-c3-misc-q6",
          "label": "Misc · Q6"
         },
         {
          "id": "g9-math-c3-misc-q7i",
          "label": "Misc · Q7 (i)"
         },
         {
          "id": "g9-math-c3-misc-q7ii",
          "label": "Misc · Q7 (ii)"
         },
         {
          "id": "g9-math-c3-misc-q8",
          "label": "Misc · Q8"
         },
         {
          "id": "g9-math-c3-misc-q9",
          "label": "Misc · Q9"
         }
        ]
       }
      ]
     },
     {
      "n": 4,
      "title": "Factorization and Algebraic Manipulation",
      "weeks": 2,
      "game": "chapter.html?ch=9/math/factorization_and_algebraic_manipulation",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start + Worked examples",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#s40"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-tiles",
          "label": "Lab 1"
         },
         {
          "id": "g9-math-c4-ex01",
          "label": "Example 1"
         },
         {
          "id": "g9-math-c4-ex02a",
          "label": "Example 2 (a)"
         },
         {
          "id": "g9-math-c4-ex02b",
          "label": "Example 2 (b)"
         },
         {
          "id": "g9-math-c4-ex03",
          "label": "Example 3"
         },
         {
          "id": "g9-math-c4-ex04",
          "label": "Example 4"
         },
         {
          "id": "g9-math-c4-ex05a",
          "label": "Example 5 (a)"
         },
         {
          "id": "g9-math-c4-ex05b",
          "label": "Example 5 (b)"
         },
         {
          "id": "g9-math-c4-ex06",
          "label": "Example 6"
         },
         {
          "id": "g9-math-c4-ex07i",
          "label": "Example 7 (i)"
         },
         {
          "id": "g9-math-c4-ex07ii",
          "label": "Example 7 (ii)"
         },
         {
          "id": "g9-math-c4-ex07iii",
          "label": "Example 7 (iii)"
         },
         {
          "id": "g9-math-c4-ex08",
          "label": "Example 8"
         },
         {
          "id": "g9-math-c4-ex09",
          "label": "Example 9"
         },
         {
          "id": "g9-math-c4-ex10",
          "label": "Example 10"
         },
         {
          "id": "g9-math-c4-ex11",
          "label": "Example 11"
         },
         {
          "id": "g9-math-c4-ex12",
          "label": "Example 12"
         },
         {
          "id": "g9-math-c4-ex13",
          "label": "Example 13"
         },
         {
          "id": "g9-math-c4-ex14",
          "label": "Example 14"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Factorization + Worked examples",
        "video": null,
        "read": [
         {
          "label": "Factorization",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#s41"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-squares",
          "label": "Lab 2"
         },
         {
          "id": "g9-math-c4-ex15",
          "label": "Example 15"
         },
         {
          "id": "g9-math-c4-ex16",
          "label": "Example 16"
         },
         {
          "id": "g9-math-c4-ex17",
          "label": "Example 17"
         },
         {
          "id": "g9-math-c4-ex18",
          "label": "Example 18"
         },
         {
          "id": "g9-math-c4-ex19",
          "label": "Example 19"
         },
         {
          "id": "g9-math-c4-ex20",
          "label": "Example 20"
         },
         {
          "id": "g9-math-c4-ex21",
          "label": "Example 21"
         },
         {
          "id": "g9-math-c4-ex22",
          "label": "Example 22"
         },
         {
          "id": "g9-math-c4-ex23",
          "label": "Example 23"
         },
         {
          "id": "g9-math-c4-ex24",
          "label": "Example 24"
         },
         {
          "id": "g9-math-c4-ex25",
          "label": "Example 25"
         },
         {
          "id": "g9-math-c4-ex26",
          "label": "Example 26"
         },
         {
          "id": "g9-math-c4-ex27",
          "label": "Example 27"
         },
         {
          "id": "g9-math-c4-ex28",
          "label": "Example 28"
         },
         {
          "id": "g9-math-c4-ex29",
          "label": "Example 29"
         },
         {
          "id": "g9-math-c4-ex30",
          "label": "Example 30"
         },
         {
          "id": "g9-math-c4-ex31",
          "label": "Example 31"
         },
         {
          "id": "g9-math-c4-ex32",
          "label": "Example 32"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Substitution and Cubes + Worked examples, Exercise 4.1",
        "video": null,
        "read": [
         {
          "label": "Substitution and Cubes",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#s41b"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-ex33",
          "label": "Example 33"
         },
         {
          "id": "g9-math-c4-ex34",
          "label": "Example 34"
         },
         {
          "id": "g9-math-c4-e41-q1",
          "label": "Ex 4.1 · Q1"
         },
         {
          "id": "g9-math-c4-e41-q2",
          "label": "Ex 4.1 · Q2"
         },
         {
          "id": "g9-math-c4-e41-q3",
          "label": "Ex 4.1 · Q3"
         },
         {
          "id": "g9-math-c4-e41-q4",
          "label": "Ex 4.1 · Q4"
         },
         {
          "id": "g9-math-c4-e41-q5",
          "label": "Ex 4.1 · Q5"
         },
         {
          "id": "g9-math-c4-e41-q6",
          "label": "Ex 4.1 · Q6"
         },
         {
          "id": "g9-math-c4-e41-q7",
          "label": "Ex 4.1 · Q7"
         },
         {
          "id": "g9-math-c4-e41-q8",
          "label": "Ex 4.1 · Q8"
         },
         {
          "id": "g9-math-c4-e41-q9",
          "label": "Ex 4.1 · Q9"
         },
         {
          "id": "g9-math-c4-e41-q10",
          "label": "Ex 4.1 · Q10"
         },
         {
          "id": "g9-math-c4-e41-q11a",
          "label": "Ex 4.1 · Q11 (a)"
         },
         {
          "id": "g9-math-c4-e41-q11b",
          "label": "Ex 4.1 · Q11 (b)"
         },
         {
          "id": "g9-math-c4-e41-q12",
          "label": "Ex 4.1 · Q12"
         },
         {
          "id": "g9-math-c4-e41-q13",
          "label": "Ex 4.1 · Q13"
         },
         {
          "id": "g9-math-c4-e41-q14",
          "label": "Ex 4.1 · Q14"
         },
         {
          "id": "g9-math-c4-e41-q15",
          "label": "Ex 4.1 · Q15"
         },
         {
          "id": "g9-math-c4-e41-q16",
          "label": "Ex 4.1 · Q16"
         },
         {
          "id": "g9-math-c4-e41-q17",
          "label": "Ex 4.1 · Q17"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Highest Common Factor + Exercise 4.1, Exercise 4.2",
        "video": null,
        "read": [
         {
          "label": "Highest Common Factor",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#s42"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-midterm",
          "label": "Lab 3"
         },
         {
          "id": "g9-math-c4-e41-q18",
          "label": "Ex 4.1 · Q18"
         },
         {
          "id": "g9-math-c4-e41-q19",
          "label": "Ex 4.1 · Q19"
         },
         {
          "id": "g9-math-c4-e41-q20",
          "label": "Ex 4.1 · Q20"
         },
         {
          "id": "g9-math-c4-e41-q21",
          "label": "Ex 4.1 · Q21"
         },
         {
          "id": "g9-math-c4-e41-q22",
          "label": "Ex 4.1 · Q22"
         },
         {
          "id": "g9-math-c4-e41-q23",
          "label": "Ex 4.1 · Q23"
         },
         {
          "id": "g9-math-c4-e41-q24",
          "label": "Ex 4.1 · Q24"
         },
         {
          "id": "g9-math-c4-e41-q25",
          "label": "Ex 4.1 · Q25"
         },
         {
          "id": "g9-math-c4-e41-q26",
          "label": "Ex 4.1 · Q26"
         },
         {
          "id": "g9-math-c4-e41-q27",
          "label": "Ex 4.1 · Q27"
         },
         {
          "id": "g9-math-c4-e41-q28",
          "label": "Ex 4.1 · Q28"
         },
         {
          "id": "g9-math-c4-e41-q29",
          "label": "Ex 4.1 · Q29"
         },
         {
          "id": "g9-math-c4-e42-q1",
          "label": "Ex 4.2 · Q1"
         },
         {
          "id": "g9-math-c4-e42-q2",
          "label": "Ex 4.2 · Q2"
         },
         {
          "id": "g9-math-c4-e42-q3",
          "label": "Ex 4.2 · Q3"
         },
         {
          "id": "g9-math-c4-e42-q4",
          "label": "Ex 4.2 · Q4"
         },
         {
          "id": "g9-math-c4-e42-q5",
          "label": "Ex 4.2 · Q5"
         },
         {
          "id": "g9-math-c4-e42-q6",
          "label": "Ex 4.2 · Q6"
         },
         {
          "id": "g9-math-c4-e42-q7",
          "label": "Ex 4.2 · Q7"
         },
         {
          "id": "g9-math-c4-e42-q8",
          "label": "Ex 4.2 · Q8"
         },
         {
          "id": "g9-math-c4-e42-q9",
          "label": "Ex 4.2 · Q9"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Least Common Multiple + Exercise 4.2, Exercise 4.3",
        "video": null,
        "read": [
         {
          "label": "Least Common Multiple",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#s43"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-e42-q10",
          "label": "Ex 4.2 · Q10"
         },
         {
          "id": "g9-math-c4-e42-q11",
          "label": "Ex 4.2 · Q11"
         },
         {
          "id": "g9-math-c4-e42-q12",
          "label": "Ex 4.2 · Q12"
         },
         {
          "id": "g9-math-c4-e42-q13",
          "label": "Ex 4.2 · Q13"
         },
         {
          "id": "g9-math-c4-e42-q14",
          "label": "Ex 4.2 · Q14"
         },
         {
          "id": "g9-math-c4-e42-q15",
          "label": "Ex 4.2 · Q15"
         },
         {
          "id": "g9-math-c4-e42-q16",
          "label": "Ex 4.2 · Q16"
         },
         {
          "id": "g9-math-c4-e42-q17",
          "label": "Ex 4.2 · Q17"
         },
         {
          "id": "g9-math-c4-e42-q18",
          "label": "Ex 4.2 · Q18"
         },
         {
          "id": "g9-math-c4-e42-q19",
          "label": "Ex 4.2 · Q19"
         },
         {
          "id": "g9-math-c4-e42-q20",
          "label": "Ex 4.2 · Q20"
         },
         {
          "id": "g9-math-c4-e42-q21",
          "label": "Ex 4.2 · Q21"
         },
         {
          "id": "g9-math-c4-e42-q22",
          "label": "Ex 4.2 · Q22"
         },
         {
          "id": "g9-math-c4-e43-q1",
          "label": "Ex 4.3 · Q1"
         },
         {
          "id": "g9-math-c4-e43-q2",
          "label": "Ex 4.3 · Q2"
         },
         {
          "id": "g9-math-c4-e43-q3",
          "label": "Ex 4.3 · Q3"
         },
         {
          "id": "g9-math-c4-e43-q4",
          "label": "Ex 4.3 · Q4"
         },
         {
          "id": "g9-math-c4-e43-q5",
          "label": "Ex 4.3 · Q5"
         },
         {
          "id": "g9-math-c4-e43-q6",
          "label": "Ex 4.3 · Q6"
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Algebraic Fractions + Exercise 4.3, Exercise 4.4",
        "video": null,
        "read": [
         {
          "label": "Algebraic Fractions",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#s44"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-venn",
          "label": "Lab 4"
         },
         {
          "id": "g9-math-c4-e43-q7",
          "label": "Ex 4.3 · Q7"
         },
         {
          "id": "g9-math-c4-e43-q8",
          "label": "Ex 4.3 · Q8"
         },
         {
          "id": "g9-math-c4-e43-q9",
          "label": "Ex 4.3 · Q9"
         },
         {
          "id": "g9-math-c4-e44-q1",
          "label": "Ex 4.4 · Q1"
         },
         {
          "id": "g9-math-c4-e44-q2",
          "label": "Ex 4.4 · Q2"
         },
         {
          "id": "g9-math-c4-e44-q3",
          "label": "Ex 4.4 · Q3"
         },
         {
          "id": "g9-math-c4-e44-q4",
          "label": "Ex 4.4 · Q4"
         },
         {
          "id": "g9-math-c4-e44-q5",
          "label": "Ex 4.4 · Q5"
         },
         {
          "id": "g9-math-c4-e44-q6",
          "label": "Ex 4.4 · Q6"
         },
         {
          "id": "g9-math-c4-e44-q7",
          "label": "Ex 4.4 · Q7"
         },
         {
          "id": "g9-math-c4-e44-q8",
          "label": "Ex 4.4 · Q8"
         },
         {
          "id": "g9-math-c4-e44-q9",
          "label": "Ex 4.4 · Q9"
         },
         {
          "id": "g9-math-c4-e44-q10",
          "label": "Ex 4.4 · Q10"
         },
         {
          "id": "g9-math-c4-e44-q11",
          "label": "Ex 4.4 · Q11"
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Square Roots and Daily Life + Exercise 4.4, Exercise 4.5, Exercise 4.6",
        "video": null,
        "read": [
         {
          "label": "Square Roots and Daily Life",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#s45"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-divide",
          "label": "Lab 5"
         },
         {
          "id": "g9-math-c4-e44-q12",
          "label": "Ex 4.4 · Q12"
         },
         {
          "id": "g9-math-c4-e44-q13",
          "label": "Ex 4.4 · Q13"
         },
         {
          "id": "g9-math-c4-e44-q14",
          "label": "Ex 4.4 · Q14"
         },
         {
          "id": "g9-math-c4-e44-q15",
          "label": "Ex 4.4 · Q15"
         },
         {
          "id": "g9-math-c4-e45-q1i",
          "label": "Ex 4.5 · Q1 (i)"
         },
         {
          "id": "g9-math-c4-e45-q1ii",
          "label": "Ex 4.5 · Q1 (ii)"
         },
         {
          "id": "g9-math-c4-e45-q1iii",
          "label": "Ex 4.5 · Q1 (iii)"
         },
         {
          "id": "g9-math-c4-e45-q2",
          "label": "Ex 4.5 · Q2"
         },
         {
          "id": "g9-math-c4-e45-q3",
          "label": "Ex 4.5 · Q3"
         },
         {
          "id": "g9-math-c4-e45-q4",
          "label": "Ex 4.5 · Q4"
         },
         {
          "id": "g9-math-c4-e45-q5",
          "label": "Ex 4.5 · Q5"
         },
         {
          "id": "g9-math-c4-e45-q6",
          "label": "Ex 4.5 · Q6"
         },
         {
          "id": "g9-math-c4-e46-q1",
          "label": "Ex 4.6 · Q1"
         },
         {
          "id": "g9-math-c4-e46-q2",
          "label": "Ex 4.6 · Q2"
         },
         {
          "id": "g9-math-c4-e46-q3",
          "label": "Ex 4.6 · Q3"
         },
         {
          "id": "g9-math-c4-e46-q4",
          "label": "Ex 4.6 · Q4"
         },
         {
          "id": "g9-math-c4-e46-q5",
          "label": "Ex 4.6 · Q5"
         },
         {
          "id": "g9-math-c4-e46-q6",
          "label": "Ex 4.6 · Q6"
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Chapter Summary + Exercise 4.6, Exercise 4.7",
        "video": null,
        "read": [
         {
          "label": "Chapter Summary",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-e46-q7",
          "label": "Ex 4.6 · Q7"
         },
         {
          "id": "g9-math-c4-e46-q8",
          "label": "Ex 4.6 · Q8"
         },
         {
          "id": "g9-math-c4-e46-q9",
          "label": "Ex 4.6 · Q9"
         },
         {
          "id": "g9-math-c4-e46-q10",
          "label": "Ex 4.6 · Q10"
         },
         {
          "id": "g9-math-c4-e46-q11",
          "label": "Ex 4.6 · Q11"
         },
         {
          "id": "g9-math-c4-e46-q12",
          "label": "Ex 4.6 · Q12"
         },
         {
          "id": "g9-math-c4-e46-q13",
          "label": "Ex 4.6 · Q13"
         },
         {
          "id": "g9-math-c4-e47-q1",
          "label": "Ex 4.7 · Q1"
         },
         {
          "id": "g9-math-c4-e47-q2",
          "label": "Ex 4.7 · Q2"
         },
         {
          "id": "g9-math-c4-e47-q3",
          "label": "Ex 4.7 · Q3"
         },
         {
          "id": "g9-math-c4-e47-q4",
          "label": "Ex 4.7 · Q4"
         },
         {
          "id": "g9-math-c4-e47-q5",
          "label": "Ex 4.7 · Q5"
         },
         {
          "id": "g9-math-c4-e47-q6",
          "label": "Ex 4.7 · Q6"
         },
         {
          "id": "g9-math-c4-e47-q7",
          "label": "Ex 4.7 · Q7"
         },
         {
          "id": "g9-math-c4-e47-q8",
          "label": "Ex 4.7 · Q8"
         },
         {
          "id": "g9-math-c4-e47-q9",
          "label": "Ex 4.7 · Q9"
         },
         {
          "id": "g9-math-c4-e47-q10",
          "label": "Ex 4.7 · Q10"
         },
         {
          "id": "g9-math-c4-e47-q11",
          "label": "Ex 4.7 · Q11"
         },
         {
          "id": "g9-math-c4-e47-q12",
          "label": "Ex 4.7 · Q12"
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Formula Sheet + Exercise 4.7, Exercise 4.8, Miscellaneous Exercise 4",
        "video": null,
        "read": [
         {
          "label": "Formula Sheet",
          "href": "../notes/class-9/math/factorization-and-algebraic-manipulation.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c4-sqrt",
          "label": "Lab 6"
         },
         {
          "id": "g9-math-c4-e47-q13",
          "label": "Ex 4.7 · Q13"
         },
         {
          "id": "g9-math-c4-e47-q14",
          "label": "Ex 4.7 · Q14"
         },
         {
          "id": "g9-math-c4-e47-q15",
          "label": "Ex 4.7 · Q15"
         },
         {
          "id": "g9-math-c4-e47-q16",
          "label": "Ex 4.7 · Q16"
         },
         {
          "id": "g9-math-c4-e47-q17",
          "label": "Ex 4.7 · Q17"
         },
         {
          "id": "g9-math-c4-e48-q1",
          "label": "Ex 4.8 · Q1"
         },
         {
          "id": "g9-math-c4-e48-q2",
          "label": "Ex 4.8 · Q2"
         },
         {
          "id": "g9-math-c4-e48-q3",
          "label": "Ex 4.8 · Q3"
         },
         {
          "id": "g9-math-c4-e48-q4",
          "label": "Ex 4.8 · Q4"
         },
         {
          "id": "g9-math-c4-e48-q5",
          "label": "Ex 4.8 · Q5"
         },
         {
          "id": "g9-math-c4-e48-q6",
          "label": "Ex 4.8 · Q6"
         },
         {
          "id": "g9-math-c4-misc-q1p1",
          "label": "Misc · Q1 (i–v)"
         },
         {
          "id": "g9-math-c4-misc-q1p2",
          "label": "Misc · Q1 (vi–x)"
         },
         {
          "id": "g9-math-c4-misc-q1p3",
          "label": "Misc · Q1 (xi–xv)"
         },
         {
          "id": "g9-math-c4-misc-q1p4",
          "label": "Misc · Q1 (xvi–xx)"
         },
         {
          "id": "g9-math-c4-misc-q2",
          "label": "Misc · Q2"
         },
         {
          "id": "g9-math-c4-misc-q3",
          "label": "Misc · Q3"
         },
         {
          "id": "g9-math-c4-misc-q4",
          "label": "Misc · Q4"
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Miscellaneous Exercise 4",
        "video": null,
        "read": [],
        "anims": [
         {
          "id": "g9-math-c4-misc-q5",
          "label": "Misc · Q5"
         },
         {
          "id": "g9-math-c4-misc-q6",
          "label": "Misc · Q6"
         },
         {
          "id": "g9-math-c4-misc-q7",
          "label": "Misc · Q7"
         },
         {
          "id": "g9-math-c4-misc-q8",
          "label": "Misc · Q8"
         },
         {
          "id": "g9-math-c4-misc-q9",
          "label": "Misc · Q9"
         },
         {
          "id": "g9-math-c4-misc-q10",
          "label": "Misc · Q10"
         },
         {
          "id": "g9-math-c4-misc-q11",
          "label": "Misc · Q11"
         },
         {
          "id": "g9-math-c4-misc-q12",
          "label": "Misc · Q12"
         },
         {
          "id": "g9-math-c4-misc-q13",
          "label": "Misc · Q13"
         },
         {
          "id": "g9-math-c4-misc-q14",
          "label": "Misc · Q14"
         },
         {
          "id": "g9-math-c4-misc-q15",
          "label": "Misc · Q15"
         },
         {
          "id": "g9-math-c4-misc-q16i",
          "label": "Misc · Q16 (i)"
         },
         {
          "id": "g9-math-c4-misc-q16ii",
          "label": "Misc · Q16 (ii)"
         },
         {
          "id": "g9-math-c4-misc-q17",
          "label": "Misc · Q17"
         },
         {
          "id": "g9-math-c4-misc-q18",
          "label": "Misc · Q18"
         },
         {
          "id": "g9-math-c4-misc-q19",
          "label": "Misc · Q19"
         },
         {
          "id": "g9-math-c4-misc-q20",
          "label": "Misc · Q20"
         }
        ]
       }
      ]
     },
     {
      "n": 5,
      "title": "Linear Equations and Inequalities",
      "weeks": 1,
      "game": "chapter.html?ch=9/math/linear_equations_and_inequalities",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start, Linear Equations in One Variable + Exercise 5.1, Exercise 5.2",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/linear-equations-and-inequalities.html#s50"
         },
         {
          "label": "Linear Equations in One Variable",
          "href": "../notes/class-9/math/linear-equations-and-inequalities.html#s51"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c5-balance",
          "label": "Lab 1"
         },
         {
          "id": "g9-math-c5-lcm",
          "label": "Lab 2"
         },
         {
          "id": "g9-math-c5-e51-q1",
          "label": "Ex 5.1 · Q1"
         },
         {
          "id": "g9-math-c5-e51-q2",
          "label": "Ex 5.1 · Q2"
         },
         {
          "id": "g9-math-c5-e51-q3",
          "label": "Ex 5.1 · Q3"
         },
         {
          "id": "g9-math-c5-e51-q4",
          "label": "Ex 5.1 · Q4"
         },
         {
          "id": "g9-math-c5-e51-q5",
          "label": "Ex 5.1 · Q5"
         },
         {
          "id": "g9-math-c5-e51-q6",
          "label": "Ex 5.1 · Q6"
         },
         {
          "id": "g9-math-c5-e51-q7",
          "label": "Ex 5.1 · Q7"
         },
         {
          "id": "g9-math-c5-e51-q8",
          "label": "Ex 5.1 · Q8"
         },
         {
          "id": "g9-math-c5-e51-q9",
          "label": "Ex 5.1 · Q9"
         },
         {
          "id": "g9-math-c5-e51-q10",
          "label": "Ex 5.1 · Q10"
         },
         {
          "id": "g9-math-c5-e51-q11",
          "label": "Ex 5.1 · Q11"
         },
         {
          "id": "g9-math-c5-e51-q12",
          "label": "Ex 5.1 · Q12"
         },
         {
          "id": "g9-math-c5-e51-q13",
          "label": "Ex 5.1 · Q13"
         },
         {
          "id": "g9-math-c5-e52-q1",
          "label": "Ex 5.2 · Q1"
         },
         {
          "id": "g9-math-c5-e52-q2",
          "label": "Ex 5.2 · Q2"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Equations with Radicals + Exercise 5.2, Exercise 5.3",
        "video": null,
        "read": [
         {
          "label": "Equations with Radicals",
          "href": "../notes/class-9/math/linear-equations-and-inequalities.html#s52"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c5-extraneous",
          "label": "Lab 3"
         },
         {
          "id": "g9-math-c5-absexplorer",
          "label": "Lab 4"
         },
         {
          "id": "g9-math-c5-e52-q3",
          "label": "Ex 5.2 · Q3"
         },
         {
          "id": "g9-math-c5-e52-q4",
          "label": "Ex 5.2 · Q4"
         },
         {
          "id": "g9-math-c5-e52-q5",
          "label": "Ex 5.2 · Q5"
         },
         {
          "id": "g9-math-c5-e52-q6",
          "label": "Ex 5.2 · Q6"
         },
         {
          "id": "g9-math-c5-e52-q7",
          "label": "Ex 5.2 · Q7"
         },
         {
          "id": "g9-math-c5-e52-q8",
          "label": "Ex 5.2 · Q8"
         },
         {
          "id": "g9-math-c5-e52-q9",
          "label": "Ex 5.2 · Q9"
         },
         {
          "id": "g9-math-c5-e52-q10",
          "label": "Ex 5.2 · Q10"
         },
         {
          "id": "g9-math-c5-e52-q11",
          "label": "Ex 5.2 · Q11"
         },
         {
          "id": "g9-math-c5-e52-q12",
          "label": "Ex 5.2 · Q12"
         },
         {
          "id": "g9-math-c5-e52-q13",
          "label": "Ex 5.2 · Q13"
         },
         {
          "id": "g9-math-c5-e52-q14",
          "label": "Ex 5.2 · Q14"
         },
         {
          "id": "g9-math-c5-e52-q15",
          "label": "Ex 5.2 · Q15"
         },
         {
          "id": "g9-math-c5-e52-q16",
          "label": "Ex 5.2 · Q16"
         },
         {
          "id": "g9-math-c5-e53-q1",
          "label": "Ex 5.3 · Q1"
         },
         {
          "id": "g9-math-c5-e53-q2",
          "label": "Ex 5.3 · Q2"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Absolute Value Equations, Linear Inequalities + Exercise 5.3, Exercise 5.4",
        "video": null,
        "read": [
         {
          "label": "Absolute Value Equations",
          "href": "../notes/class-9/math/linear-equations-and-inequalities.html#s53"
         },
         {
          "label": "Linear Inequalities",
          "href": "../notes/class-9/math/linear-equations-and-inequalities.html#s54"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c5-veelab",
          "label": "Lab 5"
         },
         {
          "id": "g9-math-c5-e53-q3",
          "label": "Ex 5.3 · Q3"
         },
         {
          "id": "g9-math-c5-e53-q4",
          "label": "Ex 5.3 · Q4"
         },
         {
          "id": "g9-math-c5-e53-q5",
          "label": "Ex 5.3 · Q5"
         },
         {
          "id": "g9-math-c5-e53-q6",
          "label": "Ex 5.3 · Q6"
         },
         {
          "id": "g9-math-c5-e53-q7",
          "label": "Ex 5.3 · Q7"
         },
         {
          "id": "g9-math-c5-e53-q8",
          "label": "Ex 5.3 · Q8"
         },
         {
          "id": "g9-math-c5-e53-q9",
          "label": "Ex 5.3 · Q9"
         },
         {
          "id": "g9-math-c5-e53-q10",
          "label": "Ex 5.3 · Q10"
         },
         {
          "id": "g9-math-c5-e53-q11",
          "label": "Ex 5.3 · Q11"
         },
         {
          "id": "g9-math-c5-e53-q12",
          "label": "Ex 5.3 · Q12"
         },
         {
          "id": "g9-math-c5-e53-q13",
          "label": "Ex 5.3 · Q13"
         },
         {
          "id": "g9-math-c5-e53-q14",
          "label": "Ex 5.3 · Q14"
         },
         {
          "id": "g9-math-c5-e54-q1-a-i",
          "label": "Ex 5.4 · Q1 (a) (i)"
         },
         {
          "id": "g9-math-c5-e54-q1-a-ii",
          "label": "Ex 5.4 · Q1 (a) (ii)"
         },
         {
          "id": "g9-math-c5-e54-q1-a-iii",
          "label": "Ex 5.4 · Q1 (a) (iii)"
         },
         {
          "id": "g9-math-c5-e54-q1-a-iv",
          "label": "Ex 5.4 · Q1 (a) (iv)"
         },
         {
          "id": "g9-math-c5-e54-q1-a-v",
          "label": "Ex 5.4 · Q1 (a) (v)"
         },
         {
          "id": "g9-math-c5-e54-q1-b-i",
          "label": "Ex 5.4 · Q1 (b) (i)"
         },
         {
          "id": "g9-math-c5-e54-q1-b-ii",
          "label": "Ex 5.4 · Q1 (b) (ii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Chapter Summary + Exercise 5.4, Miscellaneous Exercise 5",
        "video": null,
        "read": [
         {
          "label": "Chapter Summary",
          "href": "../notes/class-9/math/linear-equations-and-inequalities.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c5-flip",
          "label": "Lab 6"
         },
         {
          "id": "g9-math-c5-andor",
          "label": "Lab 7"
         },
         {
          "id": "g9-math-c5-e54-q1-b-iii",
          "label": "Ex 5.4 · Q1 (b) (iii)"
         },
         {
          "id": "g9-math-c5-e54-q1-b-iv",
          "label": "Ex 5.4 · Q1 (b) (iv)"
         },
         {
          "id": "g9-math-c5-e54-q1-b-v",
          "label": "Ex 5.4 · Q1 (b) (v)"
         },
         {
          "id": "g9-math-c5-e54-q2",
          "label": "Ex 5.4 · Q2"
         },
         {
          "id": "g9-math-c5-e54-q3",
          "label": "Ex 5.4 · Q3"
         },
         {
          "id": "g9-math-c5-e54-q4",
          "label": "Ex 5.4 · Q4"
         },
         {
          "id": "g9-math-c5-e54-q5",
          "label": "Ex 5.4 · Q5"
         },
         {
          "id": "g9-math-c5-e54-q6",
          "label": "Ex 5.4 · Q6"
         },
         {
          "id": "g9-math-c5-e54-q7",
          "label": "Ex 5.4 · Q7"
         },
         {
          "id": "g9-math-c5-e54-q8",
          "label": "Ex 5.4 · Q8"
         },
         {
          "id": "g9-math-c5-e54-q9",
          "label": "Ex 5.4 · Q9"
         },
         {
          "id": "g9-math-c5-e54-q10",
          "label": "Ex 5.4 · Q10"
         },
         {
          "id": "g9-math-c5-e54-q11",
          "label": "Ex 5.4 · Q11"
         },
         {
          "id": "g9-math-c5-e54-q12",
          "label": "Ex 5.4 · Q12"
         },
         {
          "id": "g9-math-c5-misc-q1-i",
          "label": "Misc · Q1 (i)"
         },
         {
          "id": "g9-math-c5-misc-q1-ii",
          "label": "Misc · Q1 (ii)"
         },
         {
          "id": "g9-math-c5-misc-q1-iii",
          "label": "Misc · Q1 (iii)"
         },
         {
          "id": "g9-math-c5-misc-q1-iv",
          "label": "Misc · Q1 (iv)"
         },
         {
          "id": "g9-math-c5-misc-q1-v",
          "label": "Misc · Q1 (v)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Formula Sheet + Miscellaneous Exercise 5",
        "video": null,
        "read": [
         {
          "label": "Formula Sheet",
          "href": "../notes/class-9/math/linear-equations-and-inequalities.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c5-story",
          "label": "Lab 8"
         },
         {
          "id": "g9-math-c5-misc-q1-vi",
          "label": "Misc · Q1 (vi)"
         },
         {
          "id": "g9-math-c5-misc-q1-vii",
          "label": "Misc · Q1 (vii)"
         },
         {
          "id": "g9-math-c5-misc-q1-viii",
          "label": "Misc · Q1 (viii)"
         },
         {
          "id": "g9-math-c5-misc-q1-ix",
          "label": "Misc · Q1 (ix)"
         },
         {
          "id": "g9-math-c5-misc-q1-x",
          "label": "Misc · Q1 (x)"
         },
         {
          "id": "g9-math-c5-misc-q1-xi",
          "label": "Misc · Q1 (xi)"
         },
         {
          "id": "g9-math-c5-misc-q1-xii",
          "label": "Misc · Q1 (xii)"
         },
         {
          "id": "g9-math-c5-misc-q1-xiii",
          "label": "Misc · Q1 (xiii)"
         },
         {
          "id": "g9-math-c5-misc-q1-xiv",
          "label": "Misc · Q1 (xiv)"
         },
         {
          "id": "g9-math-c5-misc-q1-xv",
          "label": "Misc · Q1 (xv)"
         },
         {
          "id": "g9-math-c5-misc-q1-xvi",
          "label": "Misc · Q1 (xvi)"
         },
         {
          "id": "g9-math-c5-misc-q2",
          "label": "Misc · Q2"
         },
         {
          "id": "g9-math-c5-misc-q3",
          "label": "Misc · Q3"
         },
         {
          "id": "g9-math-c5-misc-q4",
          "label": "Misc · Q4"
         },
         {
          "id": "g9-math-c5-misc-q5",
          "label": "Misc · Q5"
         },
         {
          "id": "g9-math-c5-misc-q6",
          "label": "Misc · Q6"
         },
         {
          "id": "g9-math-c5-misc-q7",
          "label": "Misc · Q7"
         },
         {
          "id": "g9-math-c5-misc-q8",
          "label": "Misc · Q8"
         },
         {
          "id": "g9-math-c5-misc-q9",
          "label": "Misc · Q9"
         }
        ]
       }
      ]
     },
     {
      "n": 6,
      "title": "Trigonometry and Bearing",
      "weeks": 2,
      "game": "chapter.html?ch=9/math/trigonometry_and_bearing",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start + Exercise 6.1",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#s60"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-turn",
          "label": "Which way did it turn?"
         },
         {
          "id": "g9-math-c6-radian",
          "label": "Wrap the radius"
         },
         {
          "id": "g9-math-c6-e61-q1i",
          "label": "Ex 6.1 · Q1 (i)"
         },
         {
          "id": "g9-math-c6-e61-q1ii",
          "label": "Ex 6.1 · Q1 (ii)"
         },
         {
          "id": "g9-math-c6-e61-q1iii",
          "label": "Ex 6.1 · Q1 (iii)"
         },
         {
          "id": "g9-math-c6-e61-q1iv",
          "label": "Ex 6.1 · Q1 (iv)"
         },
         {
          "id": "g9-math-c6-e61-q2i",
          "label": "Ex 6.1 · Q2 (i)"
         },
         {
          "id": "g9-math-c6-e61-q2ii",
          "label": "Ex 6.1 · Q2 (ii)"
         },
         {
          "id": "g9-math-c6-e61-q2iii",
          "label": "Ex 6.1 · Q2 (iii)"
         },
         {
          "id": "g9-math-c6-e61-q2iv",
          "label": "Ex 6.1 · Q2 (iv)"
         },
         {
          "id": "g9-math-c6-e61-q3i",
          "label": "Ex 6.1 · Q3 (i)"
         },
         {
          "id": "g9-math-c6-e61-q3ii",
          "label": "Ex 6.1 · Q3 (ii)"
         },
         {
          "id": "g9-math-c6-e61-q3iii",
          "label": "Ex 6.1 · Q3 (iii)"
         },
         {
          "id": "g9-math-c6-e61-q3iv",
          "label": "Ex 6.1 · Q3 (iv)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Measurement of an Angle + Exercise 6.1",
        "video": null,
        "read": [
         {
          "label": "Measurement of an Angle",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#s61"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-pizza",
          "label": "Build a pizza slice"
         },
         {
          "id": "g9-math-c6-e61-q4i",
          "label": "Ex 6.1 · Q4 (i)"
         },
         {
          "id": "g9-math-c6-e61-q4ii",
          "label": "Ex 6.1 · Q4 (ii)"
         },
         {
          "id": "g9-math-c6-e61-q4iii",
          "label": "Ex 6.1 · Q4 (iii)"
         },
         {
          "id": "g9-math-c6-e61-q4iv",
          "label": "Ex 6.1 · Q4 (iv)"
         },
         {
          "id": "g9-math-c6-e61-q5i",
          "label": "Ex 6.1 · Q5 (i)"
         },
         {
          "id": "g9-math-c6-e61-q5ii",
          "label": "Ex 6.1 · Q5 (ii)"
         },
         {
          "id": "g9-math-c6-e61-q5iii",
          "label": "Ex 6.1 · Q5 (iii)"
         },
         {
          "id": "g9-math-c6-e61-q5iv",
          "label": "Ex 6.1 · Q5 (iv)"
         },
         {
          "id": "g9-math-c6-e61-q6i",
          "label": "Ex 6.1 · Q6 (i)"
         },
         {
          "id": "g9-math-c6-e61-q6ii",
          "label": "Ex 6.1 · Q6 (ii)"
         },
         {
          "id": "g9-math-c6-e61-q6iii",
          "label": "Ex 6.1 · Q6 (iii)"
         },
         {
          "id": "g9-math-c6-e61-q6iv",
          "label": "Ex 6.1 · Q6 (iv)"
         },
         {
          "id": "g9-math-c6-e61-q7i",
          "label": "Ex 6.1 · Q7 (i)"
         },
         {
          "id": "g9-math-c6-e61-q7ii",
          "label": "Ex 6.1 · Q7 (ii)"
         },
         {
          "id": "g9-math-c6-e61-q7iii",
          "label": "Ex 6.1 · Q7 (iii)"
         },
         {
          "id": "g9-math-c6-e61-q7iv",
          "label": "Ex 6.1 · Q7 (iv)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Sector of a Circle + Exercise 6.1, Exercise 6.2",
        "video": null,
        "read": [
         {
          "label": "Sector of a Circle",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#s62"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-coterm",
          "label": "Extra laps"
         },
         {
          "id": "g9-math-c6-e61-q7v",
          "label": "Ex 6.1 · Q7 (v)"
         },
         {
          "id": "g9-math-c6-e61-q7vi",
          "label": "Ex 6.1 · Q7 (vi)"
         },
         {
          "id": "g9-math-c6-e61-q7vii",
          "label": "Ex 6.1 · Q7 (vii)"
         },
         {
          "id": "g9-math-c6-e61-q7viii",
          "label": "Ex 6.1 · Q7 (viii)"
         },
         {
          "id": "g9-math-c6-e62-q1i",
          "label": "Ex 6.2 · Q1 (i)"
         },
         {
          "id": "g9-math-c6-e62-q1ii",
          "label": "Ex 6.2 · Q1 (ii)"
         },
         {
          "id": "g9-math-c6-e62-q1iii",
          "label": "Ex 6.2 · Q1 (iii)"
         },
         {
          "id": "g9-math-c6-e62-q2",
          "label": "Ex 6.2 · Q2"
         },
         {
          "id": "g9-math-c6-e62-q3i",
          "label": "Ex 6.2 · Q3 (i)"
         },
         {
          "id": "g9-math-c6-e62-q3ii",
          "label": "Ex 6.2 · Q3 (ii)"
         },
         {
          "id": "g9-math-c6-e62-q3iii",
          "label": "Ex 6.2 · Q3 (iii)"
         },
         {
          "id": "g9-math-c6-e62-q3iv",
          "label": "Ex 6.2 · Q3 (iv)"
         },
         {
          "id": "g9-math-c6-e62-q4i",
          "label": "Ex 6.2 · Q4 (i)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Trigonometric Ratios + Exercise 6.2, Exercise 6.3",
        "video": null,
        "read": [
         {
          "label": "Trigonometric Ratios",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#s63"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-sixratio",
          "label": "Six-Ratio Machine"
         },
         {
          "id": "g9-math-c6-e62-q4ii",
          "label": "Ex 6.2 · Q4 (ii)"
         },
         {
          "id": "g9-math-c6-e62-q4iii",
          "label": "Ex 6.2 · Q4 (iii)"
         },
         {
          "id": "g9-math-c6-e62-q4iv",
          "label": "Ex 6.2 · Q4 (iv)"
         },
         {
          "id": "g9-math-c6-e62-q5",
          "label": "Ex 6.2 · Q5"
         },
         {
          "id": "g9-math-c6-e62-q6",
          "label": "Ex 6.2 · Q6"
         },
         {
          "id": "g9-math-c6-e62-q7",
          "label": "Ex 6.2 · Q7"
         },
         {
          "id": "g9-math-c6-e62-q8i",
          "label": "Ex 6.2 · Q8 (i)"
         },
         {
          "id": "g9-math-c6-e62-q8ii",
          "label": "Ex 6.2 · Q8 (ii)"
         },
         {
          "id": "g9-math-c6-e62-q8iii",
          "label": "Ex 6.2 · Q8 (iii)"
         },
         {
          "id": "g9-math-c6-e63-q1",
          "label": "Ex 6.3 · Q1"
         },
         {
          "id": "g9-math-c6-e63-q2i",
          "label": "Ex 6.3 · Q2 (i)"
         },
         {
          "id": "g9-math-c6-e63-q2ii",
          "label": "Ex 6.3 · Q2 (ii)"
         },
         {
          "id": "g9-math-c6-e63-q2iii",
          "label": "Ex 6.3 · Q2 (iii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Trigonometric Identities + Exercise 6.3",
        "video": null,
        "read": [
         {
          "label": "Trigonometric Identities",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#s64"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-signs",
          "label": "Quadrant signs"
         },
         {
          "id": "g9-math-c6-e63-q2iv",
          "label": "Ex 6.3 · Q2 (iv)"
         },
         {
          "id": "g9-math-c6-e63-q2v",
          "label": "Ex 6.3 · Q2 (v)"
         },
         {
          "id": "g9-math-c6-e63-q3i",
          "label": "Ex 6.3 · Q3 (i)"
         },
         {
          "id": "g9-math-c6-e63-q3ii",
          "label": "Ex 6.3 · Q3 (ii)"
         },
         {
          "id": "g9-math-c6-e63-q3iii",
          "label": "Ex 6.3 · Q3 (iii)"
         },
         {
          "id": "g9-math-c6-e63-q3iv",
          "label": "Ex 6.3 · Q3 (iv)"
         },
         {
          "id": "g9-math-c6-e63-q3v",
          "label": "Ex 6.3 · Q3 (v)"
         },
         {
          "id": "g9-math-c6-e63-q4i",
          "label": "Ex 6.3 · Q4 (i)"
         },
         {
          "id": "g9-math-c6-e63-q4ii",
          "label": "Ex 6.3 · Q4 (ii)"
         },
         {
          "id": "g9-math-c6-e63-q4iii",
          "label": "Ex 6.3 · Q4 (iii)"
         },
         {
          "id": "g9-math-c6-e63-q4iv",
          "label": "Ex 6.3 · Q4 (iv)"
         },
         {
          "id": "g9-math-c6-e63-q4v",
          "label": "Ex 6.3 · Q4 (v)"
         },
         {
          "id": "g9-math-c6-e63-q5",
          "label": "Ex 6.3 · Q5"
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Angles of Elevation and Depression + Exercise 6.3, Exercise 6.4",
        "video": null,
        "read": [
         {
          "label": "Angles of Elevation and Depression",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#s65"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-identity",
          "label": "Two squares fill one"
         },
         {
          "id": "g9-math-c6-e63-q6",
          "label": "Ex 6.3 · Q6"
         },
         {
          "id": "g9-math-c6-e63-q7",
          "label": "Ex 6.3 · Q7"
         },
         {
          "id": "g9-math-c6-e64-q1i",
          "label": "Ex 6.4 · Q1 (i)"
         },
         {
          "id": "g9-math-c6-e64-q1ii",
          "label": "Ex 6.4 · Q1 (ii)"
         },
         {
          "id": "g9-math-c6-e64-q1iii",
          "label": "Ex 6.4 · Q1 (iii)"
         },
         {
          "id": "g9-math-c6-e64-q1iv",
          "label": "Ex 6.4 · Q1 (iv)"
         },
         {
          "id": "g9-math-c6-e64-q1v",
          "label": "Ex 6.4 · Q1 (v)"
         },
         {
          "id": "g9-math-c6-e64-q1vi",
          "label": "Ex 6.4 · Q1 (vi)"
         },
         {
          "id": "g9-math-c6-e64-q1vii",
          "label": "Ex 6.4 · Q1 (vii)"
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Bearing + Exercise 6.4, Exercise 6.5",
        "video": null,
        "read": [
         {
          "label": "Bearing",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#s66"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-elevation",
          "label": "Eyes up, eyes down"
         },
         {
          "id": "g9-math-c6-e64-q1viii",
          "label": "Ex 6.4 · Q1 (viii)"
         },
         {
          "id": "g9-math-c6-e64-q1ix",
          "label": "Ex 6.4 · Q1 (ix)"
         },
         {
          "id": "g9-math-c6-e64-q1x",
          "label": "Ex 6.4 · Q1 (x)"
         },
         {
          "id": "g9-math-c6-e64-q2",
          "label": "Ex 6.4 · Q2"
         },
         {
          "id": "g9-math-c6-e64-q3i",
          "label": "Ex 6.4 · Q3 (i)"
         },
         {
          "id": "g9-math-c6-e64-q3ii",
          "label": "Ex 6.4 · Q3 (ii)"
         },
         {
          "id": "g9-math-c6-e64-q3iii",
          "label": "Ex 6.4 · Q3 (iii)"
         },
         {
          "id": "g9-math-c6-e64-q4i",
          "label": "Ex 6.4 · Q4 (i)"
         },
         {
          "id": "g9-math-c6-e64-q4ii",
          "label": "Ex 6.4 · Q4 (ii)"
         },
         {
          "id": "g9-math-c6-e64-q4iii",
          "label": "Ex 6.4 · Q4 (iii)"
         },
         {
          "id": "g9-math-c6-e64-q4iv",
          "label": "Ex 6.4 · Q4 (iv)"
         },
         {
          "id": "g9-math-c6-e64-q4v",
          "label": "Ex 6.4 · Q4 (v)"
         },
         {
          "id": "g9-math-c6-e64-q5",
          "label": "Ex 6.4 · Q5"
         },
         {
          "id": "g9-math-c6-e65-q1",
          "label": "Ex 6.5 · Q1"
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Quick Summary + Exercise 6.5, Exercise 6.6",
        "video": null,
        "read": [
         {
          "label": "Quick Summary",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-compass",
          "label": "Captain’s compass"
         },
         {
          "id": "g9-math-c6-e65-q2",
          "label": "Ex 6.5 · Q2"
         },
         {
          "id": "g9-math-c6-e65-q3",
          "label": "Ex 6.5 · Q3"
         },
         {
          "id": "g9-math-c6-e65-q4",
          "label": "Ex 6.5 · Q4"
         },
         {
          "id": "g9-math-c6-e65-q5",
          "label": "Ex 6.5 · Q5"
         },
         {
          "id": "g9-math-c6-e65-q6",
          "label": "Ex 6.5 · Q6"
         },
         {
          "id": "g9-math-c6-e65-q7",
          "label": "Ex 6.5 · Q7"
         },
         {
          "id": "g9-math-c6-e65-q8",
          "label": "Ex 6.5 · Q8"
         },
         {
          "id": "g9-math-c6-e65-q9",
          "label": "Ex 6.5 · Q9"
         },
         {
          "id": "g9-math-c6-e65-q10",
          "label": "Ex 6.5 · Q10"
         },
         {
          "id": "g9-math-c6-e66-q1i",
          "label": "Ex 6.6 · Q1 (i)"
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Key Points and Formula Sheet + Exercise 6.6, Miscellaneous Exercise 6",
        "video": null,
        "read": [
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/math/trigonometry-and-bearing.html#formulas"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c6-journey",
          "label": "Treasure journey"
         },
         {
          "id": "g9-math-c6-e66-q1ii",
          "label": "Ex 6.6 · Q1 (ii)"
         },
         {
          "id": "g9-math-c6-e66-q1iii",
          "label": "Ex 6.6 · Q1 (iii)"
         },
         {
          "id": "g9-math-c6-e66-q2",
          "label": "Ex 6.6 · Q2"
         },
         {
          "id": "g9-math-c6-e66-q3",
          "label": "Ex 6.6 · Q3"
         },
         {
          "id": "g9-math-c6-e66-q4",
          "label": "Ex 6.6 · Q4"
         },
         {
          "id": "g9-math-c6-e66-q5",
          "label": "Ex 6.6 · Q5"
         },
         {
          "id": "g9-math-c6-e66-q6",
          "label": "Ex 6.6 · Q6"
         },
         {
          "id": "g9-math-c6-e66-q7",
          "label": "Ex 6.6 · Q7"
         },
         {
          "id": "g9-math-c6-e66-q8",
          "label": "Ex 6.6 · Q8"
         },
         {
          "id": "g9-math-c6-m6-q1i",
          "label": "Misc Ex 6 · Q1 (i)"
         },
         {
          "id": "g9-math-c6-m6-q1ii",
          "label": "Misc Ex 6 · Q1 (ii)"
         },
         {
          "id": "g9-math-c6-m6-q1iii",
          "label": "Misc Ex 6 · Q1 (iii)"
         },
         {
          "id": "g9-math-c6-m6-q1iv",
          "label": "Misc Ex 6 · Q1 (iv)"
         },
         {
          "id": "g9-math-c6-m6-q1v",
          "label": "Misc Ex 6 · Q1 (v)"
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Miscellaneous Exercise 6",
        "video": null,
        "read": [],
        "anims": [
         {
          "id": "g9-math-c6-ratio-rescue",
          "label": "Ratio Rescue"
         },
         {
          "id": "g9-math-c6-m6-q1vi",
          "label": "Misc Ex 6 · Q1 (vi)"
         },
         {
          "id": "g9-math-c6-m6-q1vii",
          "label": "Misc Ex 6 · Q1 (vii)"
         },
         {
          "id": "g9-math-c6-m6-q1viii",
          "label": "Misc Ex 6 · Q1 (viii)"
         },
         {
          "id": "g9-math-c6-m6-q1ix",
          "label": "Misc Ex 6 · Q1 (ix)"
         },
         {
          "id": "g9-math-c6-m6-q1x",
          "label": "Misc Ex 6 · Q1 (x)"
         },
         {
          "id": "g9-math-c6-m6-q1xi",
          "label": "Misc Ex 6 · Q1 (xi)"
         },
         {
          "id": "g9-math-c6-m6-q1xii",
          "label": "Misc Ex 6 · Q1 (xii)"
         },
         {
          "id": "g9-math-c6-m6-q1xiii",
          "label": "Misc Ex 6 · Q1 (xiii)"
         },
         {
          "id": "g9-math-c6-m6-q1xiv",
          "label": "Misc Ex 6 · Q1 (xiv)"
         },
         {
          "id": "g9-math-c6-m6-q1xv",
          "label": "Misc Ex 6 · Q1 (xv)"
         },
         {
          "id": "g9-math-c6-m6-q2",
          "label": "Misc Ex 6 · Q2"
         },
         {
          "id": "g9-math-c6-m6-q3",
          "label": "Misc Ex 6 · Q3"
         },
         {
          "id": "g9-math-c6-m6-q4",
          "label": "Misc Ex 6 · Q4"
         },
         {
          "id": "g9-math-c6-m6-q5",
          "label": "Misc Ex 6 · Q5"
         },
         {
          "id": "g9-math-c6-m6-q6",
          "label": "Misc Ex 6 · Q6"
         },
         {
          "id": "g9-math-c6-m6-q7",
          "label": "Misc Ex 6 · Q7"
         },
         {
          "id": "g9-math-c6-m6-q8",
          "label": "Misc Ex 6 · Q8"
         }
        ]
       }
      ]
     },
     {
      "n": 7,
      "title": "Coordinate Geometry",
      "weeks": 1,
      "game": "chapter.html?ch=9/math/coordinate_geometry",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start, Number Line Distance + Exercise 7.1",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/coordinate-geometry.html#s0"
         },
         {
          "label": "Number Line Distance",
          "href": "../notes/class-9/math/coordinate-geometry.html#s1"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c7-quadrant",
          "label": "Lab 1"
         },
         {
          "id": "g9-math-c7-numberline",
          "label": "Lab 2"
         },
         {
          "id": "g9-math-c7-e71-q1i",
          "label": "Ex 7.1 · Q1 (i)"
         },
         {
          "id": "g9-math-c7-e71-q1ii",
          "label": "Ex 7.1 · Q1 (ii)"
         },
         {
          "id": "g9-math-c7-e71-q1iii",
          "label": "Ex 7.1 · Q1 (iii)"
         },
         {
          "id": "g9-math-c7-e71-q1iv",
          "label": "Ex 7.1 · Q1 (iv)"
         },
         {
          "id": "g9-math-c7-e71-q1v",
          "label": "Ex 7.1 · Q1 (v)"
         },
         {
          "id": "g9-math-c7-e71-q1vi",
          "label": "Ex 7.1 · Q1 (vi)"
         },
         {
          "id": "g9-math-c7-e71-q1vii",
          "label": "Ex 7.1 · Q1 (vii)"
         },
         {
          "id": "g9-math-c7-e71-q1viii",
          "label": "Ex 7.1 · Q1 (viii)"
         },
         {
          "id": "g9-math-c7-e71-q1ix",
          "label": "Ex 7.1 · Q1 (ix)"
         },
         {
          "id": "g9-math-c7-e71-q1x",
          "label": "Ex 7.1 · Q1 (x)"
         },
         {
          "id": "g9-math-c7-e71-q2i",
          "label": "Ex 7.1 · Q2 (i)"
         },
         {
          "id": "g9-math-c7-e71-q2ii",
          "label": "Ex 7.1 · Q2 (ii)"
         },
         {
          "id": "g9-math-c7-e71-q2iii",
          "label": "Ex 7.1 · Q2 (iii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "The Distance Formula, Collinear Points + Exercise 7.1",
        "video": null,
        "read": [
         {
          "label": "The Distance Formula",
          "href": "../notes/class-9/math/coordinate-geometry.html#s2"
         },
         {
          "label": "Collinear Points",
          "href": "../notes/class-9/math/coordinate-geometry.html#s3"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c7-distance",
          "label": "Lab 3"
         },
         {
          "id": "g9-math-c7-collinear",
          "label": "Lab 4"
         },
         {
          "id": "g9-math-c7-e71-q2iv",
          "label": "Ex 7.1 · Q2 (iv)"
         },
         {
          "id": "g9-math-c7-e71-q2v",
          "label": "Ex 7.1 · Q2 (v)"
         },
         {
          "id": "g9-math-c7-e71-q2vi",
          "label": "Ex 7.1 · Q2 (vi)"
         },
         {
          "id": "g9-math-c7-e71-q3i",
          "label": "Ex 7.1 · Q3 (i)"
         },
         {
          "id": "g9-math-c7-e71-q3ii",
          "label": "Ex 7.1 · Q3 (ii)"
         },
         {
          "id": "g9-math-c7-e71-q3iii",
          "label": "Ex 7.1 · Q3 (iii)"
         },
         {
          "id": "g9-math-c7-e71-q3iv",
          "label": "Ex 7.1 · Q3 (iv)"
         },
         {
          "id": "g9-math-c7-e71-q3v",
          "label": "Ex 7.1 · Q3 (v)"
         },
         {
          "id": "g9-math-c7-e71-q3vi",
          "label": "Ex 7.1 · Q3 (vi)"
         },
         {
          "id": "g9-math-c7-e71-q4",
          "label": "Ex 7.1 · Q4"
         },
         {
          "id": "g9-math-c7-e71-q5",
          "label": "Ex 7.1 · Q5"
         },
         {
          "id": "g9-math-c7-e71-q6",
          "label": "Ex 7.1 · Q6"
         },
         {
          "id": "g9-math-c7-e71-q7",
          "label": "Ex 7.1 · Q7"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Shapes from Distances, The Mid-point + Exercise 7.1, Exercise 7.2, Miscellaneous Exercise 7",
        "video": null,
        "read": [
         {
          "label": "Shapes from Distances",
          "href": "../notes/class-9/math/coordinate-geometry.html#s4"
         },
         {
          "label": "The Mid-point",
          "href": "../notes/class-9/math/coordinate-geometry.html#s5"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c7-shapelab",
          "label": "Lab 5"
         },
         {
          "id": "g9-math-c7-e71-q8",
          "label": "Ex 7.1 · Q8"
         },
         {
          "id": "g9-math-c7-e71-q9",
          "label": "Ex 7.1 · Q9"
         },
         {
          "id": "g9-math-c7-e71-q10",
          "label": "Ex 7.1 · Q10"
         },
         {
          "id": "g9-math-c7-e72-q1i",
          "label": "Ex 7.2 · Q1 (i)"
         },
         {
          "id": "g9-math-c7-e72-q1ii",
          "label": "Ex 7.2 · Q1 (ii)"
         },
         {
          "id": "g9-math-c7-e72-q1iii",
          "label": "Ex 7.2 · Q1 (iii)"
         },
         {
          "id": "g9-math-c7-e72-q2",
          "label": "Ex 7.2 · Q2"
         },
         {
          "id": "g9-math-c7-e72-q3",
          "label": "Ex 7.2 · Q3"
         },
         {
          "id": "g9-math-c7-e72-q4",
          "label": "Ex 7.2 · Q4"
         },
         {
          "id": "g9-math-c7-e72-q5",
          "label": "Ex 7.2 · Q5"
         },
         {
          "id": "g9-math-c7-e72-q6",
          "label": "Ex 7.2 · Q6"
         },
         {
          "id": "g9-math-c7-e72-q7",
          "label": "Ex 7.2 · Q7"
         },
         {
          "id": "g9-math-c7-misc-q1i",
          "label": "Misc 7 · Q1 (i)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Real Life Applications, Chapter Summary + Miscellaneous Exercise 7",
        "video": null,
        "read": [
         {
          "label": "Real Life Applications",
          "href": "../notes/class-9/math/coordinate-geometry.html#s6"
         },
         {
          "label": "Chapter Summary",
          "href": "../notes/class-9/math/coordinate-geometry.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c7-midpoint",
          "label": "Lab 6"
         },
         {
          "id": "g9-math-c7-midsegment",
          "label": "Lab 7"
         },
         {
          "id": "g9-math-c7-misc-q1ii",
          "label": "Misc 7 · Q1 (ii)"
         },
         {
          "id": "g9-math-c7-misc-q1iii",
          "label": "Misc 7 · Q1 (iii)"
         },
         {
          "id": "g9-math-c7-misc-q1iv",
          "label": "Misc 7 · Q1 (iv)"
         },
         {
          "id": "g9-math-c7-misc-q1v",
          "label": "Misc 7 · Q1 (v)"
         },
         {
          "id": "g9-math-c7-misc-q1vi",
          "label": "Misc 7 · Q1 (vi)"
         },
         {
          "id": "g9-math-c7-misc-q1vii",
          "label": "Misc 7 · Q1 (vii)"
         },
         {
          "id": "g9-math-c7-misc-q1viii",
          "label": "Misc 7 · Q1 (viii)"
         },
         {
          "id": "g9-math-c7-misc-q1ix",
          "label": "Misc 7 · Q1 (ix)"
         },
         {
          "id": "g9-math-c7-misc-q1x",
          "label": "Misc 7 · Q1 (x)"
         },
         {
          "id": "g9-math-c7-misc-q1xi",
          "label": "Misc 7 · Q1 (xi)"
         },
         {
          "id": "g9-math-c7-misc-q1xii",
          "label": "Misc 7 · Q1 (xii)"
         },
         {
          "id": "g9-math-c7-misc-q1xiii",
          "label": "Misc 7 · Q1 (xiii)"
         },
         {
          "id": "g9-math-c7-misc-q1xiv",
          "label": "Misc 7 · Q1 (xiv)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Formula Sheet + Miscellaneous Exercise 7",
        "video": null,
        "read": [
         {
          "label": "Formula Sheet",
          "href": "../notes/class-9/math/coordinate-geometry.html#formula"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c7-lamppost",
          "label": "Lab 8"
         },
         {
          "id": "g9-math-c7-misc-q1xv",
          "label": "Misc 7 · Q1 (xv)"
         },
         {
          "id": "g9-math-c7-misc-q1xvi",
          "label": "Misc 7 · Q1 (xvi)"
         },
         {
          "id": "g9-math-c7-misc-q1xvii",
          "label": "Misc 7 · Q1 (xvii)"
         },
         {
          "id": "g9-math-c7-misc-q1xviii",
          "label": "Misc 7 · Q1 (xviii)"
         },
         {
          "id": "g9-math-c7-misc-q1xix",
          "label": "Misc 7 · Q1 (xix)"
         },
         {
          "id": "g9-math-c7-misc-q1xx",
          "label": "Misc 7 · Q1 (xx)"
         },
         {
          "id": "g9-math-c7-misc-q1xxi",
          "label": "Misc 7 · Q1 (xxi)"
         },
         {
          "id": "g9-math-c7-misc-q1xxii",
          "label": "Misc 7 · Q1 (xxii)"
         },
         {
          "id": "g9-math-c7-misc-q1xxiii",
          "label": "Misc 7 · Q1 (xxiii)"
         },
         {
          "id": "g9-math-c7-misc-q1xxiv",
          "label": "Misc 7 · Q1 (xxiv)"
         },
         {
          "id": "g9-math-c7-misc-q2",
          "label": "Misc 7 · Q2"
         },
         {
          "id": "g9-math-c7-misc-q3",
          "label": "Misc 7 · Q3"
         },
         {
          "id": "g9-math-c7-misc-q4",
          "label": "Misc 7 · Q4"
         }
        ]
       }
      ]
     },
     {
      "n": 8,
      "title": "Geometry of Straight Lines",
      "weeks": 1,
      "game": "chapter.html?ch=9/math/geometry_of_straight_lines",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start, Gradient of a Straight Line + Exercises",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#s80"
         },
         {
          "label": "Gradient of a Straight Line",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#s81"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c8-stairs-race",
          "label": "Race to the top"
         },
         {
          "id": "g9-math-c8-slope-explorer",
          "label": "Slope explorer"
         },
         {
          "id": "g9-math-c8-e81-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c8-e81-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c8-e81-q2-iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c8-e81-q2-iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c8-e81-q3-i",
          "label": "Q3 (i)"
         },
         {
          "id": "g9-math-c8-e81-q3-ii",
          "label": "Q3 (ii)"
         },
         {
          "id": "g9-math-c8-e81-q3-iii",
          "label": "Q3 (iii)"
         },
         {
          "id": "g9-math-c8-e81-q4-i",
          "label": "Q4 (i)"
         },
         {
          "id": "g9-math-c8-e81-q4-ii",
          "label": "Q4 (ii)"
         },
         {
          "id": "g9-math-c8-e81-q7",
          "label": "Q7"
         },
         {
          "id": "g9-math-c8-e81-q9",
          "label": "Q9"
         },
         {
          "id": "g9-math-c8-e81-q11",
          "label": "Q11"
         },
         {
          "id": "g9-math-c8-e81-q13",
          "label": "Q13"
         },
         {
          "id": "g9-math-c8-e82-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c8-e82-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c8-e82-q2-iii",
          "label": "Q2 (iii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Equations of Straight Lines, General Form + Exercises",
        "video": null,
        "read": [
         {
          "label": "Equations of Straight Lines",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#s82"
         },
         {
          "label": "General Form",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#s83"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c8-normal-radar",
          "label": "Perpendicular radar"
         },
         {
          "id": "g9-math-c8-form-switcher",
          "label": "One line, six names"
         },
         {
          "id": "g9-math-c8-e82-q2-iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c8-e82-q4-i",
          "label": "Q4 (i)"
         },
         {
          "id": "g9-math-c8-e82-q4-ii",
          "label": "Q4 (ii)"
         },
         {
          "id": "g9-math-c8-e82-q5-i",
          "label": "Q5 (i)"
         },
         {
          "id": "g9-math-c8-e82-q5-ii",
          "label": "Q5 (ii)"
         },
         {
          "id": "g9-math-c8-e82-q6-i",
          "label": "Q6 (i)"
         },
         {
          "id": "g9-math-c8-e82-q6-ii",
          "label": "Q6 (ii)"
         },
         {
          "id": "g9-math-c8-e82-q6-iii",
          "label": "Q6 (iii)"
         },
         {
          "id": "g9-math-c8-e82-q6-iv",
          "label": "Q6 (iv)"
         },
         {
          "id": "g9-math-c8-e82-q6-v",
          "label": "Q6 (v)"
         },
         {
          "id": "g9-math-c8-e82-q6-vi",
          "label": "Q6 (vi)"
         },
         {
          "id": "g9-math-c8-e82-q10-meda",
          "label": "Q10 median from A"
         },
         {
          "id": "g9-math-c8-e82-q10-medb",
          "label": "Q10 median from B"
         },
         {
          "id": "g9-math-c8-e82-q10-medc",
          "label": "Q10 median from C"
         },
         {
          "id": "g9-math-c8-e82-q10-alta",
          "label": "Q10 altitude from A"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Angle Between Two Lines, Intersection and Family of Lines + Exercises",
        "video": null,
        "read": [
         {
          "label": "Angle Between Two Lines",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#s84"
         },
         {
          "label": "Intersection and Family of Lines",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#s85"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c8-angle-l1-l2",
          "label": "Angle from l₁ to l₂"
         },
         {
          "id": "g9-math-c8-e82-q10-altb",
          "label": "Q10 altitude from B"
         },
         {
          "id": "g9-math-c8-e82-q10-altc",
          "label": "Q10 altitude from C"
         },
         {
          "id": "g9-math-c8-e83-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c8-e83-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c8-e83-q2-iii",
          "label": "Q2 (iii)"
         },
         {
          "id": "g9-math-c8-e83-q2-iv",
          "label": "Q2 (iv)"
         },
         {
          "id": "g9-math-c8-e83-q2-v",
          "label": "Q2 (v)"
         },
         {
          "id": "g9-math-c8-e83-q4-i",
          "label": "Q4 (i)"
         },
         {
          "id": "g9-math-c8-e83-q4-ii",
          "label": "Q4 (ii)"
         },
         {
          "id": "g9-math-c8-e83-q4-iii",
          "label": "Q4 (iii)"
         },
         {
          "id": "g9-math-c8-e83-q6-i",
          "label": "Q6 (i)"
         },
         {
          "id": "g9-math-c8-e83-q6-ii",
          "label": "Q6 (ii)"
         },
         {
          "id": "g9-math-c8-e83-q6-iii",
          "label": "Q6 (iii)"
         },
         {
          "id": "g9-math-c8-e83-q8",
          "label": "Q8"
         },
         {
          "id": "g9-math-c8-e83-q9-a",
          "label": "Q9 (a)"
         },
         {
          "id": "g9-math-c8-e83-q9-b",
          "label": "Q9 (b)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Real-World Problems, Chapter Summary + Exercises",
        "video": null,
        "read": [
         {
          "label": "Real-World Problems",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#s86"
         },
         {
          "label": "Chapter Summary",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c8-triangle-angles",
          "label": "Triangle angle lab"
         },
         {
          "id": "g9-math-c8-family-fan",
          "label": "Family of lines"
         },
         {
          "id": "g9-math-c8-e83-q11-a",
          "label": "Q11 (a)"
         },
         {
          "id": "g9-math-c8-e83-q11-b",
          "label": "Q11 (b)"
         },
         {
          "id": "g9-math-c8-e84-q2-i",
          "label": "Q2 (i)"
         },
         {
          "id": "g9-math-c8-e84-q2-ii",
          "label": "Q2 (ii)"
         },
         {
          "id": "g9-math-c8-e84-q5-i",
          "label": "Q5 (i)"
         },
         {
          "id": "g9-math-c8-e84-q5-ii",
          "label": "Q5 (ii)"
         },
         {
          "id": "g9-math-c8-e84-q5-iii",
          "label": "Q5 (iii)"
         },
         {
          "id": "g9-math-c8-e84-q5-iv",
          "label": "Q5 (iv)"
         },
         {
          "id": "g9-math-c8-e84-q7-i",
          "label": "Q7 (i)"
         },
         {
          "id": "g9-math-c8-e84-q7-ii",
          "label": "Q7 (ii)"
         },
         {
          "id": "g9-math-c8-e84-q7-iii",
          "label": "Q7 (iii)"
         },
         {
          "id": "g9-math-c8-e84-q9-ii",
          "label": "Q9 (ii)"
         },
         {
          "id": "g9-math-c8-e84-q9-i",
          "label": "Q9 (i)"
         },
         {
          "id": "g9-math-c8-e84-q9-iii",
          "label": "Q9 (iii)"
         },
         {
          "id": "g9-math-c8-e84-q10",
          "label": "Q10"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Key Points and Formula Sheet + Exercises",
        "video": null,
        "read": [
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/math/geometry-of-straight-lines.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c8-fare-line",
          "label": "Fare and plan builder"
         },
         {
          "id": "g9-math-c8-m8-q1-viii",
          "label": "Q1 (viii)"
         },
         {
          "id": "g9-math-c8-m8-q1-ix",
          "label": "Q1 (ix)"
         },
         {
          "id": "g9-math-c8-m8-q1-x",
          "label": "Q1 (x)"
         },
         {
          "id": "g9-math-c8-m8-q1-xi",
          "label": "Q1 (xi)"
         },
         {
          "id": "g9-math-c8-m8-q1-xii",
          "label": "Q1 (xii)"
         },
         {
          "id": "g9-math-c8-m8-q1-xiii",
          "label": "Q1 (xiii)"
         },
         {
          "id": "g9-math-c8-m8-q1-xiv",
          "label": "Q1 (xiv)"
         },
         {
          "id": "g9-math-c8-m8-q3",
          "label": "Q3"
         },
         {
          "id": "g9-math-c8-m8-q5-i",
          "label": "Q5 (i)"
         },
         {
          "id": "g9-math-c8-m8-q5-ii",
          "label": "Q5 (ii)"
         },
         {
          "id": "g9-math-c8-m8-q8-i",
          "label": "Q8 (i)"
         },
         {
          "id": "g9-math-c8-m8-q8-ii",
          "label": "Q8 (ii)"
         },
         {
          "id": "g9-math-c8-m8-q8-iii",
          "label": "Q8 (iii)"
         },
         {
          "id": "g9-math-c8-m8-q8-iv",
          "label": "Q8 (iv)"
         },
         {
          "id": "g9-math-c8-m8-q10",
          "label": "Q10"
         },
         {
          "id": "g9-math-c8-m8-q11",
          "label": "Q11"
         }
        ]
       }
      ]
     },
     {
      "n": 9,
      "title": "Geometry and Polygons",
      "weeks": 2,
      "game": "chapter.html?ch=9/math/geometry_and_polygons",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Before You Start + Exercise 9.1, Exercise 9.2",
        "video": null,
        "read": [
         {
          "label": "Before You Start",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s90"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-scale",
          "label": "Lab 1"
         },
         {
          "id": "g9-math-c9-e91-q1",
          "label": "Ex 9.1 Q1"
         },
         {
          "id": "g9-math-c9-e91-q2",
          "label": "Ex 9.1 Q2"
         },
         {
          "id": "g9-math-c9-e91-q3",
          "label": "Ex 9.1 Q3"
         },
         {
          "id": "g9-math-c9-e91-q4",
          "label": "Ex 9.1 Q4"
         },
         {
          "id": "g9-math-c9-e91-q5",
          "label": "Ex 9.1 Q5"
         },
         {
          "id": "g9-math-c9-e91-q6",
          "label": "Ex 9.1 Q6"
         },
         {
          "id": "g9-math-c9-e91-q7",
          "label": "Ex 9.1 Q7"
         },
         {
          "id": "g9-math-c9-e92-q1-i",
          "label": "Ex 9.2 Q1(i)"
         },
         {
          "id": "g9-math-c9-e92-q1-ii",
          "label": "Ex 9.2 Q1(ii)"
         },
         {
          "id": "g9-math-c9-e92-q1-iii",
          "label": "Ex 9.2 Q1(iii)"
         },
         {
          "id": "g9-math-c9-e92-q1-iv",
          "label": "Ex 9.2 Q1(iv)"
         },
         {
          "id": "g9-math-c9-e92-q1-v",
          "label": "Ex 9.2 Q1(v)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Reasoning and Proof + Exercise 9.2",
        "video": null,
        "read": [
         {
          "label": "Reasoning and Proof",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s91"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-parallel",
          "label": "Lab 2"
         },
         {
          "id": "g9-math-c9-e92-q1-vi",
          "label": "Ex 9.2 Q1(vi)"
         },
         {
          "id": "g9-math-c9-e92-q1-vii",
          "label": "Ex 9.2 Q1(vii)"
         },
         {
          "id": "g9-math-c9-e92-q2-i",
          "label": "Ex 9.2 Q2(i)"
         },
         {
          "id": "g9-math-c9-e92-q2-ii",
          "label": "Ex 9.2 Q2(ii)"
         },
         {
          "id": "g9-math-c9-e92-q2-iii",
          "label": "Ex 9.2 Q2(iii)"
         },
         {
          "id": "g9-math-c9-e92-q2-iv",
          "label": "Ex 9.2 Q2(iv)"
         },
         {
          "id": "g9-math-c9-e92-q2-v",
          "label": "Ex 9.2 Q2(v)"
         },
         {
          "id": "g9-math-c9-e92-q2-vi",
          "label": "Ex 9.2 Q2(vi)"
         },
         {
          "id": "g9-math-c9-e92-q2-vii",
          "label": "Ex 9.2 Q2(vii)"
         },
         {
          "id": "g9-math-c9-e92-q3",
          "label": "Ex 9.2 Q3"
         },
         {
          "id": "g9-math-c9-e92-q4",
          "label": "Ex 9.2 Q4"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Similar Polygons + Exercise 9.2, Exercise 9.3",
        "video": null,
        "read": [
         {
          "label": "Similar Polygons",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s92"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-area",
          "label": "Lab 3"
         },
         {
          "id": "g9-math-c9-e92-q5",
          "label": "Ex 9.2 Q5"
         },
         {
          "id": "g9-math-c9-e92-q6",
          "label": "Ex 9.2 Q6"
         },
         {
          "id": "g9-math-c9-e92-q7",
          "label": "Ex 9.2 Q7"
         },
         {
          "id": "g9-math-c9-e92-q8-a",
          "label": "Ex 9.2 Q8(a)"
         },
         {
          "id": "g9-math-c9-e92-q8-b",
          "label": "Ex 9.2 Q8(b)"
         },
         {
          "id": "g9-math-c9-e92-q8-c",
          "label": "Ex 9.2 Q8(c)"
         },
         {
          "id": "g9-math-c9-e92-q8-d",
          "label": "Ex 9.2 Q8(d)"
         },
         {
          "id": "g9-math-c9-e92-q9",
          "label": "Ex 9.2 Q9"
         },
         {
          "id": "g9-math-c9-e92-q10",
          "label": "Ex 9.2 Q10"
         },
         {
          "id": "g9-math-c9-e92-q11",
          "label": "Ex 9.2 Q11"
         },
         {
          "id": "g9-math-c9-e93-q1-i",
          "label": "Ex 9.3 Q1(i)"
         },
         {
          "id": "g9-math-c9-e93-q1-ii",
          "label": "Ex 9.3 Q1(ii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Areas of Similar Figures + Exercise 9.3",
        "video": null,
        "read": [
         {
          "label": "Areas of Similar Figures",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s93"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-volume",
          "label": "Lab 4"
         },
         {
          "id": "g9-math-c9-e93-q1-iii",
          "label": "Ex 9.3 Q1(iii)"
         },
         {
          "id": "g9-math-c9-e93-q1-iv",
          "label": "Ex 9.3 Q1(iv)"
         },
         {
          "id": "g9-math-c9-e93-q2-i",
          "label": "Ex 9.3 Q2(i)"
         },
         {
          "id": "g9-math-c9-e93-q2-ii",
          "label": "Ex 9.3 Q2(ii)"
         },
         {
          "id": "g9-math-c9-e93-q2-iii",
          "label": "Ex 9.3 Q2(iii)"
         },
         {
          "id": "g9-math-c9-e93-q2-iv",
          "label": "Ex 9.3 Q2(iv)"
         },
         {
          "id": "g9-math-c9-e93-q3",
          "label": "Ex 9.3 Q3"
         },
         {
          "id": "g9-math-c9-e93-q4",
          "label": "Ex 9.3 Q4"
         },
         {
          "id": "g9-math-c9-e93-q5",
          "label": "Ex 9.3 Q5"
         },
         {
          "id": "g9-math-c9-e93-q6",
          "label": "Ex 9.3 Q6"
         },
         {
          "id": "g9-math-c9-e93-q7",
          "label": "Ex 9.3 Q7"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Volumes of Similar Solids + Exercise 9.3, Exercise 9.4",
        "video": null,
        "read": [
         {
          "label": "Volumes of Similar Solids",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s94"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-e93-q8",
          "label": "Ex 9.3 Q8"
         },
         {
          "id": "g9-math-c9-e94-q1-i",
          "label": "Ex 9.4 Q1(i)"
         },
         {
          "id": "g9-math-c9-e94-q1-ii",
          "label": "Ex 9.4 Q1(ii)"
         },
         {
          "id": "g9-math-c9-e94-q1-iii",
          "label": "Ex 9.4 Q1(iii)"
         },
         {
          "id": "g9-math-c9-e94-q1-iv",
          "label": "Ex 9.4 Q1(iv)"
         },
         {
          "id": "g9-math-c9-e94-q2-i",
          "label": "Ex 9.4 Q2(i)"
         },
         {
          "id": "g9-math-c9-e94-q2-ii",
          "label": "Ex 9.4 Q2(ii)"
         },
         {
          "id": "g9-math-c9-e94-q3-i",
          "label": "Ex 9.4 Q3(i)"
         },
         {
          "id": "g9-math-c9-e94-q3-ii",
          "label": "Ex 9.4 Q3(ii)"
         },
         {
          "id": "g9-math-c9-e94-q3-iii",
          "label": "Ex 9.4 Q3(iii)"
         },
         {
          "id": "g9-math-c9-e94-q3-iv",
          "label": "Ex 9.4 Q3(iv)"
         },
         {
          "id": "g9-math-c9-e94-q4",
          "label": "Ex 9.4 Q4"
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Regular Polygons + Exercise 9.4, Exercise 9.5",
        "video": null,
        "read": [
         {
          "label": "Regular Polygons",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s95"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-split",
          "label": "Lab 5"
         },
         {
          "id": "g9-math-c9-e94-q5",
          "label": "Ex 9.4 Q5"
         },
         {
          "id": "g9-math-c9-e94-q6",
          "label": "Ex 9.4 Q6"
         },
         {
          "id": "g9-math-c9-e94-q7",
          "label": "Ex 9.4 Q7"
         },
         {
          "id": "g9-math-c9-e94-q8",
          "label": "Ex 9.4 Q8"
         },
         {
          "id": "g9-math-c9-e94-q9",
          "label": "Ex 9.4 Q9"
         },
         {
          "id": "g9-math-c9-e94-q10",
          "label": "Ex 9.4 Q10"
         },
         {
          "id": "g9-math-c9-e94-q11",
          "label": "Ex 9.4 Q11"
         },
         {
          "id": "g9-math-c9-e94-q12",
          "label": "Ex 9.4 Q12"
         },
         {
          "id": "g9-math-c9-e94-q13",
          "label": "Ex 9.4 Q13"
         },
         {
          "id": "g9-math-c9-e95-q1",
          "label": "Ex 9.5 Q1"
         },
         {
          "id": "g9-math-c9-e95-q2",
          "label": "Ex 9.5 Q2"
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Perimeter and Area in Real Life + Exercise 9.5",
        "video": null,
        "read": [
         {
          "label": "Perimeter and Area in Real Life",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s96"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-walk",
          "label": "Lab 6"
         },
         {
          "id": "g9-math-c9-e95-q3",
          "label": "Ex 9.5 Q3"
         },
         {
          "id": "g9-math-c9-e95-q4",
          "label": "Ex 9.5 Q4"
         },
         {
          "id": "g9-math-c9-e95-q5",
          "label": "Ex 9.5 Q5"
         },
         {
          "id": "g9-math-c9-e95-q6",
          "label": "Ex 9.5 Q6"
         },
         {
          "id": "g9-math-c9-e95-q7",
          "label": "Ex 9.5 Q7"
         },
         {
          "id": "g9-math-c9-e95-q8",
          "label": "Ex 9.5 Q8"
         },
         {
          "id": "g9-math-c9-e95-q9",
          "label": "Ex 9.5 Q9"
         },
         {
          "id": "g9-math-c9-e95-q10",
          "label": "Ex 9.5 Q10"
         },
         {
          "id": "g9-math-c9-e95-q11",
          "label": "Ex 9.5 Q11"
         },
         {
          "id": "g9-math-c9-e95-q12",
          "label": "Ex 9.5 Q12"
         },
         {
          "id": "g9-math-c9-e95-q13",
          "label": "Ex 9.5 Q13"
         },
         {
          "id": "g9-math-c9-e95-q14",
          "label": "Ex 9.5 Q14"
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Locus and Loci + Exercise 9.5, Exercise 9.6, Exercise 9.7",
        "video": null,
        "read": [
         {
          "label": "Locus and Loci",
          "href": "../notes/class-9/math/geometry-and-polygons.html#s97"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-locus",
          "label": "Lab 7"
         },
         {
          "id": "g9-math-c9-e95-q15",
          "label": "Ex 9.5 Q15"
         },
         {
          "id": "g9-math-c9-e95-q16",
          "label": "Ex 9.5 Q16"
         },
         {
          "id": "g9-math-c9-e96-q1",
          "label": "Ex 9.6 Q1"
         },
         {
          "id": "g9-math-c9-e96-q2",
          "label": "Ex 9.6 Q2"
         },
         {
          "id": "g9-math-c9-e96-q3",
          "label": "Ex 9.6 Q3"
         },
         {
          "id": "g9-math-c9-e96-q4",
          "label": "Ex 9.6 Q4"
         },
         {
          "id": "g9-math-c9-e96-q5",
          "label": "Ex 9.6 Q5"
         },
         {
          "id": "g9-math-c9-e96-q6",
          "label": "Ex 9.6 Q6"
         },
         {
          "id": "g9-math-c9-e97-q1",
          "label": "Ex 9.7 Q1"
         },
         {
          "id": "g9-math-c9-e97-q2",
          "label": "Ex 9.7 Q2"
         },
         {
          "id": "g9-math-c9-e97-q3",
          "label": "Ex 9.7 Q3"
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Unit Summary + Exercise 9.7, Miscellaneous Exercise 9",
        "video": null,
        "read": [
         {
          "label": "Unit Summary",
          "href": "../notes/class-9/math/geometry-and-polygons.html#summary"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-intersect",
          "label": "Lab 8"
         },
         {
          "id": "g9-math-c9-e97-q4",
          "label": "Ex 9.7 Q4"
         },
         {
          "id": "g9-math-c9-e97-q5",
          "label": "Ex 9.7 Q5"
         },
         {
          "id": "g9-math-c9-e97-q6",
          "label": "Ex 9.7 Q6"
         },
         {
          "id": "g9-math-c9-e97-q7",
          "label": "Ex 9.7 Q7"
         },
         {
          "id": "g9-math-c9-e97-q8",
          "label": "Ex 9.7 Q8"
         },
         {
          "id": "g9-math-c9-e97-q9",
          "label": "Ex 9.7 Q9"
         },
         {
          "id": "g9-math-c9-m-q1-i",
          "label": "Misc Q1(i)"
         },
         {
          "id": "g9-math-c9-m-q1-ii",
          "label": "Misc Q1(ii)"
         },
         {
          "id": "g9-math-c9-m-q1-iii",
          "label": "Misc Q1(iii)"
         },
         {
          "id": "g9-math-c9-m-q1-iv",
          "label": "Misc Q1(iv)"
         },
         {
          "id": "g9-math-c9-m-q1-v",
          "label": "Misc Q1(v)"
         },
         {
          "id": "g9-math-c9-m-q1-vi",
          "label": "Misc Q1(vi)"
         },
         {
          "id": "g9-math-c9-m-q1-vii",
          "label": "Misc Q1(vii)"
         },
         {
          "id": "g9-math-c9-m-q1-viii",
          "label": "Misc Q1(viii)"
         },
         {
          "id": "g9-math-c9-m-q1-ix",
          "label": "Misc Q1(ix)"
         },
         {
          "id": "g9-math-c9-m-q1-x",
          "label": "Misc Q1(x)"
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Formula Sheet and Key Points + Miscellaneous Exercise 9",
        "video": null,
        "read": [
         {
          "label": "Formula Sheet and Key Points",
          "href": "../notes/class-9/math/geometry-and-polygons.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c9-m-q1-xi",
          "label": "Misc Q1(xi)"
         },
         {
          "id": "g9-math-c9-m-q1-xii",
          "label": "Misc Q1(xii)"
         },
         {
          "id": "g9-math-c9-m-q1-xiii",
          "label": "Misc Q1(xiii)"
         },
         {
          "id": "g9-math-c9-m-q1-xiv",
          "label": "Misc Q1(xiv)"
         },
         {
          "id": "g9-math-c9-m-q1-xv",
          "label": "Misc Q1(xv)"
         },
         {
          "id": "g9-math-c9-m-q1-xvi",
          "label": "Misc Q1(xvi)"
         },
         {
          "id": "g9-math-c9-m-q1-xvii",
          "label": "Misc Q1(xvii)"
         },
         {
          "id": "g9-math-c9-m-q2",
          "label": "Misc Q2"
         },
         {
          "id": "g9-math-c9-m-q3",
          "label": "Misc Q3"
         },
         {
          "id": "g9-math-c9-m-q4",
          "label": "Misc Q4"
         },
         {
          "id": "g9-math-c9-m-q5",
          "label": "Misc Q5"
         },
         {
          "id": "g9-math-c9-m-q6",
          "label": "Misc Q6"
         },
         {
          "id": "g9-math-c9-m-q7",
          "label": "Misc Q7"
         },
         {
          "id": "g9-math-c9-m-q8",
          "label": "Misc Q8"
         },
         {
          "id": "g9-math-c9-m-q9",
          "label": "Misc Q9"
         },
         {
          "id": "g9-math-c9-m-q10",
          "label": "Misc Q10"
         },
         {
          "id": "g9-math-c9-m-q11",
          "label": "Misc Q11"
         },
         {
          "id": "g9-math-c9-m-q12",
          "label": "Misc Q12"
         },
         {
          "id": "g9-math-c9-m-q13",
          "label": "Misc Q13"
         }
        ]
       }
      ]
     },
     {
      "n": 10,
      "title": "Practical Geometry",
      "weeks": 1,
      "game": "chapter.html?ch=9/math/practical_geometry",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Compass Basics, Two Sides and the Included Angle, One Side and Two Angles + Book examples, drawn step by step",
        "video": null,
        "read": [
         {
          "label": "Compass Basics",
          "href": "../notes/class-9/math/practical-geometry.html#s100"
         },
         {
          "label": "Two Sides and the Included Angle",
          "href": "../notes/class-9/math/practical-geometry.html#s101"
         },
         {
          "label": "One Side and Two Angles",
          "href": "../notes/class-9/math/practical-geometry.html#s102"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c10-lab-swing",
          "label": "Lab 1"
         },
         {
          "id": "g9-math-c10-lab-centres",
          "label": "Lab 2"
         },
         {
          "id": "g9-math-c10-lab-euler",
          "label": "Lab 3"
         },
         {
          "id": "g9-math-c10-example-1",
          "label": "Example 1"
         },
         {
          "id": "g9-math-c10-example-2",
          "label": "Example 2"
         },
         {
          "id": "g9-math-c10-example-3",
          "label": "Example 3"
         },
         {
          "id": "g9-math-c10-example-4",
          "label": "Example 4"
         },
         {
          "id": "g9-math-c10-example-5",
          "label": "Example 5"
         },
         {
          "id": "g9-math-c10-example-6",
          "label": "Example 6"
         },
         {
          "id": "g9-math-c10-example-7",
          "label": "Example 7"
         },
         {
          "id": "g9-math-c10-example-8",
          "label": "Example 8"
         },
         {
          "id": "g9-math-c10-example-9",
          "label": "Example 9"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "The Ambiguous Case, Angle Bisectors and the In-centre + Exercise 10.1",
        "video": null,
        "read": [
         {
          "label": "The Ambiguous Case",
          "href": "../notes/class-9/math/practical-geometry.html#s103"
         },
         {
          "label": "Angle Bisectors and the In-centre",
          "href": "../notes/class-9/math/practical-geometry.html#s104"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c10-lab-balloon",
          "label": "Lab 4"
         },
         {
          "id": "g9-math-c10-lab-tank",
          "label": "Lab 5"
         },
         {
          "id": "g9-math-c10-lab-balance",
          "label": "Lab 6"
         },
         {
          "id": "g9-math-c10-ex-101-q1a",
          "label": "Q1a"
         },
         {
          "id": "g9-math-c10-ex-101-q1b",
          "label": "Q1b"
         },
         {
          "id": "g9-math-c10-ex-101-q1c",
          "label": "Q1c"
         },
         {
          "id": "g9-math-c10-ex-101-q1d",
          "label": "Q1d"
         },
         {
          "id": "g9-math-c10-ex-101-q2a",
          "label": "Q2a"
         },
         {
          "id": "g9-math-c10-ex-101-q2b",
          "label": "Q2b"
         },
         {
          "id": "g9-math-c10-ex-101-q2c",
          "label": "Q2c"
         },
         {
          "id": "g9-math-c10-ex-101-q2d",
          "label": "Q2d"
         },
         {
          "id": "g9-math-c10-ex-101-q2e",
          "label": "Q2e"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Altitudes and the Orthocentre, Right Bisectors and the Circumcentre + Exercise 10.1, Exercise 10.2",
        "video": null,
        "read": [
         {
          "label": "Altitudes and the Orthocentre",
          "href": "../notes/class-9/math/practical-geometry.html#s105"
         },
         {
          "label": "Right Bisectors and the Circumcentre",
          "href": "../notes/class-9/math/practical-geometry.html#s106"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c10-lab-angle",
          "label": "Lab 7"
         },
         {
          "id": "g9-math-c10-lab-order",
          "label": "Lab 8"
         },
         {
          "id": "g9-math-c10-lab-name",
          "label": "Lab 9"
         },
         {
          "id": "g9-math-c10-ex-101-q2f",
          "label": "Q2f"
         },
         {
          "id": "g9-math-c10-ex-102-q1a",
          "label": "Q1a"
         },
         {
          "id": "g9-math-c10-ex-102-q1b",
          "label": "Q1b"
         },
         {
          "id": "g9-math-c10-ex-102-q2a",
          "label": "Q2a"
         },
         {
          "id": "g9-math-c10-ex-102-q2b",
          "label": "Q2b"
         },
         {
          "id": "g9-math-c10-ex-102-q2c",
          "label": "Q2c"
         },
         {
          "id": "g9-math-c10-ex-102-q3a",
          "label": "Q3a"
         },
         {
          "id": "g9-math-c10-ex-102-q3b",
          "label": "Q3b"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Medians and the Centroid, Theorems and Proofs + Exercise 10.2, Miscellaneous Exercise 10",
        "video": null,
        "read": [
         {
          "label": "Medians and the Centroid",
          "href": "../notes/class-9/math/practical-geometry.html#s107"
         },
         {
          "label": "Theorems and Proofs",
          "href": "../notes/class-9/math/practical-geometry.html#theorems"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c10-basic-60",
          "label": "B1"
         },
         {
          "id": "g9-math-c10-basic-90",
          "label": "B2"
         },
         {
          "id": "g9-math-c10-basic-angle-bisector",
          "label": "B3"
         },
         {
          "id": "g9-math-c10-ex-102-q3c",
          "label": "Q3c"
         },
         {
          "id": "g9-math-c10-ex-102-q4a",
          "label": "Q4a"
         },
         {
          "id": "g9-math-c10-ex-102-q4b",
          "label": "Q4b"
         },
         {
          "id": "g9-math-c10-ex-102-q5",
          "label": "Q5"
         },
         {
          "id": "g9-math-c10-ex-102-q6",
          "label": "Q6"
         },
         {
          "id": "g9-math-c10-ex-102-q7",
          "label": "Q7"
         },
         {
          "id": "g9-math-c10-misc-q2i",
          "label": "Misc Q2(i)"
         },
         {
          "id": "g9-math-c10-misc-q2ii",
          "label": "Misc Q2(ii)"
         },
         {
          "id": "g9-math-c10-misc-q2iii",
          "label": "Misc Q2(iii)"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Unit Summary, Formula Sheet and Key Points + Miscellaneous Exercise 10",
        "video": null,
        "read": [
         {
          "label": "Unit Summary",
          "href": "../notes/class-9/math/practical-geometry.html#summary"
         },
         {
          "label": "Formula Sheet and Key Points",
          "href": "../notes/class-9/math/practical-geometry.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c10-basic-right-bisector",
          "label": "B4"
         },
         {
          "id": "g9-math-c10-basic-perpendicular",
          "label": "B5"
         },
         {
          "id": "g9-math-c10-misc-q3",
          "label": "Misc Q3"
         },
         {
          "id": "g9-math-c10-misc-q4",
          "label": "Misc Q4"
         },
         {
          "id": "g9-math-c10-misc-q5",
          "label": "Misc Q5"
         },
         {
          "id": "g9-math-c10-misc-q6",
          "label": "Misc Q6"
         },
         {
          "id": "g9-math-c10-misc-q1-i",
          "label": "Q1 i"
         },
         {
          "id": "g9-math-c10-misc-q1-ii",
          "label": "Q1 ii"
         },
         {
          "id": "g9-math-c10-misc-q1-iii",
          "label": "Q1 iii"
         },
         {
          "id": "g9-math-c10-misc-q1-iv",
          "label": "Q1 iv"
         },
         {
          "id": "g9-math-c10-misc-q1-v",
          "label": "Q1 v"
         },
         {
          "id": "g9-math-c10-misc-q1-vi",
          "label": "Q1 vi"
         },
         {
          "id": "g9-math-c10-misc-q1-vii",
          "label": "Q1 vii"
         },
         {
          "id": "g9-math-c10-misc-q1-viii",
          "label": "Q1 viii"
         },
         {
          "id": "g9-math-c10-misc-q1-ix",
          "label": "Q1 ix"
         },
         {
          "id": "g9-math-c10-misc-q1-x",
          "label": "Q1 x"
         }
        ]
       }
      ]
     },
     {
      "n": 11,
      "title": "Basic Statistics",
      "weeks": 1,
      "game": "chapter.html?ch=9/math/basic_statistics",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Frequency Distribution and Graphs + Exercise 11.1",
        "video": null,
        "read": [
         {
          "label": "Frequency Distribution and Graphs",
          "href": "../notes/class-9/math/basic-statistics.html#s111"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c11-density",
          "label": "Lab 1"
         },
         {
          "id": "g9-math-c11-polygon",
          "label": "Lab 2"
         },
         {
          "id": "g9-math-c11-e111-q1",
          "label": "Ex 11.1 · Q1"
         },
         {
          "id": "g9-math-c11-e111-q2",
          "label": "Ex 11.1 · Q2"
         },
         {
          "id": "g9-math-c11-e111-q3",
          "label": "Ex 11.1 · Q3"
         },
         {
          "id": "g9-math-c11-e111-q4",
          "label": "Ex 11.1 · Q4"
         },
         {
          "id": "g9-math-c11-e111-q5",
          "label": "Ex 11.1 · Q5"
         },
         {
          "id": "g9-math-c11-e111-q6",
          "label": "Ex 11.1 · Q6"
         },
         {
          "id": "g9-math-c11-e111-q7",
          "label": "Ex 11.1 · Q7"
         },
         {
          "id": "g9-math-c11-e111-q8",
          "label": "Ex 11.1 · Q8"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Measures of Central Tendency + Exercise 11.1, Exercise 11.2",
        "video": null,
        "read": [
         {
          "label": "Measures of Central Tendency",
          "href": "../notes/class-9/math/basic-statistics.html#s112"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c11-balance",
          "label": "Lab 3"
         },
         {
          "id": "g9-math-c11-e111-q9",
          "label": "Ex 11.1 · Q9"
         },
         {
          "id": "g9-math-c11-e112-q1",
          "label": "Ex 11.2 · Q1"
         },
         {
          "id": "g9-math-c11-e112-q2",
          "label": "Ex 11.2 · Q2"
         },
         {
          "id": "g9-math-c11-e112-q3",
          "label": "Ex 11.2 · Q3"
         },
         {
          "id": "g9-math-c11-e112-q4",
          "label": "Ex 11.2 · Q4"
         },
         {
          "id": "g9-math-c11-e112-q5",
          "label": "Ex 11.2 · Q5"
         },
         {
          "id": "g9-math-c11-e112-q6",
          "label": "Ex 11.2 · Q6"
         },
         {
          "id": "g9-math-c11-e112-q7",
          "label": "Ex 11.2 · Q7"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Probability + Exercise 11.2, Exercise 11.3",
        "video": null,
        "read": [
         {
          "label": "Probability",
          "href": "../notes/class-9/math/basic-statistics.html#s113"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c11-median",
          "label": "Lab 4"
         },
         {
          "id": "g9-math-c11-mode",
          "label": "Lab 5"
         },
         {
          "id": "g9-math-c11-e112-q8",
          "label": "Ex 11.2 · Q8"
         },
         {
          "id": "g9-math-c11-e112-q9",
          "label": "Ex 11.2 · Q9"
         },
         {
          "id": "g9-math-c11-e112-q10",
          "label": "Ex 11.2 · Q10"
         },
         {
          "id": "g9-math-c11-e112-q11",
          "label": "Ex 11.2 · Q11"
         },
         {
          "id": "g9-math-c11-e113-q1",
          "label": "Ex 11.3 · Q1"
         },
         {
          "id": "g9-math-c11-e113-q2",
          "label": "Ex 11.3 · Q2"
         },
         {
          "id": "g9-math-c11-e113-q3",
          "label": "Ex 11.3 · Q3"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Formula Sheet + Exercise 11.3, Miscellaneous Exercise 11",
        "video": null,
        "read": [
         {
          "label": "Formula Sheet",
          "href": "../notes/class-9/math/basic-statistics.html#cheat"
         }
        ],
        "anims": [
         {
          "id": "g9-math-c11-coin",
          "label": "Lab 6"
         },
         {
          "id": "g9-math-c11-e113-q4",
          "label": "Ex 11.3 · Q4"
         },
         {
          "id": "g9-math-c11-e113-q5",
          "label": "Ex 11.3 · Q5"
         },
         {
          "id": "g9-math-c11-e113-q6",
          "label": "Ex 11.3 · Q6"
         },
         {
          "id": "g9-math-c11-e113-q7",
          "label": "Ex 11.3 · Q7"
         },
         {
          "id": "g9-math-c11-e113-q8",
          "label": "Ex 11.3 · Q8"
         },
         {
          "id": "g9-math-c11-misc-q1",
          "label": "Misc · Q1"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Miscellaneous Exercise 11",
        "video": null,
        "read": [],
        "anims": [
         {
          "id": "g9-math-c11-expected",
          "label": "Lab 7"
         },
         {
          "id": "g9-math-c11-misc-q2",
          "label": "Misc · Q2"
         },
         {
          "id": "g9-math-c11-misc-q3",
          "label": "Misc · Q3"
         },
         {
          "id": "g9-math-c11-misc-q4",
          "label": "Misc · Q4"
         },
         {
          "id": "g9-math-c11-misc-q5",
          "label": "Misc · Q5"
         },
         {
          "id": "g9-math-c11-misc-q6",
          "label": "Misc · Q6"
         },
         {
          "id": "g9-math-c11-misc-q7",
          "label": "Misc · Q7"
         },
         {
          "id": "g9-math-c11-misc-q8",
          "label": "Misc · Q8"
         },
         {
          "id": "g9-math-c11-misc-q9",
          "label": "Misc · Q9"
         }
        ]
       }
      ]
     }
    ]
   },
   "phys": {
    "name": "Physics",
    "code": "PHYS",
    "chapters": [
     {
      "n": 1,
      "title": "Physical Quantities and Measurement",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/physical_quantities_and_measurement",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "1.1 INTRODUCTION TO PHYSICS, 1.2 PHYSICAL AND NON-PHYSICAL QUANTITIES, 1.3 INTERNATIONAL SYSTEM OF UNITS (SI) + Experiments",
        "video": null,
        "read": [
         {
          "label": "1.1 INTRODUCTION TO PHYSICS",
          "href": "../notes/class-9/physics/physical-quantities.html#s-1"
         },
         {
          "label": "1.2 PHYSICAL AND NON-PHYSICAL QUANTITIES",
          "href": "../notes/class-9/physics/physical-quantities.html#s-2"
         },
         {
          "label": "1.3 INTERNATIONAL SYSTEM OF UNITS (SI)",
          "href": "../notes/class-9/physics/physical-quantities.html#s-3"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c1-vernier-lc-explorer",
          "label": "Lab 1: Why the vernier works"
         },
         {
          "id": "g9-phys-c1-zero-error-doctor",
          "label": "Lab 2: Zero error doctor"
         },
         {
          "id": "g9-phys-c1-sci-notation",
          "label": "Lab 3: Hop the decimal point"
         },
         {
          "id": "g9-phys-c1-prefix-ladder",
          "label": "Lab 4: Prefix ladder"
         },
         {
          "id": "g9-phys-c1-exp-rule-book",
          "label": "Experiment 1: Measure a notebook with a worn rule"
         },
         {
          "id": "g9-phys-c1-exp-tape-table",
          "label": "Experiment 2: Tape a table and find its area"
         },
         {
          "id": "g9-phys-c1-exp-vernier-sphere",
          "label": "Experiment 3: Sphere diameter with vernier (positive zero error)"
         },
         {
          "id": "g9-phys-c1-exp-vernier-beaker",
          "label": "Experiment 4: Beaker: inner diameter, depth, volume"
         },
         {
          "id": "g9-phys-c1-exp-screw-wire",
          "label": "Experiment 5: Wire diameter with a screw gauge"
         },
         {
          "id": "g9-phys-c1-exp-screw-paper",
          "label": "Experiment 6: One sheet of paper from fifty"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "1.4 SCIENTIFIC NOTATION (STANDARD FORM), 1.5 PREFIXES, 1.6 SCALARS AND VECTORS + Experiments",
        "video": null,
        "read": [
         {
          "label": "1.4 SCIENTIFIC NOTATION (STANDARD FORM)",
          "href": "../notes/class-9/physics/physical-quantities.html#s-4"
         },
         {
          "label": "1.5 PREFIXES",
          "href": "../notes/class-9/physics/physical-quantities.html#s-5"
         },
         {
          "label": "1.6 SCALARS AND VECTORS",
          "href": "../notes/class-9/physics/physical-quantities.html#s-6"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c1-vector-walk",
          "label": "Lab 5: Walk the vectors"
         },
         {
          "id": "g9-phys-c1-darts-precision",
          "label": "Lab 6: Precision and accuracy range"
         },
         {
          "id": "g9-phys-c1-error-detective",
          "label": "Lab 7: Which error is it?"
         },
         {
          "id": "g9-phys-c1-exp-balance-stone",
          "label": "Experiment 7: Weigh a stone on a beam balance"
         },
         {
          "id": "g9-phys-c1-exp-balance-water",
          "label": "Experiment 8: Mass of water by taring"
         },
         {
          "id": "g9-phys-c1-exp-cyl-liquid",
          "label": "Experiment 9: Read a measuring cylinder"
         },
         {
          "id": "g9-phys-c1-exp-cyl-stone",
          "label": "Experiment 10: Volume of a stone by displacement"
         },
         {
          "id": "g9-phys-c1-exp-pendulum",
          "label": "Experiment 11: Time period of a pendulum"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "1.6A ESTIMATION AND AVERAGE (SLO A-11, A-15), 1.7 MEASURING INSTRUMENTS, 1.7X PRACTICAL LAB: 12 EXPERIMENTS WITH REAL MEASUREMENTS + Experiments, Multiple choice, Short questions",
        "video": null,
        "read": [
         {
          "label": "1.6A ESTIMATION AND AVERAGE (SLO A-11, A-15)",
          "href": "../notes/class-9/physics/physical-quantities.html#s-6a"
         },
         {
          "label": "1.7 MEASURING INSTRUMENTS",
          "href": "../notes/class-9/physics/physical-quantities.html#s-7"
         },
         {
          "label": "1.7X PRACTICAL LAB: 12 EXPERIMENTS WITH REAL MEASUREMENTS",
          "href": "../notes/class-9/physics/physical-quantities.html#s-7x"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c1-sigfig-machine",
          "label": "Lab 8: Significant figures and rounding machine"
         },
         {
          "id": "g9-phys-c1-least-count-anyscale",
          "label": "Lab 9: Find the least count of any scale"
         },
         {
          "id": "g9-phys-c1-estimate-then-measure",
          "label": "Lab 10: Estimate, then measure"
         },
         {
          "id": "g9-phys-c1-exp-reaction",
          "label": "Experiment 12: Catch the falling ruler"
         },
         {
          "id": "g9-phys-c1-ex-mcq",
          "label": "MCQs"
         },
         {
          "id": "g9-phys-c1-ex-short-1",
          "label": "Short 1"
         },
         {
          "id": "g9-phys-c1-ex-short-2",
          "label": "Short 2"
         },
         {
          "id": "g9-phys-c1-ex-short-3",
          "label": "Short 3"
         },
         {
          "id": "g9-phys-c1-ex-short-4",
          "label": "Short 4"
         },
         {
          "id": "g9-phys-c1-ex-short-5",
          "label": "Short 5"
         },
         {
          "id": "g9-phys-c1-ex-short-6",
          "label": "Short 6"
         },
         {
          "id": "g9-phys-c1-ex-short-7",
          "label": "Short 7"
         },
         {
          "id": "g9-phys-c1-ex-short-8",
          "label": "Short 8"
         },
         {
          "id": "g9-phys-c1-ex-short-9",
          "label": "Short 9"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "1.8 ERRORS, 1.9 PRECISION AND ACCURACY, 1.10 SIGNIFICANT FIGURES + Short questions, Long questions",
        "video": null,
        "read": [
         {
          "label": "1.8 ERRORS",
          "href": "../notes/class-9/physics/physical-quantities.html#s-8"
         },
         {
          "label": "1.9 PRECISION AND ACCURACY",
          "href": "../notes/class-9/physics/physical-quantities.html#s-9"
         },
         {
          "label": "1.10 SIGNIFICANT FIGURES",
          "href": "../notes/class-9/physics/physical-quantities.html#s-10"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c1-d1",
          "label": "Derivation 1: Resultant of two perpendicular vectors"
         },
         {
          "id": "g9-phys-c1-d2",
          "label": "Derivation 2: Least count of a vernier calliper"
         },
         {
          "id": "g9-phys-c1-d3",
          "label": "Derivation 3: Why \"MSR + VC × L.C.\" works"
         },
         {
          "id": "g9-phys-c1-ex-short-10",
          "label": "Short 10"
         },
         {
          "id": "g9-phys-c1-ex-short-11",
          "label": "Short 11"
         },
         {
          "id": "g9-phys-c1-ex-short-12",
          "label": "Short 12"
         },
         {
          "id": "g9-phys-c1-ex-long-1",
          "label": "Long 1"
         },
         {
          "id": "g9-phys-c1-ex-long-2",
          "label": "Long 2"
         },
         {
          "id": "g9-phys-c1-ex-long-3",
          "label": "Long 3"
         },
         {
          "id": "g9-phys-c1-ex-long-4",
          "label": "Long 4"
         },
         {
          "id": "g9-phys-c1-ex-long-5",
          "label": "Long 5"
         },
         {
          "id": "g9-phys-c1-ex-long-6",
          "label": "Long 6"
         },
         {
          "id": "g9-phys-c1-ex-long-7",
          "label": "Long 7"
         },
         {
          "id": "g9-phys-c1-ex-long-8",
          "label": "Long 8"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Summary, Key points and formula sheet + Long questions, Numericals",
        "video": null,
        "read": [
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/physical-quantities.html#s-summary"
         },
         {
          "label": "Key points and formula sheet",
          "href": "../notes/class-9/physics/physical-quantities.html#s-formulas"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c1-d4",
          "label": "Derivation 4: Least count of a screw gauge"
         },
         {
          "id": "g9-phys-c1-d5",
          "label": "Derivation 5: Volume by displacement"
         },
         {
          "id": "g9-phys-c1-d6",
          "label": "Derivation 6: Why time many oscillations"
         },
         {
          "id": "g9-phys-c1-ex-long-9",
          "label": "Long 9"
         },
         {
          "id": "g9-phys-c1-ex-long-10",
          "label": "Long 10"
         },
         {
          "id": "g9-phys-c1-ex-long-11",
          "label": "Long 11"
         },
         {
          "id": "g9-phys-c1-ex-long-12",
          "label": "Long 12"
         },
         {
          "id": "g9-phys-c1-ex-num-1",
          "label": "Numerical 1"
         },
         {
          "id": "g9-phys-c1-ex-num-2",
          "label": "Numerical 2"
         },
         {
          "id": "g9-phys-c1-ex-num-3",
          "label": "Numerical 3"
         },
         {
          "id": "g9-phys-c1-ex-num-4",
          "label": "Numerical 4"
         },
         {
          "id": "g9-phys-c1-ex-num-5",
          "label": "Numerical 5"
         },
         {
          "id": "g9-phys-c1-ex-num-6",
          "label": "Numerical 6"
         },
         {
          "id": "g9-phys-c1-ex-num-7",
          "label": "Numerical 7"
         }
        ]
       }
      ]
     },
     {
      "n": 2,
      "title": "Kinematics",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/kinematics",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "2.0 Prerequisites, 2.1 Rest And Motion + Worked examples, Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "2.0 Prerequisites",
          "href": "../notes/class-9/physics/kinematics.html#s2-0"
         },
         {
          "label": "2.1 Rest And Motion",
          "href": "../notes/class-9/physics/kinematics.html#s2-1"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c2-relative",
          "label": "Lab 1: Who is moving?"
         },
         {
          "id": "g9-phys-c2-path",
          "label": "Lab 2: Path versus arrow"
         },
         {
          "id": "g9-phys-c2-speedo",
          "label": "Lab 3: Average and instantaneous speed"
         },
         {
          "id": "g9-phys-c2-we-2-1",
          "label": "Example 2.1: Reaction time of a batsman"
         },
         {
          "id": "g9-phys-c2-we-2-2",
          "label": "Example 2.2: Maglev train"
         },
         {
          "id": "g9-phys-c2-we-2-3",
          "label": "Example 2.3: Velocity of a car"
         },
         {
          "id": "g9-phys-c2-we-2-4",
          "label": "Example 2.4: Cheetah"
         },
         {
          "id": "g9-phys-c2-we-2-5",
          "label": "Example 2.5 (gravity): Dropped block"
         },
         {
          "id": "g9-phys-c2-we-2-5g",
          "label": "Example 2.5 (graph): Peshawar to Islamabad"
         },
         {
          "id": "g9-phys-c2-we-2-6",
          "label": "Example 2.6: Speed up, cruise, stop"
         },
         {
          "id": "g9-phys-c2-ex-mcq-01",
          "label": "MCQ 1"
         },
         {
          "id": "g9-phys-c2-ex-mcq-02",
          "label": "MCQ 2"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "2.2 Distance And Displacement, 2.3 Speed And Velocity + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "2.2 Distance And Displacement",
          "href": "../notes/class-9/physics/kinematics.html#s2-2"
         },
         {
          "label": "2.3 Speed And Velocity",
          "href": "../notes/class-9/physics/kinematics.html#s2-3"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c2-gaps",
          "label": "Lab 4: Uniform or variable speed"
         },
         {
          "id": "g9-phys-c2-orbit",
          "label": "Lab 5: Same speed, new velocity"
         },
         {
          "id": "g9-phys-c2-ex-mcq-03",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c2-ex-mcq-04",
          "label": "MCQ 4"
         },
         {
          "id": "g9-phys-c2-ex-mcq-05",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c2-ex-mcq-06",
          "label": "MCQ 6"
         },
         {
          "id": "g9-phys-c2-ex-mcq-07",
          "label": "MCQ 7"
         },
         {
          "id": "g9-phys-c2-ex-mcq-08",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c2-ex-mcq-09",
          "label": "MCQ 9"
         },
         {
          "id": "g9-phys-c2-ex-mcq-10",
          "label": "MCQ 10"
         },
         {
          "id": "g9-phys-c2-ex-mcq-11",
          "label": "MCQ 11"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "2.4 Acceleration, 2.5 Motion Due To Gravity + Multiple choice questions, Short questions",
        "video": null,
        "read": [
         {
          "label": "2.4 Acceleration",
          "href": "../notes/class-9/physics/kinematics.html#s2-4"
         },
         {
          "label": "2.5 Motion Due To Gravity",
          "href": "../notes/class-9/physics/kinematics.html#s2-5"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c2-acc-arrow",
          "label": "Lab 6: Which way is the acceleration?"
         },
         {
          "id": "g9-phys-c2-fall",
          "label": "Lab 7: Coin and paper"
         },
         {
          "id": "g9-phys-c2-throw",
          "label": "Lab 8: Ball thrown up, with its graph"
         },
         {
          "id": "g9-phys-c2-ex-mcq-12",
          "label": "MCQ 12"
         },
         {
          "id": "g9-phys-c2-ex-mcq-13",
          "label": "MCQ 13"
         },
         {
          "id": "g9-phys-c2-ex-mcq-14",
          "label": "MCQ 14"
         },
         {
          "id": "g9-phys-c2-ex-sq-01",
          "label": "Short Q1"
         },
         {
          "id": "g9-phys-c2-ex-sq-02",
          "label": "Short Q2"
         },
         {
          "id": "g9-phys-c2-ex-sq-03",
          "label": "Short Q3"
         },
         {
          "id": "g9-phys-c2-ex-sq-04",
          "label": "Short Q4"
         },
         {
          "id": "g9-phys-c2-ex-sq-05",
          "label": "Short Q5"
         },
         {
          "id": "g9-phys-c2-ex-sq-06",
          "label": "Short Q6"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "2.6 Graphical Analysis Of Motion, Summary + Short questions, Long questions",
        "video": null,
        "read": [
         {
          "label": "2.6 Graphical Analysis Of Motion",
          "href": "../notes/class-9/physics/kinematics.html#s2-6"
         },
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/kinematics.html#s-summary"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c2-st-lab",
          "label": "Lab 9: Distance-time graph lab"
         },
         {
          "id": "g9-phys-c2-vt-slope",
          "label": "Lab 10: Speed-time slope lab"
         },
         {
          "id": "g9-phys-c2-ex-sq-07",
          "label": "Short Q7"
         },
         {
          "id": "g9-phys-c2-ex-sq-08",
          "label": "Short Q8"
         },
         {
          "id": "g9-phys-c2-ex-sq-09",
          "label": "Short Q9"
         },
         {
          "id": "g9-phys-c2-ex-sq-10",
          "label": "Short Q10"
         },
         {
          "id": "g9-phys-c2-ex-lq-01",
          "label": "Long Q1"
         },
         {
          "id": "g9-phys-c2-ex-lq-02",
          "label": "Long Q2"
         },
         {
          "id": "g9-phys-c2-ex-lq-03",
          "label": "Long Q3"
         },
         {
          "id": "g9-phys-c2-ex-lq-04",
          "label": "Long Q4"
         },
         {
          "id": "g9-phys-c2-ex-lq-05",
          "label": "Long Q5"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Key points and formula sheet + Long questions, Numerical problems",
        "video": null,
        "read": [
         {
          "label": "Key points and formula sheet",
          "href": "../notes/class-9/physics/kinematics.html#s-formulas"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c2-area-fill",
          "label": "Lab 11: Area under the graph is distance"
         },
         {
          "id": "g9-phys-c2-match",
          "label": "Lab 12: Story to graph game"
         },
         {
          "id": "g9-phys-c2-ex-lq-06",
          "label": "Long Q6"
         },
         {
          "id": "g9-phys-c2-ex-lq-07",
          "label": "Long Q7"
         },
         {
          "id": "g9-phys-c2-ex-lq-08",
          "label": "Long Q8"
         },
         {
          "id": "g9-phys-c2-ex-np-01",
          "label": "Numerical 1"
         },
         {
          "id": "g9-phys-c2-ex-np-02",
          "label": "Numerical 2"
         },
         {
          "id": "g9-phys-c2-ex-np-03",
          "label": "Numerical 3"
         },
         {
          "id": "g9-phys-c2-ex-np-04",
          "label": "Numerical 4"
         },
         {
          "id": "g9-phys-c2-ex-np-05",
          "label": "Numerical 5"
         },
         {
          "id": "g9-phys-c2-ex-np-06",
          "label": "Numerical 6"
         }
        ]
       }
      ]
     },
     {
      "n": 3,
      "title": "Dynamics - I",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/dynamics_1",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "3.0 Before You Start, 3.1 Force + Worked examples, Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "3.0 Before You Start",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-5"
         },
         {
          "label": "3.1 Force",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-6"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c3-fma",
          "label": "A1: F = ma lab"
         },
         {
          "id": "g9-phys-c3-resultant",
          "label": "A2: Force adder"
         },
         {
          "id": "g9-phys-c3-bus",
          "label": "A3: Bus inertia"
         },
         {
          "id": "g9-phys-c3-pairs",
          "label": "A4: Find the partner"
         },
         {
          "id": "g9-phys-c3-ex-planet",
          "label": "Unknown planet: Example: unknown planet"
         },
         {
          "id": "g9-phys-c3-ex-3-1",
          "label": "Ex 3.1: Example 3.1: bus and car"
         },
         {
          "id": "g9-phys-c3-ex-3-2",
          "label": "Ex 3.2: Example 3.2: school bag"
         },
         {
          "id": "g9-phys-c3-ex-3-4",
          "label": "Ex 3.4: Example 3.4: golf ball"
         },
         {
          "id": "g9-phys-c3-ex-3-5",
          "label": "Ex 3.5: Example 3.5: harder to stop"
         },
         {
          "id": "g9-phys-c3-ex-3-6",
          "label": "Ex 3.6: Example 3.6: rifle recoil"
         },
         {
          "id": "g9-phys-c3-mcq-1",
          "label": "MCQ 1"
         },
         {
          "id": "g9-phys-c3-mcq-2",
          "label": "MCQ 2"
         },
         {
          "id": "g9-phys-c3-mcq-3",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c3-mcq-4",
          "label": "MCQ 4"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "3.2 Newton's Laws of Motion, 3.3 Mass and Weight + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "3.2 Newton's Laws of Motion",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-7"
         },
         {
          "label": "3.3 Mass and Weight",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-8"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c3-weigh",
          "label": "A5: Weigh it anywhere"
         },
         {
          "id": "g9-phys-c3-lift",
          "label": "A6: Lift scale"
         },
         {
          "id": "g9-phys-c3-impulse",
          "label": "A7: Soft catch"
         },
         {
          "id": "g9-phys-c3-recoil",
          "label": "A8: Recoil"
         },
         {
          "id": "g9-phys-c3-mcq-5",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c3-mcq-6",
          "label": "MCQ 6"
         },
         {
          "id": "g9-phys-c3-mcq-7",
          "label": "MCQ 7"
         },
         {
          "id": "g9-phys-c3-mcq-8",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c3-mcq-9",
          "label": "MCQ 9"
         },
         {
          "id": "g9-phys-c3-mcq-10",
          "label": "MCQ 10"
         },
         {
          "id": "g9-phys-c3-mcq-12",
          "label": "MCQ 12"
         },
         {
          "id": "g9-phys-c3-mcq-13",
          "label": "MCQ 13"
         },
         {
          "id": "g9-phys-c3-mcq-14",
          "label": "MCQ 14"
         },
         {
          "id": "g9-phys-c3-mcq-15",
          "label": "MCQ 15"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "3.4 Gravitational Field + Multiple choice questions, Short response questions",
        "video": null,
        "read": [
         {
          "label": "3.4 Gravitational Field",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-9"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c3-collide",
          "label": "A9: Trolley collisions"
         },
         {
          "id": "g9-phys-c3-skydiver",
          "label": "A10: Skydiver forces"
         },
         {
          "id": "g9-phys-c3-d1",
          "label": "D1: D1. Getting F=ma from the two proportions"
         },
         {
          "id": "g9-phys-c3-d2",
          "label": "D2: D2. First law as a special case of the second"
         },
         {
          "id": "g9-phys-c3-mcq-16",
          "label": "MCQ 16"
         },
         {
          "id": "g9-phys-c3-s1",
          "label": "Short Q1"
         },
         {
          "id": "g9-phys-c3-s2",
          "label": "Short Q2"
         },
         {
          "id": "g9-phys-c3-s3",
          "label": "Short Q3"
         },
         {
          "id": "g9-phys-c3-s4",
          "label": "Short Q4"
         },
         {
          "id": "g9-phys-c3-s5",
          "label": "Short Q5"
         },
         {
          "id": "g9-phys-c3-s6",
          "label": "Short Q6"
         },
         {
          "id": "g9-phys-c3-s7",
          "label": "Short Q7"
         },
         {
          "id": "g9-phys-c3-s8",
          "label": "Short Q8"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "3.5 Momentum, Summary + Short response questions, Long response questions",
        "video": null,
        "read": [
         {
          "label": "3.5 Momentum",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-10"
         },
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-12"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c3-d3",
          "label": "D3: D3. Weight from the second law"
         },
         {
          "id": "g9-phys-c3-d4",
          "label": "D4: D4. Show that N s = kg m/s"
         },
         {
          "id": "g9-phys-c3-d5",
          "label": "D5: D5. Second law in terms of momentum"
         },
         {
          "id": "g9-phys-c3-d6",
          "label": "D6: D6. Impulse–momentum relation"
         },
         {
          "id": "g9-phys-c3-s9",
          "label": "Short Q9"
         },
         {
          "id": "g9-phys-c3-s10",
          "label": "Short Q10"
         },
         {
          "id": "g9-phys-c3-l1",
          "label": "Long Q1"
         },
         {
          "id": "g9-phys-c3-l2",
          "label": "Long Q2"
         },
         {
          "id": "g9-phys-c3-l3",
          "label": "Long Q3"
         },
         {
          "id": "g9-phys-c3-l4",
          "label": "Long Q4"
         },
         {
          "id": "g9-phys-c3-l5",
          "label": "Long Q5"
         },
         {
          "id": "g9-phys-c3-l6",
          "label": "Long Q6"
         },
         {
          "id": "g9-phys-c3-l7",
          "label": "Long Q7"
         },
         {
          "id": "g9-phys-c3-l8",
          "label": "Long Q8"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Key Points and Formula Sheet + Long response questions, Numerical problems",
        "video": null,
        "read": [
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/physics/dynamics-1.html#sec-17"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c3-d7",
          "label": "D7: D7. From the second law"
         },
         {
          "id": "g9-phys-c3-d8",
          "label": "D8: D8. Two colliding bodies, from the third law"
         },
         {
          "id": "g9-phys-c3-d9",
          "label": "D9: D9. Recoil of a gun"
         },
         {
          "id": "g9-phys-c3-l9",
          "label": "Long Q9"
         },
         {
          "id": "g9-phys-c3-l10",
          "label": "Long Q10"
         },
         {
          "id": "g9-phys-c3-l11",
          "label": "Long Q11"
         },
         {
          "id": "g9-phys-c3-l12",
          "label": "Long Q12"
         },
         {
          "id": "g9-phys-c3-l13",
          "label": "Long Q13"
         },
         {
          "id": "g9-phys-c3-np-1",
          "label": "Numerical 1"
         },
         {
          "id": "g9-phys-c3-np-2",
          "label": "Numerical 2"
         },
         {
          "id": "g9-phys-c3-np-3",
          "label": "Numerical 3"
         },
         {
          "id": "g9-phys-c3-np-4",
          "label": "Numerical 4"
         },
         {
          "id": "g9-phys-c3-np-5",
          "label": "Numerical 5"
         }
        ]
       }
      ]
     },
     {
      "n": 4,
      "title": "Dynamics - II",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/dynamics_2",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "4.0 Before You Start, 4.1 Forces On Bodies, 4.2 Moment Of A Force (Torque) + Worked examples, Derivations, Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "4.0 Before You Start",
          "href": "../notes/class-9/physics/dynamics-2.html#s1"
         },
         {
          "label": "4.1 Forces On Bodies",
          "href": "../notes/class-9/physics/dynamics-2.html#s2"
         },
         {
          "label": "4.2 Moment Of A Force (Torque)",
          "href": "../notes/class-9/physics/dynamics-2.html#s3"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c4-parallel",
          "label": "Lab 1: Like and unlike forces"
         },
         {
          "id": "g9-phys-c4-door",
          "label": "Lab 2: Push the door"
         },
         {
          "id": "g9-phys-c4-hammer",
          "label": "Lab 3: Thrown hammer and its centre of mass"
         },
         {
          "id": "g9-phys-c4-we-1",
          "label": "Example 4.1: Example 4.1 · Torque on a door"
         },
         {
          "id": "g9-phys-c4-we-2",
          "label": "Example 4.2: Example 4.2 · Seesaw"
         },
         {
          "id": "g9-phys-c4-we-3",
          "label": "Example 4.3: Example 4.3 · Hammer throw"
         },
         {
          "id": "g9-phys-c4-we-4",
          "label": "Example 4.4: Example 4.4 · Orbital speed of the Earth"
         },
         {
          "id": "g9-phys-c4-d-1",
          "label": "Derivation 1: Torque when the force makes an angle"
         },
         {
          "id": "g9-phys-c4-d-2",
          "label": "Derivation 2: Balancing distance on a seesaw"
         },
         {
          "id": "g9-phys-c4-d-3",
          "label": "Derivation 3: Acceleration of a falling body with drag"
         },
         {
          "id": "g9-phys-c4-d-4",
          "label": "Derivation 4: Centripetal acceleration a = v²/r"
         },
         {
          "id": "g9-phys-c4-d-5",
          "label": "Derivation 5: Average orbital speed"
         },
         {
          "id": "g9-phys-c4-d-6",
          "label": "Derivation 6: Orbital speed from gravity"
         },
         {
          "id": "g9-phys-c4-ex-mcq-01",
          "label": "MCQ 1"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "4.3 Centre Of Mass And Centre Of Gravity, 4.4 Equilibrium + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "4.3 Centre Of Mass And Centre Of Gravity",
          "href": "../notes/class-9/physics/dynamics-2.html#s4"
         },
         {
          "label": "4.4 Equilibrium",
          "href": "../notes/class-9/physics/dynamics-2.html#s5"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c4-plumb",
          "label": "Lab 4: Plumb-line lab"
         },
         {
          "id": "g9-phys-c4-seesaw",
          "label": "Lab 5: Balance the seesaw"
         },
         {
          "id": "g9-phys-c4-ex-mcq-02",
          "label": "MCQ 2"
         },
         {
          "id": "g9-phys-c4-ex-mcq-03",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c4-ex-mcq-04",
          "label": "MCQ 4"
         },
         {
          "id": "g9-phys-c4-ex-mcq-05",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c4-ex-mcq-06",
          "label": "MCQ 6"
         },
         {
          "id": "g9-phys-c4-ex-mcq-07",
          "label": "MCQ 7"
         },
         {
          "id": "g9-phys-c4-ex-mcq-08",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c4-ex-mcq-09",
          "label": "MCQ 9"
         },
         {
          "id": "g9-phys-c4-ex-mcq-10",
          "label": "MCQ 10"
         },
         {
          "id": "g9-phys-c4-ex-mcq-11",
          "label": "MCQ 11"
         },
         {
          "id": "g9-phys-c4-ex-mcq-12",
          "label": "MCQ 12"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "4.5 Stability, 4.6 Friction, 4.7 Centripetal Force + Multiple choice questions, Short response questions",
        "video": null,
        "read": [
         {
          "label": "4.5 Stability",
          "href": "../notes/class-9/physics/dynamics-2.html#s6"
         },
         {
          "label": "4.6 Friction",
          "href": "../notes/class-9/physics/dynamics-2.html#s7"
         },
         {
          "label": "4.7 Centripetal Force",
          "href": "../notes/class-9/physics/dynamics-2.html#s8"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c4-states",
          "label": "Lab 6: Three states of equilibrium"
         },
         {
          "id": "g9-phys-c4-tilt",
          "label": "Lab 7: When will it topple?"
         },
         {
          "id": "g9-phys-c4-micro",
          "label": "Lab 8: Rough surfaces close up"
         },
         {
          "id": "g9-phys-c4-ex-mcq-13",
          "label": "MCQ 13"
         },
         {
          "id": "g9-phys-c4-ex-mcq-14",
          "label": "MCQ 14"
         },
         {
          "id": "g9-phys-c4-ex-mcq-15",
          "label": "MCQ 15"
         },
         {
          "id": "g9-phys-c4-ex-sq-01",
          "label": "SQ 1"
         },
         {
          "id": "g9-phys-c4-ex-sq-02",
          "label": "SQ 2"
         },
         {
          "id": "g9-phys-c4-ex-sq-03",
          "label": "SQ 3"
         },
         {
          "id": "g9-phys-c4-ex-sq-04",
          "label": "SQ 4"
         },
         {
          "id": "g9-phys-c4-ex-sq-05",
          "label": "SQ 5"
         },
         {
          "id": "g9-phys-c4-ex-sq-06",
          "label": "SQ 6"
         },
         {
          "id": "g9-phys-c4-ex-sq-07",
          "label": "SQ 7"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "4.8 Orbital Motion, 4.9 Planetary Data + Short response questions, Comprehensive questions",
        "video": null,
        "read": [
         {
          "label": "4.8 Orbital Motion",
          "href": "../notes/class-9/physics/dynamics-2.html#s9"
         },
         {
          "label": "4.9 Planetary Data",
          "href": "../notes/class-9/physics/dynamics-2.html#s10"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c4-fall",
          "label": "Lab 9: Skydiver terminal velocity"
         },
         {
          "id": "g9-phys-c4-circle",
          "label": "Lab 10: Cut the string"
         },
         {
          "id": "g9-phys-c4-ex-sq-08",
          "label": "SQ 8"
         },
         {
          "id": "g9-phys-c4-ex-sq-09",
          "label": "SQ 9"
         },
         {
          "id": "g9-phys-c4-ex-sq-10",
          "label": "SQ 10"
         },
         {
          "id": "g9-phys-c4-ex-sq-11",
          "label": "SQ 11"
         },
         {
          "id": "g9-phys-c4-ex-lq-01",
          "label": "LQ 1"
         },
         {
          "id": "g9-phys-c4-ex-lq-02",
          "label": "LQ 2"
         },
         {
          "id": "g9-phys-c4-ex-lq-03",
          "label": "LQ 3"
         },
         {
          "id": "g9-phys-c4-ex-lq-04",
          "label": "LQ 4"
         },
         {
          "id": "g9-phys-c4-ex-lq-05",
          "label": "LQ 5"
         },
         {
          "id": "g9-phys-c4-ex-lq-06",
          "label": "LQ 6"
         },
         {
          "id": "g9-phys-c4-ex-lq-07",
          "label": "LQ 7"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Summary, Key Points And Formula Sheet + Comprehensive questions, Numerical problems",
        "video": null,
        "read": [
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/dynamics-2.html#s11"
         },
         {
          "label": "Key Points And Formula Sheet",
          "href": "../notes/class-9/physics/dynamics-2.html#s17"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c4-cannon",
          "label": "Lab 11: Launch a satellite"
         },
         {
          "id": "g9-phys-c4-orbits",
          "label": "Lab 12: Planet race"
         },
         {
          "id": "g9-phys-c4-ex-lq-08",
          "label": "LQ 8"
         },
         {
          "id": "g9-phys-c4-ex-lq-09",
          "label": "LQ 9"
         },
         {
          "id": "g9-phys-c4-ex-lq-10",
          "label": "LQ 10"
         },
         {
          "id": "g9-phys-c4-ex-lq-11",
          "label": "LQ 11"
         },
         {
          "id": "g9-phys-c4-ex-lq-12",
          "label": "LQ 12"
         },
         {
          "id": "g9-phys-c4-ex-lq-13",
          "label": "LQ 13"
         },
         {
          "id": "g9-phys-c4-ex-np-01",
          "label": "NP 1"
         },
         {
          "id": "g9-phys-c4-ex-np-02",
          "label": "NP 2"
         },
         {
          "id": "g9-phys-c4-ex-np-03",
          "label": "NP 3"
         },
         {
          "id": "g9-phys-c4-ex-np-04",
          "label": "NP 4"
         },
         {
          "id": "g9-phys-c4-ex-np-05",
          "label": "NP 5"
         }
        ]
       }
      ]
     },
     {
      "n": 5,
      "title": "Pressure and Deformation in Solids",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/pressure_and_deformation",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "5.0 Basics you need first, 5.1 Elasticity, 5.1.1 Hooke's law, 5.1.2 Applications of Hooke's law + Worked examples, Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "5.0 Basics you need first",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-5"
         },
         {
          "label": "5.1 Elasticity",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-6"
         },
         {
          "label": "5.1.1 Hooke's law",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-7"
         },
         {
          "label": "5.1.2 Applications of Hooke's law",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-8"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c5-spring",
          "label": "A1: Spring lab"
         },
         {
          "id": "g9-phys-c5-stress",
          "label": "A2: Stretch till it breaks"
         },
         {
          "id": "g9-phys-c5-feet",
          "label": "A3: Feet on the floor"
         },
         {
          "id": "g9-phys-c5-blade",
          "label": "A4: Sharp or blunt"
         },
         {
          "id": "g9-phys-c5-ex-5-1",
          "label": "Ex 5.1: Example 5.1: spring constant of a spring chair"
         },
         {
          "id": "g9-phys-c5-ex-5-2",
          "label": "Ex 5.2: Example 5.2: weight as pressure on the ground"
         },
         {
          "id": "g9-phys-c5-ex-5-3",
          "label": "Ex 5.3: Example 5.3: limits on submarine depth"
         },
         {
          "id": "g9-phys-c5-ex-5-4",
          "label": "Ex 5.4: Example 5.4: Pascal's principle"
         },
         {
          "id": "g9-phys-c5-mcq-1",
          "label": "MCQ 1"
         },
         {
          "id": "g9-phys-c5-mcq-2",
          "label": "MCQ 2"
         },
         {
          "id": "g9-phys-c5-mcq-3",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c5-mcq-4",
          "label": "MCQ 4"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "5.1.3 Stress-strain curve, 5.2 Pressure, 5.3 Atmospheric pressure, 5.3.1 Measurement: the liquid barometer + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "5.1.3 Stress-strain curve",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-9"
         },
         {
          "label": "5.2 Pressure",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-10"
         },
         {
          "label": "5.3 Atmospheric pressure",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-11"
         },
         {
          "label": "5.3.1 Measurement: the liquid barometer",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-12"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c5-can",
          "label": "A5: Crush the can"
         },
         {
          "id": "g9-phys-c5-barometer",
          "label": "A6: Barometer"
         },
         {
          "id": "g9-phys-c5-altitude",
          "label": "A7: Climb the mountain"
         },
         {
          "id": "g9-phys-c5-isobar",
          "label": "A8: Isobar wind"
         },
         {
          "id": "g9-phys-c5-mcq-5",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c5-mcq-6",
          "label": "MCQ 6"
         },
         {
          "id": "g9-phys-c5-mcq-7",
          "label": "MCQ 7"
         },
         {
          "id": "g9-phys-c5-mcq-8",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c5-mcq-9",
          "label": "MCQ 9"
         },
         {
          "id": "g9-phys-c5-mcq-10",
          "label": "MCQ 10"
         },
         {
          "id": "g9-phys-c5-mcq-11",
          "label": "MCQ 11"
         },
         {
          "id": "g9-phys-c5-mcq-12",
          "label": "MCQ 12"
         },
         {
          "id": "g9-phys-c5-mcq-13",
          "label": "MCQ 13"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "5.3.2 Atmospheric pressure and height, 5.3.3 Atmospheric pressure and weather, 5.3.4 Applications of atmospheric pressure + Multiple choice questions, Short response questions",
        "video": null,
        "read": [
         {
          "label": "5.3.2 Atmospheric pressure and height",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-13"
         },
         {
          "label": "5.3.3 Atmospheric pressure and weather",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-14"
         },
         {
          "label": "5.3.4 Applications of atmospheric pressure",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-15"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c5-depth",
          "label": "A9: Deep tank"
         },
         {
          "id": "g9-phys-c5-mano",
          "label": "A10: Manometer"
         },
         {
          "id": "g9-phys-c5-lift",
          "label": "A11: Hydraulic lift"
         },
         {
          "id": "g9-phys-c5-brake",
          "label": "A12: Car brakes"
         },
         {
          "id": "g9-phys-c5-mcq-14",
          "label": "MCQ 14"
         },
         {
          "id": "g9-phys-c5-mcq-15",
          "label": "MCQ 15"
         },
         {
          "id": "g9-phys-c5-s1",
          "label": "Short Q1"
         },
         {
          "id": "g9-phys-c5-s2",
          "label": "Short Q2"
         },
         {
          "id": "g9-phys-c5-s3",
          "label": "Short Q3"
         },
         {
          "id": "g9-phys-c5-s4",
          "label": "Short Q4"
         },
         {
          "id": "g9-phys-c5-s5",
          "label": "Short Q5"
         },
         {
          "id": "g9-phys-c5-s6",
          "label": "Short Q6"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "5.4 Liquid pressure, 5.5 Manometer, 5.6 Pascal's principle, 5.7.1 Hydraulic lift + Short response questions, Long response questions",
        "video": null,
        "read": [
         {
          "label": "5.4 Liquid pressure",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-16"
         },
         {
          "label": "5.5 Manometer",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-17"
         },
         {
          "label": "5.6 Pascal's principle",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-18"
         },
         {
          "label": "5.7.1 Hydraulic lift",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-19"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c5-d1",
          "label": "D1: D1. Spring constant from the load-extension graph"
         },
         {
          "id": "g9-phys-c5-d3",
          "label": "D3: D3. Barometer: atmospheric pressure from the column"
         },
         {
          "id": "g9-phys-c5-d2",
          "label": "D2: D2. Liquid pressure P = ρgh"
         },
         {
          "id": "g9-phys-c5-d4",
          "label": "D4: D4. Gas pressure from a U-tube manometer"
         },
         {
          "id": "g9-phys-c5-s7",
          "label": "Short Q7"
         },
         {
          "id": "g9-phys-c5-s8",
          "label": "Short Q8"
         },
         {
          "id": "g9-phys-c5-s9",
          "label": "Short Q9"
         },
         {
          "id": "g9-phys-c5-s10",
          "label": "Short Q10"
         },
         {
          "id": "g9-phys-c5-l1",
          "label": "Long Q1"
         },
         {
          "id": "g9-phys-c5-l2",
          "label": "Long Q2"
         },
         {
          "id": "g9-phys-c5-l3",
          "label": "Long Q3"
         },
         {
          "id": "g9-phys-c5-l4",
          "label": "Long Q4"
         },
         {
          "id": "g9-phys-c5-l5",
          "label": "Long Q5"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "5.7.2 Hydraulic car brakes, Summary, Key Points and Formula Sheet + Long response questions, Numerical problems",
        "video": null,
        "read": [
         {
          "label": "5.7.2 Hydraulic car brakes",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-20"
         },
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-21"
         },
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/physics/pressure-and-deformation.html#sec-26"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c5-d5",
          "label": "D5: D5. Hydraulic lift"
         },
         {
          "id": "g9-phys-c5-d6",
          "label": "D6: D6. Distance moved by the pistons"
         },
         {
          "id": "g9-phys-c5-d7",
          "label": "D7: D7. Cutting a spring in half"
         },
         {
          "id": "g9-phys-c5-l6",
          "label": "Long Q6"
         },
         {
          "id": "g9-phys-c5-l7",
          "label": "Long Q7"
         },
         {
          "id": "g9-phys-c5-l8",
          "label": "Long Q8"
         },
         {
          "id": "g9-phys-c5-np-1",
          "label": "Numerical 1"
         },
         {
          "id": "g9-phys-c5-np-2",
          "label": "Numerical 2"
         },
         {
          "id": "g9-phys-c5-np-3",
          "label": "Numerical 3"
         },
         {
          "id": "g9-phys-c5-np-4",
          "label": "Numerical 4"
         },
         {
          "id": "g9-phys-c5-np-5",
          "label": "Numerical 5"
         }
        ]
       }
      ]
     },
     {
      "n": 6,
      "title": "Work and Energy",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/work_and_energy",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "6.0 Before You Start, 6.1 Work + Worked examples, Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "6.0 Before You Start",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-5"
         },
         {
          "label": "6.1 Work",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-6"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c6-work",
          "label": "A1: Push and measure"
         },
         {
          "id": "g9-phys-c6-angle",
          "label": "A2: Angle of pull"
         },
         {
          "id": "g9-phys-c6-speed",
          "label": "A3: Speed squared"
         },
         {
          "id": "g9-phys-c6-lift",
          "label": "A4: Lift and store"
         },
         {
          "id": "g9-phys-c6-fall",
          "label": "A5: Falling ball energy"
         },
         {
          "id": "g9-phys-c6-ex-6-1",
          "label": "Ex 6.1: Example 6.1: pushing a box"
         },
         {
          "id": "g9-phys-c6-ex-6-2",
          "label": "Ex 6.2: Example 6.2: speed from kinetic energy"
         },
         {
          "id": "g9-phys-c6-ex-6-3",
          "label": "Ex 6.3: Example 6.3: lifting a body"
         },
         {
          "id": "g9-phys-c6-ex-6-4",
          "label": "Ex 6.4: Example 6.4: ball thrown up"
         },
         {
          "id": "g9-phys-c6-ex-6-5",
          "label": "Ex 6.5: Example 6.5: power"
         },
         {
          "id": "g9-phys-c6-ex-6-6",
          "label": "Ex 6.6: Example 6.6: efficiency"
         },
         {
          "id": "g9-phys-c6-mcq-1",
          "label": "MCQ 1"
         },
         {
          "id": "g9-phys-c6-mcq-2",
          "label": "MCQ 2"
         },
         {
          "id": "g9-phys-c6-mcq-3",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c6-mcq-4",
          "label": "MCQ 4"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "6.2 Energy and Its Forms, 6.3 Major Energy Resources + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "6.2 Energy and Its Forms",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-7"
         },
         {
          "label": "6.3 Major Energy Resources",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-8"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c6-pendulum",
          "label": "A6: Swinging energy"
         },
         {
          "id": "g9-phys-c6-perpetual",
          "label": "A7: The free-energy trap"
         },
         {
          "id": "g9-phys-c6-dam",
          "label": "A8: Dam power"
         },
         {
          "id": "g9-phys-c6-city",
          "label": "A9: Run a city"
         },
         {
          "id": "g9-phys-c6-mcq-5",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c6-mcq-6",
          "label": "MCQ 6"
         },
         {
          "id": "g9-phys-c6-mcq-7",
          "label": "MCQ 7"
         },
         {
          "id": "g9-phys-c6-mcq-8",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c6-mcq-9",
          "label": "MCQ 9"
         },
         {
          "id": "g9-phys-c6-mcq-10",
          "label": "MCQ 10"
         },
         {
          "id": "g9-phys-c6-mcq-11",
          "label": "MCQ 11"
         },
         {
          "id": "g9-phys-c6-mcq-12",
          "label": "MCQ 12"
         },
         {
          "id": "g9-phys-c6-mcq-13",
          "label": "MCQ 13"
         },
         {
          "id": "g9-phys-c6-mcq-14",
          "label": "MCQ 14"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "6.4 Power + Multiple choice questions, Short response questions",
        "video": null,
        "read": [
         {
          "label": "6.4 Power",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-9"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c6-power",
          "label": "A10: Stair race"
         },
         {
          "id": "g9-phys-c6-meter",
          "label": "A10: Bill meter"
         },
         {
          "id": "g9-phys-c6-eff",
          "label": "A11: Where did the joules go?"
         },
         {
          "id": "g9-phys-c6-chain",
          "label": "A12: From coal to light"
         },
         {
          "id": "g9-phys-c6-d1",
          "label": "D1: D1. Work when the force is at an angle"
         },
         {
          "id": "g9-phys-c6-mcq-15",
          "label": "MCQ 15"
         },
         {
          "id": "g9-phys-c6-s1",
          "label": "Short Q1"
         },
         {
          "id": "g9-phys-c6-s2",
          "label": "Short Q2"
         },
         {
          "id": "g9-phys-c6-s3",
          "label": "Short Q3"
         },
         {
          "id": "g9-phys-c6-s4",
          "label": "Short Q4"
         },
         {
          "id": "g9-phys-c6-s5",
          "label": "Short Q5"
         },
         {
          "id": "g9-phys-c6-s6",
          "label": "Short Q6"
         },
         {
          "id": "g9-phys-c6-s7",
          "label": "Short Q7"
         },
         {
          "id": "g9-phys-c6-s8",
          "label": "Short Q8"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "6.5 Efficiency, Summary + Short response questions, Long response questions",
        "video": null,
        "read": [
         {
          "label": "6.5 Efficiency",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-10"
         },
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-11"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c6-d2",
          "label": "D2: D2. Work from a force–displacement graph"
         },
         {
          "id": "g9-phys-c6-d3",
          "label": "D3: D3. Prove that Ek=1/2 mv²"
         },
         {
          "id": "g9-phys-c6-d4",
          "label": "D4: D4. Work–kinetic energy theorem"
         },
         {
          "id": "g9-phys-c6-d5",
          "label": "D5: D5. Prove that Ep = mgh"
         },
         {
          "id": "g9-phys-c6-s9",
          "label": "Short Q9"
         },
         {
          "id": "g9-phys-c6-s10",
          "label": "Short Q10"
         },
         {
          "id": "g9-phys-c6-l1",
          "label": "Long Q1"
         },
         {
          "id": "g9-phys-c6-l2",
          "label": "Long Q2"
         },
         {
          "id": "g9-phys-c6-l3",
          "label": "Long Q3"
         },
         {
          "id": "g9-phys-c6-l4",
          "label": "Long Q4"
         },
         {
          "id": "g9-phys-c6-l5",
          "label": "Long Q5"
         },
         {
          "id": "g9-phys-c6-l6",
          "label": "Long Q6"
         },
         {
          "id": "g9-phys-c6-l7",
          "label": "Long Q7"
         },
         {
          "id": "g9-phys-c6-l8",
          "label": "Long Q8"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Key Points and Formula Sheet + Long response questions, Numerical problems",
        "video": null,
        "read": [
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/physics/work-and-energy.html#sec-16"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c6-d6",
          "label": "D6: D6. Conservation for a freely falling ball"
         },
         {
          "id": "g9-phys-c6-d7",
          "label": "D7: D7. Power of a moving force"
         },
         {
          "id": "g9-phys-c6-d8",
          "label": "D8: D8. The kilowatt-hour"
         },
         {
          "id": "g9-phys-c6-d9",
          "label": "D9: D9. Efficiency of a chain"
         },
         {
          "id": "g9-phys-c6-l9",
          "label": "Long Q9"
         },
         {
          "id": "g9-phys-c6-l10",
          "label": "Long Q10"
         },
         {
          "id": "g9-phys-c6-l11",
          "label": "Long Q11"
         },
         {
          "id": "g9-phys-c6-np-1",
          "label": "Numerical 1"
         },
         {
          "id": "g9-phys-c6-np-2",
          "label": "Numerical 2"
         },
         {
          "id": "g9-phys-c6-np-3",
          "label": "Numerical 3"
         },
         {
          "id": "g9-phys-c6-np-4",
          "label": "Numerical 4"
         },
         {
          "id": "g9-phys-c6-np-5",
          "label": "Numerical 5"
         },
         {
          "id": "g9-phys-c6-np-6",
          "label": "Numerical 6"
         },
         {
          "id": "g9-phys-c6-np-7",
          "label": "Numerical 7"
         }
        ]
       }
      ]
     },
     {
      "n": 7,
      "title": "Density and Temperature",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/density_and_temperature",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "7.0 Before You Start, 7.1 Density, 7.2 Measuring Densities of Different Substances + Worked examples, Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "7.0 Before You Start",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-5"
         },
         {
          "label": "7.1 Density",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-6"
         },
         {
          "label": "7.2 Measuring Densities of Different Substances",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-7"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c7-two-weighing",
          "label": "A1: Two weighings, one density"
         },
         {
          "id": "g9-phys-c7-displacement",
          "label": "A2: Lower the stone"
         },
         {
          "id": "g9-phys-c7-particle-box",
          "label": "A3: Solid, liquid, gas"
         },
         {
          "id": "g9-phys-c7-absolute-zero",
          "label": "A4: Cooling to absolute zero"
         },
         {
          "id": "g9-phys-c7-gas-thermometer",
          "label": "A5: Constant-volume gas thermometer"
         },
         {
          "id": "g9-phys-c7-we-1",
          "label": "Example 7.1: Density of a cube"
         },
         {
          "id": "g9-phys-c7-we-2",
          "label": "Example 7.2: Density of a liquid"
         },
         {
          "id": "g9-phys-c7-we-3",
          "label": "Example 7.3: Density of a brick"
         },
         {
          "id": "g9-phys-c7-we-4",
          "label": "Example 7.4: Density of an irregular solid"
         },
         {
          "id": "g9-phys-c7-mcq-1",
          "label": "MCQ 1"
         },
         {
          "id": "g9-phys-c7-mcq-2",
          "label": "MCQ 2"
         },
         {
          "id": "g9-phys-c7-mcq-3",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c7-mcq-4",
          "label": "MCQ 4"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "7.3 States of Matter, 7.4 Plasma: The Fourth State of Matter, 7.5 Motion of Particles and Temperature + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "7.3 States of Matter",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-8"
         },
         {
          "label": "7.4 Plasma: The Fourth State of Matter",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-9"
         },
         {
          "label": "7.5 Motion of Particles and Temperature",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-10"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c7-bimetal",
          "label": "A6: The bending strip"
         },
         {
          "id": "g9-phys-c7-calibration",
          "label": "A7: Make your own scale"
         },
         {
          "id": "g9-phys-c7-thermometer-designer",
          "label": "A8: Design a thermometer"
         },
         {
          "id": "g9-phys-c7-thermocouple",
          "label": "A9: Voltage from heat"
         },
         {
          "id": "g9-phys-c7-mcq-5",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c7-mcq-6",
          "label": "MCQ 6"
         },
         {
          "id": "g9-phys-c7-mcq-7",
          "label": "MCQ 7"
         },
         {
          "id": "g9-phys-c7-mcq-8",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c7-mcq-9",
          "label": "MCQ 9"
         },
         {
          "id": "g9-phys-c7-mcq-10",
          "label": "MCQ 10"
         },
         {
          "id": "g9-phys-c7-mcq-11",
          "label": "MCQ 11"
         },
         {
          "id": "g9-phys-c7-mcq-12",
          "label": "MCQ 12"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "7.6 Internal Energy and Temperature, 7.8 Physical Properties That Measure Temperature, 7.9 Fixed Points In Calibration + Multiple choice questions, Short response questions",
        "video": null,
        "read": [
         {
          "label": "7.6 Internal Energy and Temperature",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-11"
         },
         {
          "label": "7.8 Physical Properties That Measure Temperature",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-12"
         },
         {
          "label": "7.9 Fixed Points In Calibration",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-13"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c7-layers",
          "label": "A10: Which floats?"
         },
         {
          "id": "g9-phys-c7-lattice3d",
          "label": "M1: Three states in 3D"
         },
         {
          "id": "g9-phys-c7-cavity3d",
          "label": "M2: Where did the iron go?"
         },
         {
          "id": "g9-phys-c7-d1",
          "label": "D1: D1. Converting g/cm³ into kg/m³"
         },
         {
          "id": "g9-phys-c7-mcq-13",
          "label": "MCQ 13"
         },
         {
          "id": "g9-phys-c7-mcq-14",
          "label": "MCQ 14"
         },
         {
          "id": "g9-phys-c7-mcq-15",
          "label": "MCQ 15"
         },
         {
          "id": "g9-phys-c7-s1",
          "label": "Short Q1"
         },
         {
          "id": "g9-phys-c7-s2",
          "label": "Short Q2"
         },
         {
          "id": "g9-phys-c7-s3",
          "label": "Short Q3"
         },
         {
          "id": "g9-phys-c7-s4",
          "label": "Short Q4"
         },
         {
          "id": "g9-phys-c7-s5",
          "label": "Short Q5"
         },
         {
          "id": "g9-phys-c7-s6",
          "label": "Short Q6"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "7.10 Sensitivity, Range and Linearity, 7.11 Liquid-In-Glass and Thermocouple Thermometers, 7.12 Structure of A Liquid-In-Glass Thermometer + Short response questions, Long response questions",
        "video": null,
        "read": [
         {
          "label": "7.10 Sensitivity, Range and Linearity",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-14"
         },
         {
          "label": "7.11 Liquid-In-Glass and Thermocouple Thermometers",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-15"
         },
         {
          "label": "7.12 Structure of A Liquid-In-Glass Thermometer",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-16"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c7-d2",
          "label": "D2: D2. Density from two balance readings"
         },
         {
          "id": "g9-phys-c7-d3",
          "label": "D3: D3. Finding absolute zero from the pressure graph"
         },
         {
          "id": "g9-phys-c7-d4",
          "label": "D4: D4. Celsius and Kelvin"
         },
         {
          "id": "g9-phys-c7-d5",
          "label": "D5: D5. Temperature from a constant-volume gas thermometer"
         },
         {
          "id": "g9-phys-c7-s7",
          "label": "Short Q7"
         },
         {
          "id": "g9-phys-c7-s8",
          "label": "Short Q8"
         },
         {
          "id": "g9-phys-c7-s9",
          "label": "Short Q9"
         },
         {
          "id": "g9-phys-c7-s10",
          "label": "Short Q10"
         },
         {
          "id": "g9-phys-c7-s11",
          "label": "Short Q11"
         },
         {
          "id": "g9-phys-c7-l1",
          "label": "Long Q1"
         },
         {
          "id": "g9-phys-c7-l2",
          "label": "Long Q2"
         },
         {
          "id": "g9-phys-c7-l3",
          "label": "Long Q3"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Summary, Key Points and Formula Sheet + Long response questions, Numerical problems",
        "video": null,
        "read": [
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-17"
         },
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/physics/density-and-temperature.html#sec-22"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c7-d6",
          "label": "D6: D6. Reading an unmarked thermometer"
         },
         {
          "id": "g9-phys-c7-d7",
          "label": "D7: D7. Celsius and Fahrenheit"
         },
         {
          "id": "g9-phys-c7-d8",
          "label": "D8: D8. Length moved per degree"
         },
         {
          "id": "g9-phys-c7-d9",
          "label": "D9: D9. Mass of a cavity object"
         },
         {
          "id": "g9-phys-c7-l4",
          "label": "Long Q4"
         },
         {
          "id": "g9-phys-c7-l5",
          "label": "Long Q5"
         },
         {
          "id": "g9-phys-c7-np-1",
          "label": "Numerical 1"
         },
         {
          "id": "g9-phys-c7-np-2",
          "label": "Numerical 2"
         },
         {
          "id": "g9-phys-c7-np-3",
          "label": "Numerical 3"
         },
         {
          "id": "g9-phys-c7-np-4",
          "label": "Numerical 4"
         },
         {
          "id": "g9-phys-c7-np-5",
          "label": "Numerical 5"
         },
         {
          "id": "g9-phys-c7-np-6",
          "label": "Numerical 6"
         }
        ]
       }
      ]
     },
     {
      "n": 8,
      "title": "Magnetism",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/magnetism",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "8.0 Before You Start, 8.1 Domain Theory of Magnetism + Worked examples, Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "8.0 Before You Start",
          "href": "../notes/class-9/physics/magnetism.html#sec-5"
         },
         {
          "label": "8.1 Domain Theory of Magnetism",
          "href": "../notes/class-9/physics/magnetism.html#sec-6"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c8-domains",
          "label": "A1: Line up the domains"
         },
         {
          "id": "g9-phys-c8-compass",
          "label": "A2: Compass explorer"
         },
         {
          "id": "g9-phys-c8-shield",
          "label": "A3: Shield it"
         },
         {
          "id": "g9-phys-c8-ex-8-1",
          "label": "Ex 8.1: Example 8.1: field of a solenoid"
         },
         {
          "id": "g9-phys-c8-mcq-1",
          "label": "MCQ 1"
         },
         {
          "id": "g9-phys-c8-mcq-2",
          "label": "MCQ 2"
         },
         {
          "id": "g9-phys-c8-mcq-3",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c8-mcq-4",
          "label": "MCQ 4"
         },
         {
          "id": "g9-phys-c8-mcq-5",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c8-mcq-6",
          "label": "MCQ 6"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "8.2 Magnetic Field, 8.3 Induced Magnetism + Multiple choice questions, Short response questions",
        "video": null,
        "read": [
         {
          "label": "8.2 Magnetic Field",
          "href": "../notes/class-9/physics/magnetism.html#sec-7"
         },
         {
          "label": "8.3 Induced Magnetism",
          "href": "../notes/class-9/physics/magnetism.html#sec-8"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c8-electromagnet",
          "label": "A4: Build an electromagnet"
         },
         {
          "id": "g9-phys-c8-speaker",
          "label": "A5: Inside the speaker"
         },
         {
          "id": "g9-phys-c8-mcq-7",
          "label": "MCQ 7"
         },
         {
          "id": "g9-phys-c8-mcq-8",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c8-mcq-9",
          "label": "MCQ 9"
         },
         {
          "id": "g9-phys-c8-mcq-10",
          "label": "MCQ 10"
         },
         {
          "id": "g9-phys-c8-s1",
          "label": "Short Q1"
         },
         {
          "id": "g9-phys-c8-s2",
          "label": "Short Q2"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "8.4 Types of Magnetic Materials + Short response questions",
        "video": null,
        "read": [
         {
          "label": "8.4 Types of Magnetic Materials",
          "href": "../notes/class-9/physics/magnetism.html#sec-9"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c8-materials",
          "label": "A6: Dia, para or ferro?"
         },
         {
          "id": "g9-phys-c8-solarwind",
          "label": "A7: Solar wind shield"
         },
         {
          "id": "g9-phys-c8-s3",
          "label": "Short Q3"
         },
         {
          "id": "g9-phys-c8-s4",
          "label": "Short Q4"
         },
         {
          "id": "g9-phys-c8-s5",
          "label": "Short Q5"
         },
         {
          "id": "g9-phys-c8-s6",
          "label": "Short Q6"
         },
         {
          "id": "g9-phys-c8-s7",
          "label": "Short Q7"
         },
         {
          "id": "g9-phys-c8-s8",
          "label": "Short Q8"
         },
         {
          "id": "g9-phys-c8-s9",
          "label": "Short Q9"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "8.5 Earth's Magnetic Field, Summary + Short response questions, Long response questions",
        "video": null,
        "read": [
         {
          "label": "8.5 Earth's Magnetic Field",
          "href": "../notes/class-9/physics/magnetism.html#sec-10"
         },
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/magnetism.html#sec-11"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c8-grip",
          "label": "M1: Solenoid and right hand"
         },
         {
          "id": "g9-phys-c8-earth",
          "label": "M2: Spinning Earth and its magnet"
         },
         {
          "id": "g9-phys-c8-s10",
          "label": "Short Q10"
         },
         {
          "id": "g9-phys-c8-s11",
          "label": "Short Q11"
         },
         {
          "id": "g9-phys-c8-l1",
          "label": "Long Q1"
         },
         {
          "id": "g9-phys-c8-l2",
          "label": "Long Q2"
         },
         {
          "id": "g9-phys-c8-l3",
          "label": "Long Q3"
         },
         {
          "id": "g9-phys-c8-l4",
          "label": "Long Q4"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Key Points and Formula Sheet + Long response questions, Numerical problems",
        "video": null,
        "read": [
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/physics/magnetism.html#sec-16"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c8-d1",
          "label": "D1: D1. Field of a straight wire in a handy form"
         },
         {
          "id": "g9-phys-c8-d2",
          "label": "D2: D2. Solenoid field from turns and length"
         },
         {
          "id": "g9-phys-c8-l5",
          "label": "Long Q5"
         },
         {
          "id": "g9-phys-c8-l6",
          "label": "Long Q6"
         },
         {
          "id": "g9-phys-c8-l7",
          "label": "Long Q7"
         },
         {
          "id": "g9-phys-c8-l8",
          "label": "Long Q8"
         },
         {
          "id": "g9-phys-c8-l9",
          "label": "Long Q9"
         },
         {
          "id": "g9-phys-c8-l10",
          "label": "Long Q10"
         },
         {
          "id": "g9-phys-c8-np-1",
          "label": "Numerical 1"
         }
        ]
       }
      ]
     },
     {
      "n": 9,
      "title": "Nature of Science and Physics",
      "weeks": 1,
      "game": "chapter.html?ch=9/phys/nature_of_science_and_physics",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "9.0 Science and its Branches, 9.1 Objectives of Physics + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "9.0 Science and its Branches",
          "href": "../notes/class-9/physics/nature-of-science-and-physics.html#sec-5"
         },
         {
          "label": "9.1 Objectives of Physics",
          "href": "../notes/class-9/physics/nature-of-science-and-physics.html#sec-6"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c9-gps3d",
          "label": "M1: Spheres that locate you"
         },
         {
          "id": "g9-phys-c9-newton-einstein",
          "label": "A1: Newton or Einstein?"
         },
         {
          "id": "g9-phys-c9-mcq-1",
          "label": "MCQ 1"
         },
         {
          "id": "g9-phys-c9-mcq-2",
          "label": "MCQ 2"
         },
         {
          "id": "g9-phys-c9-mcq-3",
          "label": "MCQ 3"
         },
         {
          "id": "g9-phys-c9-mcq-4",
          "label": "MCQ 4"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "9.2 Fields of Physics + Multiple choice questions",
        "video": null,
        "read": [
         {
          "label": "9.2 Fields of Physics",
          "href": "../notes/class-9/physics/nature-of-science-and-physics.html#sec-7"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c9-gps2d",
          "label": "A2: Find yourself with GPS"
         },
         {
          "id": "g9-phys-c9-mcq-5",
          "label": "MCQ 5"
         },
         {
          "id": "g9-phys-c9-mcq-6",
          "label": "MCQ 6"
         },
         {
          "id": "g9-phys-c9-mcq-7",
          "label": "MCQ 7"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "9.3 Hypothesis, Theory and Law, 9.4 Science, Technology and Engineering + Multiple choice questions, Short response questions",
        "video": null,
        "read": [
         {
          "label": "9.3 Hypothesis, Theory and Law",
          "href": "../notes/class-9/physics/nature-of-science-and-physics.html#sec-8"
         },
         {
          "label": "9.4 Science, Technology and Engineering",
          "href": "../notes/class-9/physics/nature-of-science-and-physics.html#sec-9"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c9-field-sort",
          "label": "A3: Send it to the right lab"
         },
         {
          "id": "g9-phys-c9-falsify-sort",
          "label": "A5: Can it fail?"
         },
         {
          "id": "g9-phys-c9-mcq-8",
          "label": "MCQ 8"
         },
         {
          "id": "g9-phys-c9-s1",
          "label": "Short Q1 (a)"
         },
         {
          "id": "g9-phys-c9-s2",
          "label": "Short Q1 (b)"
         },
         {
          "id": "g9-phys-c9-s3",
          "label": "Short Q2"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Summary + Short response questions",
        "video": null,
        "read": [
         {
          "label": "Summary",
          "href": "../notes/class-9/physics/nature-of-science-and-physics.html#sec-10"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c9-ste-sort",
          "label": "A6: Science, technology or engineering?"
         },
         {
          "id": "g9-phys-c9-s4",
          "label": "Short Q3"
         },
         {
          "id": "g9-phys-c9-s5",
          "label": "Short Q4"
         },
         {
          "id": "g9-phys-c9-s6",
          "label": "Short Q5"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Key Points and Formula Sheet + Long response questions",
        "video": null,
        "read": [
         {
          "label": "Key Points and Formula Sheet",
          "href": "../notes/class-9/physics/nature-of-science-and-physics.html#sec-15"
         }
        ],
        "anims": [
         {
          "id": "g9-phys-c9-drop-test",
          "label": "A4: Test the hypothesis"
         },
         {
          "id": "g9-phys-c9-l1",
          "label": "Long Q1"
         },
         {
          "id": "g9-phys-c9-l2",
          "label": "Long Q2"
         },
         {
          "id": "g9-phys-c9-l3",
          "label": "Long Q3"
         },
         {
          "id": "g9-phys-c9-l4",
          "label": "Long Q4"
         }
        ]
       }
      ]
     }
    ]
   }
  },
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
      "weeks": 2,
      "game": "chapter.html?ch=11/math/permutation_and_combination",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Factorial",
        "video": null,
        "groups": [
         {
          "ex": "6.1",
          "file": "exercise-data/federal/11/math/ch6/ex6-1.json",
          "title": "Factorial",
          "label": "Ex 6.1",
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
           "3:i",
           "3:ii",
           "4:i",
           "4:ii"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Factorial (continued)",
        "video": null,
        "groups": [
         {
          "ex": "6.1",
          "file": "exercise-data/federal/11/math/ch6/ex6-1.json",
          "title": "Factorial",
          "label": "Ex 6.1",
          "q": [
           "5:i",
           "5:ii",
           "6:i",
           "6:ii",
           "6:iii",
           "6:iv",
           "6:v",
           "6:vi",
           "7:i",
           "7:ii",
           "7:iii",
           "7:iv",
           "7:v"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Factorial (continued) + Permutation",
        "video": null,
        "groups": [
         {
          "ex": "6.1",
          "file": "exercise-data/federal/11/math/ch6/ex6-1.json",
          "title": "Factorial",
          "label": "Ex 6.1",
          "q": [
           "7:vi",
           "7:vii",
           "7:viii",
           "7:ix",
           "7:x"
          ]
         },
         {
          "ex": "6.2",
          "file": "exercise-data/federal/11/math/ch6/ex6-2.json",
          "title": "Permutation",
          "label": "Ex 6.2",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "2:i",
           "2:ii"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Permutation (continued)",
        "video": null,
        "groups": [
         {
          "ex": "6.2",
          "file": "exercise-data/federal/11/math/ch6/ex6-2.json",
          "title": "Permutation",
          "label": "Ex 6.2",
          "q": [
           "2:iii",
           "2:iv",
           "2:v",
           "2:vi",
           "2:vii",
           "2:viii",
           "2:ix",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv",
           "3:v",
           "3:vi"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Permutation (continued)",
        "video": null,
        "groups": [
         {
          "ex": "6.2",
          "file": "exercise-data/federal/11/math/ch6/ex6-2.json",
          "title": "Permutation",
          "label": "Ex 6.2",
          "q": [
           "3:vii",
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
           "14:",
           "15:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Permutation (continued) + Combination",
        "video": null,
        "groups": [
         {
          "ex": "6.2",
          "file": "exercise-data/federal/11/math/ch6/ex6-2.json",
          "title": "Permutation",
          "label": "Ex 6.2",
          "q": [
           "16:",
           "17:",
           "18:",
           "19:",
           "20:",
           "21:i",
           "21:ii",
           "21:iii",
           "21:iv",
           "22:",
           "23:"
          ]
         },
         {
          "ex": "6.3",
          "file": "exercise-data/federal/11/math/ch6/ex6-3.json",
          "title": "Combination",
          "label": "Ex 6.3",
          "q": [
           "1:i",
           "1:ii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Combination (continued)",
        "video": null,
        "groups": [
         {
          "ex": "6.3",
          "file": "exercise-data/federal/11/math/ch6/ex6-3.json",
          "title": "Combination",
          "label": "Ex 6.3",
          "q": [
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
           "2:iv",
           "2:v"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Combination (continued)",
        "video": null,
        "groups": [
         {
          "ex": "6.3",
          "file": "exercise-data/federal/11/math/ch6/ex6-3.json",
          "title": "Combination",
          "label": "Ex 6.3",
          "q": [
           "2:vi",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "5:i",
           "5:ii",
           "6:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Combination (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "6.3",
          "file": "exercise-data/federal/11/math/ch6/ex6-3.json",
          "title": "Combination",
          "label": "Ex 6.3",
          "q": [
           "7:i",
           "7:ii",
           "7:iii",
           "8:i",
           "8:ii",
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
          "file": "exercise-data/federal/11/math/ch6/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:i",
           "1:ii"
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
          "file": "exercise-data/federal/11/math/ch6/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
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
           "5:",
           "6:"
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
         "title": "Factorials and the rule of product",
         "file": "exercise-data/federal/11/math/ch6/tests/test2.json",
         "count": 16
        },
        {
         "key": "3",
         "label": "Test 3",
         "title": "Permutations",
         "file": "exercise-data/federal/11/math/ch6/tests/test3.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "4",
         "label": "Test 4",
         "title": "Combinations",
         "file": "exercise-data/federal/11/math/ch6/tests/test4.json",
         "count": 16
        },
        {
         "key": "5",
         "label": "Test 5",
         "title": "Review and mixed problems",
         "file": "exercise-data/federal/11/math/ch6/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch6/tests/test1.json",
         "count": 16
        }
       ]
      }
     },
     {
      "n": 7,
      "title": "Mathematical Induction and Binomial Theorem",
      "weeks": 2,
      "game": "chapter.html?ch=11/math/mathematical_induction_and_binomial_theorem",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Mathematical Induction",
        "video": null,
        "groups": [
         {
          "ex": "7.1",
          "file": "exercise-data/federal/11/math/ch7/ex7-1.json",
          "title": "Mathematical Induction",
          "label": "Ex 7.1",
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
           "10:",
           "11:",
           "12:",
           "13:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Mathematical Induction (continued)",
        "video": null,
        "groups": [
         {
          "ex": "7.1",
          "file": "exercise-data/federal/11/math/ch7/ex7-1.json",
          "title": "Mathematical Induction",
          "label": "Ex 7.1",
          "q": [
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
           "24:",
           "25:",
           "26:",
           "27:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Mathematical Induction (continued) + The Binomial Theorem",
        "video": null,
        "groups": [
         {
          "ex": "7.1",
          "file": "exercise-data/federal/11/math/ch7/ex7-1.json",
          "title": "Mathematical Induction",
          "label": "Ex 7.1",
          "q": [
           "28:",
           "29:",
           "30:",
           "31:",
           "32:"
          ]
         },
         {
          "ex": "7.2",
          "file": "exercise-data/federal/11/math/ch7/ex7-2.json",
          "title": "The Binomial Theorem",
          "label": "Ex 7.2",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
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
        "day": "Thursday",
        "title": "The Binomial Theorem (continued)",
        "video": null,
        "groups": [
         {
          "ex": "7.2",
          "file": "exercise-data/federal/11/math/ch7/ex7-2.json",
          "title": "The Binomial Theorem",
          "label": "Ex 7.2",
          "q": [
           "2:v",
           "2:vi",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv",
           "3:v",
           "3:vi",
           "4:",
           "5:i",
           "5:ii",
           "5:iii",
           "5:iv",
           "6:i"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "The Binomial Theorem (continued)",
        "video": null,
        "groups": [
         {
          "ex": "7.2",
          "file": "exercise-data/federal/11/math/ch7/ex7-2.json",
          "title": "The Binomial Theorem",
          "label": "Ex 7.2",
          "q": [
           "6:ii",
           "6:iii",
           "6:iv",
           "7:i",
           "7:ii",
           "8:",
           "9:",
           "10:",
           "11:",
           "12:",
           "13:",
           "14:",
           "15:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "The Binomial Theorem (continued) + Binomial Series",
        "video": null,
        "groups": [
         {
          "ex": "7.2",
          "file": "exercise-data/federal/11/math/ch7/ex7-2.json",
          "title": "The Binomial Theorem",
          "label": "Ex 7.2",
          "q": [
           "16:",
           "17:",
           "18:",
           "19:",
           "20:"
          ]
         },
         {
          "ex": "7.3",
          "file": "exercise-data/federal/11/math/ch7/ex7-3.json",
          "title": "Binomial Series",
          "label": "Ex 7.3",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "2:i",
           "2:ii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Binomial Series (continued)",
        "video": null,
        "groups": [
         {
          "ex": "7.3",
          "file": "exercise-data/federal/11/math/ch7/ex7-3.json",
          "title": "Binomial Series",
          "label": "Ex 7.3",
          "q": [
           "2:iii",
           "2:iv",
           "3:",
           "4:i",
           "4:ii",
           "4:iii",
           "5:i",
           "5:ii",
           "6:",
           "7:",
           "8:i",
           "8:ii",
           "8:iii",
           "8:iv"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Binomial Series (continued) + Applications of the Binomial Theorem",
        "video": null,
        "groups": [
         {
          "ex": "7.3",
          "file": "exercise-data/federal/11/math/ch7/ex7-3.json",
          "title": "Binomial Series",
          "label": "Ex 7.3",
          "q": [
           "9:i",
           "9:ii",
           "10:i",
           "10:ii"
          ]
         },
         {
          "ex": "7.4",
          "file": "exercise-data/federal/11/math/ch7/ex7-4.json",
          "title": "Applications of the Binomial Theorem",
          "label": "Ex 7.4",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "2:i",
           "2:ii",
           "3:",
           "4:a",
           "4:b"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Applications of the Binomial Theorem (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "7.4",
          "file": "exercise-data/federal/11/math/ch7/ex7-4.json",
          "title": "Applications of the Binomial Theorem",
          "label": "Ex 7.4",
          "q": [
           "4:c",
           "5:a",
           "5:b",
           "6:",
           "7:",
           "8:",
           "9:",
           "10:",
           "11:",
           "12:",
           "13:"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch7/exrev.json",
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
        "week": 2,
        "day": "Friday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch7/exrev.json",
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
           "2:",
           "3:",
           "4:",
           "5:",
           "6:",
           "7:"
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
         "title": "Mathematical induction",
         "file": "exercise-data/federal/11/math/ch7/tests/test2.json",
         "count": 16
        },
        {
         "key": "3",
         "label": "Test 3",
         "title": "The binomial theorem",
         "file": "exercise-data/federal/11/math/ch7/tests/test3.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "4",
         "label": "Test 4",
         "title": "The binomial series",
         "file": "exercise-data/federal/11/math/ch7/tests/test4.json",
         "count": 16
        },
        {
         "key": "5",
         "label": "Test 5",
         "title": "Applications and review",
         "file": "exercise-data/federal/11/math/ch7/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch7/tests/test1.json",
         "count": 16
        }
       ]
      }
     },
     {
      "n": 8,
      "title": "Fundamental Laws of Trigonometry",
      "weeks": 2.5,
      "game": "chapter.html?ch=11/math/fundamental_laws_of_trigonometry",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Sum, Difference and Allied Angles",
        "video": null,
        "groups": [
         {
          "ex": "8.1",
          "file": "exercise-data/federal/11/math/ch8/ex8-1.json",
          "title": "Sum, Difference and Allied Angles",
          "label": "Ex 8.1",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "2:a",
           "2:b",
           "2:c",
           "2:d",
           "3:a",
           "3:b",
           "3:c"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Sum, Difference and Allied Angles (continued)",
        "video": null,
        "groups": [
         {
          "ex": "8.1",
          "file": "exercise-data/federal/11/math/ch8/ex8-1.json",
          "title": "Sum, Difference and Allied Angles",
          "label": "Ex 8.1",
          "q": [
           "3:d",
           "3:e",
           "3:f",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "4:v",
           "4:vi",
           "5:",
           "6:",
           "7:",
           "8:"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Sum, Difference and Allied Angles (continued)",
        "video": null,
        "groups": [
         {
          "ex": "8.1",
          "file": "exercise-data/federal/11/math/ch8/ex8-1.json",
          "title": "Sum, Difference and Allied Angles",
          "label": "Ex 8.1",
          "q": [
           "9:",
           "10:i",
           "10:ii",
           "10:iii",
           "10:iv",
           "10:v",
           "10:vi",
           "10:vii",
           "10:viii",
           "11:i",
           "11:ii",
           "11:iii",
           "11:iv"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Sum, Difference and Allied Angles (continued)",
        "video": null,
        "groups": [
         {
          "ex": "8.1",
          "file": "exercise-data/federal/11/math/ch8/ex8-1.json",
          "title": "Sum, Difference and Allied Angles",
          "label": "Ex 8.1",
          "q": [
           "11:v",
           "11:vi",
           "11:vii",
           "11:viii",
           "12:i",
           "12:ii",
           "12:iii",
           "13:i",
           "13:ii",
           "13:iii",
           "14:a",
           "14:b",
           "14:c"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Sum, Difference and Allied Angles (continued) + Double, Half and Triple Angles",
        "video": null,
        "groups": [
         {
          "ex": "8.1",
          "file": "exercise-data/federal/11/math/ch8/ex8-1.json",
          "title": "Sum, Difference and Allied Angles",
          "label": "Ex 8.1",
          "q": [
           "14:d"
          ]
         },
         {
          "ex": "8.2",
          "file": "exercise-data/federal/11/math/ch8/ex8-2.json",
          "title": "Double, Half and Triple Angles",
          "label": "Ex 8.2",
          "q": [
           "1:",
           "2:",
           "3:",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv",
           "4:v",
           "4:vi",
           "5:i",
           "5:ii",
           "5:iii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Double, Half and Triple Angles (continued)",
        "video": null,
        "groups": [
         {
          "ex": "8.2",
          "file": "exercise-data/federal/11/math/ch8/ex8-2.json",
          "title": "Double, Half and Triple Angles",
          "label": "Ex 8.2",
          "q": [
           "5:iv",
           "6:i",
           "6:ii",
           "6:iii",
           "6:iv",
           "6:v",
           "7:i",
           "7:ii",
           "7:iii",
           "8:i",
           "8:ii",
           "8:iii",
           "8:iv"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Double, Half and Triple Angles (continued)",
        "video": null,
        "groups": [
         {
          "ex": "8.2",
          "file": "exercise-data/federal/11/math/ch8/ex8-2.json",
          "title": "Double, Half and Triple Angles",
          "label": "Ex 8.2",
          "q": [
           "8:v",
           "8:vi",
           "8:vii",
           "8:viii",
           "8:ix",
           "8:x",
           "8:xi",
           "8:xii",
           "8:xiii",
           "8:xiv",
           "8:xv",
           "8:xvi",
           "8:xvii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Double, Half and Triple Angles (continued) + Product and Sum Formulas",
        "video": null,
        "groups": [
         {
          "ex": "8.2",
          "file": "exercise-data/federal/11/math/ch8/ex8-2.json",
          "title": "Double, Half and Triple Angles",
          "label": "Ex 8.2",
          "q": [
           "8:xviii",
           "8:xix",
           "8:xx",
           "8:xxi",
           "8:xxii"
          ]
         },
         {
          "ex": "8.3",
          "file": "exercise-data/federal/11/math/ch8/ex8-3.json",
          "title": "Product and Sum Formulas",
          "label": "Ex 8.3",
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
        "day": "Thursday",
        "title": "Product and Sum Formulas (continued)",
        "video": null,
        "groups": [
         {
          "ex": "8.3",
          "file": "exercise-data/federal/11/math/ch8/ex8-3.json",
          "title": "Product and Sum Formulas",
          "label": "Ex 8.3",
          "q": [
           "1:ix",
           "1:x",
           "1:xi",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "2:v",
           "3:i",
           "3:ii",
           "3:iii",
           "3:iv",
           "3:v"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Product and Sum Formulas (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "8.3",
          "file": "exercise-data/federal/11/math/ch8/ex8-3.json",
          "title": "Product and Sum Formulas",
          "label": "Ex 8.3",
          "q": [
           "3:vi",
           "3:vii",
           "3:viii",
           "3:ix",
           "3:x",
           "3:xi",
           "3:xii",
           "3:xiii",
           "4:i",
           "4:ii",
           "4:iii"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch8/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:i",
           "1:ii"
          ]
         }
        ]
       },
       {
        "week": 3,
        "day": "Monday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch8/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:iii",
           "1:iv",
           "1:v",
           "1:vi",
           "1:vii",
           "1:viii",
           "1:ix",
           "1:x",
           "1:xi",
           "1:xii",
           "2:",
           "3:i",
           "3:ii"
          ]
         }
        ]
       },
       {
        "week": 3,
        "day": "Tuesday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch8/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "4:i",
           "4:ii",
           "5:",
           "6:i",
           "6:ii",
           "7:i",
           "7:ii",
           "8:i",
           "8:ii",
           "9:",
           "10:i",
           "10:ii",
           "10:iii"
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
         "title": "Sum, difference and allied angles",
         "file": "exercise-data/federal/11/math/ch8/tests/test2.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "3",
         "label": "Test 3",
         "title": "Double and half angles",
         "file": "exercise-data/federal/11/math/ch8/tests/test3.json",
         "count": 16
        },
        {
         "key": "4",
         "label": "Test 4",
         "title": "Product and sum formulas",
         "file": "exercise-data/federal/11/math/ch8/tests/test4.json",
         "count": 16
        }
       ],
       "3": [
        {
         "key": "5",
         "label": "Test 5",
         "title": "Mixed review",
         "file": "exercise-data/federal/11/math/ch8/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch8/tests/test1.json",
         "count": 16
        }
       ]
      }
     },
     {
      "n": 9,
      "title": "Trigonometric Functions",
      "weeks": 2,
      "game": "chapter.html?ch=11/math/trigonometric_functions",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Domain, range, period, maximum and minimum",
        "video": null,
        "groups": [
         {
          "ex": "9.1",
          "file": "exercise-data/federal/11/math/ch9/ex9-1.json",
          "title": "Domain, range, period, maximum and minimum",
          "label": "Ex 9.1",
          "q": [
           "1:i",
           "1:ii",
           "1:iii",
           "1:iv",
           "2:i",
           "2:ii",
           "2:iii",
           "2:iv",
           "3:i"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Domain, range, period, maximum and minimum (continued)",
        "video": null,
        "groups": [
         {
          "ex": "9.1",
          "file": "exercise-data/federal/11/math/ch9/ex9-1.json",
          "title": "Domain, range, period, maximum and minimum",
          "label": "Ex 9.1",
          "q": [
           "3:ii",
           "3:iii",
           "3:iv",
           "3:v",
           "3:vi",
           "4:i",
           "4:ii",
           "4:iii",
           "4:iv"
          ]
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Domain, range, period, maximum and minimum (continued) + Even and odd functions, graphs and applications",
        "video": null,
        "groups": [
         {
          "ex": "9.1",
          "file": "exercise-data/federal/11/math/ch9/ex9-1.json",
          "title": "Domain, range, period, maximum and minimum",
          "label": "Ex 9.1",
          "q": [
           "4:v",
           "4:vi"
          ]
         },
         {
          "ex": "9.2",
          "file": "exercise-data/federal/11/math/ch9/ex9-2.json",
          "title": "Even and odd functions, graphs and applications",
          "label": "Ex 9.2",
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
        "week": 1,
        "day": "Thursday",
        "title": "Even and odd functions, graphs and applications (continued)",
        "video": null,
        "groups": [
         {
          "ex": "9.2",
          "file": "exercise-data/federal/11/math/ch9/ex9-2.json",
          "title": "Even and odd functions, graphs and applications",
          "label": "Ex 9.2",
          "q": [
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
        "week": 1,
        "day": "Friday",
        "title": "Even and odd functions, graphs and applications (continued)",
        "video": null,
        "groups": [
         {
          "ex": "9.2",
          "file": "exercise-data/federal/11/math/ch9/ex9-2.json",
          "title": "Even and odd functions, graphs and applications",
          "label": "Ex 9.2",
          "q": [
           "2:x",
           "3:",
           "4:",
           "5:i",
           "5:ii",
           "5:iii",
           "5:iv",
           "6:",
           "7:"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Even and odd functions, graphs and applications (continued) + Review of the chapter",
        "video": null,
        "groups": [
         {
          "ex": "9.2",
          "file": "exercise-data/federal/11/math/ch9/ex9-2.json",
          "title": "Even and odd functions, graphs and applications",
          "label": "Ex 9.2",
          "q": [
           "8:"
          ]
         },
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch9/exrev.json",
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
        "day": "Tuesday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch9/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:ix",
           "1:x",
           "1:xi",
           "1:xii",
           "1:xiii",
           "1:xiv",
           "1:xv",
           "1:xvi",
           "1:xvii"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch9/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "1:xviii",
           "1:xix",
           "1:xx",
           "2:",
           "3:a",
           "3:b",
           "3:c",
           "4:i",
           "4:ii",
           "5:a"
          ]
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Review of the chapter (continued)",
        "video": null,
        "groups": [
         {
          "ex": "r",
          "file": "exercise-data/federal/11/math/ch9/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "5:b",
           "5:c",
           "6:a",
           "6:b",
           "6:c",
           "7:a",
           "7:b",
           "8:i",
           "8:ii"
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
          "file": "exercise-data/federal/11/math/ch9/exrev.json",
          "title": "Review of the chapter",
          "label": "Review",
          "q": [
           "8:iii",
           "8:iv",
           "8:v",
           "8:vi",
           "8:vii",
           "8:viii",
           "8:ix",
           "8:x",
           "8:xi"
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
         "title": "Maximum, range and period",
         "file": "exercise-data/federal/11/math/ch9/tests/test2.json",
         "count": 16
        }
       ],
       "2": [
        {
         "key": "3",
         "label": "Test 3",
         "title": "Graphs, symmetry and models",
         "file": "exercise-data/federal/11/math/ch9/tests/test3.json",
         "count": 16
        },
        {
         "key": "4",
         "label": "Test 4",
         "title": "Waves and constants",
         "file": "exercise-data/federal/11/math/ch9/tests/test4.json",
         "count": 16
        },
        {
         "key": "5",
         "label": "Test 5",
         "title": "Applications and exam mix",
         "file": "exercise-data/federal/11/math/ch9/tests/test5.json",
         "count": 16
        },
        {
         "key": "1",
         "label": "Test 1",
         "title": "Real-life scenarios (whole chapter)",
         "file": "exercise-data/federal/11/math/ch9/tests/test1.json",
         "count": 16
        }
       ]
      }
     }
    ],
    "plusUpTo": 4
   },
   "phys": {
    "name": "Physics",
    "code": "PHYS",
    "plusUpTo": 7,
    "chapters": [
     {
      "n": 1,
      "title": "Physical Quantities and Measurements",
      "weeks": 1
     },
     {
      "n": 2,
      "title": "Vectors",
      "weeks": 2,
      "game": "chapter.html?ch=11/phys/vectors",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Scalars, vectors, unit and position vectors",
        "video": null,
        "read": [
         {
          "label": "Scalars, vectors and arrows",
          "href": "../notes/class-11/physics/vectors.html#topic-01"
         },
         {
          "label": "Unit, null and position vectors",
          "href": "../notes/class-11/physics/vectors.html#topic-02"
         },
         {
          "label": "Basics: questions and answers",
          "href": "../notes/class-11/physics/vectors.html#s2-0"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-scalar-vector",
          "label": "Distance is a scalar, displacement is a vector"
         },
         {
          "id": "g11-phys-c2-th-unit",
          "label": "Position vector and unit vector"
         },
         {
          "id": "g11-phys-c2-ex-sq-09",
          "label": "Ex SQ 2.9 · Units of î, ĵ and k̂"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Splitting a vector into components",
        "video": null,
        "read": [
         {
          "label": "Vector resolution",
          "href": "../notes/class-11/physics/vectors.html#topic-03"
         },
         {
          "label": "Sizes of the components",
          "href": "../notes/class-11/physics/vectors.html#topic-04"
         },
         {
          "label": "Resolution: questions and answers",
          "href": "../notes/class-11/physics/vectors.html#s2-1"
         },
         {
          "label": "Derivation 1: Ax and Ay",
          "href": "../notes/class-11/physics/vectors.html#d1"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-resolve",
          "label": "Resolving a vector into x and y components"
         },
         {
          "id": "g11-phys-c2-we-2-1",
          "label": "Example 2.1 · Components of the trolley force"
         },
         {
          "id": "g11-phys-c2-ex-mcq-01",
          "label": "Ex MCQ 1 · Perpendicular components of a 2-D force"
         },
         {
          "id": "g11-phys-c2-ex-mcq-03",
          "label": "Ex MCQ 3 · x-component of a 10 N force at 30°"
         },
         {
          "id": "g11-phys-c2-ex-sq-06",
          "label": "Ex SQ 2.6 · Rectangular components and how to find them"
         },
         {
          "id": "g11-phys-c2-ex-np-02",
          "label": "Ex NP 2.2 · Find the force from its horizontal component"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Rebuilding a vector: magnitude, direction, quadrant",
        "video": null,
        "read": [
         {
          "label": "Rebuilding the vector",
          "href": "../notes/class-11/physics/vectors.html#topic-05"
         },
         {
          "label": "Resolution on real problems",
          "href": "../notes/class-11/physics/vectors.html#topic-06"
         },
         {
          "label": "Derivation 2: magnitude",
          "href": "../notes/class-11/physics/vectors.html#d2"
         },
         {
          "label": "Derivation 3: direction",
          "href": "../notes/class-11/physics/vectors.html#d3"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-compose",
          "label": "From components back to the vector: A and θ"
         },
         {
          "id": "g11-phys-c2-th-quadrants",
          "label": "Signs of the components in the four quadrants"
         },
         {
          "id": "g11-phys-c2-as-2-1",
          "label": "Assignment 2.1 · Force from its components"
         },
         {
          "id": "g11-phys-c2-ex-mcq-04",
          "label": "Ex MCQ 4 · Resultant of 3 N and 4 N at right angles"
         },
         {
          "id": "g11-phys-c2-ex-cq-01",
          "label": "Ex CQ 2.1 · Resolution of a vector in 2-D"
         },
         {
          "id": "g11-phys-c2-ex-np-05",
          "label": "Ex NP 2.5 · Components of a 200 N force"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Dot product: meaning and uses",
        "video": null,
        "read": [
         {
          "label": "Dot product: meaning",
          "href": "../notes/class-11/physics/vectors.html#topic-07"
         },
         {
          "label": "Two products of vectors",
          "href": "../notes/class-11/physics/vectors.html#s2-2"
         },
         {
          "label": "Dot product: questions and answers",
          "href": "../notes/class-11/physics/vectors.html#s2-2-1"
         },
         {
          "label": "Derivation 4: projection",
          "href": "../notes/class-11/physics/vectors.html#d4"
         },
         {
          "label": "Derivation 5: commutative law",
          "href": "../notes/class-11/physics/vectors.html#d5"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-dot",
          "label": "The dot product: A · B = AB cos θ"
         },
         {
          "id": "g11-phys-c2-th-work",
          "label": "Work as a dot product: W = F · d"
         },
         {
          "id": "g11-phys-c2-ex-sq-03",
          "label": "Ex SQ 2.3 · Scalar product is commutative"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Dot product: properties, components and angle",
        "video": null,
        "read": [
         {
          "label": "Properties and component form",
          "href": "../notes/class-11/physics/vectors.html#topic-08"
         },
         {
          "label": "Derivation 6: distributive law",
          "href": "../notes/class-11/physics/vectors.html#d6"
         },
         {
          "label": "Derivation 7: components",
          "href": "../notes/class-11/physics/vectors.html#d7"
         },
         {
          "label": "Derivation 8: angle between vectors",
          "href": "../notes/class-11/physics/vectors.html#d8"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-distributive",
          "label": "Distributive law: A · (B + C) = A · B + A · C"
         },
         {
          "id": "g11-phys-c2-th-dot-comp",
          "label": "Dot product from components and the angle between vectors"
         },
         {
          "id": "g11-phys-c2-ex-mcq-05",
          "label": "Ex MCQ 5 · Finding the angle between two vectors"
         },
         {
          "id": "g11-phys-c2-ex-sq-02",
          "label": "Ex SQ 2.2 · Dot product of unit vectors at 0° and 90°"
         },
         {
          "id": "g11-phys-c2-ex-sq-08",
          "label": "Ex SQ 2.8 · A · B in components"
         },
         {
          "id": "g11-phys-c2-ex-cq-02",
          "label": "Ex CQ 2.2 · Dot product and its properties"
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Power, projection and angle problems",
        "video": null,
        "read": [
         {
          "label": "Power, projection and angle problems",
          "href": "../notes/class-11/physics/vectors.html#topic-09"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-we-2-2",
          "label": "Example 2.2 · Power from F · v"
         },
         {
          "id": "g11-phys-c2-as-2-2",
          "label": "Assignment 2.2 · Projections of A on B and B on A"
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Cross product: definition and direction",
        "video": null,
        "read": [
         {
          "label": "Cross product and right-hand rule",
          "href": "../notes/class-11/physics/vectors.html#topic-10"
         },
         {
          "label": "Cross product: questions and answers",
          "href": "../notes/class-11/physics/vectors.html#s2-2-2"
         },
         {
          "label": "Derivation 9: order matters",
          "href": "../notes/class-11/physics/vectors.html#d9"
         },
         {
          "label": "Derivation 10: distributive law",
          "href": "../notes/class-11/physics/vectors.html#d10"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-cross",
          "label": "The cross product: A × B = AB sin θ n̂"
         },
         {
          "id": "g11-phys-c2-th-cyclic",
          "label": "î, ĵ, k̂ cross products: the cyclic rule"
         },
         {
          "id": "g11-phys-c2-th-anticomm",
          "label": "Order matters for ×, not for ·"
         },
         {
          "id": "g11-phys-c2-th-torque",
          "label": "Torque is a cross product: τ = r × F"
         },
         {
          "id": "g11-phys-c2-ex-mcq-02",
          "label": "Ex MCQ 2 · ĵ × î"
         },
         {
          "id": "g11-phys-c2-ex-sq-01",
          "label": "Ex SQ 2.1 · Cross product vanishes"
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Cross product in components and area",
        "video": null,
        "read": [
         {
          "label": "Properties and determinant",
          "href": "../notes/class-11/physics/vectors.html#topic-11"
         },
         {
          "label": "Area of a parallelogram",
          "href": "../notes/class-11/physics/vectors.html#topic-12"
         },
         {
          "label": "Derivation 11: determinant form",
          "href": "../notes/class-11/physics/vectors.html#d11"
         },
         {
          "label": "Derivation 12: area",
          "href": "../notes/class-11/physics/vectors.html#d12"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-components",
          "label": "Components: which unit-vector terms survive"
         },
         {
          "id": "g11-phys-c2-th-area",
          "label": "Why |A × B| is the area of the parallelogram"
         },
         {
          "id": "g11-phys-c2-we-2-3",
          "label": "Example 2.3 · Area of a parallelogram from A × B"
         },
         {
          "id": "g11-phys-c2-as-2-3",
          "label": "Assignment 2.3 · Magnitude of a cross product"
         },
         {
          "id": "g11-phys-c2-ex-sq-04",
          "label": "Ex SQ 2.4 · Triple products of unit vectors"
         },
         {
          "id": "g11-phys-c2-ex-cq-03",
          "label": "Ex CQ 2.3 · Cross product and its properties"
         },
         {
          "id": "g11-phys-c2-ex-cq-04",
          "label": "Ex CQ 2.4 · Geometric meaning of the cross product"
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Dot or cross? The whole chapter together",
        "video": null,
        "read": [
         {
          "label": "Choosing dot or cross",
          "href": "../notes/class-11/physics/vectors.html#topic-13"
         },
         {
          "label": "One triangle, the whole unit",
          "href": "../notes/class-11/physics/vectors.html#topic-14"
         },
         {
          "label": "Dot and cross side by side",
          "href": "../notes/class-11/physics/vectors.html#s2-3"
         },
         {
          "label": "Connecting the concepts",
          "href": "../notes/class-11/physics/vectors.html#s2-4"
         },
         {
          "label": "Derivation 13: one identity",
          "href": "../notes/class-11/physics/vectors.html#d13"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c2-th-dot-vs-cross",
          "label": "Dot vs cross: cos θ and sin θ side by side"
         },
         {
          "id": "g11-phys-c2-ex-mcq-06",
          "label": "Ex MCQ 6 · When is |A · B| = |A × B|?"
         },
         {
          "id": "g11-phys-c2-ex-sq-05",
          "label": "Ex SQ 2.5 · Both products zero"
         },
         {
          "id": "g11-phys-c2-ex-sq-07",
          "label": "Ex SQ 2.7 · Examples of scalar and vector products"
         },
         {
          "id": "g11-phys-c2-ex-np-01",
          "label": "Ex NP 2.1 · Cross product = √3 × dot product"
         },
         {
          "id": "g11-phys-c2-ex-np-03",
          "label": "Ex NP 2.3 · Dot and cross product of F and r"
         },
         {
          "id": "g11-phys-c2-ex-np-04",
          "label": "Ex NP 2.4 · Angle from the dot and cross magnitudes"
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Revision and self-test",
        "video": null,
        "read": [
         {
          "label": "Extra solved questions",
          "href": "../notes/class-11/physics/vectors.html#extra-qa"
         },
         {
          "label": "Practice: 12 new questions",
          "href": "../notes/class-11/physics/vectors.html#practice"
         }
        ],
        "anims": []
       }
      ]
     },
     {
      "n": 3,
      "title": "Translatory Motion",
      "weeks": 3,
      "game": "chapter.html?ch=11/phys/translatory_motion",
      "days": [
       {
        "week": 1,
        "day": "Monday",
        "title": "Motion basics and the first equation",
        "video": null,
        "read": [
         {
          "label": "Motion, kinematics and dynamics",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-0"
         },
         {
          "label": "Equations of motion: assumptions",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-1"
         },
         {
          "label": "First equation",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-1-1"
         },
         {
          "label": "Derivation 1: first equation",
          "href": "../notes/class-11/physics/translatory-motion.html#d1"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-vt-eq1",
          "label": "First equation of motion: v_f = v_i + at"
         },
         {
          "id": "g11-phys-c3-we-3-1",
          "label": "Example 3.1 · Velocity of an accelerating bus"
         },
         {
          "id": "g11-phys-c3-ex-sq-01",
          "label": "Short Question 3.1 · Conditions for the equations of motion"
         }
        ]
       },
       {
        "week": 1,
        "day": "Tuesday",
        "title": "Second and third equations of motion",
        "video": null,
        "read": [
         {
          "label": "Second equation",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-1-2"
         },
         {
          "label": "Third equation",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-1-3"
         },
         {
          "label": "Derivation 2: distance",
          "href": "../notes/class-11/physics/translatory-motion.html#d2"
         },
         {
          "label": "Derivation 3: without time",
          "href": "../notes/class-11/physics/translatory-motion.html#d3"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-vt-eq2",
          "label": "Second equation of motion: S = v_i t + ½ a t²"
         },
         {
          "id": "g11-phys-c3-th-eq3-stopping",
          "label": "Third equation of motion: stopping distance of a braking car"
         },
         {
          "id": "g11-phys-c3-we-3-2",
          "label": "Example 3.2 · Distance covered while accelerating"
         },
         {
          "id": "g11-phys-c3-as-3-1a",
          "label": "Assignment 3.1 (1) · A slowing train"
         },
         {
          "id": "g11-phys-c3-as-3-1b",
          "label": "Assignment 3.1 (2) · Acceleration and time"
         }
        ]
       },
       {
        "week": 1,
        "day": "Wednesday",
        "title": "Graphs of accelerated motion",
        "video": null,
        "read": [
         {
          "label": "Equations of motion in full",
          "href": "../notes/class-11/physics/translatory-motion.html#dd-eq"
         },
         {
          "label": "Graphs: questions and answers",
          "href": "../notes/class-11/physics/translatory-motion.html#s-uam-graphs"
         },
         {
          "label": "Derivation 4: from the v-t graph",
          "href": "../notes/class-11/physics/translatory-motion.html#d4"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-graphs-uam",
          "label": "Graphs of uniformly accelerated motion: s–t, v–t and a–t"
         },
         {
          "id": "g11-phys-c3-ex-cq-01",
          "label": "Comprehensive Question 3.1 · Derivation of the equations of motion"
         },
         {
          "id": "g11-phys-c3-ex-np-01",
          "label": "Numerical Problem 3.1 · Stopping distance on dry and wet concrete"
         },
         {
          "id": "g11-phys-c3-ex-np-03",
          "label": "Numerical Problem 3.3 · Landing a jet on a short runway"
         }
        ]
       },
       {
        "week": 1,
        "day": "Thursday",
        "title": "Free fall",
        "video": null,
        "read": [
         {
          "label": "Free fall in full",
          "href": "../notes/class-11/physics/translatory-motion.html#dd-ff"
         },
         {
          "label": "Free fall: questions and answers",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-1-4"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-free-fall",
          "label": "Free fall: a dropped ball"
         },
         {
          "id": "g11-phys-c3-we-3-3a",
          "label": "Example 3.3 (a) · Take-off speed of the kangaroo"
         },
         {
          "id": "g11-phys-c3-we-3-3b",
          "label": "Example 3.3 (b) · Time in the air"
         },
         {
          "id": "g11-phys-c3-as-3-2a",
          "label": "Assignment 3.2 (a) · Height of the tower"
         },
         {
          "id": "g11-phys-c3-as-3-2b",
          "label": "Assignment 3.2 (b) · Speed at the ground"
         }
        ]
       },
       {
        "week": 1,
        "day": "Friday",
        "title": "Thrown up, and practice on the equations",
        "video": null,
        "read": [
         {
          "label": "Solved examples on the equations",
          "href": "../notes/class-11/physics/translatory-motion.html#s-eq-ex"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-free-rise",
          "label": "A ball thrown straight up: slowing, stopping and returning"
         },
         {
          "id": "g11-phys-c3-ex-sq-02",
          "label": "Short Question 3.2 · v and a of a ball thrown up"
         }
        ]
       },
       {
        "week": 2,
        "day": "Monday",
        "title": "Projectile motion: two independent motions",
        "video": null,
        "read": [
         {
          "label": "Projectile motion in full",
          "href": "../notes/class-11/physics/translatory-motion.html#dd-proj"
         },
         {
          "label": "What a projectile is",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-2"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-proj-independent",
          "label": "Two balls: one dropped, one thrown sideways"
         },
         {
          "id": "g11-phys-c3-ex-mcq-04",
          "label": "MCQ 4 · Definition of projectile motion"
         },
         {
          "id": "g11-phys-c3-ex-mcq-08",
          "label": "MCQ 8 · Force on a projectile in flight"
         },
         {
          "id": "g11-phys-c3-ex-sq-03",
          "label": "Short Question 3.3 · Can v or a be zero?"
         },
         {
          "id": "g11-phys-c3-ex-sq-05",
          "label": "Short Question 3.5 · Why the bomb misses the target"
         }
        ]
       },
       {
        "week": 2,
        "day": "Tuesday",
        "title": "Horizontal launch",
        "video": null,
        "read": [
         {
          "label": "Horizontal launch",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-2-1"
         },
         {
          "label": "Derivation 5: the path is a parabola",
          "href": "../notes/class-11/physics/translatory-motion.html#d5"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-proj-horizontal",
          "label": "Horizontal projectile: time of flight and range"
         },
         {
          "id": "g11-phys-c3-we-3-4",
          "label": "Example 3.4 · Horizontal launch from a building"
         },
         {
          "id": "g11-phys-c3-ex-np-05",
          "label": "Numerical Problem 3.5 · Launch speed from a cliff"
         }
        ]
       },
       {
        "week": 2,
        "day": "Wednesday",
        "title": "Launch at an angle",
        "video": null,
        "read": [
         {
          "label": "Launch at an angle",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-2-2"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-proj-angle",
          "label": "Projectile at an angle: components, height, time and range"
         },
         {
          "id": "g11-phys-c3-th-proj-vectors",
          "label": "Velocity vectors along a projectile path"
         },
         {
          "id": "g11-phys-c3-ex-mcq-01",
          "label": "MCQ 1 · When are v and a perpendicular?"
         },
         {
          "id": "g11-phys-c3-ex-mcq-05",
          "label": "MCQ 5 · Where is v_y smallest?"
         },
         {
          "id": "g11-phys-c3-ex-sq-04",
          "label": "Short Question 3.4 · v and a along the path"
         }
        ]
       },
       {
        "week": 2,
        "day": "Thursday",
        "title": "Maximum height and time of flight",
        "video": null,
        "read": [
         {
          "label": "Derivation 6: maximum height",
          "href": "../notes/class-11/physics/translatory-motion.html#d6"
         },
         {
          "label": "Derivation 7: time of flight",
          "href": "../notes/class-11/physics/translatory-motion.html#d7"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-we-3-5a",
          "label": "Example 3.5 (a) · Time of flight"
         },
         {
          "id": "g11-phys-c3-we-3-5b",
          "label": "Example 3.5 (b) · Peak height"
         },
         {
          "id": "g11-phys-c3-ex-np-04",
          "label": "Numerical Problem 3.4 · A projectile at 21.8 m/s and 35°"
         }
        ]
       },
       {
        "week": 2,
        "day": "Friday",
        "title": "Range, 45 degrees and complementary angles",
        "video": null,
        "read": [
         {
          "label": "Derivation 8: range",
          "href": "../notes/class-11/physics/translatory-motion.html#d8"
         },
         {
          "label": "Derivation 9: R = 4H",
          "href": "../notes/class-11/physics/translatory-motion.html#d9"
         },
         {
          "label": "Solved projectile examples",
          "href": "../notes/class-11/physics/translatory-motion.html#s-proj-ex"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-proj-range-angle",
          "label": "Range and angle: complementary angles give the same range"
         },
         {
          "id": "g11-phys-c3-we-3-5c",
          "label": "Example 3.5 (c) · Range"
         },
         {
          "id": "g11-phys-c3-as-3-3",
          "label": "Assignment 3.3 · Height, time and range"
         },
         {
          "id": "g11-phys-c3-ex-mcq-09",
          "label": "MCQ 9 · Angle for maximum range"
         },
         {
          "id": "g11-phys-c3-ex-sq-11",
          "label": "Short Question 3.11 · Show that R_max = 4H"
         },
         {
          "id": "g11-phys-c3-ex-np-02",
          "label": "Numerical Problem 3.2 · Angle for which H = R"
         }
        ]
       },
       {
        "week": 3,
        "day": "Monday",
        "title": "Air resistance and projectile graphs",
        "video": null,
        "read": [
         {
          "label": "Air resistance",
          "href": "../notes/class-11/physics/translatory-motion.html#s-air"
         },
         {
          "label": "Projectile graphs",
          "href": "../notes/class-11/physics/translatory-motion.html#s-proj-graphs"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-air-resistance",
          "label": "Projectile with and without air resistance (illustration)"
         },
         {
          "id": "g11-phys-c3-th-proj-graphs",
          "label": "Projectile graphs: x–t, y–t, v_x–t and v_y–t"
         },
         {
          "id": "g11-phys-c3-ex-sq-06",
          "label": "Short Question 3.6 · Air resistance and projectiles"
         },
         {
          "id": "g11-phys-c3-ex-cq-04",
          "label": "Comprehensive Question 3.4 · Motion of a projectile (no air resistance)"
         },
         {
          "id": "g11-phys-c3-ex-cq-05",
          "label": "Comprehensive Question 3.5 · Derivation of H, T and R"
         }
        ]
       },
       {
        "week": 3,
        "day": "Tuesday",
        "title": "Momentum and its conservation",
        "video": null,
        "read": [
         {
          "label": "Momentum and collisions in full",
          "href": "../notes/class-11/physics/translatory-motion.html#dd-mom"
         },
         {
          "label": "Law of conservation",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-3"
         },
         {
          "label": "Applications",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-3-1"
         },
         {
          "label": "Derivation 10: conservation of momentum",
          "href": "../notes/class-11/physics/translatory-motion.html#d10"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-momentum",
          "label": "Momentum p = m v and kinetic energy KE = p²/2m"
         },
         {
          "id": "g11-phys-c3-th-explosion",
          "label": "Explosion: a body at rest splits and the pieces fly apart"
         },
         {
          "id": "g11-phys-c3-we-3-6",
          "label": "Example 3.6 · Tennis-ball cannon"
         },
         {
          "id": "g11-phys-c3-as-3-4",
          "label": "Assignment 3.4 · Recoil of the gun"
         },
         {
          "id": "g11-phys-c3-ex-mcq-02",
          "label": "MCQ 2 · Momentum when the mass is doubled"
         },
         {
          "id": "g11-phys-c3-ex-mcq-03",
          "label": "MCQ 3 · Change in momentum"
         },
         {
          "id": "g11-phys-c3-ex-mcq-06",
          "label": "MCQ 6 · Speed from momentum"
         },
         {
          "id": "g11-phys-c3-ex-sq-07",
          "label": "Short Question 3.7 · Truck and bullet"
         },
         {
          "id": "g11-phys-c3-ex-sq-12",
          "label": "Short Question 3.12 · Bat and ball"
         },
         {
          "id": "g11-phys-c3-ex-cq-02",
          "label": "Comprehensive Question 3.2 · Conservation of momentum and the handball"
         },
         {
          "id": "g11-phys-c3-ex-np-08",
          "label": "Numerical Problem 3.8 · Bullet in the barrel"
         }
        ]
       },
       {
        "week": 3,
        "day": "Wednesday",
        "title": "Elastic collisions",
        "video": null,
        "read": [
         {
          "label": "Elastic and inelastic collisions",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-4"
         },
         {
          "label": "Elastic collision in one dimension",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-4-1"
         },
         {
          "label": "Derivation 11: approach and separation",
          "href": "../notes/class-11/physics/translatory-motion.html#d11"
         },
         {
          "label": "Derivation 12: final velocities",
          "href": "../notes/class-11/physics/translatory-motion.html#d12"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-th-collision-1d",
          "label": "One-dimensional collisions: elastic and perfectly inelastic"
         },
         {
          "id": "g11-phys-c3-th-elastic-cases",
          "label": "Elastic collisions: the four special cases"
         },
         {
          "id": "g11-phys-c3-we-3-7",
          "label": "Example 3.7 · One-dimensional elastic collision"
         },
         {
          "id": "g11-phys-c3-ex-cq-03",
          "label": "Comprehensive Question 3.3 · Relative speed in an elastic collision"
         },
         {
          "id": "g11-phys-c3-ex-np-07",
          "label": "Numerical Problem 3.7 · Light ball hits a heavy ball at rest"
         }
        ]
       },
       {
        "week": 3,
        "day": "Thursday",
        "title": "Sticking together, kinetic energy, two dimensions",
        "video": null,
        "read": [
         {
          "label": "Collisions in two dimensions",
          "href": "../notes/class-11/physics/translatory-motion.html#s-2d"
         },
         {
          "label": "Momentum and kinetic energy",
          "href": "../notes/class-11/physics/translatory-motion.html#s3-5"
         },
         {
          "label": "Derivation 13: lost kinetic energy",
          "href": "../notes/class-11/physics/translatory-motion.html#d13"
         }
        ],
        "anims": [
         {
          "id": "g11-phys-c3-ex-mcq-07",
          "label": "MCQ 7 · Kinetic energy of the heavier fragment"
         },
         {
          "id": "g11-phys-c3-ex-sq-08",
          "label": "Short Question 3.8 · Elastic and inelastic collisions"
         },
         {
          "id": "g11-phys-c3-ex-sq-09",
          "label": "Short Question 3.9 · Same momentum, which has more KE?"
         },
         {
          "id": "g11-phys-c3-ex-sq-10",
          "label": "Short Question 3.10 · Momentum of the parts, momentum of the system"
         },
         {
          "id": "g11-phys-c3-ex-cq-06",
          "label": "Comprehensive Question 3.6 · Why kinetic energy can change"
         },
         {
          "id": "g11-phys-c3-ex-np-06",
          "label": "Numerical Problem 3.6 · Two carts couple together"
         }
        ]
       },
       {
        "week": 3,
        "day": "Friday",
        "title": "Revision and self-test",
        "video": null,
        "read": [
         {
          "label": "All 13 derivations",
          "href": "../notes/class-11/physics/translatory-motion.html#derivations"
         },
         {
          "label": "Exercise samples",
          "href": "../notes/class-11/physics/translatory-motion.html#exercise-samples"
         }
        ],
        "anims": []
       }
      ]
     },
     {
      "n": 4,
      "title": "Rotational and Circular Motion",
      "weeks": 3
     },
     {
      "n": 5,
      "title": "Work and Kinetic Energy",
      "weeks": 1
     },
     {
      "n": 6,
      "title": "Fluid Mechanics",
      "weeks": 2
     },
     {
      "n": 7,
      "title": "Physics of Solids",
      "weeks": 1
     },
     {
      "n": 8,
      "title": "Heat and Thermodynamics",
      "weeks": 3
     },
     {
      "n": 9,
      "title": "Waves",
      "weeks": 3
     },
     {
      "n": 10,
      "title": "Electrostatics",
      "weeks": 2
     },
     {
      "n": 11,
      "title": "Electricity",
      "weeks": 2
     },
     {
      "n": 12,
      "title": "Magnetism",
      "weeks": 2
     },
     {
      "n": 13,
      "title": "Relativity",
      "weeks": 1
     },
     {
      "n": 14,
      "title": "Particle Physics",
      "weeks": 2
     }
    ]
   }
  }
 }
};
