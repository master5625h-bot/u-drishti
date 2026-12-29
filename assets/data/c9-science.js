UD.courses.push({
  id: 'class9-science',
  klass: 'class9',
  klassLabel: 'Class 9',
  subject: 'Science',
  title: 'Class 9 Science: Basics',
  subtitle: 'Matter, Atoms and Molecules, aur Motion',
  blurb: 'Physics aur Chemistry ki neev. Chhote lessons, roz ka example, aur chapter test.',
  icon: '⚗',
  language: 'Hindi + English',
  syllabus: 'NCERT Class 9 syllabus ke hisaab se',
  chapters: [
    {
      id: 'ch1',
      title: 'Matter in Our Surroundings',
      summary: 'Matter ki states, particles ki properties aur state change.',
      lessons: [
        {
          id: 'l1',
          title: 'Matter ki states aur particles',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Jo cheez jagah leti hai aur mass rakhti hai, wo matter hai. Hawa bhi matter hai, paani bhi, aur kitaab bhi. Matter teen states me milta hai: solid, liquid aur gas.' },
            { t: 'h', x: 'Matter ke particles ki baat' },
            { t: 'ul', items: [
              'Matter chhote particles se bana hai, aur un particles ke beech khaali jagah hoti hai.',
              'Particles lagatar chalte rehte hain (motion me rehte hain).',
              'Particles ek doosre ko attract karte hain. Gas me ye attraction sabse kam hota hai.',
              'Garam karne par particles tez chalte hain aur door chale jaate hain.'
            ] },
            { t: 'formula', x: 'Solid: fixed shape + fixed volume. Liquid: fixed volume, shape bartan jaisi. Gas: na shape, na volume.' },
            { t: 'example', title: 'Example', steps: [
              'Ek glass paani me ek boond syahi daali.',
              'Kuch der me poora paani neela ho jata hai.',
              'Iska matlab paani ke particles chal rahe hain aur syahi ke particles unke beech pahunch rahe hain. Isi ko diffusion kehte hain.'
            ] },
            { t: 'tip', x: 'Gas ko sabse aasan se dabaya ja sakta hai, kyunki uske particles ke beech sabse zyada khaali jagah hoti hai. Isliye LPG cylinder me gas bhar kar rakhi jati hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'State change: melting, boiling, sublimation',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'Ek state se doosri state me jaana state change kehlata hai. Ye temperature aur pressure badalne se hota hai.' },
            { t: 'h', x: 'State change ke naam' },
            { t: 'ul', items: [
              'Solid se liquid: melting (fusion). Water ke liye 0 °C.',
              'Liquid se gas: boiling (vaporisation). Water ke liye 100 °C.',
              'Gas se liquid: condensation.',
              'Liquid se solid: freezing.',
              'Solid se seedha gas: sublimation. Jaise camphor, naphthalene.',
              'Gas se seedha solid: deposition.'
            ] },
            { t: 'formula', x: 'Latent heat of fusion: 1 kg solid ko liquid banane ke liye chahiye heat.\nLatent heat of vaporisation: 1 kg liquid ko gas banane ke liye chahiye heat.' },
            { t: 'p', x: 'Jab paani ubalta hai to temperature 100 °C par ruk jata hai. Us waqt di gayi heat state badalne me lagti hai, isliye temperature nahi badhta.' },
            { t: 'example', title: 'Example: paseene se thand kyun lagti hai', steps: [
              'Paseena skin par aata hai aur usme se evaporation hota hai.',
              'Evaporation ke liye heat skin se li jati hai.',
              'Skin ki heat kam ho jati hai, isliye thandak mehsoos hoti hai.'
            ] },
            { t: 'tip', x: 'Evaporation surface par hota hai aur kisi bhi temperature par hota hai. Boiling poore liquid me hoti hai aur sirf boiling point par hoti hai. Ye difference exam me bahut poocha jata hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Matter',
        questions: [
          { q: 'Sabse zyada compressible state kaun si hai?', options: ['Solid', 'Liquid', 'Gas', 'Teeno barabar'], answer: 2, explain: 'Gas ke particles ke beech sabse zyada khaali jagah hoti hai, isliye gas sabse aasani se dabta hai.' },
          { q: 'Camphor ka chhota tukda dheere-dheere gayab ho jata hai. Ye kaun sa process hai?', options: ['Melting', 'Sublimation', 'Condensation', 'Boiling'], answer: 1, explain: 'Solid se seedha gas banna sublimation kehlata hai.' },
          { q: 'Paani 100 °C par ubalte waqt temperature nahi badhta kyunki:', options: ['heat nahi milti', 'heat state badalne me lagti hai', 'paani thanda hai', 'bartan garam nahi hota'], answer: 1, explain: 'Latent heat state change me kharch hoti hai, isliye temperature constant rehta hai.' },
          { q: 'Evaporation ke baare me kaun si baat sahi hai?', options: ['Sirf boiling point par hota hai', 'Poore liquid me hota hai', 'Surface par kisi bhi temperature par hota hai', 'Sirf solid me hota hai'], answer: 2, explain: 'Evaporation surface par, kisi bhi temperature par hota hai. Boiling poore liquid me, boiling point par hoti hai.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Atoms and Molecules',
      summary: 'Atom, molecule, mole concept aur chemical formula.',
      lessons: [
        {
          id: 'l1',
          title: 'Atom, molecule aur mole',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Atom kisi element ka sabse chhota hissa hai jo chemical reaction me banta nahi tootta. Do ya zyada atoms jud kar molecule banate hain.' },
            { t: 'h', x: 'Zaroori baatein' },
            { t: 'ul', items: [
              'Atomic mass unit (u): ek carbon-12 atom ke mass ka 1/12.',
              'Molecule: do ya zyada atoms ka group. Jaise H₂O me 2 hydrogen aur 1 oxygen.',
              'Mole: 6.022 × 10²³ particles ka group. Isi ko Avogadro number kehte hain.',
              'Ek mole ka mass, gram me, uske molecular mass ke barabar hota hai.'
            ] },
            { t: 'formula', x: 'Mole = diya hua mass ÷ molar mass\n1 mole = 6.022 × 10²³ particles' },
            { t: 'example', title: 'Example', steps: [
              'Sawaal: 36 g paani me kitne mole hain?',
              'Water ka molar mass = 18 g/mol.',
              'Mole = 36 ÷ 18 = 2 mole.'
            ] },
            { t: 'tip', x: 'Mole ko weight se confuse mat karo. Mole particles ginta hai, gram weight naapta hai. 18 g paani aur 18 g air me mole alag honge, kyunki molar mass alag hai.' }
          ]
        },
        {
          id: 'l2',
          title: 'Chemical formula aur molecular mass',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Chemical formula batata hai ki ek molecule me kaun se atom kitni sankhya me hain. Formula likhne ke liye valency ka rule use hota hai.' },
            { t: 'h', x: 'Valency ka criss-cross rule' },
            { t: 'ul', items: [
              'Har element ki valency yaad rakho: H = 1, O = 2, Na = 1, Cl = 1, Ca = 2, Al = 3.',
              'Doosre element ki valency ko pehle ke subscript par likho, aur pehle ki valency doosre ke subscript par.',
              'Subscript 1 kabhi nahi likhte.'
            ] },
            { t: 'formula', x: 'Molecular mass = saare atoms ke atomic masses ka jod.\nH₂O = 2(1) + 16 = 18 u. CO₂ = 12 + 2(16) = 44 u.' },
            { t: 'example', title: 'Example: Al₂O₃ kaise bana', steps: [
              'Al ki valency 3, O ki valency 2.',
              'Criss-cross: Al ko 2, O ko 3.',
              'Formula: Al₂O₃.'
            ] },
            { t: 'tip', x: 'Formula check karne ka aasan tarika: dono taraf ki total valency barabar honi chahiye. Al₂O₃ me 2×3 = 6 aur 3×2 = 6, barabar hai.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Atoms and Molecules',
        questions: [
          { q: 'Avogadro number ki value kya hai?', options: ['6.022 × 10²³', '3.14 × 10²³', '9.8 × 10²³', '1.6 × 10¹⁹'], answer: 0, explain: 'Ek mole me 6.022 × 10²³ particles hote hain.' },
          { q: 'Paani (H₂O) ka molar mass kitna hai?', options: ['16 g/mol', '18 g/mol', '20 g/mol', '2 g/mol'], answer: 1, explain: '2(1) + 16 = 18 g/mol.' },
          { q: '36 g paani me kitne mole honge?', options: ['1', '2', '3', '18'], answer: 1, explain: '36 ÷ 18 = 2 mole.' },
          { q: 'CO₂ ka molecular mass kitna hai?', options: ['28 u', '32 u', '44 u', '48 u'], answer: 2, explain: '12 + 2(16) = 44 u.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Motion',
      summary: 'Distance, displacement, speed, velocity, acceleration aur equations of motion.',
      lessons: [
        {
          id: 'l1',
          title: 'Distance, displacement, speed aur velocity',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Motion ka matlab hai waqt ke saath position badalna. Iske liye ek reference point chahiye, warna motion ka koi matlab nahi.' },
            { t: 'h', x: 'Distance aur displacement' },
            { t: 'ul', items: [
              'Distance: chala gaya poora raasta. Iski sirf value hoti hai, direction nahi.',
              'Displacement: shuru se aakhri jagah tak seedhi doori, direction ke saath.',
              'Ghoom kar wapas aa gaye to displacement 0, par distance bahut ho sakta hai.'
            ] },
            { t: 'h', x: 'Speed aur velocity' },
            { t: 'ul', items: [
              'Speed = distance ÷ time. Ye scalar hai.',
              'Velocity = displacement ÷ time. Ye vector hai, direction ke saath.',
              'Average speed = total distance ÷ total time.'
            ] },
            { t: 'formula', x: 'Speed = distance / time  (m/s)\n1 km/h = 5/18 m/s' },
            { t: 'example', title: 'Example', steps: [
              'Ek car 2 ghante me 120 km chali.',
              'Average speed = 120 ÷ 2 = 60 km/h.',
              'm/s me badalne ke liye: 60 × 5/18 = 16.67 m/s.'
            ] },
            { t: 'tip', x: 'Unit dekh kar pehle hi badal lo. Sawaal me time minutes me ho aur answer m/s me maanga ho, to pehle minutes ko seconds me badlo, warna answer galat aayega.' }
          ]
        },
        {
          id: 'l2',
          title: 'Acceleration aur equations of motion',
          minutes: 9,
          video: null,
          notes: [
            { t: 'p', x: 'Velocity badalne ki rate ko acceleration kehte hain. Velocity badhe to positive acceleration, ghate to negative (retardation).' },
            { t: 'formula', x: 'a = (v - u) / t\nv = u + at\ns = ut + ½at²\nv² = u² + 2as' },
            { t: 'p', x: 'Yahan u shuruaati velocity, v aakhri velocity, a acceleration, t time aur s distance hai. Ye teen equations sirf uniform acceleration ke liye sahi hain.' },
            { t: 'example', title: 'Example', steps: [
              'Sawaal: car 0 se 20 m/s tak 4 second me pahunchi. Acceleration aur distance?',
              'a = (20 - 0) / 4 = 5 m/s².',
              's = ut + ½at² = 0 + ½(5)(16) = 40 m.'
            ] },
            { t: 'h', x: 'Uniform circular motion' },
            { t: 'p', x: 'Jab koi cheez circle me barabar speed se chalti hai, to speed constant hoti hai par direction badalti rehti hai. Direction badalna bhi velocity badalna hai, isliye circular motion me acceleration hota hai.' },
            { t: 'tip', x: 'Sawaal me dekho kya diya hai aur kya poocha hai. Diya: u, a, t aur poocha: s, to s = ut + ½at² use karo. Isse galat equation chunne ki galti nahi hoti.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: Motion',
        questions: [
          { q: 'Ghoom kar wapas shuru ki jagah aa gaye. Displacement kitna hai?', options: ['Distance ke barabar', 'Zero', 'Double', 'Negative'], answer: 1, explain: 'Shuru aur aakhir ki jagah ek hai, isliye displacement zero hai.' },
          { q: 'Acceleration ka SI unit kya hai?', options: ['m/s', 'm/s²', 'km/h', 'm²'], answer: 1, explain: 'Velocity (m/s) ko time (s) se divide karte hain, isliye m/s².' },
          { q: 'Car 20 m/s ki speed se 5 second chali. Distance?', options: ['4 m', '25 m', '100 m', '200 m'], answer: 2, explain: 'Distance = speed × time = 20 × 5 = 100 m.' },
          { q: 'Velocity constant ho to acceleration kya hoga?', options: ['Zero', 'Positive', 'Negative', 'Badalta rahega'], answer: 0, explain: 'Velocity nahi badal rahi, isliye acceleration zero hai.' }
        ]
      }
    }
  ]
});
