// Navigation Logic
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.page-section');

function setActivePage(targetId) {
    // Hide all sections
    sections.forEach(sec => {
        sec.classList.remove('active-page');
    });
    // Remove active from all nav buttons
    navBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(targetId);
    if(targetSection) {
        targetSection.classList.add('active-page');
    }

    // Activate corresponding nav button
    navBtns.forEach(btn => {
        if(btn.dataset.target === targetId) {
            btn.classList.add('active');
        }
    });

    window.scrollTo(0, 0);
}

navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.dataset.target;
        setActivePage(targetId);
    });
});

// Helper functions for buttons
function goToMenu() {
    setActivePage('menu');
}

function goToLocation() {
    setActivePage('location');
}


// Menu Slider Logic
const sliderTrack = document.getElementById('pizzaSlider');
const dots = document.querySelectorAll('.dot');
let currentSlideIndex = 0;

function setSlide(index) {
    currentSlideIndex = index;
    // Since track is 300% wide, we move it by 33.333% for each slide
    sliderTrack.style.transform = `translateX(-${index * 33.3333}%)`;
    
    // Update dots
    dots.forEach((dot, i) => {
        if(i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}
