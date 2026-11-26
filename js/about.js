// =========================================================
// تفعيل مكتبات صفحة عني اليونانية-التقنية (Greek-Tech Oracle)
// =========================================================

// 1. مكتبة Typed.js للشعار اليوناني-التقني تحت الاسم
if (typeof Typed !== "undefined" && document.getElementById("oracleTyped")) {
    new Typed("#oracleTyped", {
      strings: [
        "Systems Mind.",
        "Crafted Web Interfaces.",
        "Business Clarity."
      ],
      typeSpeed: 42,
      backSpeed: 22,
      backDelay: 2200,
      loop: true,
      showCursor: true,
      cursorChar: "_"
    });
  }
  
  // 2. مكتبة Particles.js لغبار الذهب وشرارات السايبر في الخلفية
  if (typeof particlesJS !== "undefined" && document.getElementById("gold-cyber-particles")) {
    particlesJS("gold-cyber-particles", {
      particles: {
        number: { value: 38, density: { enable: true, value_area: 900 } },
        color: { value: ["#d4af37", "#00F0FF", "#f3e5ab"] },
        shape: { type: "circle" },
        opacity: { value: 0.45, random: true },
        size: { value: 2.3, random: true },
        line_linked: {
          enable: true,
          distance: 135,
          color: "#d4af37",
          opacity: 0.14,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.85,
          direction: "top",
          random: true,
          out_mode: "out"
        }
      },
      interactivity: {
        detect_on: "window",
        events: {
          onhover: { enable: true, mode: "grab" },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.35 } }
        }
      },
      retina_detect: true
    });
  }
  
  // 3. مكتبة GSAP + ScrollTrigger للانسيابية والخط الزمني الذهبي
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }
  
    // دخول ناعم لعناصر الهيرو والتمثال
    if (document.querySelector(".gsap-hero-text")) {
      gsap.from(".gsap-hero-text > *", {
        y: 25,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out"
      });
    }
  
    if (document.querySelector(".gsap-statue")) {
      gsap.from(".gsap-statue", {
        scale: 0.92,
        opacity: 0,
        duration: 1.1,
        delay: 0.2,
        ease: "power2.out"
      });
    }
  
    // رسم الخط الزمني الذهبي تدريجياً أثناء السكرول
    const timelineEl = document.getElementById("goldenTimeline");
    const progressEl = document.getElementById("timelineProgress");
  
    if (timelineEl && progressEl && typeof ScrollTrigger !== "undefined") {
      gsap.to(progressEl, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: timelineEl,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.6
        }
      });
    }
  
    // ظهور الأقسام بنعومة عند التمرير
    gsap.utils.toArray(".gsap-reveal").forEach((sec) => {
      gsap.from(sec, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sec,
          start: "top 85%",
          once: true
        }
      });
    });
  }