gsap.registerPlugin(ScrollTrigger);

// HERO ANIMATION
gsap.to(".title", {
  opacity: 1,
  y: 0,
  duration: 1
});

gsap.to(".subtitle", {
  opacity: 1,
  delay: 0.5,
  duration: 1
});

// SKILLS ANIMATION
document.querySelectorAll(".fill").forEach(fill => {
  gsap.to(fill, {
    width: fill.dataset.width,
    scrollTrigger: {
      trigger: fill,
      start: "top 80%"
    },
    duration: 1.5,
    ease: "power2.out"
  });
});

// CARDS ANIMATION
gsap.utils.toArray(".card").forEach(card => {
  gsap.to(card, {
    opacity: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
      trigger: card,
      start: "top 80%"
    }
  });
});

// SECTION FADE EFFECT
gsap.utils.toArray(".section").forEach(section => {
  gsap.from(section, {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: section,
      start: "top 90%"
    }
  });
});
