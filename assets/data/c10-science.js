UD.courses.push({
  id: 'class10-science',
  klass: 'class10',
  klassLabel: 'Class 10',
  subject: 'Science',
  title: 'Class 10 Science',
  subtitle: 'Chemical reactions, light and electricity',
  blurb: 'Three chapters that combine reasoning with numericals, written to be revised quickly before an exam.',
  icon: 'atom',
  language: 'English',
  syllabus: 'NCERT Class 10',
  chapters: [
    {
      id: 'ch1',
      title: 'Chemical Reactions and Equations',
      summary: 'Signs of a reaction, balancing equations and the main types of reaction.',
      lessons: [
        {
          id: 'l1',
          title: 'Signs of a reaction and chemical equations',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'A chemical reaction is a change in which new substances are formed. Milk turning into curd and iron rusting are both chemical reactions.' },
            { t: 'h', x: 'How to recognise a reaction' },
            { t: 'ul', items: [
              'A change in colour.',
              'A gas being released, seen as bubbles.',
              'A precipitate forming, which is a solid settling at the bottom.',
              'A change in temperature or a new smell.'
            ] },
            { t: 'h', x: 'Writing an equation' },
            { t: 'p', x: 'Writing a reaction with symbols gives a chemical equation. Reactants are on the left and products on the right. The equation must be balanced, because matter is neither created nor destroyed.' },
            { t: 'formula', x: 'Unbalanced: Mg + O₂ → MgO\nBalanced: 2Mg + O₂ → 2MgO' },
            { t: 'example', title: 'Worked example: balancing an equation', steps: [
              'In Mg + O₂ → MgO the number of oxygen atoms differs on the two sides.',
              'Multiply MgO by 2: Mg + O₂ → 2MgO.',
              'Now two magnesium atoms are needed: 2Mg + O₂ → 2MgO.',
              'Both sides have Mg = 2 and O = 2, so the equation is balanced.'
            ] },
            { t: 'tip', x: 'Balance by writing numbers in front of formulae. Never change a subscript inside a formula: turning H₂O into H₂O₂ changes water into hydrogen peroxide.' }
          ]
        },
        {
          id: 'l2',
          title: 'Types of reaction, oxidation and reduction',
          minutes: 8,
          video: null,
          notes: [
            { t: 'h', x: 'Types of reaction' },
            { t: 'ul', items: [
              'Combination: two or more substances join to form one. CaO + H₂O → Ca(OH)₂.',
              'Decomposition: one substance breaks into two or more. Heat, light or electricity can drive it.',
              'Displacement: a more reactive element pushes a less reactive one out of its compound.',
              'Double displacement: the ions of two compounds exchange partners.',
              'Oxidation: gain of oxygen or loss of hydrogen.',
              'Reduction: loss of oxygen or gain of hydrogen.'
            ] },
            { t: 'formula', x: 'Exothermic: heat is released, as in CaO + H₂O.\nEndothermic: heat is absorbed, as in decomposition by heating.' },
            { t: 'example', title: 'Worked example: silver chloride turning grey', steps: [
              '2AgCl → 2Ag + Cl₂',
              'This reaction is driven by sunlight, so it is a photolytic decomposition.',
              'The silver produced turns the white solid grey, which is why this reaction was once used in black and white photography.'
            ] },
            { t: 'tip', x: 'Corrosion, such as iron rusting, and rancidity, such as oil going stale, are both examples of oxidation. Learn them as one idea rather than separate facts.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Chemical Reactions',
        questions: [
          { q: 'What is the balanced form of Mg + O₂ → MgO?', options: ['Mg + O₂ → MgO', '2Mg + O₂ → 2MgO', 'Mg + 2O₂ → MgO', 'Mg₂ + O₂ → 2MgO'], answer: 1, explain: '2Mg + O₂ → 2MgO has two magnesium and two oxygen atoms on each side.' },
          { q: 'What type of reaction is CaO + H₂O → Ca(OH)₂?', options: ['Decomposition', 'Combination', 'Displacement', 'Double displacement'], answer: 1, explain: 'Two substances join to form one, so it is a combination reaction. It is also exothermic.' },
          { q: 'What happens in a double displacement reaction?', options: ['One substance breaks apart', 'Ions exchange partners', 'A gas is always formed', 'Only the colour changes'], answer: 1, explain: 'The ions of the two compounds swap, forming two new compounds.' },
          { q: 'What type of reaction is 2AgCl → 2Ag + Cl₂?', options: ['Combination', 'Photolytic decomposition', 'Displacement', 'Neutralisation'], answer: 1, explain: 'Sunlight breaks one compound into two, which makes it a photolytic decomposition.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Light: Reflection and Refraction',
      summary: 'Mirror formula, magnification, refractive index and lenses.',
      lessons: [
        {
          id: 'l1',
          title: 'Reflection and spherical mirrors',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Light travels in straight lines. When it strikes a polished surface it turns back, and this is called reflection.' },
            { t: 'h', x: 'The two laws of reflection' },
            { t: 'ul', items: [
              'The angle of incidence equals the angle of reflection.',
              'The incident ray, the normal and the reflected ray all lie in the same plane.'
            ] },
            { t: 'h', x: 'The two mirrors' },
            { t: 'ul', items: [
              'A concave mirror curves inwards and converges light.',
              'A convex mirror bulges outwards and diverges light.',
              'Focal length f is the distance from the pole to the focus, and the radius of curvature is R = 2f.'
            ] },
            { t: 'formula', x: 'Mirror formula: 1/v + 1/u = 1/f\nMagnification: m = -v/u = height of image / height of object' },
            { t: 'example', title: 'Worked example', steps: [
              'A concave mirror has f = -10 cm and the object is at u = -20 cm, using the sign convention.',
              '1/v = 1/f - 1/u = -1/10 + 1/20 = -1/20.',
              'v = -20 cm. The image is the same size as the object, inverted, and 20 cm from the mirror.'
            ] },
            { t: 'tip', x: 'With the sign convention, object distances are always negative. A concave mirror has negative focal length and a convex mirror has positive focal length. A sign error changes the whole answer.' }
          ]
        },
        {
          id: 'l2',
          title: 'Refraction, refractive index and lenses',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'When light passes from one medium into another its speed changes and its path bends. This bending is refraction, and it is why a pencil looks broken in a glass of water.' },
            { t: 'h', x: 'Refractive index' },
            { t: 'p', x: 'The refractive index of a medium shows how much it slows light down. Water is about 1.33, glass about 1.5 and diamond 2.42.' },
            { t: 'formula', x: 'n = sin i / sin r, which is Snell law\nLens formula: 1/v - 1/u = 1/f\nPower of a lens: P = 1/f, with f in metres, measured in dioptres (D)' },
            { t: 'ul', items: [
              'A convex lens converges light and has positive power.',
              'A concave lens diverges light and has negative power.',
              'A shorter focal length means greater power.'
            ] },
            { t: 'example', title: 'Worked example', steps: [
              'A lens has a focal length of 0.5 m. Find its power.',
              'P = 1/f = 1/0.5 = 2 D.',
              'The lens is convex, so the power is +2 dioptres.'
            ] },
            { t: 'tip', x: 'Convert focal length to metres before finding power. If 50 cm is used directly, the answer comes out a hundred times too large.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Light',
        questions: [
          { q: 'An object is placed at the focus of a concave mirror. Where is the image formed?', options: ['At the focus', 'At infinity', 'At the pole', 'Behind the mirror'], answer: 1, explain: 'Reflected rays leave parallel when the object is at the focus, so the image forms at infinity.' },
          { q: 'Which is the mirror formula?', options: ['1/v + 1/u = 1/f', '1/v - 1/u = 1/f', 'v + u = f', 'v × u = f'], answer: 0, explain: 'Mirrors use 1/v + 1/u = 1/f, while lenses use the minus sign.' },
          { q: 'What is the refractive index of water, approximately?', options: ['1.00', '1.33', '1.50', '2.42'], answer: 1, explain: 'Water is about 1.33, glass 1.5 and diamond 2.42.' },
          { q: 'What is the sign of the power of a convex lens?', options: ['Positive', 'Negative', 'Zero', 'Always infinite'], answer: 0, explain: 'A convex lens converges light, so its power is positive.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Electricity',
      summary: 'Current, Ohm law, series and parallel circuits, and electrical power.',
      lessons: [
        {
          id: 'l1',
          title: 'Current, potential difference and Ohm law',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Electric current is the rate of flow of charge. Potential difference is the work done in moving a unit charge between two points.' },
            { t: 'formula', x: 'I = Q / t, in amperes, where 1 A = 1 C/s\nV = W / Q, in volts\nOhm law: V = I × R' },
            { t: 'p', x: 'Ohm law states that at constant temperature the current through a conductor is directly proportional to the potential difference across it. Resistance is measured in ohms, written Ω.' },
            { t: 'h', x: 'What increases resistance' },
            { t: 'ul', items: [
              'A longer wire has more resistance, since R is proportional to length.',
              'A thicker wire has less resistance, since R is inversely proportional to area.',
              'The resistance of a metal rises as its temperature rises.',
              'Each material has its own resistivity.'
            ] },
            { t: 'example', title: 'Worked example', steps: [
              'A 6 V battery is connected across a 3 Ω resistor. Find the current.',
              'I = V / R = 6 / 3 = 2 A.',
              'The current is 2 amperes.'
            ] },
            { t: 'tip', x: 'Write down what is given and what is asked before choosing a formula. With two of V, I and R known, the third always follows.' }
          ]
        },
        {
          id: 'l2',
          title: 'Series, parallel and electrical power',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Resistors can be joined in two ways. In series the current has one path, and in parallel the current splits between branches.' },
            { t: 'formula', x: 'Series: R = R₁ + R₂ + R₃\nParallel: 1/R = 1/R₁ + 1/R₂ + 1/R₃\nPower: P = V × I = I²R = V²/R\nEnergy: E = P × t' },
            { t: 'ul', items: [
              'In series the current is the same through every resistor and the voltage divides.',
              'In parallel the voltage is the same across every branch and the current divides.',
              'Appliances at home are connected in parallel so that each one works independently.'
            ] },
            { t: 'example', title: 'Worked example: two 6 Ω resistors in parallel', steps: [
              '1/R = 1/6 + 1/6 = 2/6 = 1/3.',
              'R = 3 Ω.',
              'The total resistance of a parallel combination is always less than the smallest resistor in it.'
            ] },
            { t: 'tip', x: 'If your parallel answer is larger than the smallest resistor, the formula has been applied wrongly. Check the calculation against that rule.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: Electricity',
        questions: [
          { q: 'Which relation expresses Ohm law?', options: ['V = I/R', 'V = I × R', 'I = V × R', 'R = V × I'], answer: 1, explain: 'V = IR: voltage is the product of current and resistance.' },
          { q: 'One ampere equals how many coulombs per second?', options: ['1 C/s', '10 C/s', '0.1 C/s', '100 C/s'], answer: 0, explain: 'Since I = Q/t, one ampere is one coulomb per second.' },
          { q: 'Two 6 Ω resistors are connected in parallel. What is the total resistance?', options: ['12 Ω', '6 Ω', '3 Ω', '0 Ω'], answer: 2, explain: '1/R = 1/6 + 1/6 = 1/3, so R = 3 Ω.' },
          { q: 'Which formula gives power in terms of voltage and resistance?', options: ['P = V²/R', 'P = V/R', 'P = VR²', 'P = R/V'], answer: 0, explain: 'P = VI and I = V/R, so P = V²/R.' }
        ]
      }
    }
  ]
});
