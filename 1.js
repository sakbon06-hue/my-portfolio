const $ = selector => document.querySelector(selector);
const root = document.documentElement;


// DARK / LIGHT MODE
try {
    const saved = localStorage.getItem('theme');
    if (saved) {
        root.dataset.theme = saved;
    }
} catch (e) {}

$('.theme').addEventListener('click', () => {
    const mode = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = mode;
    try {
        localStorage.setItem('theme', mode);
    } catch (e) {}
});


// MOBILE MENU
const menu = $('.menu');
const links = $('#links');

menu.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', isOpen);
});

links.addEventListener('click', () => {
    links.classList.remove('open');
});


// BACK-TO-TOP BUTTON
const toTop = $('.totop');

addEventListener('scroll', () => {
    toTop.classList.toggle('show', scrollY > 500);
});

toTop.addEventListener('click', () => {
    scrollTo({ top: 0 });
});


// SECTIONS FADE IN WHEN SCROLLING
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(section => observer.observe(section));


// PROJECT POPUP
// Edit the text below. imgs = list of screenshots (put files in an "images" folder).
// Leave imgs: [] or link: '' if you have none yet and that part stays hidden.
const projects = {
    sms: {
        title: 'Student Management System',
        text: 'A desktop application that organizes and manages student information, built with Java and MySQL.',
        features: [
            'Dashboard with student, course and attendance statistics',
            'Manage students and courses',
            'Record attendance and view reports',
            'Login system with admin role'
        ],
        tech: ['Java', 'MySQL', 'IntelliJ IDEA'],
        imgs: [], // e.g. ['images/sms-dashboard.png', 'images/sms-students.png']
        link: '' // e.g. 'https://github.com/your-name/student-management'
    },
    bookstore: {
        title: 'BookStore',
        text: 'A bookstore project from my 2025–2026 studies.',
        features: ['Add what this project does here'],
        tech: ['Java', 'MySQL'],
        imgs: [],
        link: ''
    },
    rccar: {
        title: 'RC car robotic',
        text: 'A remote-controlled robotic car, linked to my interest in robotics.',
        features: ['Add what this project does here'],
        tech: ['Robotics'],
        imgs: [],
        link: ''
    }
};

const dialog = $('#projDialog');

function openProject(id) {
    const p = projects[id];
    if (!p) return;

    $('#pTitle').textContent = p.title;
    $('#pText').textContent = p.text;
    $('#pList').innerHTML = p.features.map(f => `<li>${f}</li>`).join('');
    $('#pTech').innerHTML = p.tech.map(t => `<span>${t}</span>`).join('');

    $('#pGallery').innerHTML = (p.imgs || [])
        .map(src => `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${p.title}"></a>`)
        .join('');

    const link = $('#pLink');
    link.href = p.link || '#';
    link.hidden = !p.link;

    dialog.showModal();
}

document.querySelectorAll('.proj').forEach(card => {
    card.addEventListener('click', () => openProject(card.dataset.project));
    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProject(card.dataset.project);
        }
    });
});

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
});