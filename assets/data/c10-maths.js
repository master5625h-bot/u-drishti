UD.courses.push({
  id: 'class10-maths',
  klass: 'class10',
  klassLabel: 'Class 10',
  subject: 'Maths',
  title: 'Class 10 Mathematics',
  subtitle: 'Real numbers, quadratic equations and arithmetic progressions',
  blurb: 'Three chapters that carry a large share of the board paper, explained step by step with worked examples.',
  icon: '√',
  language: 'English',
  syllabus: 'NCERT Class 10',
  chapters: [
    {
      id: 'ch1',
      title: 'Real Numbers',
      summary: 'Euclid division algorithm, HCF and LCM, and the Fundamental Theorem of Arithmetic.',
      lessons: [
        {
          id: 'l1',
          title: 'Euclid division algorithm and HCF',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'For any two positive integers a and b, Euclid division algorithm states that a = bq + r, where q is the quotient and r is the remainder with 0 ≤ r < b.' },
            { t: 'h', x: 'Finding the HCF by division' },
            { t: 'ul', items: [
              'Divide the larger number by the smaller one.',
              'Now divide the smaller number by the remainder.',
              'Repeat until the remainder is zero.',
              'The last non-zero remainder is the HCF.'
            ] },
            { t: 'example', title: 'Worked example: HCF of 96 and 404', steps: [
              '404 = 96 × 4 + 20',
              '96 = 20 × 4 + 16',
              '20 = 16 × 1 + 4',
              '16 = 4 × 4 + 0',
              'The last non-zero remainder is 4, so the HCF is 4.'
            ] },
            { t: 'tip', x: 'The HCF is always less than or equal to the smaller number. If your answer is larger, there is a mistake in the division.' }
          ]
        },
        {
          id: 'l2',
          title: 'The Fundamental Theorem and the HCF-LCM relation',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'The Fundamental Theorem of Arithmetic states that every composite number can be written as a product of primes, and that this factorisation is unique apart from the order of the factors.' },
            { t: 'h', x: 'HCF and LCM from prime factors' },
            { t: 'ul', items: [
              'Write the prime factorisation of both numbers.',
              'HCF is the product of the common prime factors taken to their lowest powers.',
              'LCM is the product of all prime factors taken to their highest powers.'
            ] },
            { t: 'formula', x: 'For two numbers a and b: HCF(a, b) × LCM(a, b) = a × b' },
            { t: 'example', title: 'Worked example: HCF and LCM of 12 and 18', steps: [
              '12 = 2² × 3 and 18 = 2 × 3².',
              'HCF uses the lowest powers: 2 × 3 = 6.',
              'LCM uses the highest powers: 2² × 3² = 36.',
              'Check: 6 × 36 = 216 and 12 × 18 = 216, so the relation holds.'
            ] },
            { t: 'tip', x: 'The HCF × LCM rule works for exactly two numbers. For three numbers, use prime factorisation instead.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Real Numbers',
        questions: [
          { q: 'In a = bq + r, what condition does r satisfy?', options: ['0 ≤ r < b', 'r > b', 'r = b', 'r can be any value'], answer: 0, explain: 'The remainder is always smaller than the divisor and is zero or positive.' },
          { q: 'What is the HCF of 96 and 404?', options: ['2', '4', '6', '8'], answer: 1, explain: 'The division method ends with a last non-zero remainder of 4.' },
          { q: 'What is HCF(12, 18) × LCM(12, 18)?', options: ['216', '36', '108', '30'], answer: 0, explain: 'HCF × LCM = 12 × 18 = 216.' },
          { q: 'What is the LCM of 12 and 18?', options: ['6', '24', '36', '72'], answer: 2, explain: '12 = 2² × 3 and 18 = 2 × 3², so LCM = 2² × 3² = 36.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Quadratic Equations',
      summary: 'Standard form, roots, the discriminant and the quadratic formula.',
      lessons: [
        {
          id: 'l1',
          title: 'Quadratic equations and the discriminant',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'A quadratic equation has the standard form ax² + bx + c = 0, where a ≠ 0. If a were zero the equation would become linear, so a cannot be zero.' },
            { t: 'h', x: 'What roots are' },
            { t: 'p', x: 'A root is a value of x that makes the equation equal zero. A quadratic has at most two roots. The discriminant tells you what kind of roots to expect.' },
            { t: 'formula', x: 'D = b² - 4ac\nD > 0: two distinct real roots\nD = 0: two equal real roots\nD < 0: no real roots' },
            { t: 'example', title: 'Worked example', steps: [
              'In x² - 5x + 6 = 0, a = 1, b = -5 and c = 6.',
              'D = (-5)² - 4(1)(6) = 25 - 24 = 1.',
              'Since D > 0, the equation has two distinct real roots.'
            ] },
            { t: 'tip', x: 'Sign errors are the most common mistake here. If b = -5, then b² = 25, not -25. Write the sign first, then square.' }
          ]
        },
        {
          id: 'l2',
          title: 'Solving by factorisation and the quadratic formula',
          minutes: 9,
          video: null,
          notes: [
            { t: 'p', x: 'There are two ways to find the roots: factorisation when the numbers work out neatly, and the quadratic formula, which always works.' },
            { t: 'h', x: 'Factorisation' },
            { t: 'ul', items: [
              'Find two numbers whose product is a × c and whose sum is b.',
              'Split the middle term into those two numbers.',
              'Group the terms and take out the common factors.',
              'Set each bracket equal to zero.'
            ] },
            { t: 'formula', x: 'x = (-b ± √(b² - 4ac)) / 2a\nSum of roots = -b/a, product of roots = c/a' },
            { t: 'example', title: 'Worked example: x² - 5x + 6 = 0', steps: [
              'The two numbers with product 6 and sum -5 are -2 and -3.',
              'x² - 2x - 3x + 6 = 0',
              'x(x - 2) - 3(x - 2) = 0',
              '(x - 2)(x - 3) = 0',
              'The roots are x = 2 and x = 3.'
            ] },
            { t: 'tip', x: 'Check your answer quickly: the sum of the roots must equal -b/a. Here 2 + 3 = 5 and -(-5)/1 = 5, so the roots are correct.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Quadratic Equations',
        questions: [
          { q: 'What is the discriminant of x² - 5x + 6 = 0?', options: ['1', '-1', '49', '25'], answer: 0, explain: 'D = 25 - 24 = 1.' },
          { q: 'What are the roots of x² - 5x + 6 = 0?', options: ['1 and 6', '2 and 3', '-2 and -3', '5 and 6'], answer: 1, explain: '(x - 2)(x - 3) = 0, so the roots are 2 and 3.' },
          { q: 'If D = 0, what kind of roots does the equation have?', options: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Infinitely many roots'], answer: 1, explain: 'When the discriminant is zero, both roots have the same value.' },
          { q: 'Which formula gives the sum of the roots?', options: ['-b/a', 'b/a', 'c/a', '-c/a'], answer: 0, explain: 'The sum of the roots of a quadratic equation is always -b/a.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Arithmetic Progressions',
      summary: 'Common difference, the nth term and the sum of the first n terms.',
      lessons: [
        {
          id: 'l1',
          title: 'Arithmetic progressions and the nth term',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'An arithmetic progression is a list of numbers in which each term is obtained by adding the same fixed number to the term before it. That fixed number is the common difference, d.' },
            { t: 'ul', items: [
              'The first term is written a.',
              'The common difference is d = second term - first term.',
              'The progression increases when d is positive and decreases when d is negative.',
              'Subtracting any two consecutive terms gives d.'
            ] },
            { t: 'formula', x: 'nth term: aₙ = a + (n - 1)d' },
            { t: 'example', title: 'Worked example: 3, 7, 11, 15, ...', steps: [
              'a = 3 and d = 7 - 3 = 4.',
              '10th term: a₁₀ = 3 + (10 - 1)4 = 3 + 36 = 39.',
              'Answer: 39.'
            ] },
            { t: 'tip', x: 'Do not forget the (n - 1). The 10th term adds d nine times, not ten. This is the most frequent mistake in the chapter.' }
          ]
        },
        {
          id: 'l2',
          title: 'Sum of the first n terms',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'There is a direct formula for the sum of the first n terms of an arithmetic progression. It saves adding the terms one by one.' },
            { t: 'formula', x: 'Sₙ = n/2 [2a + (n - 1)d]\nIf the last term l is known: Sₙ = n/2 (a + l)' },
            { t: 'example', title: 'Worked example: sum of the first 10 terms of 3, 7, 11, ...', steps: [
              'a = 3, d = 4 and n = 10.',
              'S₁₀ = 10/2 [2(3) + 9(4)]',
              '= 5 [6 + 36] = 5 × 42 = 210.',
              'Answer: 210.'
            ] },
            { t: 'tip', x: 'When the last term is given, use Sₙ = n/2 (a + l). It is faster and leaves less room for arithmetic mistakes.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: Arithmetic Progressions',
        questions: [
          { q: 'What is the common difference of 3, 7, 11, ...?', options: ['3', '4', '7', '11'], answer: 1, explain: 'd = 7 - 3 = 4.' },
          { q: 'What is the 10th term of 3, 7, 11, ...?', options: ['35', '39', '43', '40'], answer: 1, explain: 'a₁₀ = 3 + 9 × 4 = 39.' },
          { q: 'What is the sum of the first 10 terms of 3, 7, 11, ...?', options: ['210', '200', '190', '220'], answer: 0, explain: 'S₁₀ = 5[6 + 36] = 210.' },
          { q: 'Which formula gives the nth term?', options: ['a + nd', 'a + (n - 1)d', 'a(n - 1)d', 'n(a + d)'], answer: 1, explain: 'aₙ = a + (n - 1)d.' }
        ]
      }
    }
  ]
});
