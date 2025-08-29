const tl = gsap.timeline({ defaults: { duration: 0.9, ease: "power2.out" } });

tl.from("#title", { y: 30, opacity: 0 })
  .from("#subtitle", { y: 18, opacity: 0 }, "-=0.6")
  .from("#card1", { x: 80, rotation: -6, scale: 0.96, opacity: 0 }, "-=0.7")
  .from(".badge", { y: -20, opacity: 0 }, "-=0.7")
  .from("#cta", { scale: 0.9, opacity: 0, duration: 0.5 }, "-=0.5");

tl.to("#slide1", {
  opacity: 0,
  pointerEvents: "none",
  duration: 0.6,
  delay: 1.0,
}).to("#slide2", { opacity: 1, pointerEvents: "auto", duration: 0.4 }, "-=0.2");

tl.from("#card2", { y: 40, opacity: 0, duration: 0.8 })
  .from("#card3", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
  .from("#slide2 h1", { x: -40, opacity: 0, duration: 0.8 }, "-=0.7");

tl.to("#slide2", {
  opacity: 0,
  pointerEvents: "none",
  duration: 0.6,
  delay: 0.8,
})
  .to("#slide3", { opacity: 1, pointerEvents: "auto", duration: 0.5 }, "-=0.2")
  .from("#slide3 h1", { y: 30, opacity: 0, duration: 0.8 })
  .from("#finalCTA", { scale: 0.92, opacity: 0, duration: 0.6 }, "-=0.4")
  .from("#slide3 .lead", { opacity: 0, y: 16 }, "-=0.45");

tl.to("#finalCTA", {
  scale: 1.05,
  duration: 0.6,
  repeat: 1,
  yoyo: true,
  ease: "power1.inOut",
  delay: 0.6,
});
