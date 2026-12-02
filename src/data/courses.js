/** @type {{ name: string; code: string; difficulty: 'Easy' | 'Medium' | 'Hard' }[]} */
export const ALL_COURSES = [
  // ── Easy (15) ────────────────────────────────────────────────────────────────
  { name: 'Grade 12 University English',           code: 'ENG4U',  difficulty: 'Easy' },
  { name: 'Grade 11 University English',           code: 'ENG3U',  difficulty: 'Easy' },
  { name: 'Grade 10 Academic English',             code: 'ENG2D',  difficulty: 'Easy' },
  { name: 'Grade 9 Academic English',              code: 'ENG1D',  difficulty: 'Easy' },
  { name: 'Grade 12 Advanced Functions',           code: 'MHF4U',  difficulty: 'Easy' },
  { name: 'Grade 12 Calculus & Vectors',           code: 'MCV4U',  difficulty: 'Easy' },
  { name: 'Grade 11 University Functions',         code: 'MCR3U',  difficulty: 'Easy' },
  { name: 'Grade 10 Academic Mathematics',         code: 'MPM2D',  difficulty: 'Easy' },
  { name: 'Grade 12 University Biology',           code: 'SBI4U',  difficulty: 'Easy' },
  { name: 'Grade 12 University Chemistry',         code: 'SCH4U',  difficulty: 'Easy' },
  { name: 'Grade 12 University Physics',           code: 'SPH4U',  difficulty: 'Easy' },
  { name: 'Grade 10 Academic Science',             code: 'SNC2D',  difficulty: 'Easy' },
  { name: 'Grade 9 Academic Science',              code: 'SNC1D',  difficulty: 'Easy' },
  { name: 'Grade 10 Academic History: Canada',     code: 'CHC2D',  difficulty: 'Easy' },
  { name: 'Grade 12 University Canadian History',  code: 'CHI4U',  difficulty: 'Easy' },

  // ── Medium (15) ──────────────────────────────────────────────────────────────
  { name: 'Grade 10 Open Digital Technology & Innovations',       code: 'ICD2O',  difficulty: 'Medium' },
  { name: 'Grade 11 University Computer Science',               code: 'ICS3U',  difficulty: 'Medium' },
  { name: 'Grade 12 University Computer Science',               code: 'ICS4U',  difficulty: 'Medium' },
  { name: 'Grade 11 Mixed Repertoire',                          code: 'AMR3M',  difficulty: 'Medium' },
  { name: 'Grade 11 Mixed Computer Engineering Technology',       code: 'TEJ3M',  difficulty: 'Medium' },
  { name: 'Grade 11 University Biology',                        code: 'SBI3U',  difficulty: 'Medium' },
  { name: 'Grade 11 University Chemistry',                      code: 'SCH3U',  difficulty: 'Medium' },
  { name: 'Grade 11 University Physics',                        code: 'SPH3U',  difficulty: 'Medium' },
  { name: 'Grade 12 University Data Management',                code: 'MDM4U',  difficulty: 'Medium' },
  { name: 'Grade 9 Academic Canadian Geography',                code: 'CGC1D',  difficulty: 'Medium' },
  { name: 'Grade 9 Academic Core French',                       code: 'FSF1D',  difficulty: 'Medium' },
  { name: 'Grade 10 Open Civics and Citizenship',               code: 'CHV2O',  difficulty: 'Medium' },
  { name: 'Grade 10 Open Career Studies',                       code: 'GLC2O',  difficulty: 'Medium' },
  { name: 'Grade 10 Open Introduction to Business',             code: 'BBI2O',  difficulty: 'Medium' },
  { name: 'Grade 9 Open Healthy Active Living Education',       code: 'PPL1O',  difficulty: 'Medium' },

  // ── Hard (15) ────────────────────────────────────────────────────────────────
  { name: 'Grade 12 University Kinesiology',                    code: 'PSK4U',  difficulty: 'Hard' },
  { name: 'Grade 11 Mixed Photography',                         code: 'AWQ3M',  difficulty: 'Hard' },
  { name: 'Grade 12 Mixed Visual Arts',                         code: 'AVI4M',  difficulty: 'Hard' },
  { name: 'Grade 12 Mixed Music',                               code: 'AMU4M',  difficulty: 'Hard' },
  { name: 'Grade 11 Mixed Drama',                               code: 'ADA3M',  difficulty: 'Hard' },
  { name: 'Grade 12 University Law',                            code: 'CLN4U',  difficulty: 'Hard' },
  { name: 'Grade 12 University Economics',                      code: 'CIA4U',  difficulty: 'Hard' },
  { name: 'Grade 11 Mixed Human Development & Families',        code: 'HHG3M',  difficulty: 'Hard' },
  { name: 'Grade 12 University Philosophy: Questions & Theories', code: 'HZT4U', difficulty: 'Hard' },
  { name: 'Grade 12 University Earth & Space Science',          code: 'SES4U',  difficulty: 'Hard' },
  { name: 'Grade 11 University Anthropology, Psychology & Sociology', code: 'HSP3U', difficulty: 'Hard' },
  { name: 'Grade 12 Mixed Technological Design',                code: 'TDJ4M',  difficulty: 'Hard' },
  { name: 'Grade 12 University World History',                  code: 'CHW4U',  difficulty: 'Hard' },
  { name: 'Grade 11 Mixed Financial Accounting Fundamentals',   code: 'BAF3M',  difficulty: 'Hard' },
  { name: 'Grade 10 Open Communications Technology',            code: 'TGJ2O',  difficulty: 'Hard' },
]

export function getCoursesByDifficulty(difficulty) {
  return ALL_COURSES.filter(c => c.difficulty === difficulty)
}

/** Fisher-Yates shuffle, returns a new array */
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
