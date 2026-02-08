gsap.registerPlugin(Observer);

let sections = document.querySelectorAll(".panel"),
    currentIndex = -1,
    isAnimating = false;

// Function to handle slide transitions
function gotoSection(index, direction) {
    if (isAnimating || index === currentIndex || index < 0 || index >= sections.length) return;

    isAnimating = true;
    let fromSection = sections[currentIndex];
    let toSection = sections[index];

    let tl = gsap.timeline({
        onComplete: () => {
            isAnimating = false;
            currentIndex = index;
            // Remove active class from previous section
            if (fromSection) {
                fromSection.classList.remove('active');
            }
        }
    });

    // Add active class to new section
    toSection.classList.add('active');

    tl.fromTo(toSection,
        { yPercent: direction > 0 ? 100 : -100 },
        { yPercent: 0, duration: 1.2, ease: "expo.inOut" }
    );

    // Animate the internal content (Rows and Grid items)
    const elementsToFade = toSection.querySelectorAll(".event-row, .member, .c-member");
    tl.from(elementsToFade, {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.8"); // Start while the section is still sliding in

    // Update UI Counter
    document.querySelector(".index").innerText = `0${index + 1} — 03`;
}

// Initialize hiding non-first sections
for (let i = 1; i < sections.length; i++) {
    sections[i].classList.remove('active');
}
sections[0].classList.add('active');

// Initial state - start with a fade-in animation
gsap.timeline()
    .fromTo(".ui-layer", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" })
    .from(".grid-overlay span", { opacity: 0, stagger: 0.02 }, 0.2);

// Update currentIndex to reflect the initial state
currentIndex = 0;

// Create the Observer to listen for scrolls/swipes
Observer.create({
    type: "wheel,touch,pointer",
    wheelSpeed: -1,
    onDown: () => !isAnimating && gotoSection(currentIndex - 1, -1),
    onUp: () => !isAnimating && gotoSection(currentIndex + 1, 1),
    tolerance: 10,
    preventDefault: true
});

// Subtle Mouse Parallax for the hero image
document.addEventListener("mousemove", (e) => {
    if (currentIndex !== 0) return; // Only apply on first section
    
    const { clientX, clientY } = e;
    const xPos = (clientX / window.innerWidth - 0.5) * 25;
    const yPos = (clientY / window.innerHeight - 0.5) * 25;
    
    gsap.to(".image-frame", {
        x: xPos,
        y: yPos,
        duration: 1.5,
        ease: "power2.out"
    });
});

// Add smooth transitions to interactive elements
document.querySelectorAll(".c-member").forEach(member => {
    member.addEventListener("mouseenter", function() {
        gsap.to(this, { y: -5, duration: 0.3, ease: "power2.out" });
    });
    member.addEventListener("mouseleave", function() {
        gsap.to(this, { y: 0, duration: 0.3, ease: "power2.out" });
    });
});

document.querySelectorAll(".event-row").forEach(row => {
    row.addEventListener("mouseenter", function() {
        gsap.to(this, { x: 10, duration: 0.3, ease: "power2.out" });
    });
    row.addEventListener("mouseleave", function() {
        gsap.to(this, { x: 0, duration: 0.3, ease: "power2.out" });
    });
});