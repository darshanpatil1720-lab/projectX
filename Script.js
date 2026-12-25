// Day4 JavaScript Practical
// Topic: Dynamic Navigation and Interactive UI Behavior

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const messageBox = document.getElementById('messageBox');
const cardsContainer = document.getElementById('cardsContainer');
const featureDetail = document.getElementById('featureDetail');
const navbar = document.getElementById('navbar');
const startBtn = document.getElementById('startBtn');
const demoBtn = document.getElementById('demoBtn');
const loginBtn = document.getElementById('loginBtn');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
const taskCount = document.getElementById('taskCount');

const features = [
    {
        icon: '🚀',
        title: 'Team Management',
        description: 'Organize project teams and assign roles easily.',
        detail: 'Manage team membership, roles, and communication in one dashboard.'
    },
    {
        icon: '📁',
        title: 'File Uploads',
        description: 'Share documents and project files quickly.',
        detail: 'Upload design files, reports, and revisions so everyone stays aligned.'
    },
    {
        icon: '🧩',
        title: 'Task Tracking',
        description: 'Monitor work with interactive cards.',
        detail: 'Track pending, in-progress, review, and completed tasks in a visual board.'
    },
    {
        icon: '📊',
        title: 'Progress Overview',
        description: 'See overall completion at a glance.',
        detail: 'View project progress, task counts, and completion metrics in one place.'
    }
];

function showMessage(text, type = 'normal') {
    if (!messageBox) return;
    messageBox.textContent = text;
    if (type === 'success') {
        messageBox.classList.add('success');
    } else {
        messageBox.classList.remove('success');
    }
}

function renderFeatureCards() {
    if (!cardsContainer) return;
    cardsContainer.innerHTML = '';
    features.forEach(function (feature, index) {
        const card = document.createElement('article');
        card.className = 'feature-card';
        card.innerHTML = `
            <div class="card-icon">${feature.icon}</div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        `;
        card.addEventListener('click', function () {
            selectFeature(index, card);
        });
        cardsContainer.appendChild(card);
    });
}

function selectFeature(index, selectedCard) {
    const allCards = document.querySelectorAll('.feature-card');
    allCards.forEach(function (card) {
        card.classList.remove('selected');
    });
    selectedCard.classList.add('selected');
    featureDetail.textContent = features[index].detail;
}

function handleScrollEffect() {
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section, footer');
    const navItems = document.querySelectorAll('.nav-link');
    let currentSectionId = '';
    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            currentSectionId = section.getAttribute('id');
        }
    });
    navItems.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSectionId) {
            link.classList.add('active');
        }
    });
}

function setupTaskInteraction() {
    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach(function (task) {
        task.addEventListener('click', function () {
            task.classList.toggle('completed');
            updateTaskCount();
        });
    });
}

function updateTaskCount() {
    const totalTasks = document.querySelectorAll('.task-card').length;
    const completedTasks = document.querySelectorAll('.task-card.completed').length;
    const remainingTasks = totalTasks - completedTasks;
    if (taskCount) {
        taskCount.textContent = remainingTasks.toString();
    }
}

function updateProgressDemo() {
    if (!progressText || !progressFill) return;
    progressText.textContent = '85%';
    progressFill.style.width = '85%';
    showMessage('Demo progress updated to 85%. This is JavaScript changing page content dynamically.', 'success');
}

function toggleMenu() {
    if (!navLinks) return;
    navLinks.classList.toggle('open');
}

if (menuBtn) {
    menuBtn.addEventListener('click', toggleMenu);
}

if (startBtn) {
    startBtn.addEventListener('click', function () {
        showMessage('Welcome to projectX! In future, this button will open the signup page.', 'success');
    });
}

if (demoBtn) {
    demoBtn.addEventListener('click', updateProgressDemo);
}

if (loginBtn) {
    loginBtn.addEventListener('click', function (event) {
        event.preventDefault();
        showMessage('Login page will be connected later during the authentication module.', 'success');
    });
}

window.addEventListener('scroll', function () {
    handleScrollEffect();
    updateActiveNavLink();
});

renderFeatureCards();
setupTaskInteraction();
updateTaskCount();
