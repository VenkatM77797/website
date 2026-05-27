import {
  facebook, linkedin, instagram, twitter, github, facebook1, linkedin1, instagram1, twitter1, github1, tvshowbox, guesstheword, tictactoe, mathmagician, metricwebapp, spacetravelers, recipeapp, trackbudget, carrental, guesstheword1, guesstheword2, guesstheword3, spacetravelers1, spacetravelers2, spacetravelers3, tictactoe1, tictactoe2, tictactoe3, tvshow1, tvshow2, tvshow3, metricswebapp1, metricswebapp2, recipeapp3, recipeapp4, recipeapp6, trackbuget1, trackbuget2, trackbuget5, carrental1, carrental2, carrental3, responsive, react, fullstack,
} from '../assets';

const social = [
  {
    id: 1,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/venkat-mandarapu/',
    icon: linkedin,
    icon1: linkedin1,
  },
  {
    id: 5,
    name: 'Github',
    url: 'https://github.com/VenkatM77797',
    icon: github,
    icon1: github1,
  },
];

const technologies = [
  {
    stack: ['frontend', 'all'],
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg',
  },
  {
    stack: ['database', 'all'],
    name: 'SQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg',
  },
  {
    stack: ['backend', 'all'],
    name: 'Node.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    stack: ['frontend', 'backend', 'all'],
    name: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  },
  {
    stack: ['backend', 'all'],
    name: 'NestJS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg',
  },
  {
    stack: ['backend', 'all'],
    name: 'Express.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  },
  {
    stack: ['database', 'backend', 'all'],
    name: 'Prisma',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Pandas',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
  },
  {
    stack: ['tools', 'frontend', 'all'],
    name: 'Streamlit',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'Power BI',
    icon: 'https://img.icons8.com/?size=100&id=qYfwpsRXEcpc&format=png&color=000000',
  },
  {
    stack: ['tools', 'all'],
    name: 'Excel',
    icon: 'https://img.icons8.com/?size=100&id=117561&format=png&color=000000',
  },
  {
    stack: ['tools', 'frontend', 'all'],
    name: 'Figma',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  },
  {
    stack: ['tools', 'all'],
    name: 'npm',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg',
  },
  {
    stack: ['tools', 'frontend', 'all'],
    name: 'Vite',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
  },
];

const projects = [
  {
    id: 1,
    name: 'To-Do App',
    desc: 'A full-stack To-Do Application built using modern web technologies. This project allows users to create, manage, and track their daily tasks efficiently.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Typesccript', 'Prisma', 'PostgreSQL'],
    img: carrental,
    carousel: [carrental1, carrental2, carrental3],
    source_link: 'https://github.com/VenkatM77797/taskflow',
    live_link: 'https://to-do-app-rho-snowy.vercel.app/',
  },
  {
    id: 2,
    name: 'LLM Data Analyst Assistant',
    desc: 'An AI-powered Data Analyst Assistant that converts natural language questions into SQL queries and generates real-time insights from CSV/Excel datasets.',
    tech: ['Pandas', 'Ollama gemma3', 'SQLite'],
    img: recipeapp,
    carousel: [recipeapp3, recipeapp4, recipeapp6],
    source_link: 'https://github.com/VenkatM77797/LLM-Dat-Analyst-Assistant',
    live_link: 'https://recipe-app121-b8888e20687b.herokuapp.com/',
  },
  {
    id: 3,
    name: 'QuickServe',
    desc: 'A full-stack restaurant management system designed to handle real-world restaurant workflows including dine-in, takeout, billing, authentication, and analytics. Built for speed, scalability, and clean user experience.',
    tech: ['TypeScript', 'CSS', 'Node.js', 'Fetch API', 'PostgreSQL'],
    img: tvshowbox,
    carousel: [tvshow1, tvshow2, tvshow3],
    source_link: 'https://github.com/VenkatM77797/quickserve',
    live_link: 'https://quickserve-opal.vercel.app/',
  },
  {
    id: 4,
    name: 'Resume-Screening',
    desc: 'This project is a simple Applicant Tracking System (ATS) built using Python and Streamlit. It allows recruiters or hiring managers to paste a Job Description (JD), upload resume PDFs, and automatically score candidates based on JD match percentage.',
    tech: ['Python', 'Pandas', 'PYPDF2', 'StreamLit'],
    img: metricwebapp,
    carousel: [metricswebapp1, metricswebapp2],
    source_link: 'https://github.com/VenkatM77797/resume-screening-level6',
    live_link: 'https://metrics-webapp121.netlify.app/',
  },
  {
    id: 5,
    name: 'Portfolio',
    desc: 'This simple portfolio template is designed to showcase your past projects, career history, skill sets, and more.',
    tech: ['React', 'Node.js', 'TypeScript', 'JavaScript'],
    img: trackbudget,
    carousel: [trackbuget1, trackbuget2, trackbuget5],
    source_link: 'https://github.com/VenkatM77797/venkatm77797.github.io',
    live_link: 'https://track-budget121-70a570d4e3e1.herokuapp.com/',
  },
  /*
  {
    id: 6,
    name: 'Math Magicians',
    desc: 'Math magicians is a website for all fans of mathematics. It is a Single Page App (SPA) that allows users to make simple calculations and read a random math-related quote.',
    tech: ['React'],
    img: mathmagician,
    carousel: [mathmagician],
    source_link: 'https://github.com/Rhaegar121/Math-Magicians',
    live_link: 'https://math-magicians121.netlify.app/',
  },
  {
    id: 7,
    name: 'Tic Tac Toe',
    desc: 'Tic Tac Toe is a simple and classic game that is played on a 3x3 grid. The game is typically played with two players, one using “X” and the other using “O”. Mainly built with JavaScript.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    img: tictactoe,
    carousel: [tictactoe1, tictactoe2, tictactoe3],
    source_link: 'https://github.com/Rhaegar121/Tic-Tac-Toe',
    live_link: 'https://tic-tac-toe121.netlify.app/',
  },
  {
    id: 8,
    name: "Space Travelers' Hub",
    desc: "Space Travelers' Hub is a web application that provides commercial and scientific space travel services using the real live data from the SpaceX API. The application will allow users to book rockets and join selected space missions.",
    tech: ['React', 'Redux', 'SpaceX API'],
    img: spacetravelers,
    carousel: [spacetravelers1, spacetravelers2, spacetravelers3],
    source_link: 'https://github.com/Rhaegar121/React-Group-Project',
    live_link: 'https://space-travelers-hub121.netlify.app/',
  },
  {
    id: 9,
    name: 'Guess the word',
    desc: 'Guess The Word is a fun letter puzzle game where the player have to guess the hidden word using the clues that the game gives. The game ends if the player guesses the correct word or if he chooses the wrong letter 8 times. Mainly built with Javascript.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    img: guesstheword,
    carousel: [guesstheword1, guesstheword2, guesstheword3],
    source_link: 'https://github.com/Rhaegar121/Guess-the-word',
    live_link: 'https://guess-the-word121.netlify.app/',
  }, */
];


const services = [
  {
    id: 1,
    icon: responsive,
    title: 'Responsive Design',
    text: 'I specialize in creating websites that are not just visually stunning but also highly adaptable. My responsive designs ensure that your site looks and works perfectly on any device, providing an exceptional user experience regardless of screen size.',
  },
  {
    id: 2,
    icon: react,
    title: 'Front-end Development',
    text: 'I breathe life into your creative ideas by translating them into captivating web interfaces. Using the latest frontend technologies and best practices, I build engaging, user-friendly websites that leave a lasting impression.',
  },
  {
    id: 3,
    icon: fullstack,
    title: 'Back-end Development',
    text: 'My backend development expertise forms the backbone of your web application. I design and build robust, efficient, and secure server-side solutions that handle data management and business logic seamlessly, ensuring your website functions flawlessly.',
  },
];

const navLinks = [
  {
    id: 1,
    name: 'About',
    url: '/#about',
  },
  {
    id: 2,
    name: 'Service',
    url: '/#service',
  },
  {
    id: 3,
    name: 'Work',
    url: '/#work',
  },
  {
    id: 5,
    name: 'Contact',
    url: '/#contact',
  },
];

export {
  technologies, projects, social, services, navLinks,
};
