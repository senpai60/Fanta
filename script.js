// use a script tag or an external JS file
document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger);
  const t1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".pg2",
      start: "0% 90%",
      end: "50% 50%",
      scrub: true,
      markers: false,
    },
    defaults:{ease:"power2.inOut"}
  });

  t1.to(
    ".fanta-can",
    {
      top: "150%",
      left: "20%",
      rotate: "30deg",
    },
    "orange"
  );
  t1.to(
    ".orange-cut",
    {
      top: "150%",
      left: "70%",
      rotate: "360deg",
    },
    "orange"
  );
  t1.to(
    ".orange",
    {
      top: "150%",
      left: "70%",
      rotate: "20deg",
    },
    "orange"
  );

  const t2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".pg3",
      start: "0% 90%",
      end: "50% 50%",
      scrub: true,
      markers: false,
    },
    defaults:{ease:"power2.inOut"}
  });
  t2.to(
    ".fanta-can",
    {
      top: "250%",
      left: "36%",
      rotate: "0deg",
    },
    "orange"
  );
  t2.to(
    ".orange-cut",
    {
      scale: "1.4",
      top: "210%",
      left: "40%",
      rotate: "0deg",
    },
    "orange"
  );
  t2.to(
    ".orange",
    {
      scale: "0.8",
      top: "250%",
      left: "45%",
      rotate: "0deg",
    },
    "orange"
  );

  t2.from(
    ".sprite-can",
    {
      left: "-100%",
      rotate: "-90deg",
    },
    "orange"
  );
  t2.from(
    ".lemon-cut",
    {
      left: "-100%",
      rotate: "-360deg",
      scale: "0",
    },
    "orange"
  );
  t2.from(
    ".lemon",
    {
      left: "-100%",
      rotate: "90deg",
      scale: "0",
      top:"-100%"
    },
    "orange"
  );
});
