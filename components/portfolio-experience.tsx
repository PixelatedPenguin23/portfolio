"use client";

import { animate, stagger } from "animejs";
import { Fragment, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SceneField from "@/components/scene-field";

const projects = [
  {
    number: "01",
    title: "AFTER\nHOURS",
    type: "Digital art direction",
    typeFa: "هنرگردانی دیجیتال",
    year: "2025",
    className: "project-card--after",
    stamp: "A NIGHT\nIN MOTION",
    stampFa: "شبی\nدر حرکت",
  },
  {
    number: "02",
    title: "SLOW\nBURN",
    type: "Immersive storefront",
    typeFa: "فروشگاه تعاملی",
    year: "2025",
    className: "project-card--slow",
    stamp: "OBJECTS\nWITH SOUL",
    stampFa: "اشیایی\nبا روح",
  },
  {
    number: "03",
    title: "NO\nSIGNAL",
    type: "WebGL experiment",
    typeFa: "آزمایش WebGL",
    year: "2024",
    className: "project-card--signal",
    stamp: "LOST IN\nTHE FEED",
    stampFa: "گم‌شده\nدر جریان",
  },
];

const copy = {
  en: {
    home: "Mehrabdev.ir home",
    header: "Independent creative developer",
    availability: "Available for select work",
    heroEyebrow: "A SMALL INTRODUCTION",
    heroOne: "Making",
    heroTwo: "the web",
    heroThree: "feel",
    heroFour: " alive",
    description:
      "I'm Mehrab — a creative developer turning good ideas into impossible-to-ignore digital experiences.",
    explore: "Explore selected work",
    scroll: "SCROLL<br>TO FEEL",
    sceneIndex: "FIG. 001 — A DIGITAL STUDY",
    notTemplate: "NOT ANOTHER TEMPLATE",
    statementStart: "The internet has enough ",
    ordinary: "ordinary.",
    statementEnd: " Let's make something you can ",
    feel: "feel.",
    introSide: "GOOD TASTE, MEET<br>GOOD TIMING.",
    independent: "INDEPENDENT BY NATURE",
    curious: "CURIOUS BY DEFAULT",
    stay: "BUILT WITH INTENTION",
    storyLabel: "A FEW THINGS I BELIEVE",
    storyOneLabel: "01 / START WITH A FEELING",
    storyOneTitle: "Before the<br>pixels, ",
    storyOneEm: "a pulse.",
    storyOne:
      "A great website doesn't just look right. It knows what it wants you to feel — then makes every detail earn its place.",
    storyOneCaption: "THOUGHT, IN ORBIT",
    storyTwoLabel: "02 / GIVE IT RHYTHM",
    storyTwoTitle: "Good timing<br>is ",
    storyTwoEm: "everything.",
    storyTwo:
      "Scroll becomes choreography. A pause becomes a punchline. Motion is there to tell the story, not interrupt it.",
    storyTwoCaption: "TIME IS A MATERIAL",
    storyThreeLabel: "03 / MAKE IT MATTER",
    storyThreeTitle: "Not more.<br>",
    storyThreeEm: "More meaning.",
    storyThree:
      "Thoughtful details, clean engineering, and a little unexpected magic. The memorable stuff, minus the noise.",
    storyThreeCaption: "BUILT TO BE REMEMBERED",
    storyFooter: "THREE PRINCIPLES. ONE VERY GOOD INTERNET.",
    workEyebrow: "A FEW WORLDS I BUILT",
    workTitle: "Selected ",
    workEm: "experiments.",
    workDirection: "DRAG? NO.<br>JUST SCROLL ↓",
    projectIndex: "PROJECT",
    projectNote: "A SELF-INITIATED STUDY",
    yours: "Yours<br>could be next.",
    next: "THE NEXT ONE IS YOURS",
    workFoot: "PERSONAL CONCEPTS — MADE TO EXPLORE WHAT'S POSSIBLE",
    keepGoing: "KEEP GOING",
    tickerLabel:
      "Creative development, digital art direction, motion design",
    ticker: "CREATIVE DEVELOPMENT",
    tickerTwo: "DIGITAL ART DIRECTION",
    tickerThree: "MOTION WITH MEANING",
    aboutLabel: "A HUMAN, NOT A STUDIO",
    aboutTitle: "I build the<br>web with ",
    aboutEm: "feeling.",
    aboutText:
      "Independent creative developer partnering with good people to build expressive things for the web. From first spark to final scroll — I bring design sensitivity and real code to the same table.",
    aboutSignoff: "DESIGN SENSIBILITY. ENGINEERING PRECISION.",
    capabilities: "MY SWEET SPOT",
    capabilitiesOne: "Creative development",
    capabilitiesTwo: "Motion & interaction",
    capabilitiesThree: "Three.js / WebGL",
    capabilitiesFour: "Next.js experiences",
    made: "DESIGNED & BUILT BY MEHRAB",
    backTop: "BACK TO THE TOP ↑",
    copyright: "© 2026 MEHRABDEV.IR",
    toggleLabel: "Switch language to Persian",
  },
  fa: {
    home: "صفحه اصلی مهراب‌دِو",
    header: "توسعه‌دهنده خلاق مستقل",
    availability: "آماده برای پروژه‌های منتخب",
    heroEyebrow: "یک معرفی کوتاه",
    heroOne: "تجربه‌های",
    heroTwo: "دیجیتال",
    heroThree: "با",
    heroFour: " احساس.",
    description:
      "من مهرابم؛ توسعه‌دهنده خلاقی که ایده‌ها را به تجربه‌های دیجیتال متمایز و ماندگار تبدیل می‌کند.",
    explore: "مشاهده پروژه‌ها",
    scroll: "برو پایین<br>بیشتر ببین",
    sceneIndex: "طرح ۰۰۱ — تجربه دیجیتال",
    notTemplate: "فراتر از قالب‌های آماده",
    statementStart: "وب جای ",
    ordinary: "تجربه‌های معمولی",
    statementEnd: " نیست؛ باید چیزی ساخت که ",
    feel: "در خاطر بماند.",
    introSide: "ایده‌ی دقیق،<br>اجرای به‌موقع.",
    independent: "توسعه‌دهنده مستقل",
    curious: "همیشه در حال ساخت",
    stay: "ساخته‌شده با هدف",
    storyLabel: "اصول طراحی و ساخت",
    storyOneLabel: "۰۱ / شروع با یک حس",
    storyOneTitle: "پیش از پیکسل‌ها،<br>",
    storyOneEm: "یک احساس.",
    storyOne:
      "یک وب‌سایت خوب فقط ظاهر جذاب ندارد؛ تجربه‌ای می‌سازد که هدفش روشن است و هر جزئیات در خدمت همان هدف قرار می‌گیرد.",
    storyOneCaption: "ایده در مدار",
    storyTwoLabel: "۰۲ / ریتم بساز",
    storyTwoTitle: "زمان‌بندی درست،<br>",
    storyTwoEm: "تجربه را می‌سازد.",
    storyTwo:
      "اسکرول بخشی از روایت می‌شود و مکث به‌اندازه‌ی حرکت اهمیت پیدا می‌کند. انیمیشن باید داستان را کامل کند، نه اینکه حواس را پرت کند.",
    storyTwoCaption: "زمان، بخشی از طراحی",
    storyThreeLabel: "۰۳ / برایش دلیل داشته باش",
    storyThreeTitle: "جزئیات کمتر؛<br>",
    storyThreeEm: "اثر عمیق‌تر.",
    storyThree:
      "طراحی دقیق، اجرای فنی تمیز و تعامل‌های هدفمند، تجربه‌ای می‌سازند که به‌یاد می‌ماند.",
    storyThreeCaption: "طراحی برای ماندگاری",
    storyFooter: "سه اصل برای تجربه‌های دیجیتال بهتر",
    workEyebrow: "منتخبی از تجربه‌های ساخته‌شده",
    workTitle: "پروژه‌های ",
    workEm: "منتخب.",
    workDirection: "برای دیدن پروژه‌ها<br>اسکرول کن ↓",
    projectIndex: "پروژه",
    projectNote: "مطالعه‌ی طراحی و تعامل",
    yours: "ایده‌ی تو،<br>پروژه‌ی بعدی.",
    next: "برای ایده‌های تازه",
    workFoot: "مطالعه‌های شخصی در طراحی و توسعه وب",
    keepGoing: "ادامه",
    tickerLabel: "توسعه وب، طراحی دیجیتال، طراحی حرکت",
    ticker: "توسعه وب",
    tickerTwo: "طراحی دیجیتال",
    tickerThree: "تعامل هدفمند",
    aboutLabel: "درباره مهراب",
    aboutTitle: "وب را با<br>دقت و حس<br>",
    aboutEm: "می‌سازم.",
    aboutText:
      "توسعه‌دهنده خلاق مستقلی هستم و تجربه‌های دیجیتال را از ایده‌پردازی تا پیاده‌سازی طراحی و اجرا می‌کنم؛ با تمرکز بر جزئیات، عملکرد و تعامل.",
    aboutSignoff: "طراحی سنجیده. اجرای دقیق.",
    capabilities: "حوزه‌های تخصصی",
    capabilitiesOne: "توسعه خلاق",
    capabilitiesTwo: "حرکت و تعامل",
    capabilitiesThree: "Three.js / WebGL",
    capabilitiesFour: "تجربه‌های Next.js",
    made: "طراحی و توسعه: مهراب",
    backTop: "بازگشت به ابتدا ↑",
    copyright: "© ۲۰۲۶ مهراب‌دِو",
    toggleLabel: "تغییر زبان به انگلیسی",
  },
} as const;

function withLineBreaks(value: string) {
  return value.split("<br>").map((line, index) => (
    <Fragment key={`${index}-${line}`}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}

export default function PortfolioExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<"en" | "fa">("en");
  const isPersian = language === "fa";
  const text = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";
    document.title = isPersian
      ? "Mehrabdev.ir — توسعه‌دهنده خلاق"
      : "Mehrabdev.ir — Creative Developer";
    const refreshFrame = window.requestAnimationFrame(() =>
      ScrollTrigger.refresh(),
    );
    return () => window.cancelAnimationFrame(refreshFrame);
  }, [isPersian, language]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(".reveal, .hero-title-line, .story-panel", {
          clearProps: "all",
        });
        return;
      }

      const progress = progressRef.current;
      if (progress) {
        gsap.to(progress, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        });
      }

      gsap.fromTo(
        ".hero",
        { "--hero-flare": 0.7 },
        {
          "--hero-flare": 0,
          duration: 1.5,
          ease: "power4.out",
          delay: 0.2,
        },
      );
      gsap.from(".hero-title-line", {
        yPercent: 135,
        rotate: 8,
        scale: 0.88,
        filter: "blur(14px)",
        stagger: 0.15,
        duration: 1.7,
        ease: "expo.out",
        delay: 0.15,
      });
      gsap.from(".hero-detail", {
        y: 34,
        opacity: 0,
        filter: "blur(8px)",
        stagger: 0.12,
        duration: 1.1,
        ease: "power4.out",
        delay: 0.8,
      });
      gsap.from(".hero-scene", {
        opacity: 0,
        scale: 0.72,
        rotate: -14,
        duration: 2,
        ease: "expo.out",
        delay: 0.1,
      });
      gsap.from(".hero-orbit", {
        scale: 0.55,
        opacity: 0,
        duration: 1.8,
        ease: "back.out(1.7)",
        delay: 0.55,
      });
      gsap.to(".hero-orbit", {
        rotate: 360,
        duration: 24,
        ease: "none",
        repeat: -1,
      });
      gsap.to(".hero-spark", {
        scale: 1.8,
        opacity: 0.2,
        duration: 1.1,
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.2, from: "random" },
        ease: "sine.inOut",
      });
      gsap.to(".scroll-word", {
        y: 7,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-scene", {
        yPercent: 18,
        rotate: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.to(".hero-copy", {
        yPercent: -12,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      const introBand = root.querySelector<HTMLElement>(".intro-band");
      const introStatement = root.querySelector<HTMLElement>(
        ".intro-statement p",
      );
      if (introBand && introStatement) {
        gsap.fromTo(
          introStatement,
          { y: 70, opacity: 0.35, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: introBand,
              start: "top 88%",
              end: "center center",
              scrub: 0.8,
            },
          },
        );
        gsap.to(".intro-statement-symbol", {
          rotate: 270,
          scale: 1.35,
          ease: "none",
          scrollTrigger: {
            trigger: introBand,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 54, scale: 0.97, opacity: 0, filter: "blur(7px)" },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.05,
            ease: "power4.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      const story = root.querySelector<HTMLElement>(".story");
      const storyPanels = gsap.utils.toArray<HTMLElement>(".story-panel");
      if (story && storyPanels.length > 1) {
        gsap.fromTo(
          ".story-stage",
          { "--story-glow": 0.03 },
          {
            "--story-glow": 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: story,
              start: "top top",
              end: "+=240%",
              scrub: 1,
            },
          },
        );
        const storyTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: story,
            start: "top top",
            end: "+=240%",
            pin: ".story-stage",
            scrub: 1,
            anticipatePin: 1,
          },
        });

        storyTimeline
          .to(".story-counter", { textContent: 2, duration: 0.01 }, 0.5)
          .to(".story-panel--one", { yPercent: -110, rotate: -8, opacity: 0 }, 0.5)
          .to(
            ".story-panel--one .story-visual",
            { scale: 0.78, rotate: -7, filter: "blur(8px)" },
            0.5,
          )
          .fromTo(
            ".story-panel--two",
            { yPercent: 110, rotate: 9, opacity: 0 },
            { yPercent: 0, rotate: 0, opacity: 1, ease: "power2.out" },
            0.65,
          )
          .fromTo(
            ".story-panel--two .story-visual",
            { scale: 1.18, rotate: 8, filter: "blur(8px)" },
            { scale: 1, rotate: 0, filter: "blur(0px)", ease: "power2.out" },
            0.65,
          )
          .to(".story-counter", { textContent: 3, duration: 0.01 }, 1.45)
          .to(
            ".story-panel--two",
            { yPercent: -110, rotate: 7, opacity: 0 },
            1.45,
          )
          .to(
            ".story-panel--two .story-visual",
            { scale: 0.78, rotate: 7, filter: "blur(8px)" },
            1.45,
          )
          .fromTo(
            ".story-panel--three",
            { yPercent: 110, rotate: -8, opacity: 0 },
            { yPercent: 0, rotate: 0, opacity: 1, ease: "power2.out" },
            1.6,
          )
          .fromTo(
            ".story-panel--three .story-visual",
            { scale: 1.18, rotate: -8, filter: "blur(8px)" },
            { scale: 1, rotate: 0, filter: "blur(0px)", ease: "power2.out" },
            1.6,
          )
          .to(".story-asterisk", { rotate: 220, scale: 1.4 }, 0)
          .to(".story-asterisk", { rotate: 480, scale: 0.78 }, 1.4)
          .fromTo(
            ".story-asterisk",
            { opacity: 0, x: -40 },
            { opacity: 1, x: 0, duration: 0.25 },
            0,
          )
          .to(".visual-orbit--one", { rotate: 140, scaleX: 1.18 }, 0)
          .to(".visual-orbit--two", { rotate: -125, scaleY: 0.5 }, 0.65)
          .to(".visual-sun", { scale: 1.25, yPercent: -12 }, 1.1)
          .to(".visual-disc--one", { rotate: 18, xPercent: 12 }, 1.2)
          .to(".visual-disc--two", { rotate: -16, xPercent: -10 }, 1.3)
          .to(".visual-ring--one", { scale: 1.2, rotate: 90 }, 1.65)
          .to(".visual-ring--two", { scale: 0.78, rotate: -120 }, 1.65)
          .to(".visual-spark", { rotate: 145, scale: 1.2 }, 1.8);
      }

      const workSection = root.querySelector<HTMLElement>(".work-section");
      const workTrack = root.querySelector<HTMLElement>(".work-track");
      if (workSection && workTrack) {
        const horizontalTween = gsap.to(workTrack, {
          x: () =>
            Math.min(
              0,
              workSection.clientWidth - workTrack.scrollWidth - 48,
            ),
          ease: "none",
          scrollTrigger: {
            trigger: workSection,
            start: "top top",
            end: () => `+=${Math.max(workTrack.scrollWidth - innerWidth, 0)}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.utils.toArray<HTMLElement>(".project-card").forEach((card, index) => {
          const direction = index % 2 === 0 ? 1 : -1;
          gsap.fromTo(
            card,
            {
              rotateY: direction * 16,
              rotateZ: direction * -2.5,
              scale: 0.92,
              y: 28,
              transformPerspective: 1000,
            },
            {
              rotateY: 0,
              rotateZ: 0,
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: "left 96%",
                end: "left 38%",
                scrub: true,
              },
            },
          );

          const art = card.querySelector<HTMLElement>(".project-card-art");
          if (art) {
            gsap.fromTo(
              art.querySelectorAll(
                ".project-card-index, .project-stamp, .project-card-title, .project-card-art-note",
              ),
              {
                yPercent: 45,
                opacity: 0,
                rotateX: -16,
                filter: "blur(5px)",
              },
              {
                yPercent: 0,
                opacity: 1,
                rotateX: 0,
                filter: "blur(0px)",
                stagger: 0.09,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontalTween,
                  start: "left 82%",
                  end: "left 38%",
                  scrub: 0.7,
                },
              },
            );
            const glow = art.querySelector<HTMLElement>(".project-card-glow");
            if (glow) {
              gsap.fromTo(
                glow,
                { opacity: 0, scale: 0.5 },
                {
                  opacity: 1,
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: horizontalTween,
                    start: "left 85%",
                    end: "left 40%",
                    scrub: true,
                  },
                },
              );
            }
          }
        });

        const endCard = root.querySelector<HTMLElement>(".work-end-card");
        if (endCard) {
          gsap.fromTo(
            endCard,
            { rotateY: -24, rotateZ: 4, y: 48, opacity: 0.35, scale: 0.9 },
            {
              rotateY: 0,
              rotateZ: 0,
              y: 0,
              opacity: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: endCard,
                containerAnimation: horizontalTween,
                start: "left 92%",
                end: "left 38%",
                scrub: 0.8,
              },
            },
          );
        }
      }

      const about = root.querySelector<HTMLElement>(".about");
      if (about) {
        const capabilities = gsap.utils.toArray<HTMLElement>(
          ".about-capabilities span:not(:first-child)",
        );
        gsap.from(capabilities, {
          y: 18,
          opacity: 0,
          scale: 0.85,
          stagger: 0.1,
          duration: 0.7,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".about-capabilities",
            start: "top 88%",
            once: true,
          },
        });
        gsap.fromTo(
          ".about-note-icon",
          { rotate: -90, scale: 0.4 },
          {
            rotate: 0,
            scale: 1,
            ease: "elastic.out(1, 0.55)",
            scrollTrigger: {
              trigger: about,
              start: "top 72%",
              end: "top 28%",
              scrub: 0.6,
            },
          },
        );
      }

      gsap.to(".ticker-track", {
        xPercent: -50,
        duration: 13,
        ease: "none",
        repeat: -1,
      });
      gsap.to(".ticker-group i", {
        rotate: 360,
        duration: 5,
        ease: "none",
        repeat: -1,
        stagger: 0.6,
        scrollTrigger: {
          trigger: ".ticker",
          start: "top bottom",
          end: "bottom top",
          toggleActions: "play pause resume pause",
        },
      });
    }, root);

    const hero = root.querySelector<HTMLElement>(".hero");
    const heroCopy = root.querySelector<HTMLElement>(".hero-copy");
    const projectCards = gsap.utils.toArray<HTMLElement>(".project-card-art");
    const storyVisuals = gsap.utils.toArray<HTMLElement>(".story-visual");
    const onHeroPointerMove = (event: PointerEvent) => {
      if (
        reducedMotion ||
        !hero ||
        !heroCopy ||
        event.pointerType !== "mouse"
      ) {
        return;
      }
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      hero.style.setProperty("--pointer-x", `${x * 100}%`);
      hero.style.setProperty("--pointer-y", `${y * 100}%`);
      gsap.to(heroCopy, {
        x: (x - 0.5) * 18,
        y: (y - 0.5) * 12,
        duration: 0.55,
        ease: "power3.out",
        overwrite: true,
      });
    };
    const onHeroPointerLeave = () => {
      if (reducedMotion || !hero || !heroCopy) return;
      gsap.to(heroCopy, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.6)",
        overwrite: true,
      });
    };
    const onHeroPointerDown = (event: PointerEvent) => {
      if (!hero || event.button !== 0 || reducedMotion) return;
      gsap.fromTo(
        hero,
        { "--hero-flare": 0 },
        {
          "--hero-flare": 1,
          duration: 0.2,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
          overwrite: true,
        },
      );
    };
    const cardCleanups = projectCards.map((card) => {
      const onCardPointerMove = (event: PointerEvent) => {
        if (reducedMotion || event.pointerType !== "mouse") return;
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty("--card-x", `${x * 100}%`);
        card.style.setProperty("--card-y", `${y * 100}%`);
        card.style.setProperty("--tilt-x", `${(x - 0.5) * 9}deg`);
        card.style.setProperty("--tilt-y", `${(0.5 - y) * 9}deg`);
      };
      const onCardPointerLeave = () => {
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
        card.style.removeProperty("--press-scale");
        card.style.removeProperty("--card-x");
        card.style.removeProperty("--card-y");
      };
      const onCardPointerDown = (event: PointerEvent) => {
        if (!reducedMotion && event.button === 0) {
          card.style.setProperty("--press-scale", "0.975");
        }
      };
      const onCardPointerUp = () =>
        card.style.removeProperty("--press-scale");

      card.addEventListener("pointermove", onCardPointerMove);
      card.addEventListener("pointerleave", onCardPointerLeave);
      card.addEventListener("pointerdown", onCardPointerDown);
      card.addEventListener("pointerup", onCardPointerUp);
      return () => {
        card.removeEventListener("pointermove", onCardPointerMove);
        card.removeEventListener("pointerleave", onCardPointerLeave);
        card.removeEventListener("pointerdown", onCardPointerDown);
        card.removeEventListener("pointerup", onCardPointerUp);
      };
    });
    const visualCleanups = storyVisuals.map((visual) => {
      const light = visual.querySelector<HTMLElement>(".visual-cursor-light");
      const onVisualPointerMove = (event: PointerEvent) => {
        if (reducedMotion || event.pointerType !== "mouse") return;
        const bounds = visual.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        visual.style.setProperty("--visual-x", `${x * 100}%`);
        visual.style.setProperty("--visual-y", `${y * 100}%`);
      };
      const onVisualPointerDown = (event: PointerEvent) => {
        if (
          reducedMotion ||
          event.pointerType !== "mouse" ||
          event.button !== 0 ||
          !light
        ) {
          return;
        }
        const bounds = visual.getBoundingClientRect();
        light.style.transformOrigin = `${event.clientX - bounds.left}px ${
          event.clientY - bounds.top
        }px`;
        gsap.fromTo(
          light,
          { opacity: 0.25, scale: 0.35 },
          {
            opacity: 1,
            scale: 1.6,
            duration: 0.65,
            ease: "power2.out",
            onComplete: () =>
              gsap.set(light, { clearProps: "transform,opacity" }),
          },
        );
      };
      const onVisualPointerLeave = () => {
        visual.style.removeProperty("--visual-x");
        visual.style.removeProperty("--visual-y");
      };
      visual.addEventListener("pointermove", onVisualPointerMove);
      visual.addEventListener("pointerdown", onVisualPointerDown);
      visual.addEventListener("pointerleave", onVisualPointerLeave);
      return () => {
        visual.removeEventListener("pointermove", onVisualPointerMove);
        visual.removeEventListener("pointerdown", onVisualPointerDown);
        visual.removeEventListener("pointerleave", onVisualPointerLeave);
        if (light) gsap.killTweensOf(light);
      };
    });
    hero?.addEventListener("pointermove", onHeroPointerMove);
    hero?.addEventListener("pointerleave", onHeroPointerLeave);
    hero?.addEventListener("pointerdown", onHeroPointerDown);

    const introAnimation = reducedMotion
      ? null
      : animate(".hero-scene-index", {
          opacity: [0, 1],
          y: [12, 0],
          delay: stagger(45, { start: 850 }),
          duration: 700,
          ease: "out(3)",
        });

    return () => {
      context.revert();
      introAnimation?.cancel();
      hero?.removeEventListener("pointermove", onHeroPointerMove);
      hero?.removeEventListener("pointerleave", onHeroPointerLeave);
      hero?.removeEventListener("pointerdown", onHeroPointerDown);
      cardCleanups.forEach((cleanup) => cleanup());
      visualCleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <main
      ref={rootRef}
      className="portfolio min-h-screen"
      dir="ltr"
      lang={language}
    >
      <div className="reading-progress" aria-hidden="true">
        <div ref={progressRef} className="reading-progress-bar" />
      </div>
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label={text.home}>
          <span className="brand-wordmark">mehrabdev.ir</span>
        </a>
        <span className="header-note">{text.header}</span>
        <span className="availability">
          <span className="availability-dot" />
          <span>{text.availability}</span>
          <span className="availability-arrow">↗</span>
        </span>
        <button
          className="language-toggle"
          type="button"
          lang={isPersian ? "en" : "fa"}
          aria-label={text.toggleLabel}
          onClick={() => setLanguage(isPersian ? "en" : "fa")}
        >
          {isPersian ? "EN" : "فارسی"}
        </button>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-scene">
          <SceneField />
          <div className="hero-orbit" aria-hidden="true">
            <span className="hero-orbit-label">
              {isPersian ? "کدنویسی خلاق · ۲۰۲۶" : "CREATIVE CODE · 2026"}
            </span>
          </div>
          <span className="hero-spark hero-spark--one" />
          <span className="hero-spark hero-spark--two" />
          <span className="hero-spark hero-spark--three" />
          <span className="hero-scene-index">{text.sceneIndex}</span>
        </div>
        <div className="hero-copy">
          <p className="eyebrow hero-detail">
            <span className="eyebrow-line" />
            {text.heroEyebrow}
          </p>
          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-mask">
              <span className="hero-title-line">{text.heroOne}</span>
            </span>
            <span className="hero-title-mask hero-title-mask--second">
              <span className="hero-title-line hero-title-line--outline">
                {text.heroTwo}
              </span>
            </span>
            <span className="hero-title-mask">
              <span className="hero-title-line">
                <span className="hero-title--italic">{text.heroThree}</span>
                {text.heroFour}
                <span className="title-period">{isPersian ? "!" : "."}</span>
              </span>
            </span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-description hero-detail">
              {text.description}
            </p>
            <a className="round-link hero-detail" href="#work" aria-label={text.explore}>
              <span className="scroll-word">{withLineBreaks(text.scroll)}</span>
              <span className="round-link-arrow">↓</span>
            </a>
          </div>
          <div className="hero-side-note hero-detail">
            <span>{isPersian ? "طراحی × کد × حرکت" : "DESIGN × CODE × MOTION"}</span>
            <span>{isPersian ? "۳۵° ۴۱′ شمالی — جایی در اینترنت" : "35° 41' N — SOMEWHERE ONLINE"}</span>
          </div>
        </div>
      </section>

      <section className="intro-band" aria-label={isPersian ? "معرفی" : "Introduction"}>
        <div className="intro-band-top">
          <span className="eyebrow reveal">{text.notTemplate}</span>
          <span className="intro-band-index reveal">[ 001 — 003 ]</span>
        </div>
        <div className="intro-statement reveal">
          <span className="intro-statement-symbol">✳</span>
          <p>
            {text.statementStart}<em>{text.ordinary}</em>
            {text.statementEnd}<strong>{text.feel}</strong>
          </p>
          <span className="intro-statement-side">{withLineBreaks(text.introSide)}</span>
        </div>
        <div className="intro-bottom reveal">
          <span>{text.independent}</span>
          <span>{text.curious}</span>
          <span>{text.stay}</span>
        </div>
      </section>

      <section className="story" aria-label={isPersian ? "چطور وب را زنده می‌کنم" : "How I make the web feel alive"}>
        <div className="story-stage">
          <div className="story-topline">
            <span className="eyebrow">{text.storyLabel}</span>
            <span className="story-page-number">
              0<span className="story-counter">1</span> / 03
            </span>
          </div>
          <div className="story-panels">
            <article className="story-panel story-panel--one">
              <div className="story-visual story-visual--one">
                <span className="visual-cursor-light" aria-hidden="true" />
                <div className="visual-orbit visual-orbit--one" />
                <div className="visual-orbit visual-orbit--two" />
                <div className="visual-orbit visual-orbit--three" />
                <span className="visual-glyph">↗</span>
                <span className="visual-caption">{text.storyOneCaption}</span>
              </div>
              <div className="story-copy">
                <span className="story-number">{text.storyOneLabel}</span>
                <h2>{withLineBreaks(text.storyOneTitle)}<em>{text.storyOneEm}</em></h2>
                <p>{text.storyOne}</p>
              </div>
            </article>
            <article className="story-panel story-panel--two">
              <div className="story-visual story-visual--two">
                <span className="visual-cursor-light" aria-hidden="true" />
                <span className="visual-sun" />
                <span className="visual-disc visual-disc--one" />
                <span className="visual-disc visual-disc--two" />
                <span className="visual-caption">{text.storyTwoCaption}</span>
              </div>
              <div className="story-copy">
                <span className="story-number">{text.storyTwoLabel}</span>
                <h2>{withLineBreaks(text.storyTwoTitle)}<em>{text.storyTwoEm}</em></h2>
                <p>{text.storyTwo}</p>
              </div>
            </article>
            <article className="story-panel story-panel--three">
              <div className="story-visual story-visual--three">
                <span className="visual-cursor-light" aria-hidden="true" />
                <span className="visual-spark">✳</span>
                <span className="visual-ring visual-ring--one" />
                <span className="visual-ring visual-ring--two" />
                <span className="visual-caption">{text.storyThreeCaption}</span>
              </div>
              <div className="story-copy">
                <span className="story-number">{text.storyThreeLabel}</span>
                <h2>{withLineBreaks(text.storyThreeTitle)}<em>{text.storyThreeEm}</em></h2>
                <p>{text.storyThree}</p>
              </div>
            </article>
          </div>
          <span className="story-asterisk" aria-hidden="true">✳</span>
          <span className="story-bottom-note">{text.storyFooter}</span>
        </div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-heading">
        <div className="work-shell">
          <div className="work-heading">
            <div>
              <span className="eyebrow reveal">{text.workEyebrow}</span>
              <h2 id="work-heading" className="work-title reveal">
                {text.workTitle}<em>{text.workEm}</em>
              </h2>
            </div>
            <span className="work-direction reveal">{withLineBreaks(text.workDirection)}</span>
          </div>
          <div className="work-track">
            {projects.map((project) => (
              <article
                className={`project-card ${project.className}`}
                key={project.number}
                aria-label={
                  isPersian
                    ? `${project.title.replace("\n", " ")} — یک پروژه مفهومی`
                    : `${project.title.replace("\n", " ")} — conceptual project`
                }
              >
                <div className="project-card-art">
                  <span className="project-card-glow" aria-hidden="true" />
                  <span className="project-card-index">{text.projectIndex} / {project.number}</span>
                  <span className="project-stamp">{isPersian ? project.stampFa : project.stamp}</span>
                  <span className="project-card-title">{project.title}</span>
                  <span className="project-card-art-note">{text.projectNote}</span>
                </div>
                <div className="project-card-meta">
                  <span>{isPersian ? project.typeFa : project.type}</span>
                  <span>{project.year} <i>↗</i></span>
                </div>
              </article>
            ))}
            <div className="work-end-card">
              <span className="work-end-star">✳</span>
              <p>{withLineBreaks(text.yours)}</p>
              <span className="work-end-note">{text.next} <span>✳</span></span>
            </div>
          </div>
          <div className="work-foot">
            <span>{text.workFoot}</span>
            <span>{text.keepGoing} <b>↓</b></span>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label={text.tickerLabel}>
        <div className="ticker-track" aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => (
            <span className="ticker-group" key={index}>
              {text.ticker} <i>✳</i> {text.tickerTwo} <i>✳</i> {text.tickerThree} <i>✳</i>
            </span>
          ))}
        </div>
      </section>

      <section className="about" aria-labelledby="about-heading">
        <div className="about-top">
          <span className="eyebrow reveal">{text.aboutLabel}</span>
          <span className="about-index reveal">{isPersian ? "مهراب — ۲۰۲۶" : "MEHRAB — 2026"}</span>
        </div>
        <div className="about-body">
          <h2 id="about-heading" className="about-title reveal">
            {withLineBreaks(text.aboutTitle)}<em>{text.aboutEm}</em>
          </h2>
          <div className="about-note reveal">
            <span className="about-note-icon">✳</span>
            <p>{text.aboutText}</p>
            <span className="about-signoff">{text.aboutSignoff}</span>
          </div>
        </div>
        <div className="about-capabilities reveal">
          <span>{text.capabilities}</span>
          <span>{text.capabilitiesOne}</span>
          <span>{text.capabilitiesTwo}</span>
          <span>{text.capabilitiesThree}</span>
          <span>{text.capabilitiesFour}</span>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">mehrabdev.ir</a>
        <span>{text.made}</span>
        <a href="#home" className="back-top">{text.backTop}</a>
        <span>{text.copyright}</span>
      </footer>
    </main>
  );
}
