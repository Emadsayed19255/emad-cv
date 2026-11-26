// الصفحة الرئيسية


// حط السطرين دول في أول ملف script.js خالص
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 750,
    once: true
  });
}

// =========================================================
// الصفحة الرئيسية المستقلة (home.js) — الضباب، الجزيئات، والظهور السينمائي
// =========================================================

// 1. حماية الصورة من السحب
const royalPortrait = document.getElementById("royalPortrait");
if (royalPortrait) {
  royalPortrait.ondragstart = () => false;
}

// 2. التتابع السينمائي بالـ GSAP (الصورة تخرج من العدم -> الاسم -> المسمى -> الزر)


if (typeof gsap !== "undefined" && document.getElementById("portraitWrap")) {
  const introTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

  // تجهيز خطوط التاج للرسم التدريجي
  const crownPaths = document.querySelectorAll(".crown-path");
  crownPaths.forEach((path) => {
    const len = path.getTotalLength ? path.getTotalLength() : 120;
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  });

  gsap.set(".crown-gem", { scale: 0, transformOrigin: "center" });
  gsap.set(".crown-halo", { opacity: 0, scale: 0.7, transformOrigin: "center" });

  introTimeline
    // 1. الصورة الكبيرة تخرج من العدم والضباب وتستقر
    .fromTo(
      "#portraitWrap",
      {
        opacity: 0,
        scale: 0.93,
        y: 22,
        filter: "blur(16px) brightness(0.45)"
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px) brightness(1)",
        duration: 1.75,
        ease: "power2.out"
      }
    )
    // 2. يظهر الاسم Emad - CIS
    .fromTo(
      "#heroName",
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.7 },
      "-=0.2"
    )
    
    // 3. يظهر التاج ويترسم خطه وتنور جواهره ثم تظهر الأقواس وجواها النص الصغير
    .fromTo(
      "#heroEmblem",
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.5 },
      "-=0.2"
    )
    .to(".crown-path", {
      strokeDashoffset: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: "power2.inOut"
    }, "-=0.2")
    .to(".crown-gem", {
      scale: 1,
      duration: 0.45,
      stagger: 0.08,
      ease: "back.out(2)"
    }, "-=0.35")
    .to(".crown-halo", {
      opacity: 1,
      scale: 1,
      duration: 0.6
    }, "-=0.4")
    .fromTo(
      ".code-brackets-link",
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.55 },
      "-=0.3"
    );

  // نبض خفيف ومستمر لجوهرة التاج الوسطى وهالته
  gsap.to(".crown-halo", {
    scale: 1.15,
    opacity: 0.65,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // تفاعل ناعم مع حركة الماوس على التاج
  const crownStage = document.getElementById("crownStage");
  if (crownStage) {
    crownStage.addEventListener("mouseenter", () => {
      gsap.to(".royal-crown-svg", { scale: 1.12, y: -3, duration: 0.3, ease: "back.out(1.7)" });
    });
    crownStage.addEventListener("mouseleave", () => {
      gsap.to(".royal-crown-svg", { scale: 1, y: 0, duration: 0.3, ease: "power2.out" });
    });
  }
}




// 3. نظام الجزيئات وضباب لندن بالـ Canvas (ذرات ذهب + رموز كود خافتة + سحب دخان)
const canvas = document.getElementById("londonCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let width, height;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // رموز كود وجزيئات ذهبية
  const codeSymbols = ["0", "1", "</>", "{ }", "01", "818"];
  const particles = [];
  const smokePuffs = [];

  // إنشاء 45 جزيئة ذهبية وبرمجية خفيفة
  for (let i = 0; i < 45; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.8,
      speedY: -(Math.random() * 0.35 + 0.12),
      speedX: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.55 + 0.15,
      isSymbol: Math.random() > 0.75,
      symbol: codeSymbols[Math.floor(Math.random() * codeSymbols.length)],
      color: Math.random() > 0.35 ? "#d4af37" : "#5eead4"
    });
  }

  // إنشاء 14 سحابة ضباب هادئة تتحرك ببطء
  for (let i = 0; i < 14; i++) {
    smokePuffs.push({
      x: Math.random() * width,
      y: height * (0.45 + Math.random() * 0.55),
      radius: Math.random() * 160 + 110,
      speedX: (Math.random() - 0.5) * 0.28,
      alpha: Math.random() * 0.045 + 0.015
    });
  }

  function animateLondonAtmosphere() {
    ctx.clearRect(0, 0, width, height);

    // 1. رسم سحب الضباب الخفيفة
    smokePuffs.forEach((puff) => {
      puff.x += puff.speedX;
      if (puff.x - puff.radius > width) puff.x = -puff.radius;
      if (puff.x + puff.radius < 0) puff.x = width + puff.radius;

      const grad = ctx.createRadialGradient(puff.x, puff.y, 10, puff.x, puff.y, puff.radius);
      grad.addColorStop(0, `rgba(148, 163, 184, ${puff.alpha})`);
      grad.addColorStop(1, "rgba(5, 8, 11, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(puff.x, puff.y, puff.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. رسم جزيئات الذهب ورموز الكود الصاعدة
    particles.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX;

      if (p.y < -20) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.isSymbol) {
        ctx.font = "11px 'JetBrains Mono', monospace";
        ctx.fillText(p.symbol, p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    requestAnimationFrame(animateLondonAtmosphere);
  }

  animateLondonAtmosphere();
}



// ------------------------------------------
// صفحة الاتصالات

// تفعيل مكتبة AOS للأنيميشن لو موجودة في الصفحة
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 750,
    once: true
  });
}



















// تأثير الكتابة الآلية (Typewriter) في الصفحة الرئيسية فقط
const typingElement = document.getElementById('typingText');

if (typingElement) {
  const roles = [
    
    "Front-End Web Developer",
    "UI/UX & Cyber Interfaces"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      // وقفة ثانية ونص بعد اكتمال الجملة
      typingSpeed = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();
}










