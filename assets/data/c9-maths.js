UD.courses.push({
  id: 'class9-maths',
  klass: 'class9',
  klassLabel: 'Class 9',
  subject: 'Maths',
  title: 'Class 9 Maths: Foundations',
  subtitle: 'Number Systems, Polynomials aur Linear Equations',
  blurb: 'Teen chapters, chhote lessons. Har lesson ke baad notes aur chapter test.',
  icon: '∑',
  language: 'Hindi + English',
  syllabus: 'NCERT Class 9 syllabus ke hisaab se',
  chapters: [
    {
      id: 'ch1',
      title: 'Number Systems',
      summary: 'Rational, irrational aur real numbers, decimal expansion aur rationalisation.',
      lessons: [
        {
          id: 'l1',
          title: 'Rational aur irrational numbers',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Number system ki sabse pehli seedhi baat: har number jo aap ginte ho, wo kisi na kisi group me aata hai. Sabse bada group hai real numbers. Uske andar do hisse hote hain: rational aur irrational.' },
            { t: 'h', x: 'Rational number kya hai' },
            { t: 'p', x: 'Jo number p/q ke form me likha ja sake, jahan p aur q integers hain aur q zero nahi hai, wo rational number hai. Jaise 3/4, -7/2, 5 (kyunki 5 = 5/1), 0.25 (kyunki 0.25 = 1/4).' },
            { t: 'ul', items: [
              'Har integer rational hota hai, par har rational integer nahi hota.',
              'Rational number ka decimal expansion ya to khatam hota hai (0.5), ya repeat hota hai (0.333...).',
              'Do rational numbers ke beech me hamesha ek aur rational number milta hai.'
            ] },
            { t: 'h', x: 'Irrational number kya hai' },
            { t: 'p', x: 'Jo number p/q ke form me nahi likha ja sakta, wo irrational hai. Jaise √2, √3, √7, π. Inka decimal expansion na khatam hota hai, na repeat hota hai.' },
            { t: 'formula', x: 'Rational: p/q, q ≠ 0. Irrational: p/q me likhna possible nahi.' },
            { t: 'example', title: 'Example 1', steps: [
              'Sawaal: √2 rational hai ya irrational?',
              'Maan lo √2 = p/q, jahan p aur q ka koi common factor nahi.',
              'Dono taraf square karo: 2 = p²/q², matlab p² = 2q². Iska matlab p² even hai, to p bhi even hoga.',
              'p = 2m rakho. Phir 4m² = 2q², matlab q² = 2m². Isse q bhi even nikla.',
              'Ab p aur q dono even hain, to unka common factor 2 hai. Ye hamari shart ke khilaf hai.',
              'Isliye √2 ko p/q nahi likh sakte. √2 irrational hai.'
            ] },
            { t: 'tip', x: 'Yaad rakhein: square root kisi perfect square ka ho to answer rational hota hai (√9 = 3), warna irrational (√7). π bhi irrational hai, par 22/7 sirf uska approximate value hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'Decimal expansion aur rationalisation',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Is lesson me do kaam hain. Pehla, decimal dekh kar batana ki number rational hai ya irrational. Doosra, denominator me root ho to use hataana (rationalisation).' },
            { t: 'h', x: 'Decimal se pehchano' },
            { t: 'ul', items: [
              'Terminating decimal (khatam hone wala): 1/8 = 0.125. Ye rational hai.',
              'Non-terminating recurring (repeat hone wala): 1/3 = 0.333..., 22/7 = 3.142857142857... Ye bhi rational hai.',
              'Non-terminating non-recurring (na khatam, na repeat): 0.1010010001... Ye irrational hai.'
            ] },
            { t: 'formula', x: 'Agar denominator ka sirf 2 aur 5 ke powers hain (jaise 8, 20, 25), to decimal khatam hota hai.' },
            { t: 'example', title: 'Example 1: 0.333... ko p/q me likho', steps: [
              'x = 0.333... likho.',
              'Dono taraf 10 se multiply karo: 10x = 3.333...',
              'Dono ko ghatao: 10x - x = 3.333... - 0.333... matlab 9x = 3.',
              'To x = 3/9 = 1/3.'
            ] },
            { t: 'h', x: 'Rationalisation' },
            { t: 'p', x: 'Jab denominator me root ho, to usi root se upar-neeche multiply karke root hata dete hain. Ise rationalisation kehte hain, aur jis number se multiply karte hain use rationalising factor kehte hain.' },
            { t: 'formula', x: '1/√2 = (1/√2) × (√2/√2) = √2/2. Aur 1/(√5 - √3) = (√5 + √3)/2, kyunki (a-b)(a+b) = a² - b².' },
            { t: 'example', title: 'Example 2', steps: [
              'Sawaal: 3/(√7 - 2) ko simplify karo.',
              'Conjugate (√7 + 2) se multiply karo.',
              'Denominator: (√7)² - 2² = 7 - 4 = 3.',
              'Answer: 3(√7 + 2)/3 = √7 + 2.'
            ] },
            { t: 'tip', x: 'Rationalising factor dhoondhne ka rule: (a - b) ka conjugate (a + b) hota hai. Root wale sawaal me hamesha conjugate se multiply karo, tabhi denominator se root hat-ta hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Number Systems',
        questions: [
          { q: 'In numbers me se kaun sa irrational hai?', options: ['0.75', '√9', '√7', '22/7'], answer: 2, explain: '√9 = 3 (rational) aur 22/7 rational hai. √7 ka decimal na khatam hota hai na repeat, isliye irrational hai.' },
          { q: '0.333... ko p/q form me kya likhenge?', options: ['3/10', '1/3', '33/100', '1/30'], answer: 1, explain: '9x = 3 se x = 1/3 milta hai.' },
          { q: '1/(√5 - √3) ka rationalising factor kaun hai?', options: ['√5 - √3', '√5 + √3', '√15', '5 - 3'], answer: 1, explain: '(a - b) ka conjugate (a + b) hota hai, aur multiply karne par a² - b² = 2 bachta hai.' },
          { q: 'Kis fraction ka decimal expansion terminating hoga?', options: ['1/3', '3/8', '1/7', '5/6'], answer: 1, explain: '8 = 2³, denominator me sirf 2 ka power hai, isliye 3/8 = 0.375 khatam ho jata hai.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Polynomials',
      summary: 'Degree, terms, zeroes, Remainder Theorem aur Factor Theorem.',
      lessons: [
        {
          id: 'l1',
          title: 'Polynomial kya hota hai',
          minutes: 6,
          video: null,
          notes: [
            { t: 'p', x: 'Polynomial ek aisa expression hai jisme variable ke sirf poore number powers hote hain, aur powers negative ya fraction nahi hoti. Jaise 3x² - 5x + 2 polynomial hai, par 1/x + 2 nahi.' },
            { t: 'h', x: 'Terms aur degree' },
            { t: 'ul', items: [
              'Term: polynomial ke jude hue hisse, jaise 3x², -5x, 2.',
              'Coefficient: variable ke saath laga number (3x² me 3).',
              'Degree: variable ki sabse badi power.',
              'Constant term: jisme variable nahi hota (yahan 2).'
            ] },
            { t: 'formula', x: 'Degree ke naam: 1 = linear (2x + 3), 2 = quadratic (x² - 4), 3 = cubic (x³ + 2x - 1).' },
            { t: 'example', title: 'Example', steps: [
              'p(x) = 4x³ - 2x + 7',
              'Terms: 4x³, -2x, 7. Degree = 3 (cubic polynomial).',
              'x = 2 par value: p(2) = 4(8) - 2(2) + 7 = 32 - 4 + 7 = 35.'
            ] },
            { t: 'tip', x: 'Polynomial ki degree dekhne se pehle expression ko simplify karo. (x + 1)(x - 1) pehle dekhne me quadratic lagta hai, aur wahi hai: x² - 1.' }
          ]
        },
        {
          id: 'l2',
          title: 'Zeroes, Remainder aur Factor Theorem',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Zero of a polynomial wo value hai jispar polynomial ki value 0 ho jaye. Aur division ke do theorems poore algebra ka sabse zyada use hone wala hissa hain.' },
            { t: 'h', x: 'Zero kya hai' },
            { t: 'p', x: 'Agar p(a) = 0 ho to a ko polynomial p(x) ka zero kehte hain. Linear polynomial ka ek hi zero hota hai, quadratic ke do (ya ek, ya koi nahi), cubic ke teen.' },
            { t: 'formula', x: 'Remainder Theorem: p(x) ko (x - a) se divide karo to remainder = p(a).\nFactor Theorem: agar p(a) = 0 ho to (x - a) polynomial ka factor hai.' },
            { t: 'example', title: 'Example 1', steps: [
              'Sawaal: x² + 3x + 2 ko (x - 1) se divide karne par remainder kya hoga?',
              'Remainder Theorem se: p(1) = 1 + 3 + 2 = 6.',
              'Answer: 6. Lambi division ki zarurat nahi.'
            ] },
            { t: 'example', title: 'Example 2', steps: [
              'Sawaal: (x - 2), x² - kx + 2 ka factor hai to k nikalo.',
              'Factor Theorem: p(2) = 0 hona chahiye.',
              '4 - 2k + 2 = 0, matlab 6 = 2k, matlab k = 3.'
            ] },
            { t: 'tip', x: 'Exam me kaafi sawaal yahin se aate hain: factor diya ho to uski value polynomial me daal kar 0 ke barabar rakho, aur unknown coefficient nikal aata hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Polynomials',
        questions: [
          { q: '4x³ - 2x + 7 ki degree kya hai?', options: ['1', '2', '3', '7'], answer: 2, explain: 'Variable ki sabse badi power 3 hai, isliye degree 3 hai.' },
          { q: 'p(x) = 2x - 6 ka zero kaun hai?', options: ['-3', '3', '6', '2'], answer: 1, explain: '2x - 6 = 0 rakhne par x = 3 milta hai.' },
          { q: 'x² + 3x + 2 ko (x - 1) se divide karne par remainder?', options: ['0', '2', '6', '1'], answer: 2, explain: 'Remainder Theorem se p(1) = 1 + 3 + 2 = 6.' },
          { q: '(x - 2) agar x² - kx + 2 ka factor hai to k = ?', options: ['1', '2', '3', '4'], answer: 2, explain: 'p(2) = 4 - 2k + 2 = 0, isliye k = 3.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Linear Equations in Two Variables',
      summary: 'ax + by + c = 0, solutions, aur graph se samajhna.',
      lessons: [
        {
          id: 'l1',
          title: 'Do variables wali linear equation',
          minutes: 6,
          video: null,
          notes: [
            { t: 'p', x: 'Do variables wali linear equation ka general form hai ax + by + c = 0, jahan a aur b dono ek saath zero nahi ho sakte. Jaise 2x + 3y = 7.' },
            { t: 'h', x: 'Solution kya hota hai' },
            { t: 'ul', items: [
              'Solution ek jodi (x, y) hoti hai jo equation ko sach banati hai.',
              'Do variables wali ek equation ke infinite solutions hote hain, kyunki ek value chuno to doosri nikal aati hai.',
              'Solution check karne ke liye dono values daal kar dekho ki dono side barabar hain.'
            ] },
            { t: 'example', title: 'Example', steps: [
              'Sawaal: kya (2, 1) equation 3x + 2y = 8 ka solution hai?',
              '3(2) + 2(1) = 6 + 2 = 8.',
              'Haan, ye solution hai.'
            ] },
            { t: 'tip', x: 'Ek equation, do variables: solution ek point nahi, poori line hoti hai. Isliye "kitne solutions" ka jawab infinite hota hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'Graph se solution nikalna',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Har linear equation ek seedhi line banati hai. Do equations ka solution wahi point hota hai jahan dono lines milti hain.' },
            { t: 'h', x: 'Graph kaise banayein' },
            { t: 'ul', items: [
              'Kam se kam do solutions nikaalo (x = 0 rakho, phir y = 0 rakho).',
              'Dono points graph paper par lagao.',
              'Scale se line kheench do. Line ke saare points solution hain.'
            ] },
            { t: 'formula', x: 'x-axis ki equation: y = 0. y-axis ki equation: x = 0.\ny-axis ke parallel line: x = k. x-axis ke parallel line: y = k.' },
            { t: 'example', title: 'Example', steps: [
              'x + y = 5 ke do points: (0, 5) aur (5, 0).',
              'x - y = 1 ke do points: (0, -1) aur (1, 0).',
              'Dono lines milti hain (3, 2) par. Check: 3 + 2 = 5 aur 3 - 2 = 1. Solution (3, 2).'
            ] },
            { t: 'tip', x: 'Do lines ke teen case hote hain: ek point par milna (unique solution), parallel hona (koi solution nahi), ya ek hi line hona (infinite solutions).' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: Linear Equations',
        questions: [
          { q: 'In me se kaun si do variables wali linear equation hai?', options: ['x² + y = 3', '2x + 3y = 7', '1/x + y = 2', 'xy = 6'], answer: 1, explain: 'Sirf 2x + 3y = 7 me dono variables ki power 1 hai.' },
          { q: 'x + y = 5 me agar x = 2 ho to y kya hoga?', options: ['2', '3', '5', '7'], answer: 1, explain: '2 + y = 5, isliye y = 3.' },
          { q: 'x-axis ki equation kya hai?', options: ['x = 0', 'y = 0', 'x + y = 0', 'x = y'], answer: 1, explain: 'x-axis ke har point par y ki value 0 hoti hai, isliye y = 0.' },
          { q: 'Do parallel lines ka koi solution nahi hota kyunki:', options: ['wo kabhi nahi milti', 'wo ek hi line hain', 'unka slope alag hai', 'wo curve hain'], answer: 0, explain: 'Parallel lines kabhi intersect nahi karti, isliye koi common point nahi milta.' }
        ]
      }
    }
  ]
});
