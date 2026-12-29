UD.courses.push({
  id: 'class10-science',
  klass: 'class10',
  klassLabel: 'Class 10',
  subject: 'Science',
  title: 'Class 10 Science: Key Chapters',
  subtitle: 'Chemical Reactions, Light aur Electricity',
  blurb: 'Chemistry, Physics aur numericals, teen chapter me. Board ke liye zaroori basics.',
  icon: '⚡',
  language: 'Hindi + English',
  syllabus: 'NCERT Class 10 syllabus ke hisaab se',
  chapters: [
    {
      id: 'ch1',
      title: 'Chemical Reactions and Equations',
      summary: 'Reaction ke signs, equation balancing aur reaction ke types.',
      lessons: [
        {
          id: 'l1',
          title: 'Chemical reaction ke signs aur equation',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Jab koi cheez badal kar naya padarth banti hai, use chemical reaction kehte hain. Jaise doodh se dahi banna, ya loha me zang lag jaana.' },
            { t: 'h', x: 'Reaction ke pehchan' },
            { t: 'ul', items: [
              'Colour ka badalna.',
              'Gas ka nikalna (bubbles).',
              'Precipitate banna (thos cheez neeche baith jaana).',
              'Temperature ka badalna, ya smell ka aana.'
            ] },
            { t: 'h', x: 'Chemical equation' },
            { t: 'p', x: 'Reaction ko symbols me likhna chemical equation kehlata hai. Baayein taraf reactants, daayein taraf products. Equation ko balance karna zaroori hai kyunki matter na banta hai na nasht hota hai.' },
            { t: 'formula', x: 'Mg + O₂ → MgO (unbalanced)\n2Mg + O₂ → 2MgO (balanced)' },
            { t: 'example', title: 'Example: equation balance karna', steps: [
              'Mg + O₂ → MgO me oxygen ki ginti dono taraf barabar nahi hai.',
              'MgO ko 2 se multiply karo: Mg + O₂ → 2MgO.',
              'Ab Mg 2 chahiye: 2Mg + O₂ → 2MgO.',
              'Dono taraf Mg = 2, O = 2. Equation balanced hai.'
            ] },
            { t: 'tip', x: 'Balance karte waqt sirf formula ke aage number lagao, formula ke andar subscript mat badlo. H₂O ko H₂O₂ banana pani ko hydrogen peroxide bana dena hai, jo galat hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'Reaction ke types aur oxidation',
          minutes: 8,
          video: null,
          notes: [
            { t: 'h', x: 'Types of reactions' },
            { t: 'ul', items: [
              'Combination: do ya zyada padarth milkar ek bante hain. CaO + H₂O → Ca(OH)₂.',
              'Decomposition: ek padarth toot kar do ya zyada banta hai. Heat, light ya electricity se hota hai.',
              'Displacement: zyada reactive element kam reactive ko uski jagah se hata deta hai.',
              'Double displacement: dono ke ions exchange hote hain.',
              'Oxidation: oxygen ka judna ya hydrogen ka nikalna.',
              'Reduction: oxygen ka nikalna ya hydrogen ka judna.'
            ] },
            { t: 'formula', x: 'Exothermic: heat nikalti hai (CaO + H₂O).\nEndothermic: heat li jati hai (decomposition by heating).' },
            { t: 'example', title: 'Example: silver chloride ka rang badalna', steps: [
              '2AgCl → 2Ag + Cl₂',
              'Ye reaction sunlight se hota hai (photolytic decomposition).',
              'Silver ka banna se rang safed se grey ho jata hai. Isi wajah se ye black and white photo me use hota tha.'
            ] },
            { t: 'tip', x: 'Corrosion (loha me zang) aur rancidity (ghee ka basi hona) dono oxidation ke example hain. Inhe alag chapter ki tarah mat yaad karo, ek hi concept hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Chemical Reactions',
        questions: [
          { q: 'Mg + O₂ → MgO ka balanced form kya hai?', options: ['Mg + O₂ → MgO', '2Mg + O₂ → 2MgO', 'Mg + 2O₂ → MgO', 'Mg₂ + O₂ → 2MgO'], answer: 1, explain: '2Mg + O₂ → 2MgO me dono taraf Mg 2 aur O 2 hain.' },
          { q: 'CaO + H₂O → Ca(OH)₂ kaun sa reaction hai?', options: ['Decomposition', 'Combination', 'Displacement', 'Double displacement'], answer: 1, explain: 'Do padarth milkar ek bane, isliye combination reaction hai. Ye exothermic bhi hai.' },
          { q: 'Double displacement reaction me kya hota hai?', options: ['Ek padarth tootta hai', 'Ions exchange hote hain', 'Gas banti hai', 'Sirf colour badalta hai'], answer: 1, explain: 'Double displacement me dono compounds ke ions aapas me badal jaate hain.' },
          { q: '2AgCl → 2Ag + Cl₂ kis type ka reaction hai?', options: ['Combination', 'Photolytic decomposition', 'Displacement', 'Neutralisation'], answer: 1, explain: 'Sunlight se ek compound toot raha hai, isliye photolytic decomposition hai.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Light: Reflection and Refraction',
      summary: 'Mirror formula, magnification, refractive index aur lens.',
      lessons: [
        {
          id: 'l1',
          title: 'Reflection aur spherical mirrors',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Light seedhi line me chalti hai. Jab wo kisi chikni satah se takrati hai to wapas mud jati hai. Ise reflection kehte hain.' },
            { t: 'h', x: 'Reflection ke do niyam' },
            { t: 'ul', items: [
              'Aapatti kon (angle of incidence) hamesha paravartan kon (angle of reflection) ke barabar hota hai.',
              'Aapatti kiran, abhilamb (normal) aur paravartit kiran, teeno ek hi satah me hote hain.'
            ] },
            { t: 'h', x: 'Mirror ke naam' },
            { t: 'ul', items: [
              'Concave mirror: andar ki taraf dhansa hua. Ye light ko jama karta hai (converging).',
              'Convex mirror: bahar ki taraf ubha hua. Ye light ko failata hai (diverging).',
              'Focal length (f): pole aur focus ke beech ki doori. Radius of curvature R = 2f.'
            ] },
            { t: 'formula', x: 'Mirror formula: 1/v + 1/u = 1/f\nMagnification: m = -v/u = height of image / height of object' },
            { t: 'example', title: 'Example', steps: [
              'Concave mirror, f = -10 cm, object u = -20 cm (sign convention).',
              '1/v = 1/f - 1/u = -1/10 + 1/20 = -1/20.',
              'v = -20 cm. Image object ke size ki, ulti, aur 20 cm par banti hai.'
            ] },
            { t: 'tip', x: 'Sign convention me object ki doori hamesha negative hoti hai. Concave mirror ka f negative, convex ka positive. Sign galat ho to poora answer galat aata hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'Refraction, refractive index aur lens',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Jab light ek medium se doosre me jaati hai, to uski speed badalti hai aur wo mud jati hai. Ise refraction kehte hain. Paani me dooba pencil muda hua dikhne ka yahi karan hai.' },
            { t: 'h', x: 'Refractive index' },
            { t: 'p', x: 'Refractive index batata hai ki koi medium light ko kitna slow karta hai. Paani ka 1.33, kaanch ka lagbhag 1.5, heere ka 2.42.' },
            { t: 'formula', x: 'n = sin i / sin r (Snell ka niyam)\nLens formula: 1/v - 1/u = 1/f\nPower of lens: P = 1/f (metre me), unit dioptre (D)' },
            { t: 'ul', items: [
              'Convex lens light ko jama karta hai, iska power positive hota hai.',
              'Concave lens light ko failata hai, iska power negative hota hai.',
              'Chhoti focal length ka matlab zyada power.'
            ] },
            { t: 'example', title: 'Example', steps: [
              'Lens ki focal length 0.5 m hai. Power?',
              'P = 1/f = 1/0.5 = 2 D.',
              'Answer: +2 dioptre (convex lens).'
            ] },
            { t: 'tip', x: 'Focal length ko metre me badalna mat bhoolo. 50 cm diya ho to f = 0.5 m, warna power 100 guna galat aayegi.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Light',
        questions: [
          { q: 'Concave mirror ka focus par rakha object ka image kahan banega?', options: ['Focus par', 'Infinity par', 'Pole par', 'Mirror ke peeche'], answer: 1, explain: 'Object focus par ho to reflected kirnein parallel jati hain, isliye image infinity par banti hai.' },
          { q: 'Mirror formula kaun sa hai?', options: ['1/v + 1/u = 1/f', '1/v - 1/u = 1/f', 'v + u = f', 'v × u = f'], answer: 0, explain: 'Mirror ke liye 1/v + 1/u = 1/f hota hai. Lens me minus aata hai.' },
          { q: 'Paani ka refractive index lagbhag kitna hai?', options: ['1.00', '1.33', '1.50', '2.42'], answer: 1, explain: 'Paani ka refractive index 1.33 hai. Kaanch 1.5 aur heera 2.42.' },
          { q: 'Convex lens ka power kaisa hota hai?', options: ['Positive', 'Negative', 'Zero', 'Hamesha infinite'], answer: 0, explain: 'Convex lens converging hota hai, isliye uska power positive hota hai.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Electricity',
      summary: 'Current, Ohm ka law, series-parallel aur power.',
      lessons: [
        {
          id: 'l1',
          title: 'Current, potential difference aur Ohm ka law',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Electric current charge ke behne ki rate hai. Potential difference do points ke beech ka kaam hai jo ek unit charge ko le jaane me lage.' },
            { t: 'formula', x: 'I = Q / t  (ampere, 1 A = 1 C/s)\nV = W / Q  (volt)\nOhm ka law: V = I × R' },
            { t: 'p', x: 'Ohm ka law kehta hai ki constant temperature par current potential difference ke seedha proportion me hota hai. Resistance ka unit ohm (Ω) hai.' },
            { t: 'h', x: 'Resistance kya cheez badhati hai' },
            { t: 'ul', items: [
              'Lambi taar: zyada resistance (R ∝ length).',
              'Moti taar: kam resistance (R ∝ 1/area).',
              'Temperature badhne par metal ka resistance badhta hai.',
              'Har material ka apna resistivity hota hai.'
            ] },
            { t: 'example', title: 'Example', steps: [
              'Sawaal: 6 V ki battery, 3 Ω resistance. Current kitna?',
              'I = V / R = 6 / 3 = 2 A.',
              'Answer: 2 ampere.'
            ] },
            { t: 'tip', x: 'V, I aur R me se do pata ho to teesra nikal sakte ho. Sawaal padhte waqt pehle likho kya diya hai, phir formula chuno.' }
          ]
        },
        {
          id: 'l2',
          title: 'Series, parallel aur power',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Resistance ko jodne ke do tarike hain. Series me current ek hi raasta chalta hai, parallel me current baant jata hai.' },
            { t: 'formula', x: 'Series: R = R₁ + R₂ + R₃\nParallel: 1/R = 1/R₁ + 1/R₂ + 1/R₃\nPower: P = V × I = I²R = V²/R\nEnergy: E = P × t' },
            { t: 'ul', items: [
              'Series me current har resistance me same hota hai, voltage baant jata hai.',
              'Parallel me voltage same hota hai, current baant jata hai.',
              'Ghar ke appliances parallel me jude hote hain, taaki ek band ho to baaki chalein.'
            ] },
            { t: 'example', title: 'Example: do 6 Ω parallel me', steps: [
              '1/R = 1/6 + 1/6 = 2/6 = 1/3.',
              'R = 3 Ω.',
              'Parallel me total resistance dono se kam ho jata hai, ye rule yaad rakho.'
            ] },
            { t: 'tip', x: 'Parallel combination ka total resistance hamesha sabse chhote resistance se bhi kam hota hai. Agar answer bada aa raha hai, to formula galat laga hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: Electricity',
        questions: [
          { q: 'Ohm ka law kaun sa hai?', options: ['V = I/R', 'V = I × R', 'I = V × R', 'R = V × I'], answer: 1, explain: 'V = IR. Voltage current aur resistance ka product hai.' },
          { q: '1 ampere kitne coulomb per second ke barabar hai?', options: ['1 C/s', '10 C/s', '0.1 C/s', '100 C/s'], answer: 0, explain: 'I = Q/t, isliye 1 A = 1 C/s.' },
          { q: 'Do 6 Ω resistances parallel me jodein to total resistance?', options: ['12 Ω', '6 Ω', '3 Ω', '0 Ω'], answer: 2, explain: '1/R = 1/6 + 1/6 = 1/3, isliye R = 3 Ω.' },
          { q: 'Power ka formula (voltage aur resistance se) kaun sa hai?', options: ['P = V²/R', 'P = V/R', 'P = VR²', 'P = R/V'], answer: 0, explain: 'P = VI aur I = V/R, isliye P = V²/R.' }
        ]
      }
    }
  ]
});
