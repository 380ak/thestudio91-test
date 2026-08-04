// Elements
const searchIcon = document.querySelector('#header .search-icon');
const mobileSearchIcon = document.querySelector('#mobile-search-icon');
const searchOverlay = document.getElementById('search-overlay');
const searchBox = document.getElementById('search-box');
const searchResults = document.getElementById('search-results');
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
const scrollToTopBtn = document.getElementById('scrollToTop');
const sectionGrid = document.getElementById('section-grid');
const projectGrid = document.getElementById('project-grid');
const projectTitle = document.getElementById('project-title');
const backToSectionsBtn = document.getElementById('back-to-sections');

// Variables
let allProjects = [];
let sections = [];

// Function to Activate the Search Overlay
function activateSearchOverlay() {
    searchOverlay.classList.add('active');
    searchBox.focus();
}

// Function to Deactivate the Search Overlay
function deactivateSearchOverlay() {
    searchOverlay.classList.remove('active');
    searchResults.innerHTML = '';
}

// Event Listeners for Search Icons
if (searchIcon) {
    searchIcon.addEventListener('click', activateSearchOverlay);
}

if (mobileSearchIcon) {
    mobileSearchIcon.addEventListener('click', activateSearchOverlay);
}

// Close the Search Overlay on Clicking Outside or Pressing ESC
searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
        deactivateSearchOverlay();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        deactivateSearchOverlay();
    }
});

// Filter Projects on Search
searchBox.addEventListener('input', () => {
    const query = searchBox.value.toLowerCase();
    const filteredProjects = allProjects.filter(project =>
        project.name.toLowerCase().includes(query) ||
        (project.description && project.description.toLowerCase().includes(query))
    );
    displayResults(filteredProjects);
});

// Display Search Results
function displayResults(results) {
    searchResults.innerHTML = results.length > 0
        ? results.map(project => `
            <div>
                <a href="project-display.html?id=${project.id}">
                    <strong>${project.name}</strong>
                    <p>${project.description || ''}</p>
                </a>
            </div>
        `).join('')
        : '<p>No projects found</p>';
}

// Hamburger Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
});

// Close Mobile Nav on Link Click
const mobileNavLinks = mobileNav.querySelectorAll('a');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
    });
});

// Sticky Header on Scroll
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop) {
        document.getElementById('header').classList.add('sticky');
    } else {
        document.getElementById('header').classList.remove('sticky');
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Scroll-to-Top Button Functionality
window.onscroll = function() {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const threshold = totalHeight * 0.3; 

    if (document.body.scrollTop > threshold || document.documentElement.scrollTop > threshold) {
        scrollToTopBtn.classList.add("show");
    } else {
        scrollToTopBtn.classList.remove("show");
    }
};

scrollToTopBtn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

// Load Projects from JSON
async function loadProjects() {
    try {
        const response = await fetch('/data/interior-design-projects.json');
        const data = await response.json();
        allProjects = data.filter(item => item.type !== 'SECTION');
        sections = data.filter(item => item.type === 'SECTION');
        if (window.location.pathname.includes('Interior-Design.html')) {
            renderSections();
        } else if (window.location.pathname.includes('project-display.html')) {
            const urlParams = new URLSearchParams(window.location.search);
            const projectId = urlParams.get('id');
            if (projectId) {
                const project = allProjects.find(p => p.id === projectId);
                if (project) {
                    displayProject(project);
                } else {
                    console.error('Project not found');
                }
            }
        }
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

// Render Sections
function renderSections() {
    if (!sectionGrid) return;
    sectionGrid.innerHTML = sections.map(section => `
        <div class="album" data-section="${section.name}">
            <img src="${section.thumbnail}" alt="${section.name}">
            <div class="album-name">${section.name}</div>
        </div>
    `).join('');

    sectionGrid.addEventListener('click', handleSectionClick);
}

// Handle Section Click
function handleSectionClick(event) {
    const sectionThumb = event.target.closest('.album');
    if (sectionThumb) {
        const sectionName = sectionThumb.dataset.section;
        const sectionProjects = allProjects.filter(project => 
            project.section === sectionName.toUpperCase() && project.type !== 'SECTION'
        );
        renderProjects(sectionProjects, sectionName);
    }
}

// Render Projects
function renderProjects(projectsToShow, sectionName) {
    if (!projectGrid) return;
    sectionGrid.style.display = 'none';
    projectGrid.style.display = 'grid';
    projectTitle.style.display = 'block';
    projectTitle.textContent = `${sectionName} Projects`;
    backToSectionsBtn.style.display = 'block';

    projectGrid.innerHTML = projectsToShow.map(project => `
        <div class="album">
            <a href="project-display.html?id=${project.id}">
                <img src="${project.thumbnail}" alt="${project.name}">
                <div class="album-name">${project.name}</div>
            </a>
        </div>
    `).join('');
}

// Back to Sections
function backToSections() {
    sectionGrid.style.display = 'grid';
    projectGrid.style.display = 'none';
    projectTitle.style.display = 'none';
    backToSectionsBtn.style.display = 'none';
}

// Event listener for back to sections button
if (backToSectionsBtn) {
    backToSectionsBtn.addEventListener('click', backToSections);
}

// Function to display project
function displayProject(project) {
    document.title = `${project.name} - ${project.section} - The Studio 91`;
    document.getElementById('project-category').textContent = project.section;
    document.getElementById('project-name').textContent = project.name;
    document.getElementById('project-title').textContent = project.name;
    document.getElementById('project-description').textContent = project.description;

    // Set main image
    const mainImage = document.getElementById('main-image');
    mainImage.src = project.thumbnail;
    mainImage.alt = project.name;

    // Create thumbnails
    const thumbnailsContainer = document.getElementById('thumbnails');
    thumbnailsContainer.innerHTML = ''; // Clear existing thumbnails
    project.images.forEach((image, index) => {
        const thumbnail = document.createElement('img');
        thumbnail.src = image;
        thumbnail.alt = `${project.name} - Image ${index + 1}`;
        thumbnail.onclick = () => setImage(index);
        thumbnail.classList.toggle('active', index === 0);
        thumbnailsContainer.appendChild(thumbnail);
    });

    // Set navigation links
    const prevProject = document.getElementById('prev-project');
    const nextProject = document.getElementById('next-project');
    
    if (project.prevProject) {
        prevProject.href = `project-display.html?id=${project.prevProject.id}`;
        document.getElementById('prev-project-image').src = project.prevProject.thumbnail;
        prevProject.style.display = 'block';
    } else {
        prevProject.style.display = 'none';
    }

    if (project.nextProject) {
        nextProject.href = `project-display.html?id=${project.nextProject.id}`;
        document.getElementById('next-project-image').src = project.nextProject.thumbnail;
        nextProject.style.display = 'block';
    } else {
        nextProject.style.display = 'none';
    }
}

// Function to set main image
function setImage(index) {
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.thumbnail-list img');

    mainImage.src = thumbnails[index].src;
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
        thumb.classList.toggle('selected', i === index);
    });
}

// Initial Load
loadProjects();

