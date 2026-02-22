const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const PORT = 3000;

app.engine(
  'hbs',
  engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),

    helpers: {
      currentYear: () => new Date().getFullYear(),
    },
  })
);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const resumeData = {
  name: 'Norithisak Teng',
  title: 'Computer Science Student',
  university: 'American University of Phnom Penh (AUPP)',
  year: 'Senior (4th Year)',
  email: '2023256teng@aupp.edu.kh',
  github: 'github.com/Norithisak',
  location: 'Phnom Penh, Cambodia',

  summary:
    'Senior Computer Science student at AUPP with a passion for building web applications and solving real-world problems through technology. Eager to apply classroom knowledge to internship and entry-level opportunities.',

  isAvailableForInternship: true,

  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'American University of Phnom Penh (AUPP)',
      year: '2023 – 2027',
      gpa: '3.6',
      highlight: true,
    },
  ],

  languages: [
    { name: 'Khmer', fluent: true },
    { name: 'English', fluent: true },
  ],
};

app.get('/', (req, res) => {
  res.render('resume', resumeData);
});

app.listen(PORT, () => {
  console.log(`✅ Resume app running at http://localhost:${PORT}`);
});
