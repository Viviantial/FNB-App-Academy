const randomMessages = [
  "You're doing better than you think.",
  "Taking a break is part of learning.",
  "Your effort is enough today.",
  "Even pros feel stuck sometimes.",
  "You don’t need to be perfect to be amazing.",
  "Tech isn’t easy — but neither are you. You’re tougher.",
  "You're learning at your own pace, and that's valid.",
  "Mistakes mean you're trying, and trying is winning.",
  "Small progress is exactly that; progress.",
  "You're not behind; you're on your own path.",
  "Every expert was once a beginner.",
  "There is only one way to learn. It is through action."

];

const techTerms = [
  {
    term: "API",
    explanation: "An API (Application Programming Interface) is a set of rules and tools that allow different software applications to communicate with each other. It lets developers access data or functions from another system without needing to understand its internal workings."
  },
  {
    term: "HTML",
    explanation: "HTML (Hypertext Markup Language) is like the skeleton of a webpage. It is the standard language used to create and structure content on the web, such as headings, paragraphs, links, images, and lists; it gives structure to everything you see online."
  },
  {
    term: "CSS",
    explanation: "CSS (Cascading Style Sheets) is like the outfit your website wears. It decides the colors, layout, and how it looks; it controls how elements are displayed, including layout, colors, fonts, spacing, and animations."
  },
  {
    term: "JavaScript",
    explanation: "JavaScript adds life to your site, like making buttons do things when clicked; a programming language that allows you to implement dynamic features on a website, such as interactivity, animations, form validation, and real-time updates.."
  },
  {
    term: "Frontend vs Backend",
    explanation: "Frontend is the part you see in the browser: layout, buttons, and styling (like a shop window). Backend is the behind-the-scenes magic that makes it work, like the server, database, and application logic that handle data processing and delivery to the frontend."
  },
  {
    term: "Database",
    explanation: "A database is like a closet with labeled boxes; an organized collection of data that can be easily accessed, managed, and updated. Examples include SQL databases (MySQL, PostgreSQL) and NoSQL databases (MongoDB)."
},
{
    term: "Framework",
    explanation:"A framework is like a pre-built house frame that helps you build faster without starting from scratch; a collection of tools, libraries, and conventions that provide a structured foundation for building software or web applications. Examples: React (frontend), Django (backend)."
},
{
  term: "Terminal or Command Line",
  explanation: "This is like talking directly to your computer with text instead of clicks; allows users to run commands and scripts directly, offering more control over the system than graphical interfaces."
},
{
  term:"Loop",
  explanation:"This is like a robot doing the same thing again and again until you say stop; in programming, a loop is a control structure that repeats a block of code while a specified condition is true. Common types include for-loops and while-loops."
},
];


document.addEventListener("DOMContentLoaded", () => {
  const encouragement = document.getElementById('encouragement');
  const termTitle = document.getElementById('term-title');
  const termExplanation = document.getElementById('term-explanation');
  const newTermButton = document.getElementById('new-term');

   function loadContent() {
    const message = randomMessages[Math.floor(Math.random() * randomMessages.length)];
    encouragement.textContent = message;
 
    const randomTerm = techTerms[Math.floor(Math.random() * techTerms.length)];
    termTitle.textContent = randomTerm.term;
    termExplanation.textContent = randomTerm.explanation;
  }

  newTermButton.addEventListener("click", loadContent);

  loadContent();
});

