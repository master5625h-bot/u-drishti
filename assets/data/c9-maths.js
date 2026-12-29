UD.courses.push({
  id: 'class9-maths',
  klass: 'class9',
  klassLabel: 'Class 9',
  subject: 'Maths',
  title: 'Class 9 Mathematics',
  subtitle: 'Number systems, polynomials and linear equations',
  blurb: 'Three core chapters, broken into short lessons with worked examples and a test after each chapter.',
  icon: '∑',
  language: 'English',
  syllabus: 'NCERT Class 9',
  chapters: [
    {
      id: 'ch1',
      title: 'Number Systems',
      summary: 'Rational and irrational numbers, decimal expansions and rationalisation.',
      lessons: [
        {
          id: 'l1',
          title: 'Rational and irrational numbers',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Every number you use belongs to a group. The largest of these groups is the set of real numbers, and it splits into two parts: rational numbers and irrational numbers.' },
            { t: 'h', x: 'What makes a number rational' },
            { t: 'p', x: 'A number is rational if it can be written as p/q, where p and q are integers and q is not zero. For example, 3/4, -7/2, 5 (because 5 = 5/1) and 0.25 (because 0.25 = 1/4) are all rational.' },
            { t: 'ul', items: [
              'Every integer is rational, but not every rational number is an integer.',
              'The decimal expansion of a rational number either stops (0.5) or repeats (0.333...).',
              'Between any two rational numbers there is always another rational number.'
            ] },
            { t: 'h', x: 'What makes a number irrational' },
            { t: 'p', x: 'A number that cannot be written as p/q is irrational. Examples are the square roots of numbers that are not perfect squares, such as √2, √3 and √7, and also π. Their decimal expansions never stop and never repeat.' },
            { t: 'formula', x: 'Rational: can be written as p/q with q ≠ 0.\nIrrational: cannot be written as p/q at all.' },
            { t: 'example', title: 'Worked example', steps: [
              'Question: is √2 rational or irrational?',
              'Assume it is rational, so √2 = p/q, where p and q share no common factor.',
              'Square both sides: 2 = p²/q², so p² = 2q². This means p² is even, which makes p even too.',
              'Write p = 2m. Then 4m² = 2q², so q² = 2m², which makes q even as well.',
              'Now p and q are both even, so they share the factor 2. That contradicts our starting assumption.',
              'Therefore √2 cannot be written as p/q, and it is irrational.'
            ] },
            { t: 'tip', x: 'A square root of a perfect square is rational (√9 = 3). The square root of anything else is irrational (√7). Note that 22/7 is only an approximation of π; π itself is irrational.' }
          ]
        },
        {
          id: 'l2',
          title: 'Decimal expansions and rationalisation',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'This lesson covers two skills: telling from a decimal whether a number is rational, and removing a square root from the bottom of a fraction.' },
            { t: 'h', x: 'Reading a decimal' },
            { t: 'ul', items: [
              'Terminating: the decimal stops. 1/8 = 0.125. The number is rational.',
              'Non-terminating but repeating: 1/3 = 0.333..., 22/7 = 3.142857142857... These are also rational.',
              'Non-terminating and non-repeating: 0.1010010001... This is irrational.'
            ] },
            { t: 'formula', x: 'If the denominator has only 2 and 5 as prime factors (for example 8, 20 or 25), the decimal expansion terminates.' },
            { t: 'example', title: 'Worked example: write 0.333... as a fraction', steps: [
              'Let x = 0.333...',
              'Multiply both sides by 10: 10x = 3.333...',
              'Subtract the first line from the second: 9x = 3.',
              'So x = 3/9 = 1/3.'
            ] },
            { t: 'h', x: 'Rationalisation' },
            { t: 'p', x: 'When a square root sits in the denominator, multiply the top and bottom by the same root to clear it. This is called rationalisation, and the number you multiply by is the rationalising factor.' },
            { t: 'formula', x: '1/√2 = (1/√2) × (√2/√2) = √2/2\n1/(√5 - √3) = (√5 + √3)/2, using (a - b)(a + b) = a² - b²' },
            { t: 'example', title: 'Worked example', steps: [
              'Question: simplify 3/(√7 - 2).',
              'Multiply by the conjugate (√7 + 2).',
              'The denominator becomes (√7)² - 2² = 7 - 4 = 3.',
              'Answer: 3(√7 + 2)/3 = √7 + 2.'
            ] },
            { t: 'tip', x: 'The conjugate of (a - b) is (a + b). Multiplying by the conjugate turns the denominator into a difference of squares, which removes the root.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Number Systems',
        questions: [
          { q: 'Which of these numbers is irrational?', options: ['0.75', '√9', '√7', '22/7'], answer: 2, explain: '√9 = 3, which is rational, and 22/7 is a fraction. The decimal form of √7 never stops or repeats, so it is irrational.' },
          { q: 'What is 0.333... written as a fraction?', options: ['3/10', '1/3', '33/100', '1/30'], answer: 1, explain: 'Setting x = 0.333... gives 9x = 3, so x = 1/3.' },
          { q: 'What is the rationalising factor of 1/(√5 - √3)?', options: ['√5 - √3', '√5 + √3', '√15', '5 - 3'], answer: 1, explain: 'The conjugate of (a - b) is (a + b). Multiplying by it leaves a² - b², which has no square root.' },
          { q: 'Which fraction has a terminating decimal expansion?', options: ['1/3', '3/8', '1/7', '5/6'], answer: 1, explain: '8 = 2³, so the denominator has only 2 as a prime factor and 3/8 = 0.375 terminates.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Polynomials',
      summary: 'Degree, terms, zeroes, the Remainder Theorem and the Factor Theorem.',
      lessons: [
        {
          id: 'l1',
          title: 'What a polynomial is',
          minutes: 6,
          video: null,
          notes: [
            { t: 'p', x: 'A polynomial is an expression in which the variable appears only with whole-number powers. 3x² - 5x + 2 is a polynomial. 1/x + 2 is not, because the power of x is negative.' },
            { t: 'h', x: 'Terms, coefficients and degree' },
            { t: 'ul', items: [
              'Terms: the parts that are added together, here 3x², -5x and 2.',
              'Coefficient: the number multiplying a variable. In 3x² the coefficient is 3.',
              'Degree: the highest power of the variable.',
              'Constant term: the term with no variable, here 2.'
            ] },
            { t: 'formula', x: 'Degree 1 is linear: 2x + 3.\nDegree 2 is quadratic: x² - 4.\nDegree 3 is cubic: x³ + 2x - 1.' },
            { t: 'example', title: 'Worked example', steps: [
              'Take p(x) = 4x³ - 2x + 7.',
              'The terms are 4x³, -2x and 7, so the degree is 3 and this is a cubic polynomial.',
              'Find p(2): p(2) = 4(8) - 2(2) + 7 = 32 - 4 + 7 = 35.'
            ] },
            { t: 'tip', x: 'Simplify an expression before reading its degree. (x + 1)(x - 1) looks like a product, but it is x² - 1, a quadratic.' }
          ]
        },
        {
          id: 'l2',
          title: 'Zeroes, the Remainder Theorem and the Factor Theorem',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'A zero of a polynomial is a value of the variable that makes the polynomial equal zero. The two theorems below turn division into simple substitution.' },
            { t: 'h', x: 'Zeroes' },
            { t: 'p', x: 'If p(a) = 0, then a is a zero of p(x). A linear polynomial has one zero, a quadratic has at most two, and a cubic has at most three.' },
            { t: 'formula', x: 'Remainder Theorem: dividing p(x) by (x - a) leaves the remainder p(a).\nFactor Theorem: if p(a) = 0, then (x - a) is a factor of p(x).' },
            { t: 'example', title: 'Worked example 1', steps: [
              'Question: what is the remainder when x² + 3x + 2 is divided by (x - 1)?',
              'By the Remainder Theorem the remainder is p(1).',
              'p(1) = 1 + 3 + 2 = 6.',
              'Answer: 6. No long division needed.'
            ] },
            { t: 'example', title: 'Worked example 2', steps: [
              'Question: if (x - 2) is a factor of x² - kx + 2, find k.',
              'The Factor Theorem says p(2) must equal 0.',
              '4 - 2k + 2 = 0, so 6 = 2k and k = 3.'
            ] },
            { t: 'tip', x: 'When a factor is given, substitute its root into the polynomial and set the result to zero. That single step solves most questions of this type.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Polynomials',
        questions: [
          { q: 'What is the degree of 4x³ - 2x + 7?', options: ['1', '2', '3', '7'], answer: 2, explain: 'The highest power of the variable is 3.' },
          { q: 'What is the zero of p(x) = 2x - 6?', options: ['-3', '3', '6', '2'], answer: 1, explain: 'Setting 2x - 6 = 0 gives x = 3.' },
          { q: 'What is the remainder when x² + 3x + 2 is divided by (x - 1)?', options: ['0', '2', '6', '1'], answer: 2, explain: 'By the Remainder Theorem the remainder is p(1) = 1 + 3 + 2 = 6.' },
          { q: 'If (x - 2) is a factor of x² - kx + 2, what is k?', options: ['1', '2', '3', '4'], answer: 2, explain: 'p(2) = 4 - 2k + 2 = 0, so k = 3.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Linear Equations in Two Variables',
      summary: 'The form ax + by + c = 0, solutions and reading them from a graph.',
      lessons: [
        {
          id: 'l1',
          title: 'Equations with two variables',
          minutes: 6,
          video: null,
          notes: [
            { t: 'p', x: 'A linear equation in two variables has the general form ax + by + c = 0, where a and b are not both zero. An example is 2x + 3y = 7.' },
            { t: 'h', x: 'What a solution looks like' },
            { t: 'ul', items: [
              'A solution is a pair of values (x, y) that makes the equation true.',
              'One equation in two variables has infinitely many solutions, because choosing one value fixes the other.',
              'To check a solution, substitute both values and see whether the two sides are equal.'
            ] },
            { t: 'example', title: 'Worked example', steps: [
              'Question: is (2, 1) a solution of 3x + 2y = 8?',
              'Substitute: 3(2) + 2(1) = 6 + 2 = 8.',
              'Yes, it is a solution.'
            ] },
            { t: 'tip', x: 'One equation with two variables does not give a single point. Its solutions form a whole line, which is why the answer to "how many solutions" is infinite.' }
          ]
        },
        {
          id: 'l2',
          title: 'Solving with a graph',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Every linear equation in two variables draws a straight line. The solution of two equations together is the point where the two lines meet.' },
            { t: 'h', x: 'Drawing the graph' },
            { t: 'ul', items: [
              'Find at least two solutions: put x = 0, then put y = 0.',
              'Plot both points on graph paper.',
              'Join them with a straight line. Every point on the line is a solution.'
            ] },
            { t: 'formula', x: 'The x-axis is y = 0. The y-axis is x = 0.\nA line parallel to the y-axis is x = k. A line parallel to the x-axis is y = k.' },
            { t: 'example', title: 'Worked example', steps: [
              'For x + y = 5, two points are (0, 5) and (5, 0).',
              'For x - y = 1, two points are (0, -1) and (1, 0).',
              'The lines meet at (3, 2). Check: 3 + 2 = 5 and 3 - 2 = 1, so the solution is (3, 2).'
            ] },
            { t: 'tip', x: 'Two lines behave in one of three ways: they meet at one point (one solution), they are parallel (no solution), or they are the same line (infinitely many solutions).' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: Linear Equations',
        questions: [
          { q: 'Which of these is a linear equation in two variables?', options: ['x² + y = 3', '2x + 3y = 7', '1/x + y = 2', 'xy = 6'], answer: 1, explain: 'Only 2x + 3y = 7 has both variables to the first power.' },
          { q: 'In x + y = 5, what is y when x = 2?', options: ['2', '3', '5', '7'], answer: 1, explain: '2 + y = 5, so y = 3.' },
          { q: 'What is the equation of the x-axis?', options: ['x = 0', 'y = 0', 'x + y = 0', 'x = y'], answer: 1, explain: 'Every point on the x-axis has y = 0.' },
          { q: 'Why do two parallel lines have no common solution?', options: ['They never meet', 'They are the same line', 'They have different slopes', 'They are curves'], answer: 0, explain: 'Parallel lines never intersect, so there is no point that satisfies both equations.' }
        ]
      }
    }
  ]
});
