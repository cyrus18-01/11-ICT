const splash = document.querySelector('.splash');

document.addEventListener('DOMContentLoaded', (e) => {
    setTimeout(() => {
        splash.classList.add('display-none');
    }, 2000);
});

const header = document.querySelector('header');

window.onscroll = function() {
    var top = window.scrollY;
    console.log(top);
    if (top >= 50) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
}


document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".event-card .card-inner");

    let startX = 0;
    let isDragging = false;

    cards.forEach(card => {
    
        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });

        card.addEventListener("touchstart", e => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });

        card.addEventListener("touchmove", e => {
            if (!isDragging) return;
            let diff = e.touches[0].clientX - startX;

            if (diff > 60) { 
                card.classList.remove("flipped");
                isDragging = false;
            } 
            if (diff < -60) { 
                card.classList.add("flipped");
                isDragging = false;
            }
        });

        card.addEventListener("touchend", () => {
            isDragging = false;
        });
    });
});



function toggleStrand() {
    const gradeLevel = document.getElementById('gradeLevel').value;
    const strandSection = document.getElementById('strandSection');
    

    if (gradeLevel === "11" || gradeLevel === "12") {
        strandSection.style.display = "block";
    } else {
        strandSection.style.display = "none";
    }
}

function previewImage(event) {
    const reader = new FileReader();
    reader.onload = function() {
        const output = document.getElementById('imagePreview');
        output.src = reader.result;
        output.style.display = 'block';
    }
    reader.readAsDataURL(event.target.files[0]);
}


function previewIDImage(event) {
    const reader = new FileReader();
    reader.onload = function() {
        const output = document.getElementById('idPhotoPreview');
        const text = document.getElementById('upload-text');
        output.src = reader.result;
        output.style.display = 'block';
        text.style.display = 'none';
    };
    reader.readAsDataURL(event.target.files[0]);
}


document.querySelectorAll(".carousel").forEach(carousel => {

    const track = carousel.querySelector(".carousel-track");
    const slides = carousel.querySelectorAll(".slide");
    const dotsContainer = carousel.querySelector(".carousel-dots");

    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;


    slides.forEach((slide, index) => {
        const dot = document.createElement("span");

        dot.addEventListener("click", () => {
            currentIndex = index;
            updateCarousel();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll("span");

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        dots.forEach(dot => dot.classList.remove("active"));
        dots[currentIndex].classList.add("active");
    }

    updateCarousel();

    
    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }, 8000);


    track.addEventListener("touchstart", e => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    track.addEventListener("touchmove", e => {
        if (!isDragging) return;

        let diff = e.touches[0].clientX - startX;

        if (diff > 70) {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
            isDragging = false;
        }

        if (diff < -70) {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
            isDragging = false;
        }
    });

    track.addEventListener("touchend", () => {
        isDragging = false;
    });

});