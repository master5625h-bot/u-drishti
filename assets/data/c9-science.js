UD.courses.push({
  id: 'class9-science',
  klass: 'class9',
  klassLabel: 'Class 9',
  subject: 'Science',
  title: 'Class 9 Science',
  subtitle: 'Matter, atoms and molecules, and motion',
  blurb: 'The foundations of physics and chemistry, explained with everyday examples and a short test after each chapter.',
  icon: 'atom',
  language: 'English',
  syllabus: 'NCERT Class 9',
  chapters: [
    {
      id: 'ch1',
      title: 'Matter in Our Surroundings',
      summary: 'States of matter, the behaviour of particles and changes of state.',
      lessons: [
        {
          id: 'l1',
          title: 'States of matter and particles',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'Anything that has mass and takes up space is matter. Air, water and this book are all matter. Matter exists in three common states: solid, liquid and gas.' },
            { t: 'h', x: 'How the particles behave' },
            { t: 'ul', items: [
              'Matter is made of very small particles, and there is empty space between them.',
              'The particles are always moving.',
              'The particles attract each other. This attraction is weakest in gases.',
              'Heating makes particles move faster and spread further apart.'
            ] },
            { t: 'formula', x: 'Solid: fixed shape and fixed volume.\nLiquid: fixed volume, takes the shape of its container.\nGas: neither fixed shape nor fixed volume.' },
            { t: 'example', title: 'Worked example', steps: [
              'Put one drop of ink into a glass of water.',
              'After some time the whole glass looks evenly coloured.',
              'The particles of water and ink are moving and spreading into the space between each other. This spreading is called diffusion.'
            ] },
            { t: 'tip', x: 'A gas can be compressed far more easily than a solid because the empty space between its particles is much larger. That is why LPG can be stored in a cylinder.' }
          ]
        },
        {
          id: 'l2',
          title: 'Changes of state',
          minutes: 8,
          video: null,
          notes: [
            { t: 'p', x: 'A change from one state to another is called a change of state. It happens when temperature or pressure changes.' },
            { t: 'h', x: 'The names of the changes' },
            { t: 'ul', items: [
              'Solid to liquid: melting. For water this happens at 0 °C.',
              'Liquid to gas: boiling or vaporisation. For water this happens at 100 °C.',
              'Gas to liquid: condensation.',
              'Liquid to solid: freezing.',
              'Solid directly to gas: sublimation, as with camphor and naphthalene.',
              'Gas directly to solid: deposition.'
            ] },
            { t: 'formula', x: 'Latent heat of fusion: the heat needed to change 1 kg of a solid into liquid at its melting point.\nLatent heat of vaporisation: the heat needed to change 1 kg of a liquid into gas at its boiling point.' },
            { t: 'p', x: 'While water is boiling, its temperature stays at 100 °C. The heat being supplied is used to change the state, not to raise the temperature.' },
            { t: 'example', title: 'Worked example: why sweating cools you down', steps: [
              'Sweat reaches the skin and evaporates.',
              'Evaporation needs heat, which it takes from the skin.',
              'The skin loses heat, so you feel cooler.'
            ] },
            { t: 'tip', x: 'Evaporation happens at the surface and at any temperature. Boiling happens throughout the liquid and only at the boiling point. Examiners test this difference often.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 1 test: Matter',
        questions: [
          { q: 'Which state of matter is the most compressible?', options: ['Solid', 'Liquid', 'Gas', 'All are equal'], answer: 2, explain: 'The empty space between gas particles is the largest, so a gas compresses most easily.' },
          { q: 'A piece of camphor slowly disappears. Which process is this?', options: ['Melting', 'Sublimation', 'Condensation', 'Boiling'], answer: 1, explain: 'Going directly from solid to gas is sublimation.' },
          { q: 'Why does the temperature stay constant while water boils?', options: ['No heat is supplied', 'The heat is used to change state', 'The water is already cold', 'The container is not heated'], answer: 1, explain: 'Latent heat is used up in the change of state, so the temperature does not rise.' },
          { q: 'Which statement about evaporation is correct?', options: ['It happens only at the boiling point', 'It happens throughout the liquid', 'It happens at the surface at any temperature', 'It happens only in solids'], answer: 2, explain: 'Evaporation takes place at the surface at any temperature, while boiling happens throughout the liquid at the boiling point.' }
        ]
      }
    },
    {
      id: 'ch2',
      title: 'Atoms and Molecules',
      summary: 'Atoms, molecules, the mole concept and chemical formulae.',
      lessons: [
        {
          id: 'l1',
          title: 'Atoms, molecules and the mole',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'An atom is the smallest particle of an element that takes part in a chemical reaction. Two or more atoms joined together form a molecule.' },
            { t: 'h', x: 'The essentials' },
            { t: 'ul', items: [
              'Atomic mass unit (u): one twelfth of the mass of a carbon-12 atom.',
              'Molecule: a group of atoms. Water, H₂O, has two hydrogen atoms and one oxygen atom.',
              'Mole: a collection of 6.022 × 10²³ particles. This number is the Avogadro constant.',
              'The mass of one mole of a substance, in grams, equals its molecular mass.'
            ] },
            { t: 'formula', x: 'Number of moles = given mass ÷ molar mass\n1 mole = 6.022 × 10²³ particles' },
            { t: 'example', title: 'Worked example', steps: [
              'Question: how many moles are there in 36 g of water?',
              'The molar mass of water is 18 g/mol.',
              'Number of moles = 36 ÷ 18 = 2 moles.'
            ] },
            { t: 'tip', x: 'A mole counts particles; a gram measures mass. 18 g of water and 18 g of air contain different numbers of moles because their molar masses differ.' }
          ]
        },
        {
          id: 'l2',
          title: 'Chemical formulae and molecular mass',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'A chemical formula shows which atoms a molecule contains and how many of each. Formulae are written using valency.' },
            { t: 'h', x: 'The criss-cross rule' },
            { t: 'ul', items: [
              'Learn the common valencies: H = 1, O = 2, Na = 1, Cl = 1, Ca = 2, Al = 3.',
              'Write the valency of the second element as the subscript of the first, and the valency of the first as the subscript of the second.',
              'A subscript of 1 is never written.'
            ] },
            { t: 'formula', x: 'Molecular mass is the sum of the atomic masses of all atoms in the molecule.\nH₂O = 2(1) + 16 = 18 u.  CO₂ = 12 + 2(16) = 44 u.' },
            { t: 'example', title: 'Worked example: writing Al₂O₃', steps: [
              'Aluminium has valency 3 and oxygen has valency 2.',
              'Criss-cross: aluminium takes 2 and oxygen takes 3.',
              'The formula is Al₂O₃.'
            ] },
            { t: 'tip', x: 'To check a formula, multiply each element by its valency: in Al₂O₃ that gives 2 × 3 = 6 and 3 × 2 = 6. The two totals must match.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 2 test: Atoms and Molecules',
        questions: [
          { q: 'What is the value of the Avogadro constant?', options: ['6.022 × 10²³', '3.14 × 10²³', '9.8 × 10²³', '1.6 × 10¹⁹'], answer: 0, explain: 'One mole contains 6.022 × 10²³ particles.' },
          { q: 'What is the molar mass of water, H₂O?', options: ['16 g/mol', '18 g/mol', '20 g/mol', '2 g/mol'], answer: 1, explain: '2(1) + 16 = 18 g/mol.' },
          { q: 'How many moles are there in 36 g of water?', options: ['1', '2', '3', '18'], answer: 1, explain: '36 ÷ 18 = 2 moles.' },
          { q: 'What is the molecular mass of CO₂?', options: ['28 u', '32 u', '44 u', '48 u'], answer: 2, explain: '12 + 2(16) = 44 u.' }
        ]
      }
    },
    {
      id: 'ch3',
      title: 'Motion',
      summary: 'Distance, displacement, speed, velocity, acceleration and the equations of motion.',
      lessons: [
        {
          id: 'l1',
          title: 'Distance, displacement, speed and velocity',
          minutes: 7,
          video: null,
          notes: [
            { t: 'p', x: 'An object is in motion when its position changes with time. Describing motion needs a reference point; without one, motion has no meaning.' },
            { t: 'h', x: 'Distance and displacement' },
            { t: 'ul', items: [
              'Distance is the total path covered. It has size but no direction.',
              'Displacement is the straight-line distance from the start to the finish, together with the direction.',
              'If you return to where you started, your displacement is zero even though your distance is not.'
            ] },
            { t: 'h', x: 'Speed and velocity' },
            { t: 'ul', items: [
              'Speed = distance ÷ time. It is a scalar quantity.',
              'Velocity = displacement ÷ time. It is a vector, so it includes direction.',
              'Average speed = total distance ÷ total time.'
            ] },
            { t: 'formula', x: 'Speed = distance / time, measured in m/s\n1 km/h = 5/18 m/s' },
            { t: 'example', title: 'Worked example', steps: [
              'A car covers 120 km in 2 hours.',
              'Average speed = 120 ÷ 2 = 60 km/h.',
              'In m/s: 60 × 5/18 = 16.67 m/s.'
            ] },
            { t: 'tip', x: 'Convert units before you calculate. If time is given in minutes and the answer is expected in m/s, change minutes to seconds first.' }
          ]
        },
        {
          id: 'l2',
          title: 'Acceleration and the equations of motion',
          minutes: 9,
          video: null,
          notes: [
            { t: 'p', x: 'Acceleration is the rate at which velocity changes. Velocity increasing gives positive acceleration; velocity decreasing gives negative acceleration, also called retardation.' },
            { t: 'formula', x: 'a = (v - u) / t\nv = u + at\ns = ut + ½at²\nv² = u² + 2as' },
            { t: 'p', x: 'Here u is the initial velocity, v the final velocity, a the acceleration, t the time and s the displacement. These three equations apply only when the acceleration is constant.' },
            { t: 'example', title: 'Worked example', steps: [
              'A car goes from 0 to 20 m/s in 4 seconds. Find its acceleration and the distance covered.',
              'a = (20 - 0) / 4 = 5 m/s².',
              's = ut + ½at² = 0 + ½(5)(16) = 40 m.'
            ] },
            { t: 'h', x: 'Uniform circular motion' },
            { t: 'p', x: 'An object moving in a circle at constant speed still changes direction. Because direction is part of velocity, the velocity changes and the motion is therefore accelerated.' },
            { t: 'tip', x: 'List what is given and what is asked before choosing an equation. Given u, a and t, and asked for s, use s = ut + ½at². This removes most mistakes.' }
          ]
        }
      ],
      quiz: {
        title: 'Chapter 3 test: Motion',
        questions: [
          { q: 'You walk out and return to your starting point. What is your displacement?', options: ['Equal to the distance', 'Zero', 'Double the distance', 'Negative'], answer: 1, explain: 'The start and end positions are the same, so displacement is zero.' },
          { q: 'What is the SI unit of acceleration?', options: ['m/s', 'm/s²', 'km/h', 'm²'], answer: 1, explain: 'Velocity in m/s is divided by time in s, which gives m/s².' },
          { q: 'A car travels at 20 m/s for 5 seconds. How far does it go?', options: ['4 m', '25 m', '100 m', '200 m'], answer: 2, explain: 'Distance = speed × time = 20 × 5 = 100 m.' },
          { q: 'If velocity is constant, what is the acceleration?', options: ['Zero', 'Positive', 'Negative', 'Always changing'], answer: 0, explain: 'Velocity is not changing, so acceleration is zero.' }
        ]
      }
    }
  ]
});
