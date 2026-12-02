export const TOPICS = ['Computer Science', 'NBA']

/** @type {{ question: string; answer: string; aliases?: string[]; topic: 'Computer Science' | 'NBA' }[]} */
export const ALL_QUESTIONS = [
  // ── Computer Science (15) ────────────────────────────────────────────────────
  {
    question: 'What does HTTP stand for?',
    answer: 'Hypertext Transfer Protocol',
    aliases: ['hyper text transfer protocol'],
    topic: 'Computer Science',
  },
  {
    question: 'What is the time complexity of binary search on a sorted array?',
    answer: 'O(log n)',
    aliases: ['log n', 'olog n', 'o(logn)', 'logn'],
    topic: 'Computer Science',
  },
  {
    question: 'Which data structure follows the Last-In, First-Out (LIFO) principle?',
    answer: 'Stack',
    aliases: ['a stack'],
    topic: 'Computer Science',
  },
  {
    question: 'Which data structure follows the First-In, First-Out (FIFO) principle?',
    answer: 'Queue',
    aliases: ['a queue'],
    topic: 'Computer Science',
  },
  {
    question: 'How many bits are in a single byte?',
    answer: '8',
    aliases: ['eight'],
    topic: 'Computer Science',
  },
  {
    question: 'What does CPU stand for?',
    answer: 'Central Processing Unit',
    topic: 'Computer Science',
  },
  {
    question: 'What Git command creates a local copy of a remote repository?',
    answer: 'git clone',
    aliases: ['clone'],
    topic: 'Computer Science',
  },
  {
    question: 'What is the default port number for HTTPS traffic?',
    answer: '443',
    topic: 'Computer Science',
  },
  {
    question: 'What does SQL stand for?',
    answer: 'Structured Query Language',
    topic: 'Computer Science',
  },
  {
    question: 'In binary, what decimal number does 1010 represent?',
    answer: '10',
    aliases: ['ten'],
    topic: 'Computer Science',
  },
  {
    question: 'What does RAM stand for?',
    answer: 'Random Access Memory',
    topic: 'Computer Science',
  },
  {
    question: 'Who is widely considered the first computer programmer for her work on the Analytical Engine?',
    answer: 'Ada Lovelace',
    aliases: ['lovelace'],
    topic: 'Computer Science',
  },
  {
    question: 'What HTTP status code means "Not Found"?',
    answer: '404',
    topic: 'Computer Science',
  },
  {
    question: 'What does DNS stand for?',
    answer: 'Domain Name System',
    topic: 'Computer Science',
  },
  {
    question: 'Which programming language was created by Guido van Rossum in 1991?',
    answer: 'Python',
    topic: 'Computer Science',
  },

  // ── NBA (15) ─────────────────────────────────────────────────────────────────
  {
    question: 'Which NBA player holds the all-time career scoring record?',
    answer: 'LeBron James',
    aliases: ['lebron', 'james'],
    topic: 'NBA',
  },
  {
    question: 'Who scored 100 points in a single NBA game in 1962?',
    answer: 'Wilt Chamberlain',
    aliases: ['chamberlain', 'wilt'],
    topic: 'NBA',
  },
  {
    question: 'Which franchise has won the most NBA championships?',
    answer: 'Boston Celtics',
    aliases: ['celtics', 'boston'],
    topic: 'NBA',
  },
  {
    question: 'How many seconds are on the NBA shot clock?',
    answer: '24',
    aliases: ['24 seconds', 'twenty four'],
    topic: 'NBA',
  },
  {
    question: 'Which player won 6 NBA Finals MVPs with the Chicago Bulls?',
    answer: 'Michael Jordan',
    aliases: ['jordan', 'mj'],
    topic: 'NBA',
  },
  {
    question: 'Who is the NBA all-time leader in career three-pointers made?',
    answer: 'Stephen Curry',
    aliases: ['steph curry', 'curry'],
    topic: 'NBA',
  },
  {
    question: 'Which team won the 2019 NBA Championship, their first in franchise history?',
    answer: 'Toronto Raptors',
    aliases: ['raptors', 'toronto'],
    topic: 'NBA',
  },
  {
    question: 'How many fouls does it take for an NBA player to foul out of a game?',
    answer: '6',
    aliases: ['six'],
    topic: 'NBA',
  },
  {
    question: 'Which NBA legend is nicknamed "The Black Mamba"?',
    answer: 'Kobe Bryant',
    aliases: ['kobe', 'bryant'],
    topic: 'NBA',
  },
  {
    question: 'Which team holds the best regular-season record in NBA history at 73-9?',
    answer: 'Golden State Warriors',
    aliases: ['warriors', 'golden state', 'gsw'],
    topic: 'NBA',
  },
  {
    question: 'Who won three straight NBA Finals MVPs from 2000 to 2002 with the Lakers?',
    answer: "Shaquille O'Neal",
    aliases: ['shaq', 'shaquille oneal', 'oneal'],
    topic: 'NBA',
  },
  {
    question: 'Which player is silhouetted in the official NBA logo?',
    answer: 'Jerry West',
    aliases: ['west'],
    topic: 'NBA',
  },
  {
    question: 'Who won back-to-back NBA MVPs in 2019 and 2020 with the Milwaukee Bucks?',
    answer: 'Giannis Antetokounmpo',
    aliases: ['giannis', 'antetokounmpo'],
    topic: 'NBA',
  },
  {
    question: 'Which San Antonio Spurs power forward won 5 NBA championships under Gregg Popovich?',
    answer: 'Tim Duncan',
    aliases: ['duncan'],
    topic: 'NBA',
  },
  {
    question: 'How many minutes are in a standard NBA regulation quarter?',
    answer: '12',
    aliases: ['12 minutes', 'twelve'],
    topic: 'NBA',
  },
]

export function getQuestionsByTopic(topic) {
  return ALL_QUESTIONS.filter(q => q.topic === topic)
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
