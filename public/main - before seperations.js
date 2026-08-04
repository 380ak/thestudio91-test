// Elements
const searchIcon = document.querySelector("#header .search-icon")
const mobileSearchIcon = document.querySelector("#mobile-search-icon")
const searchOverlay = document.getElementById("search-overlay")
const searchBox = document.getElementById("search-box")
const searchResults = document.getElementById("search-results")
const hamburger = document.querySelector(".hamburger")
const mobileNav = document.querySelector(".mobile-nav")

// Create a White Slider Dynamically
const sliderOverlay = document.createElement("div")
sliderOverlay.id = "slider-overlay"
document.body.insertBefore(sliderOverlay, document.body.firstChild) // Insert slider at top of body

// Variables
let allProjects = []

// Fetch projects data
fetch("./interior-design-projects.json")
  .then((response) => response.json())
  .then((data) => {
    if (Array.isArray(data.projects)) {
      allProjects = data.projects
    } else {
      console.error("Fetched data does not contain an array of projects")
    }
  })
  .catch((error) => console.error("Error loading projects:", error))

// Function to Activate the Search Overlay
function activateSearchOverlay() {
  searchOverlay.classList.add("active")
  searchBox.focus()
}

// Function to Deactivate the Search Overlay
function deactivateSearchOverlay() {
  searchOverlay.classList.remove("active")
  searchResults.innerHTML = ""
  searchResults.classList.remove("active")
  searchBox.value = ""
}

// Function to Activate the White Slider
function activateSlider() {
  sliderOverlay.classList.add("active")
}

// Function to Deactivate the White Slider
function deactivateSlider() {
  sliderOverlay.classList.remove("active")
}
// Event Listeners for Search Icons (Desktop & Mobile)
;[searchIcon, mobileSearchIcon].forEach((icon) => {
  if (icon) {
    icon.addEventListener("click", activateSearchOverlay)
  }
})

// Close the Search Overlay on Clicking Outside or Pressing ESC
searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) {
    deactivateSearchOverlay()
  }
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && searchOverlay.classList.contains("active")) {
    deactivateSearchOverlay()
  }
})

// Filter Projects on Search
searchBox.addEventListener("input", () => {
  const query = searchBox.value.toLowerCase().trim()
  if (query) {
    searchResults.classList.add("active")
    const filteredProjects = allProjects.filter(
      (project) =>
        project.name.toLowerCase().includes(query) ||
        (project.description && project.description.toLowerCase().includes(query)),
    )
    displayResults(filteredProjects)
  } else {
    searchResults.classList.remove("active")
    searchResults.innerHTML = ""
  }
})

// Display Search Results
function displayResults(results) {
  searchResults.innerHTML = ""

  if (results.length > 0) {
    results.forEach((project) => {
      const resultElement = document.createElement("div")
      resultElement.innerHTML = `
        <a href="/sections/Interior-Design.html?section=${encodeURIComponent(project.section.toLowerCase())}&id=${encodeURIComponent(project.id)}">
          <div>
            <img src="${project.thumbnail}" alt="${project.name}">
            <div class="text-content">
              <strong>${project.name}</strong>
              <span class="section">${project.section}</span>
              <p>${project.description}</p>
            </div>
          </div>
        </a>
      `
      searchResults.appendChild(resultElement)
    })
  } else {
    searchResults.innerHTML = "<p>No results found</p>"
  }

  adjustSearchResultsHeight()
}

function adjustSearchResultsHeight() {
  const maxResults = 5
  const results = searchResults.children
  const resultHeight = results.length > 0 ? results[0].offsetHeight : 0

  if (results.length > maxResults) {
    searchResults.style.height = `${maxResults * resultHeight}px`
  } else {
    searchResults.style.height = "auto"
  }
}

// Add event listener for window resize
window.addEventListener("resize", adjustSearchResultsHeight)

// Hamburger Menu Toggle
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  mobileNav.classList.toggle("active")
  if (mobileNav.classList.contains("active")) {
    activateSlider()
  } else {
    deactivateSlider()
  }
})

// Close Slider on Nav Link Click
const mobileNavLinks = mobileNav.querySelectorAll("a")
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    mobileNav.classList.remove("active")
    deactivateSlider()
  })
})

// Deactivate Slider on Clicking Slider
sliderOverlay.addEventListener("click", () => {
  deactivateSlider()
  hamburger.classList.remove("active")
  mobileNav.classList.remove("active")
})

// Get the button
const scrollToTopBtn = document.getElementById("scrollToTop")

// Show the button with a smooth appearance when scrolling down 20% from the top
window.onscroll = () => {
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight
  const threshold = totalHeight * 0.2

  if (document.body.scrollTop > threshold || document.documentElement.scrollTop > threshold) {
    scrollToTopBtn.classList.add("show")
  } else {
    scrollToTopBtn.classList.remove("show")
  }
}

// Scroll to the top of the page when the button is clicked
scrollToTopBtn.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}

// Log when the script has finished loading
console.log("main.js has finished loading")

