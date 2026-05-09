const carouselImage = document.getElementById("mainImage");
const dotsWrapper = document.getElementById("dotsContainer");

const prevButton = document.getElementById("left");
const nextButton = document.getElementById("right");

let currentSlideIndex = 0;
let firstVisibleDotIndex = 0;
const maxVisibleDots = 8;

function renderSlide(slideIndex) {
    carouselImage.src = images[slideIndex];
    renderDots();
}

function renderDots() {
    dotsWrapper.innerHTML = "";
    const lastVisibleDotIndex = firstVisibleDotIndex + maxVisibleDots;

    for (let dotIndex = firstVisibleDotIndex; dotIndex < lastVisibleDotIndex && dotIndex < images.length; dotIndex++) {
        const dot = document.createElement("div");
        dot.classList.add("dot");

        if (dotIndex === currentSlideIndex) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {
            moveToSlide(dotIndex);
        });

        dotsWrapper.appendChild(dot);
    }
}

function moveToSlide(slideIndex) {
    currentSlideIndex = slideIndex;

    if (currentSlideIndex < firstVisibleDotIndex) {
        firstVisibleDotIndex = currentSlideIndex;
    } else if (currentSlideIndex >= firstVisibleDotIndex + maxVisibleDots) {
        firstVisibleDotIndex = currentSlideIndex - maxVisibleDots + 1;
    }

    renderSlide(currentSlideIndex);
}

function handleNextClick() {
    if (currentSlideIndex < images.length - 1) {
        moveToSlide(currentSlideIndex + 1);
    }
}

function handlePrevClick() {
    if (currentSlideIndex > 0) {
        moveToSlide(currentSlideIndex - 1);
    }
}

function initCarousel() {
    prevButton.addEventListener("click", handlePrevClick);
    nextButton.addEventListener("click", handleNextClick);
    renderSlide(currentSlideIndex);
}

initCarousel();