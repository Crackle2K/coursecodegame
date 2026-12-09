import { GEOGRAPHY_QUESTIONS } from './geography.js'

export const TOPICS = /** @type {const} */ (['Computer Science', 'NBA', 'Geography'])

/** @type {{ question: string; answer: string; aliases?: string[]; topic: (typeof TOPICS)[number] }[]} */
export const ALL_QUESTIONS = [
  // ── Computer Science (50) ────────────────────────────────────────────────────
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
    question: 'What is the default port number for HTTP traffic?',
    answer: '80',
    topic: 'Computer Science',
  },
  {
    question: 'What is the default port number for SSH?',
    answer: '22',
    topic: 'Computer Science',
  },
  {
    question: 'What does API stand for?',
    answer: 'Application Programming Interface',
    topic: 'Computer Science',
  },
  {
    question: 'What does URL stand for?',
    answer: 'Uniform Resource Locator',
    topic: 'Computer Science',
  },
  {
    question: 'What does JSON stand for?',
    answer: 'JavaScript Object Notation',
    topic: 'Computer Science',
  },
  {
    question: 'What does HTML stand for?',
    answer: 'Hypertext Markup Language',
    aliases: ['hyper text markup language'],
    topic: 'Computer Science',
  },
  {
    question: 'What does CSS stand for?',
    answer: 'Cascading Style Sheets',
    topic: 'Computer Science',
  },
  {
    question: 'In hexadecimal, what decimal value does the letter F represent?',
    answer: '15',
    aliases: ['fifteen'],
    topic: 'Computer Science',
  },
  {
    question: 'What is 255 in binary (8 bits)?',
    answer: '11111111',
    topic: 'Computer Science',
  },
  {
    question: 'What is the average-case time complexity of a hash table lookup?',
    answer: 'O(1)',
    aliases: ['1', 'o1', 'constant'],
    topic: 'Computer Science',
  },
  {
    question: 'What is the worst-case time complexity of Merge Sort?',
    answer: 'O(n log n)',
    aliases: ['n log n', 'nlogn', 'o(nlogn)', 'on log n'],
    topic: 'Computer Science',
  },
  {
    question: 'What is the worst-case time complexity of Bubble Sort?',
    answer: 'O(n^2)',
    aliases: ['n^2', 'n2', 'on2', 'o(n2)', 'quadratic'],
    topic: 'Computer Science',
  },
  {
    question: 'Which graph traversal algorithm uses a queue?',
    answer: 'BFS',
    aliases: ['breadth first search', 'breadth-first search'],
    topic: 'Computer Science',
  },
  {
    question: 'Which graph traversal algorithm uses a stack (or recursion)?',
    answer: 'DFS',
    aliases: ['depth first search', 'depth-first search'],
    topic: 'Computer Science',
  },
  {
    question: 'What HTTP status code means "OK" (success)?',
    answer: '200',
    topic: 'Computer Science',
  },
  {
    question: 'What HTTP status code means "Internal Server Error"?',
    answer: '500',
    topic: 'Computer Science',
  },
  {
    question: 'What HTTP status code means "Unauthorized"?',
    answer: '401',
    topic: 'Computer Science',
  },
  {
    question: 'What HTTP status code means "Forbidden"?',
    answer: '403',
    topic: 'Computer Science',
  },
  {
    question: 'Which HTTP method is typically used to retrieve data without modifying it?',
    answer: 'GET',
    topic: 'Computer Science',
  },
  {
    question: 'Which HTTP method is typically used to submit or create a new resource?',
    answer: 'POST',
    topic: 'Computer Science',
  },
  {
    question: 'What Git command shows the current working tree and staging area status?',
    answer: 'git status',
    aliases: ['status'],
    topic: 'Computer Science',
  },
  {
    question: 'What Git command uploads local commits to a remote repository?',
    answer: 'git push',
    aliases: ['push'],
    topic: 'Computer Science',
  },
  {
    question: 'What Git command fetches and merges changes from a remote branch?',
    answer: 'git pull',
    aliases: ['pull'],
    topic: 'Computer Science',
  },
  {
    question: 'What does TCP stand for?',
    answer: 'Transmission Control Protocol',
    topic: 'Computer Science',
  },
  {
    question: 'What does UDP stand for?',
    answer: 'User Datagram Protocol',
    topic: 'Computer Science',
  },
  {
    question: 'What does IP stand for in networking?',
    answer: 'Internet Protocol',
    topic: 'Computer Science',
  },
  {
    question: 'How many bits are in an IPv4 address?',
    answer: '32',
    aliases: ['thirty two'],
    topic: 'Computer Science',
  },
  {
    question: 'How many bits are in an IPv6 address?',
    answer: '128',
    topic: 'Computer Science',
  },
  {
    question: 'What logic gate outputs true only when both inputs are true?',
    answer: 'AND',
    aliases: ['and gate'],
    topic: 'Computer Science',
  },
  {
    question: 'What logic gate outputs true when its inputs are different?',
    answer: 'XOR',
    aliases: ['xor gate', 'exclusive or'],
    topic: 'Computer Science',
  },
  {
    question: 'What does OOP stand for?',
    answer: 'Object-Oriented Programming',
    aliases: ['object oriented programming'],
    topic: 'Computer Science',
  },
  {
    question: 'What SQL keyword is used to filter rows returned by a query?',
    answer: 'WHERE',
    topic: 'Computer Science',
  },
  {
    question: 'What SQL keyword is used to sort query results?',
    answer: 'ORDER BY',
    aliases: ['orderby'],
    topic: 'Computer Science',
  },
  {
    question: 'What does DOM stand for in web development?',
    answer: 'Document Object Model',
    topic: 'Computer Science',
  },
  {
    question: 'What does CLI stand for?',
    answer: 'Command Line Interface',
    aliases: ['command-line interface'],
    topic: 'Computer Science',
  },
  {
    question: 'What does IDE stand for?',
    answer: 'Integrated Development Environment',
    topic: 'Computer Science',
  },
  {
    question: 'In a binary tree, what is a node with no children called?',
    answer: 'Leaf',
    aliases: ['leaf node', 'a leaf'],
    topic: 'Computer Science',
  },

  // ── NBA (50) ─────────────────────────────────────────────────────────────────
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
  {
    question: 'How many minutes is a standard NBA overtime period?',
    answer: '5',
    aliases: ['5 minutes', 'five'],
    topic: 'NBA',
  },
  {
    question: 'How many games are in a standard NBA regular season per team?',
    answer: '82',
    aliases: ['eighty two'],
    topic: 'NBA',
  },
  {
    question: 'How many teams are currently in the NBA?',
    answer: '30',
    aliases: ['thirty'],
    topic: 'NBA',
  },
  {
    question: 'Which player holds the NBA record for most career assists and steals?',
    answer: 'John Stockton',
    aliases: ['stockton'],
    topic: 'NBA',
  },
  {
    question: 'Which player won 11 NBA championships as a player with the Boston Celtics?',
    answer: 'Bill Russell',
    aliases: ['russell'],
    topic: 'NBA',
  },
  {
    question: 'Which center is famous for his unstoppable skyhook and 6 NBA MVP awards?',
    answer: 'Kareem Abdul-Jabbar',
    aliases: ['kareem', 'abdul jabbar', 'abduljabbar'],
    topic: 'NBA',
  },
  {
    question: 'Who was the first unanimous NBA MVP in 2016?',
    answer: 'Stephen Curry',
    aliases: ['steph curry', 'curry'],
    topic: 'NBA',
  },
  {
    question: 'Which player is nicknamed "The Answer"?',
    answer: 'Allen Iverson',
    aliases: ['iverson', 'ai'],
    topic: 'NBA',
  },
  {
    question: 'Which player is nicknamed "The Truth"?',
    answer: 'Paul Pierce',
    aliases: ['pierce'],
    topic: 'NBA',
  },
  {
    question: 'Which player is nicknamed "The Greek Freak"?',
    answer: 'Giannis Antetokounmpo',
    aliases: ['giannis', 'antetokounmpo'],
    topic: 'NBA',
  },
  {
    question: 'Which player is nicknamed "The Slim Reaper"?',
    answer: 'Kevin Durant',
    aliases: ['durant', 'kd'],
    topic: 'NBA',
  },
  {
    question: 'Which Denver Nuggets center won 3 NBA MVPs between 2021 and 2024?',
    answer: 'Nikola Jokic',
    aliases: ['jokic', 'joker'],
    topic: 'NBA',
  },
  {
    question: 'Who is the youngest player to ever win the NBA MVP award (at age 22)?',
    answer: 'Derrick Rose',
    aliases: ['d rose', 'rose'],
    topic: 'NBA',
  },
  {
    question: 'Which player scored 81 points in a single game against the Toronto Raptors in 2006?',
    answer: 'Kobe Bryant',
    aliases: ['kobe', 'bryant'],
    topic: 'NBA',
  },
  {
    question: 'Which team did Dirk Nowitzki lead to the 2011 NBA Championship?',
    answer: 'Dallas Mavericks',
    aliases: ['mavericks', 'mavs', 'dallas'],
    topic: 'NBA',
  },
  {
    question: 'Which franchise drafted Kawhi Leonard 15th overall before trading him on draft night?',
    answer: 'Indiana Pacers',
    aliases: ['pacers', 'indiana'],
    topic: 'NBA',
  },
  {
    question: 'Which team won the 2024 NBA Championship?',
    answer: 'Boston Celtics',
    aliases: ['celtics', 'boston'],
    topic: 'NBA',
  },
  {
    question: 'Which team won the 2023 NBA Championship?',
    answer: 'Denver Nuggets',
    aliases: ['nuggets', 'denver'],
    topic: 'NBA',
  },
  {
    question: 'Which team won the 2021 NBA Championship?',
    answer: 'Milwaukee Bucks',
    aliases: ['bucks', 'milwaukee'],
    topic: 'NBA',
  },
  {
    question: 'Which team did the 2016 Cleveland Cavaliers defeat after trailing 3-1 in the Finals?',
    answer: 'Golden State Warriors',
    aliases: ['warriors', 'golden state', 'gsw'],
    topic: 'NBA',
  },
  {
    question: 'What jersey number did Michael Jordan wear for most of his NBA career?',
    answer: '23',
    aliases: ['twenty three'],
    topic: 'NBA',
  },
  {
    question: 'What two jersey numbers did Kobe Bryant have retired by the Los Angeles Lakers?',
    answer: '8 and 24',
    aliases: ['8 24', '24 and 8', '8, 24'],
    topic: 'NBA',
  },
  {
    question: 'Who is the NBA all-time leader in career triple-doubles?',
    answer: 'Russell Westbrook',
    aliases: ['westbrook', 'russ'],
    topic: 'NBA',
  },
  {
    question: 'Which Los Angeles Lakers point guard won 5 championships in the 1980s Showtime era?',
    answer: 'Magic Johnson',
    aliases: ['magic', 'johnson'],
    topic: 'NBA',
  },
  {
    question: 'Which Boston Celtics forward won three straight NBA MVPs from 1984 to 1986?',
    answer: 'Larry Bird',
    aliases: ['bird'],
    topic: 'NBA',
  },
  {
    question: 'Which player won 4 NBA Defensive Player of the Year awards with Utah and Minnesota?',
    answer: 'Rudy Gobert',
    aliases: ['gobert'],
    topic: 'NBA',
  },
  {
    question: 'Which Houston Rockets center won back-to-back titles in 1994 and 1995?',
    answer: 'Hakeem Olajuwon',
    aliases: ['hakeem', 'olajuwon', 'the dream'],
    topic: 'NBA',
  },
  {
    question: 'How many seconds does a team have to advance the ball past half-court in the NBA?',
    answer: '8',
    aliases: ['8 seconds', 'eight'],
    topic: 'NBA',
  },
  {
    question: 'How high is a regulation NBA basketball hoop from the floor in feet?',
    answer: '10',
    aliases: ['10 feet', '10 ft', 'ten'],
    topic: 'NBA',
  },
  {
    question: 'Which player is known as "The Claw" (or "The Klaw")?',
    answer: 'Kawhi Leonard',
    aliases: ['kawhi', 'leonard'],
    topic: 'NBA',
  },
  {
    question: 'Which team plays its home games at Madison Square Garden?',
    answer: 'New York Knicks',
    aliases: ['knicks', 'ny knicks', 'new york'],
    topic: 'NBA',
  },
  {
    question: 'Which NBA team was originally based in Seattle before relocating to Oklahoma City?',
    answer: 'Seattle SuperSonics',
    aliases: ['supersonics', 'sonics', 'seattle'],
    topic: 'NBA',
  },
  {
    question: 'Which 2023 #1 overall pick won Rookie of the Year with the San Antonio Spurs?',
    answer: 'Victor Wembanyama',
    aliases: ['wemby', 'wembanyama'],
    topic: 'NBA',
  },
  {
    question: 'Which player hit the iconic "The Shot" over Craig Ehlo in the 1989 playoffs?',
    answer: 'Michael Jordan',
    aliases: ['jordan', 'mj'],
    topic: 'NBA',
  },
  {
    question: 'Which Miami Heat guard was nicknamed "Flash" and won 3 NBA championships?',
    answer: 'Dwyane Wade',
    aliases: ['wade', 'd wade', 'dwade'],
    topic: 'NBA',
  },
  ...GEOGRAPHY_QUESTIONS,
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
