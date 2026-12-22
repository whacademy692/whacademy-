/**
 * ex-registry-ch8.js - W.H. Academy
 * Class 11 Mathematics, Unit 8. Adds its chapter to window.WHA_EXSOL (load after ex-registry.js).
 */
(function () {
  'use strict';
  var R = window.WHA_EXSOL;
  if (!R || !R.classes || !R.classes['11'] || !R.classes['11'].math) return;
  var list = R.classes['11'].math.chapters;
  if (list.some(function (c) { return c.n === 8; })) return;
  list.push({
 "n": 8,
 "title": "Fundamental Laws of Trigonometry",
 "exercises": [
  {
   "key": "8.1",
   "label": "Ex 8.1",
   "title": "Sum, Difference and Allied Angles",
   "count": 53,
   "file": "exercise-data/federal/11/math/ch8/ex8-1.json",
   "theory": [
    {
     "label": "Fundamental law",
     "href": "/notes/class-11/math/fundamental-laws-of-trigonometry.html#s82"
    },
    {
     "label": "Allied angles",
     "href": "/notes/class-11/math/fundamental-laws-of-trigonometry.html#s83"
    },
    {
     "label": "a sin θ + b cos θ",
     "href": "/notes/class-11/math/fundamental-laws-of-trigonometry.html#s84"
    }
   ]
  },
  {
   "key": "8.2",
   "label": "Ex 8.2",
   "title": "Double, Half and Triple Angles",
   "count": 43,
   "file": "exercise-data/federal/11/math/ch8/ex8-2.json",
   "theory": [
    {
     "label": "Double, half and triple angles",
     "href": "/notes/class-11/math/fundamental-laws-of-trigonometry.html#s85"
    }
   ]
  },
  {
   "key": "8.3",
   "label": "Ex 8.3",
   "title": "Product and Sum Formulas",
   "count": 32,
   "file": "exercise-data/federal/11/math/ch8/ex8-3.json",
   "theory": [
    {
     "label": "Product and sum",
     "href": "/notes/class-11/math/fundamental-laws-of-trigonometry.html#s86"
    }
   ]
  },
  {
   "key": "rev",
   "label": "Review Ex",
   "title": "Review Exercise 8",
   "count": 28,
   "file": "exercise-data/federal/11/math/ch8/exrev.json",
   "theory": [
    {
     "label": "Common mistakes",
     "href": "/notes/class-11/math/fundamental-laws-of-trigonometry.html#s87"
    },
    {
     "label": "Connecting concepts",
     "href": "/notes/class-11/math/fundamental-laws-of-trigonometry.html#s88"
    }
   ]
  }
 ],
 "notes": "/notes/class-11/math/fundamental-laws-of-trigonometry.html",
 "tests": [
  {
   "key": "a",
   "label": "MCQs",
   "title": "Additional MCQs",
   "about": "Forty quick questions from the whole chapter.",
   "count": 40,
   "file": "exercise-data/federal/11/math/ch8/tests/additional.json"
  },
  {
   "key": "t1",
   "label": "Test 1",
   "title": "Test 1 - Real-life scenarios",
   "about": "A rescue grid, AC power, two loudspeakers and a signal mast.",
   "count": 16,
   "file": "exercise-data/federal/11/math/ch8/tests/test1.json"
  },
  {
   "key": "t2",
   "label": "Test 2",
   "title": "Test 2 - Sum, difference and allied angles",
   "about": "Sum, difference and allied angles.",
   "count": 16,
   "file": "exercise-data/federal/11/math/ch8/tests/test2.json"
  },
  {
   "key": "t3",
   "label": "Test 3",
   "title": "Test 3 - Double and half angles",
   "about": "Double and half angles.",
   "count": 16,
   "file": "exercise-data/federal/11/math/ch8/tests/test3.json"
  },
  {
   "key": "t4",
   "label": "Test 4",
   "title": "Test 4 - Product and sum formulas",
   "about": "Product and sum formulas.",
   "count": 16,
   "file": "exercise-data/federal/11/math/ch8/tests/test4.json"
  },
  {
   "key": "t5",
   "label": "Test 5",
   "title": "Test 5 - Mixed review",
   "about": "Mixed problems from the whole chapter.",
   "count": 16,
   "file": "exercise-data/federal/11/math/ch8/tests/test5.json"
  },
  {
   "key": "p",
   "label": "Practice",
   "title": "Practice 100 MCQs",
   "about": "Ten topic sets of ten short questions.",
   "count": 100,
   "file": "exercise-data/federal/11/math/ch8/tests/practice.json"
  }
 ]
});
  list.sort(function (a, b) { return a.n - b.n; });
})();
