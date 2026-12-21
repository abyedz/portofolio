"use client";

import { useEffect } from "react";
import type { Lang } from "./content";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function PortfolioMotion({ lang }: { lang: Lang }) {
  useEffect(() => {
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(refresh);
  }, [lang]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cleanupHandlers: Array<() => void> = [];
    const clock = document.getElementById("clock");
    const clock2 = document.getElementById("clock2");
    const updateClock = () => {
      const time = new Date().toLocaleTimeString("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
      });
      if (clock) clock.textContent = time;
      if (clock2) clock2.textContent = time;
    };
    updateClock();
    const clockTimer = window.setInterval(updateClock, 15000);

    const statement = document.querySelector<HTMLElement>(".statement");
    const getWords = () => Array.from(document.querySelectorAll<HTMLElement>("#split .w"));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slider = document.getElementById("slider");
    const slide = (dir: number) => {
      if (!slider) return;
      const sign = getComputedStyle(slider).direction === "rtl" ? -1 : 1;
      slider.scrollBy({ left: sign * dir * Math.max(300, slider.clientWidth * 0.8), behavior: reduced ? "auto" : "smooth" });
    };
    const prev = document.getElementById("slPrev");
    const next = document.getElementById("slNext");
    const onPrev = () => slide(-1);
    const onNext = () => slide(1);
    prev?.addEventListener("click", onPrev);
    next?.addEventListener("click", onNext);
    if (slider) {
      // keep playing even when the pointer rests on the slider; only back off briefly after a manual interaction
      let pausedUntil = 0;
      const touched = () => (pausedUntil = Date.now() + 6000);
      ["pointerdown", "wheel", "touchstart", "keydown"].forEach((name) => slider.addEventListener(name, touched, { passive: true }));
      prev?.addEventListener("click", touched);
      next?.addEventListener("click", touched);
      const autoTimer = window.setInterval(() => {
        if (Date.now() < pausedUntil || document.hidden) return;
        const atEnd = Math.abs(slider.scrollLeft) + slider.clientWidth >= slider.scrollWidth - 4;
        if (atEnd) slider.scrollTo({ left: 0, behavior: reduced ? "auto" : "smooth" });
        else slide(1);
      }, 3000);
      cleanupHandlers.push(() => window.clearInterval(autoTimer));
    }
    cleanupHandlers.push(() => {
      prev?.removeEventListener("click", onPrev);
      next?.removeEventListener("click", onNext);
    });

    let lenis: Lenis | null = null;
    let animationContext: gsap.Context | null = null;
    let rafCallback: ((time: number) => void) | null = null;
    let scrollUpdate = () => {};
    const topLink = document.getElementById("toTop");
    const onTopClick = (event: MouseEvent) => {
      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.6 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    topLink?.addEventListener("click", onTopClick);
    if (topLink) cleanupHandlers.push(() => topLink.removeEventListener("click", onTopClick));

    const cleanup = () => {
      window.clearInterval(clockTimer);
      cleanupHandlers.forEach((removeHandler) => removeHandler());
      if (animationContext) animationContext.revert();
      if (lenis) {
        lenis.off("scroll", scrollUpdate);
        lenis.destroy();
      }
      if (rafCallback) gsap.ticker.remove(rafCallback);
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      document.querySelectorAll<HTMLElement>(".line > span, .fade-in").forEach((element) => {
        element.style.transform = "none";
        element.style.opacity = "1";
      });
      getWords().forEach((word) => {
        word.classList.add("lit");
        word.style.color = word.classList.contains("hl") ? "var(--accent)" : "var(--text)";
      });
      return cleanup;
    }

    lenis = new Lenis({ lerp: 0.1 });
    scrollUpdate = () => ScrollTrigger.update();
    lenis.on("scroll", scrollUpdate);
    rafCallback = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    animationContext = gsap.context(() => {
      const ease = "expo.out";

      gsap.set("#hPerson", { opacity: 0, y: 80 });
      gsap
        .timeline({ delay: 0.15 })
        .to("#hBack .line > span", { y: 0, duration: 1.3, ease })
        .to("#hPerson", { opacity: 1, y: 0, duration: 1.4, ease }, 0.25)
        .to("#headline .line > span", { y: 0, duration: 1.1, ease, stagger: 0.09 }, 0.45)
        .to(".fade-in", { opacity: 1, y: 0, duration: 0.9, ease, stagger: 0.08 }, 0.8);

      const heroScroll = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.to("#hBack", {
        y: () => window.innerHeight * 0.55,
        ease: "none",
        scrollTrigger: heroScroll,
      });
      gsap.to("#hPerson", {
        y: () => window.innerHeight * 0.22,
        ease: "none",
        scrollTrigger: heroScroll,
      });
      gsap.to("#hFront", {
        y: () => -window.innerHeight * 0.12,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...heroScroll, end: "70% top" },
      });

      const hero = document.querySelector<HTMLElement>(".hero");
      if (window.matchMedia("(hover: hover) and (min-width: 861px)").matches && hero) {
        const layers = [
          { selector: "#hBack", distance: -14 },
          { selector: "#hPerson", distance: 10 },
          { selector: "#hFront", distance: 20 },
        ].map(({ selector, distance }) => ({
          setX: gsap.quickTo(selector, "x", { duration: 1, ease: "power3" }),
          distance,
        }));
        const onPointerMove = (event: MouseEvent) => {
          const normalizedX = event.clientX / window.innerWidth - 0.5;
          layers.forEach(({ setX, distance }) => setX(normalizedX * distance * 2));
        };
        hero.addEventListener("mousemove", onPointerMove);
        cleanupHandlers.push(() => hero.removeEventListener("mousemove", onPointerMove));
      }

      if (statement) {
        ScrollTrigger.create({
          trigger: statement,
          start: "top 80%",
          end: "bottom 45%",
          scrub: true,
          onUpdate: (trigger) => {
            const words = getWords();
            const activeCount = Math.round(trigger.progress * words.length);
            words.forEach((word, index) => {
              const active = index < activeCount;
              word.classList.toggle("lit", active);
              word.style.color = active
                ? word.classList.contains("hl")
                  ? "var(--accent)"
                  : "var(--text)"
                : "";
            });
          },
        });
      }

      const nextTitle = document.querySelector<HTMLElement>(".next h2");
      if (nextTitle) {
        ScrollTrigger.create({
          trigger: ".next",
          start: "top 70%",
          end: "top 20%",
          scrub: true,
          onUpdate: (trigger) => {
            nextTitle.style.color = `color-mix(in srgb, var(--text) ${Math.round(trigger.progress * 100)}%, var(--dim))`;
          },
        });
      }

      const cards = Array.from(document.querySelectorAll<HTMLElement>(".card"));
      cards.forEach((card, index) => {
        const visual = card.querySelector<HTMLElement>(".shot img, .shot b");
        if (visual) {
          gsap.fromTo(
            visual,
            { yPercent: 18 },
            {
              yPercent: -18,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
        const nextCard = cards[index + 1];
        if (!nextCard) return;
        gsap
          .timeline({
            scrollTrigger: { trigger: nextCard, start: "top bottom", end: "top 76px", scrub: true },
          })
          .to(card, { scale: 0.92, ease: "none" }, 0)
          .to(card.querySelector(".shade"), { opacity: 0.6, ease: "none" }, 0);
      });

      if (document.querySelector(".research")) {
        const planes = Array.from(document.querySelectorAll<HTMLElement>(".pl"));
        const layers = Array.from(document.querySelectorAll<HTMLElement>(".ll"));
        const gap = window.matchMedia("(max-width: 860px)").matches ? 64 : 118;
        planes.forEach((plane, index) => gsap.set(plane, { y: (1 - index) * 10, zIndex: index }));
        const setLayer = (activeIndex: number) => {
          planes.forEach((plane, index) => {
            plane.classList.toggle("on", index === activeIndex);
            plane.classList.toggle("shown", index <= activeIndex);
          });
          layers.forEach((layer, index) => layer.classList.toggle("on", index === activeIndex));
        };
        setLayer(-1);
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".research",
              start: "top top",
              end: "+=220%",
              pin: ".research-inner",
              scrub: true,
              onUpdate: (trigger) =>
                setLayer(
                  trigger.progress < 0.12
                    ? -1
                    : Math.min(2, Math.floor(((trigger.progress - 0.12) / 0.88) * 3)),
                ),
            },
          })
          .to(planes, { y: (index: number) => (1 - index) * gap, ease: "power2.inOut", duration: 0.45 }, 0.05)
          .to({}, { duration: 0.5 });

      }

      gsap.to("#ctaHead .line > span", {
        y: 0,
        duration: 1.1,
        ease,
        stagger: 0.1,
        scrollTrigger: { trigger: ".cta", start: "top 65%" },
      });
      gsap.from(".foot-mark", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease,
        scrollTrigger: { trigger: ".site-foot", start: "top 85%" },
      });
    });

    return cleanup;
  }, []);

  return null;
}
