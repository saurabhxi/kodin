const PDF_LINKS = {
  // Sem 3 DSA
  dsa_mid: 'https://drive.google.com/file/d/1162UfY8XAa7SUDfpSuNAurfD6GjzowBQ/view?usp=drive_link',
  dsa_end: 'https://drive.google.com/file/d/1162UfY8XAa7SUDfpSuNAurfD6GjzowBQ/view?usp=drive_link',

  // Sem 3 OOPs
  oops_mid: '',
  oops_end: '',

  // Syllabus
  cse_syl: 'https://drive.google.com/file/d/SYLLABUS_LINK/view?usp=sharing',
  ee_syl: '',

  // Sem 2 PYQs
  sem2_math2_pyq: '',
  sem2_physics_pyq: '',
  sem2_pps_pyq: '',
  em2_chemistry_pyq: '',
  sem2_civil_pyq: '',
  sem2_mechanical_pyq: ''

};
    const RESOURCES = [

  // ============================SEM1==============================================================

        {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 1',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 1',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        pdfUrl: '',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 1',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        pdfUrl: '',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 1',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        pdfUrl: '',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 1',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        pdfUrl: '',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 1',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },
// =================================SEM2=======================================================
      {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 2',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 2',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 2',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 2',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 2',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 2',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },

  // ======================== SEM 2 PYQs ========================
  {
    id: 'sem2-math2-pyq',
    title: 'Engg. Mathematics-II PYQ Pack',
    code: 'BAS-203',
    branch: 'CSE', // ya 'ALL' agar sab branches ke liye common hai
    semester: 'Sem 2',
    type: 'PYQs',
    rating: '4.8',
    students: '1.5K',
    shortDesc: 'Previous year Sem 2 Mathematics-II question papers (Mid-Sem & End-Sem).',
    pdfUrl: PDF_LINKS.sem2_math2_pyq,
    units: [
        {
          name: 'Mid-Term PYQ',
          url: PDF_LINKS.dsa_mid
        },{
          name: 'End-Sem PYQ',
          url: PDF_LINKS.dsa_end
        },
      ]
    
  },
  {
    id: 'sem2-pps-pyq',
    title: 'C PYQ Pack',
    code: 'BCS-201',
    branch: 'CSE',
    semester: 'Sem 2',
    type: 'PYQs',
    rating: '4.9',
    students: '1.8K',
    shortDesc: 'C Programming Sem 2 previous year papers with important coding questions.',
    pdfUrl: PDF_LINKS.sem2_pps_pyq
  },

    {
    id: 'sem2-chemistry-pyq',
    title: 'Engg. Chemistry PYQ Pack',
    code: 'BAS-203',
    branch: 'CSE', // ya 'ALL' agar sab branches ke liye common hai
    semester: 'Sem 2',
    type: 'PYQs',
    rating: '4.8',
    students: '1.5K',
    shortDesc: 'Previous year Sem 2 Engg. Chemistry question papers (Mid-Sem & End-Sem).',
    pdfUrl: PDF_LINKS.sem2_chemistry_pyq
  },
  {
    id: 'sem2-civil-pyq',
    title: 'Civil Engineering PYQ Pack',
    code: 'BAS-203',
    branch: 'CSE',
    semester: 'Sem 2',
    type: 'PYQs',
    rating: '4.9',
    students: '1.8K',
    shortDesc: 'Civil Engineering Sem 2 previous year papers with important questions.',
    pdfUrl: PDF_LINKS.sem2_civil_pyq
  },
   {
    id: 'sem2-mechanical-pyq',
    title: 'Mechanical Engineering PYQ Pack',
    code: 'BAS-203',
    branch: 'CSE',
    semester: 'Sem 2',
    type: 'PYQs',
    rating: '4.9',
    students: '1.8K',
    shortDesc: 'Mechanical Engineering Sem 2 previous year papers with important questions.',
    pdfUrl: PDF_LINKS.sem2_mechanical_pyq
  },



  // =================================SEM3=======================================================
      {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 3',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 3',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 3',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 3',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 3',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 3',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },

     {
      id: 'dsa-pyq',
      title: 'DSA PYQ Pack',
      code: 'NCS-301',
      branch: 'CSE',
      semester: 'Sem 3',
      type: 'PYQs',
      rating: '4.9',
      students: '2.1K',
      thumb: 'pyqPaperStyle3',
      iconBg: '#DBEAFE',
      iconColor: '#1D4ED8',
      shortDesc: 'Mid-Term & End-Semester question papers (Arrays, Linked Lists, Stacks & Queues).',
      fullDesc: 'Previous years DSA question papers for B.Tech CSE Sem 3 with important questions.',
      pdfUrl: PDF_LINKS.dsa_mid,
      units: [
        {
          name: 'Mid-Term PYQ',
          url: PDF_LINKS.dsa_mid
        },{
          name: 'End-Sem PYQ',
          url: PDF_LINKS.dsa_end
        },
      ]
      },
   {
      id: 'TOC-pyq',
      title: 'TOC PYQ Pack',
      code: 'NCS-304',
      branch: 'CSE',
      semester: 'Sem 3',
      type: 'PYQs',
      rating: '4.9',
      students: '1.8K',
      thumb: 'pyqPaperStyle3',
      iconBg: '#EDE9FE',
      iconColor: '#6D28D9',
      shortDesc: 'Complete Mid-Semester & End-Semester university papers.',
      fullDesc: 'Full 5-unit university End-Semester TOC exam papers for B.Tech CSE Sem 3.',
      pdfUrl: '',
      units: [
    
      ]
     },
     {
        id: 'Oops-pyq',
        title: 'OOPs PYQ Pack',
        code: 'NCS-302',
        branch: 'CSE',
        semester: 'Sem 3',
        type: 'PYQs',
        rating: '4.9',
        students: '1.8K',
        thumb: 'pyqPaperStyle3',
        iconBg: '#EDE9FE',
        iconColor: '#6D28D9',
        shortDesc: 'Complete Mid-Semester & End-Semester university papers.',
        fullDesc: 'Full 5-unit university End-Semester OOPs exam papers for B.Tech CSE Sem 3.',
        pdfUrl: '',
        units: [
      
        ]
      },
      {
        id: 'DCLD-pyq',
        title: 'DCLD PYQ Pack',
        code: 'NEC-301',
        branch: 'CSE',
        semester: 'Sem 3',
        type: 'PYQs',
        rating: '4.9',
        students: '1.8K',
        thumb: 'pyqPaperStyle3',
        iconBg: '#EDE9FE',
        iconColor: '#6D28D9',
        shortDesc: 'Complete Mid-Semester & End-Semester university papers.',
        fullDesc: 'Full 5-unit university End-Semester DCLD exam papers for B.Tech CSE Sem 3.',
        pdfUrl: '',
        units: [
      
        ]
      },
      {
        id: 'ETT-pyq',
        title: 'ETT PYQ Pack',
        code: 'NCS-305',
        branch: 'CSE',
        semester: 'Sem 3',
        type: 'PYQs',
        rating: '4.9',
        students: '1.8K',
        thumb: 'pyqPaperStyle3',
        iconBg: '#EDE9FE',
        iconColor: '#6D28D9',
        shortDesc: 'Complete Mid-Semester & End-Semester university papers.',
        fullDesc: 'Full 5-unit university End-Semester ETT exam papers for B.Tech CSE Sem 3.',
        pdfUrl: '',
        units: [
      
        ]
      },
      {
        id: 'NST-pyq',
        title: 'NST PYQ Pack',
        code: 'NCS-303',
        branch: 'CSE',
        semester: 'Sem 3',
        type: 'PYQs',
        rating: '4.9',
        students: '1.8K',
        thumb: 'pyqPaperStyle3',
        iconBg: '#EDE9FE',
        iconColor: '#6D28D9',
        shortDesc: 'Complete Mid-Semester & End-Semester university papers.',
        fullDesc: 'Full 5-unit university End-Semester NST exam papers for B.Tech CSE Sem 3.',
        pdfUrl: '',
        units: [
      
        ]
      },
      
      {
        id: 'tool-attendance-card',
        isTool: true,
        toolTarget: 'attendance',
        title: '75% Attendance Calculator',
        code: 'TOOL-01',
        branch: 'All',
        semester: 'All',
        type: 'Tools',
        rating: '4.9',
        students: '1.4K',
        thumb: 'attendance',
        iconBg: '#E0F2FE',
        iconColor: '#0369A1',
        shortDesc: 'Calculate how many lectures you can safely bunk or must attend to stay above 75%.',
      },

  // =================================SEM4=======================================================
        {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 4',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 4',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 4',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 4',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 4',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 4',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },

  // =================================SEM5=======================================================
        {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 5',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 5',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 5',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 5',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 5',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 5',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },

  // =================================SEM6=======================================================
        {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 6',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 6',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 6',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 6',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 6',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 6',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },

  // =================================SEM7=======================================================
      {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 7',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 7',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 7',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 7',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 7',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 7',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },
  // =================================SEM8=======================================================
      {
        id: 'btech-cse-syllabus-2026',
        title: 'CSE Syllabus',
        code: 'SYL-26',
        branch: 'CSE',
        semester: 'Sem 8',
        type: 'Syllabus',
        rating: '4.9',
        students: '2.4K',
        thumb: 'cseSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE Syllabus — Royal Blue to Cyan
        cardBg: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #06B6D4 100%)',
        cardBadge: 'CSE • 2026 SYLLABUS',
        cardHeading: 'Computer Science',
        cardSub: 'DSA, OS, DBMS & Core Credits',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-cseai-syllabus-2026',
        title: 'CSE-AI Syllabus',
        code: 'SYL-26',
        branch: 'CSE-AI',
        semester: 'Sem 8',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'cseAiSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // CSE-AI Syllabus — Deep Violet to Pink
        cardBg: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #EC4899 100%)',
        cardBadge: 'CSE-AI • 2026 SYLLABUS',
        cardHeading: 'AI & Machine Learning',
        cardSub: 'Neural Nets, Python & AI Labs',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electronics-syllabus-2026',
        title: 'ELECTRONICS Syllabus',
        code: 'SYL-26',
        branch: 'ECE',
        semester: 'Sem 8',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eceSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRONICS Syllabus — Emerald to Teal
        cardBg: 'linear-gradient(135deg, #065F46 0%, #059669 55%, #14B8A6 100%)',
        cardBadge: 'ECE • 2026 SYLLABUS',
        cardHeading: 'Electronics Engg.',
        cardSub: 'Signals, VLSI & Embedded Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-electrical-syllabus-2026',
        title: 'ELECTRICAL Syllabus',
        code: 'SYL-26',
        branch: 'EE',
        semester: 'Sem 8',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'eeSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        // ELECTRICAL Syllabus — Amber to Sunset Orange
        cardBg: 'linear-gradient(135deg, #B45309 0%, #EA580C 55%, #F59E0B 100%)',
        cardBadge: 'EE • 2026 SYLLABUS',
        cardHeading: 'Electrical Engg.',
        cardSub: 'Circuits, Machines & Power Systems',
        cardFooter: 'CLEAN MOBILE PDF',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },

              {
        id: 'btech-mechanical-syllabus-2026',
        title: 'MECHANICAL Syllabus',
        code: 'SYL-26',
        branch: 'ME',
        semester: 'Sem 8',
        type: 'Syllabus',
        rating: '4.2',
        students: '2.7K',
        thumb: 'meSyllabus',
        iconBg: '#F1F5F9',
        iconColor: '#334155',
        shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
        fullDesc: 'Stop scrolling through blurry 90-page university PDFs. Cleanly formatted credit table, unit-wise weightage, and internal/external marking scheme.',
        units: [
          'Core Theory Subjects & Credit Weightage (18 Credits)',
          'Practical Labs & Mini-Project Rubric (4 Credits)',
          'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
          'Official Standard Reference Textbooks List'
        ]
      },
      {
    id: 'btech-civil-syllabus-2026',
    title: 'CIVIL Syllabus',
    code: 'SYL-26',
    branch: 'CE',
    semester: 'Sem 8',
    type: 'Syllabus',
    rating: '4.2',
    students: '1.5K',
    thumb: 'ceSyllabus',
    iconBg: '#CCFBF1',
    iconColor: '#0F766E',
    shortDesc: 'Clean mobile-friendly semester syllabus with credit distribution & recommended books.',
    fullDesc: 'Complete B.Tech Civil Engineering semester syllabus with subject credits, lab rubrics, and reference books.',
    pdfUrl: '',
    units: [
        'Core Theory Subjects & Credit Weightage (18 Credits)',
        'Practical Labs & Mini-Project Rubric (4 Credits)',
        'Mid-Semester (30 Marks) vs End-Semester (70 Marks) Split',
        'Official Standard Reference Textbooks List'
       ]
  },
      {
        id: 'java-oop-notes',
        title: 'Java OOP Blueprint Notes',
        code: 'CS-304',
        branch: 'CSE',
        semester: 'Sem 3',
        type: 'Notes',
        rating: '4.8',
        students: '1.6K',
        thumb: 'javaOop',
        iconBg: '#E0E7FF',
        iconColor: '#4338CA',
        shortDesc: 'Crystal-clear notes on Inheritance, super, Polymorphism, Interfaces & Exception Handling.',
        fullDesc: 'Structured revision booklet tailored for college exams and coding interviews. Includes dry-run code snippets, memory diagrams, and common viva trick questions.',
        units: [
          'Unit 1: JVM Architecture, Classes & Constructors',
          'Unit 2: Inheritance, super & Method Overriding',
          'Unit 3: Abstract Classes, Interfaces & Packages',
          'Unit 4: Exception Handling & Multithreading',
          'Unit 5: Collections Framework & File I/O'
        ]
      },
      {
        id: 'c-pointers-notes',
        title: 'C Linked Lists & Pointers',
        code: 'CS-204',
        branch: 'CSE',
        semester: 'Sem 2',
        type: 'Notes',
        rating: '4.7',
        students: '1.3K',
        thumb: 'cPointers',
        iconBg: '#CCFBF1',
        iconColor: '#0F766E',
        shortDesc: 'Visual pointer memory maps, malloc/calloc examples, and full linked list programs.',
        fullDesc: 'Master pointers and dynamic memory allocation without confusion. Every singly, doubly, and circular linked list operation is illustrated with pointer diagrams.',
        units: [
          'Unit 1: Pointer Arithmetic & Double Pointers',
          'Unit 2: Dynamic Memory (malloc, calloc, realloc, free)',
          'Unit 3: Structures, Unions & Self-Referential Structs',
          'Unit 4: Singly & Doubly Linked List Operations',
          'Unit 5: File Handling & Preprocessor Directives'
        ]
      },
      {
        id: 'tool-sgpa-card',
        isTool: true,
        toolTarget: 'sgpa',
        title: 'SGPA / CGPA Predictor',
        code: 'TOOL-02',
        branch: 'All',
        semester: 'All',
        type: 'Tools',
        rating: '4.9',
        students: '1.8K',
        thumb: 'sgpaCalc',
        iconBg: '#EDE9FE',
        iconColor: '#6D28D9',
        shortDesc: 'Instant credit-weighted semester SGPA & cumulative CGPA calculator with grade targets.',
      },
      {
        id: 'os-deadlocks-notes',
        title: 'OS Deadlocks & Scheduling',
        code: 'CS-401',
        branch: 'CSE',
        semester: 'Sem 4',
        type: 'Notes',
        rating: '4.8',
        students: '1.1K',
        thumb: 'osNotes',
        iconBg: '#D1FAE5',
        iconColor: '#047857',
        shortDesc: 'Gantt charts for SJF/Round Robin, Banker’s Algorithm, Semaphores & Page Replacement.',
        fullDesc: 'High-scoring numerical practice notes for Operating Systems. Includes step-by-step solved numericals on CPU scheduling, deadlock avoidance, and LRU/Optimal paging.',
        units: [
          'Unit 1: Process States & CPU Scheduling Numericals',
          'Unit 2: Process Synchronization & Semaphores',
          'Unit 3: Deadlock Characterization & Banker’s Algorithm',
          'Unit 4: Paging, Segmentation & Virtual Memory',
          'Unit 5: Disk Scheduling (SCAN, C-SCAN, LOOK)'
        ]
      },
      {
        id: 'dbms-sql-pyq',
        title: 'DBMS SQL & Normalization',
        code: 'CS-402',
        branch: 'IT',
        semester: 'Sem 4',
        type: 'PYQs',
        rating: '4.9',
        students: '1.5K',
        thumb: 'dbmsSql',
        iconBg: '#FFEDD5',
        iconColor: '#C2410C',
        shortDesc: 'ER diagrams, 1NF to BCNF decomposition problems, ACID transactions & SQL joins.',
        fullDesc: 'Top 50 repeated university exam questions on functional dependencies, canonical cover, lossless join decomposition, serializability graphs, and nested SQL queries.',
        units: [
          'Unit 1: ER Modeling & Relational Algebra',
          'Unit 2: SQL Queries, Joins, Views & Triggers',
          'Unit 3: Functional Dependencies & Normalization (1NF–BCNF)',
          'Unit 4: Transaction Management & Conflict Serializability',
          'Unit 5: B+ Trees Indexing & Concurrency Control'
        ]
      },
      {
        id: 'tool-countdown-card',
        isTool: true,
        toolTarget: 'countdown',
        title: 'Exam Countdown Timer',
        code: 'TOOL-03',
        branch: 'All',
        semester: 'All',
        type: 'Tools',
        rating: '4.7',
        students: '940',
        thumb: 'countdown',
        iconBg: '#FFE4E6',
        iconColor: '#BE123C',
        shortDesc: 'Live days, hours & seconds tracker for your upcoming midterm and end-sem exams.',
      },
      {
        id: 'digital-logic-lab',
        title: 'Digital Logic Lab Viva',
        code: 'EC-302',
        branch: 'ECE',
        semester: 'Sem 3',
        type: 'Lab Manuals',
        rating: '4.6',
        students: '890',
        thumb: 'digitalLab',
        iconBg: '#E2E8F0',
        iconColor: '#334155',
        shortDesc: 'IC pinouts, K-Map truth tables, Multiplexer circuits & 25 examiner viva answers.',
        fullDesc: 'Complete practical file guide for Digital Electronics Lab. Contains neat circuit schematics, truth tables, Boolean reductions, and commonly asked viva questions.',
        units: [
          'Exp 1: Verification of Logic Gates (7400, 7402, 7408)',
          'Exp 2: Half Adder, Full Adder & Subtractor Circuits',
          'Exp 3: 4:1 Multiplexer & 3:8 Decoder Implementation',
          'Exp 4: JK, D & T Flip-Flop State Tables',
          'Exp 5: 4-Bit Ripple Counter & Shift Registers'
        ]
      },
      {
        id: 'discrete-math-notes',
        title: 'Discrete Math Formula Sheet',
        code: 'MA-301',
        branch: 'IT',
        semester: 'Sem 3',
        type: 'Notes',
        rating: '4.8',
        students: '1.2K',
        thumb: 'discreteMath',
        iconBg: '#F3E8FF',
        iconColor: '#7E22CE',
        shortDesc: 'Propositional logic equivalences, Posets, Hasse diagrams, Groups & Graph Theory.',
        fullDesc: 'Compact 14-page rapid revision sheet with every identity, theorem, recurrence relation method, and solved proof pattern needed for a 9+ grade.',
        units: [
          'Unit 1: Propositional & Predicate Logic Equivalences',
          'Unit 2: Relations, Equivalence Classes & Hasse Diagrams',
          'Unit 3: Algebraic Structures, Groups & Rings',
          'Unit 4: Recurrence Relations & Generating Functions',
          'Unit 5: Euler/Hamiltonian Graphs & Chromatic Number'
        ]
      },
      {
        id: 'cn-notes-sem5',
        title: 'Computer Networks Notes',
        code: 'CS-501',
        branch: 'CSE',
        semester: 'Sem 5',
        type: 'Notes',
        rating: '4.8',
        students: '1.0K',
        thumb: 'cnNotes',
        iconBg: '#E0F2FE',
        iconColor: '#0284C7',
        shortDesc: 'OSI vs TCP/IP layers, IPv4 Subnetting shortcuts, Sliding Window & Routing protocols.',
        fullDesc: 'Exam-oriented Computer Networks handbook featuring CIDR subnetting tricks, CRC error detection worked examples, TCP congestion control graphs, and DNS/HTTP summaries.',
        units: [
          'Unit 1: Physical Layer, Encoding & Switching',
          'Unit 2: Framing, CRC, Stop-and-Wait & Go-Back-N',
          'Unit 3: IPv4 Addressing, Subnetting & OSPF/BGP',
          'Unit 4: TCP 3-Way Handshake & Congestion Control',
          'Unit 5: DNS, HTTP, SMTP & Network Security'
        ]
      },

      {
        id: 'web-tech-lab',
        title: 'Web Tech Lab Manual',
        code: 'IT-404',
        branch: 'IT',
        semester: 'Sem 4',
        type: 'Lab Manuals',
        rating: '4.7',
        students: '860',
        thumb: 'webDev',
        iconBg: '#DBEAFE',
        iconColor: '#2563EB',
        shortDesc: '12 ready-to-run HTML5, CSS Flexbox/Grid, DOM JS & REST API practical programs.',
        fullDesc: 'Well-commented lab experiments with sample outputs, responsive layout tasks, form validation scripts, and Viva Q&A for IT & CSE students.',
        units: [
          'Exp 1–3: Semantic HTML5, Forms & Responsive CSS Grid',
          'Exp 4–6: JavaScript DOM Manipulation & Event Handling',
          'Exp 7–9: LocalStorage Apps & Fetch API Integration',
          'Exp 10–12: Mini Full-Stack Project Architecture'
        ]
      },
      {
        id: 'ml-notes-sem6',
        title: 'Machine Learning Notes',
        code: 'CS-602',
        branch: 'CSE',
        semester: 'Sem 6',
        type: 'Notes',
        rating: '4.9',
        students: '980',
        thumb: 'mlNotes',
        iconBg: '#FAE8FF',
        iconColor: '#9333EA',
        shortDesc: 'Linear/Logistic Regression, Decision Trees, SVM, K-Means & Backpropagation math.',
        fullDesc: 'Intuitive derivations and Python scikit-learn snippets covering supervised, unsupervised, and neural network fundamentals for Sem 6–7 exams.',
        units: [
          'Unit 1: Gradient Descent, Bias-Variance & Regression',
          'Unit 2: Decision Trees (ID3, Entropy, Gini) & Random Forest',
          'Unit 3: Support Vector Machines & Kernel Trick',
          'Unit 4: K-Means, PCA & Dimensionality Reduction',
          'Unit 5: Perceptrons & Neural Network Backpropagation'
        ]
      },
      {
        id: 'eng-math-1-pyq',
        title: 'Engineering Maths I PYQs',
        code: 'MA-101',
        branch: 'All',
        semester: 'Sem 1',
        type: 'PYQs',
        rating: '4.8',
        students: '3.1K',
        thumb: 'engMath',
        iconBg: '#CCFBF1',
        iconColor: '#0D9488',
        shortDesc: 'Matrices, Eigenvalues, Leibnitz Theorem, Partial Derivatives & Multiple Integrals.',
        fullDesc: 'The ultimate 1st-year survival pack! Contains 6 years of solved university exam papers with highlighted high-probability 10-mark derivations.',
        units: [
          'Unit 1: Matrices, Rank, Cayley-Hamilton & Eigenvalues',
          'Unit 2: Successive Differentiation & Taylor Series',
          'Unit 3: Partial Differentiation & Jacobians',
          'Unit 4: Double & Triple Integrals (Change of Order)',
          'Unit 5: Vector Calculus — Green’s, Stokes’ & Gauss Theorems'
        ]
      }
    ];