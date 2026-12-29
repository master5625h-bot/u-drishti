UD.courses.push({
  id: 'class10-maths',
  klass: 'class10',
  klassLabel: 'Class 10',
  subject: 'Maths',
  title: 'Class 10 Maths: Core Chapters',
  subtitle: 'Real Numbers, Quadratic Equations aur AP',
  blurb: 'Board exam ke sabse zyada pooche jaane wale teen chapters, simple bhasha me.',
  icon: '√',
  language: 'Hindi + English',
  syllabus: 'NCERT Class 10 syllabus ke hisaab se',
  chapters: [
    {
      id: 'ch1',
      title: 'Real Numbers',
      summary: 'Euclid ka division lemma, HCF-LCM aur Fundamental Theorem of Arithmetic.',
      lessons: [
        {
          id: 'l1',
          title: 'Euclid ka division lemma aur HCF',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Do positive integers a aur b ke liye Euclid ka division lemma kehta hai: a = bq + r, jahan 0 ≤ r < b. Yani bharat (quotient) q aur bacha hua hissa (remainder) r.' },
            { t: 'h', x: 'HCF nikalne ka division method' },
            { t: 'ul', items: [
              'Bade number ko chhote se divide karo.',
              'Ab chhote number ko remainder se divide karo.',
              'Ye karte raho jab tak remainder 0 na ho jaye.',
              'Aakhri non-zero remainder hi HCF hai.'
            ] },
            { t: 'example', title: 'Example: HCF(96, 404)', steps: [
              '404 = 96 × 4 + 20',
              '96 = 20 × 4 + 16',
              '20 = 16 × 1 + 4',
              '16 = 4 × 4 + 0',
              'Aakhri non-zero remainder 4 hai. Isliye HCF = 4.'
            ] },
            { t: 'tip', x: 'HCF hamesha chhote number se bada ya barabar hota hai. Agar answer chhote number se bada aa raha hai, to calculation me galti hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'Fundamental Theorem, HCF aur LCM',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Fundamental Theorem of Arithmetic: har composite number ko prime factors ke product ke roop me likha ja sakta hai, aur wo tarika ek hi hota hai (order chhod kar).' },
            { t: 'h', x: 'Prime factorisation se HCF aur LCM' },
            { t: 'ul', items: [
              'Dono numbers ke prime factors likho.',
              'HCF = common prime factors ki sabse chhoti power ka product.',
              'LCM = saare prime factors ki sabse badi power ka product.'
            ] },
            { t: 'formula', x: 'Do numbers a aur b ke liye: HCF(a, b) × LCM(a, b) = a × b' },
            { t: 'example', title: 'Example: HCF aur LCM of 12 aur 18', steps: [
              '12 = 2² × 3, 18 = 2 × 3².',
              'HCF = 2 × 3 = 6 (chhoti powers).',
              'LCM = 2² × 3² = 36 (badi powers).',
              'Check: 6 × 36 = 216 aur 12 × 18 = 216. Formula sahi hai.'
            ] },
            { t: 'tip', x: 'HCF × LCM ka formula sirf do numbers ke liye hai. Teen numbers par ye seedha nahi lagta, wahan factorisation se hi karo.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Real Numbers',
        questions: [
          { q: 'Euclid ke division lemma me a = bq + r me r ki shart kya hai?', options: ['0 ≤ r < b', 'r > b', 'r = b', 'r koi bhi ho'], answer: 0, explain: 'Remainder hamesha bharat se chhota aur zero ya usse bada hota hai: 0 ≤ r < b.' },
          { q: 'HCF(96, 404) kitna hai?', options: ['2', '4', '6', '8'], answer: 1, explain: 'Division method se aakhri non-zero remainder 4 aata hai.' },
          { q: 'HCF(12, 18) × LCM(12, 18) kitna hoga?', options: ['216', '36', '108', '30'], answer: 0, explain: 'HCF × LCM = 12 × 18 = 216.' },
          { q: 'LCM(12, 18) kitna hai?', options: ['6', '24', '36', '72'], answer: 2, explain: '12 = 2²×3, 18 = 2×3², isliye LCM = 2²×3² = 36.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Quadratic Equations',
      summary: 'Standard form, roots, discriminant aur quadratic formula.',
      lessons: [
        {
          id: 'l1',
          title: 'Quadratic equation aur discriminant',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Quadratic equation ka standard form hai ax² + bx + c = 0, jahan a ≠ 0. Agar a = 0 ho jaye to ye linear ban jati hai, isliye a kabhi zero nahi ho sakta.' },
            { t: 'h', x: 'Roots ka matlab' },
            { t: 'p', x: 'Root wo value hai jo equation me daalne par 0 de. Quadratic ke zyada se zyada do roots hote hain. Discriminant batata hai ki roots kaise honge.' },
            { t: 'formula', x: 'D = b² - 4ac\nD > 0: do alag real roots\nD = 0: do barabar roots\nD < 0: koi real root nahi' },
            { t: 'example', title: 'Example', steps: [
              'x² - 5x + 6 = 0 me a = 1, b = -5, c = 6.',
              'D = (-5)² - 4(1)(6) = 25 - 24 = 1.',
              'D > 0, isliye do alag real roots honge.'
            ] },
            { t: 'tip', x: 'Sign ki galti sabse aam hai. b = -5 ho to b² = 25 hota hai, -25 nahi. Pehle b ka sign theek likho, phir square karo.' }
          ]
        },
        {
          id: 'l2',
          title: 'Factorisation aur quadratic formula',
          minutes: 9,
          video: null,
          notes: [
            { t: 'p', x: 'Roots nikalne ke do tarike hain: factorisation (jab numbers aasani se bane) aur quadratic formula (har case me chalta hai).' },
            { t: 'h', x: 'Factorisation' },
            { t: 'ul', items: [
              'Do aise number dhoondho jinka product = a × c aur sum = b.',
              'Beech wale term ko un dono me tod do.',
              'Common factor nikaal kar brackets banao.',
              'Har bracket ko 0 ke barabar rakho.'
            ] },
            { t: 'formula', x: 'x = (-b ± √(b² - 4ac)) / 2a\nRoots ka sum = -b/a, roots ka product = c/a' },
            { t: 'example', title: 'Example: x² - 5x + 6 = 0', steps: [
              'Product 6 aur sum -5 wale numbers: -2 aur -3.',
              'x² - 2x - 3x + 6 = 0',
              'x(x - 2) - 3(x - 2) = 0',
              '(x - 2)(x - 3) = 0',
              'Roots: x = 2 aur x = 3.'
            ] },
            { t: 'tip', x: 'Answer check karne ka fast tarika: dono roots ka sum -b/a ke barabar hona chahiye. 2 + 3 = 5, aur -(-5)/1 = 5. Sahi hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Quadratic Equations',
        questions: [
          { q: 'x² - 5x + 6 = 0 ka discriminant kya hai?', options: ['1', '-1', '49', '25'], answer: 0, explain: 'D = 25 - 24 = 1.' },
          { q: 'x² - 5x + 6 = 0 ke roots kaun se hain?', options: ['1 aur 6', '2 aur 3', '-2 aur -3', '5 aur 6'], answer: 1, explain: '(x-2)(x-3) = 0, isliye roots 2 aur 3 hain.' },
          { q: 'Agar D = 0 ho to roots kaise honge?', options: ['Do alag real roots', 'Do barabar real roots', 'Koi real root nahi', 'Infinite roots'], answer: 1, explain: 'D = 0 par dono roots ek hi value ke hote hain.' },
          { q: 'Roots ka sum kis formula se milta hai?', options: ['-b/a', 'b/a', 'c/a', '-c/a'], answer: 0, explain: 'Quadratic ke roots ka sum hamesha -b/a hota hai.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Arithmetic Progressions',
      summary: 'Common difference, nth term aur sum of n terms.',
      lessons: [
        {
          id: 'l1',
          title: 'AP kya hai aur nth term',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Arithmetic Progression (AP) numbers ki aisi list hai jisme har agla number pichle me ek hi fixed number jod kar aata hai. Us fixed number ko common difference (d) kehte hain.' },
            { t: 'ul', items: [
              'Pehla term: a.',
              'Common difference: d = doosra term - pehla term.',
              'AP ho sakti hai badhti hui (d positive) ya ghat-ti hui (d negative).',
              'd nikalne ke liye kisi bhi do lagatar terms ko ghatana kaafi hai.'
            ] },
            { t: 'formula', x: 'nth term: aₙ = a + (n - 1)d' },
            { t: 'example', title: 'Example: 3, 7, 11, 15, ...', steps: [
              'a = 3, d = 7 - 3 = 4.',
              '10th term: a₁₀ = 3 + (10 - 1)4 = 3 + 36 = 39.',
              'Answer: 39.'
            ] },
            { t: 'tip', x: '(n - 1) likhna mat bhoolo. 10th term me 9 baar d judta hai, 10 baar nahi. Ye sabse common galti hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'AP ka sum (Sₙ)',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'AP ke pehle n terms ka jod nikalne ka ek seedha formula hai. Ye tab kaam aata hai jab bahut se terms jodne hon.' },
            { t: 'formula', x: 'Sₙ = n/2 [2a + (n - 1)d]\nAgar aakhri term pata ho: Sₙ = n/2 (a + l)' },
            { t: 'example', title: 'Example: 3, 7, 11, ... ke pehle 10 terms ka sum', steps: [
              'a = 3, d = 4, n = 10.',
              'S₁₀ = 10/2 [2(3) + 9(4)]',
              '= 5 [6 + 36] = 5 × 42 = 210.',
              'Answer: 210.'
            ] },
            { t: 'tip', x: 'Agar sawaal me aakhri term diya ho, to Sₙ = n/2 (a + l) use karo. Ye zyada tez hai aur galti kam hoti hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: AP',
        questions: [
          { q: 'AP 3, 7, 11, ... ka common difference kya hai?', options: ['3', '4', '7', '11'], answer: 1, explain: 'd = 7 - 3 = 4.' },
          { q: '3, 7, 11, ... ka 10th term kya hai?', options: ['35', '39', '43', '40'], answer: 1, explain: 'a₁₀ = 3 + 9×4 = 39.' },
          { q: '3, 7, 11, ... ke pehle 10 terms ka sum?', options: ['210', '200', '190', '220'], answer: 0, explain: 'S₁₀ = 5[6 + 36] = 210.' },
          { q: 'nth term ka formula kaun sa hai?', options: ['a + nd', 'a + (n-1)d', 'a(n-1)d', 'n(a+d)'], answer: 1, explain: 'aₙ = a + (n - 1)d. (n - 1) likhna zaroori hai.' }
        ]
      }
    }
  ]
});
