// Elements
const hamburger = document.querySelector(".hamburger")
const mobileNav = document.querySelector(".mobile-nav")

// Create a White Slider Dynamically
const sliderOverlay = document.createElement("div")
sliderOverlay.id = "slider-overlay"
document.body.insertBefore(sliderOverlay, document.body.firstChild) // Insert slider at top of body



// Function to Activate the White Slider
function activateSlider() {
    sliderOverlay.classList.add("active")
  }
  
  // Function to Deactivate the White Slider
  function deactivateSlider() {
    sliderOverlay.classList.remove("active")
  }

  
// Hamburger Menu Toggle
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    mobileNav.classList.toggle("active");
  
    if (mobileNav.classList.contains("active")) {
      activateSlider();
      document.body.classList.add("menu-open"); // Disable scrolling
    } else {
      deactivateSlider();
      document.body.classList.remove("menu-open"); // Enable scrolling
    }
  });
  
  // Close Slider on Nav Link Click
  const mobileNavLinks = mobileNav.querySelectorAll("a");
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      mobileNav.classList.remove("active");
      deactivateSlider();
      document.body.classList.remove("menu-open"); // Enable scrolling
    });
  });
  
  // Deactivate Slider on Clicking Slider
  sliderOverlay.addEventListener("click", () => {
    deactivateSlider();
    hamburger.classList.remove("active");
    mobileNav.classList.remove("active");
    document.body.classList.remove("menu-open"); // Enable scrolling
  });