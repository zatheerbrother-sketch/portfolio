const words = [
  'Physiotherapist',
  'Clinical Specialist',
  'Rehabilitation Expert',
  'Patient Advocate'
];
const heading = document.querySelector('.hero h1');
let wordIndex = 0;
let letterIndex = 0;
let typing = true;

function updateText() {
  const current = words[wordIndex];
  if (typing) {
    heading.innerHTML = `Hi, I’m <span class="name">Zatheer</span> <span class="typing">${current.slice(0, letterIndex)}</span>`;
    letterIndex++;
    if (letterIndex > current.length) {
      typing = false;
      setTimeout(updateText, 1200);
      return;
    }
  } else {
    heading.innerHTML = `Hi, I’m <span class="name">Zatheer</span> <span class="typing">${current.slice(0, letterIndex)}</span>`;
    letterIndex--;
    if (letterIndex < 0) {
      typing = true;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(updateText, typing ? 120 : 50);
}

if (heading) {
  updateText();
}

const navLinks = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('main section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const id = entry.target.id;
    const link = document.querySelector(`.nav a[href="#${id}"]`);
    if (link) {
      if (entry.isIntersecting) {
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}, { threshold: 0.45 });

sections.forEach((section) => observer.observe(section));
