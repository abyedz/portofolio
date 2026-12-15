"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function PortfolioMotion() {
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

    const statement = document.getElementById("split");
    if (statement && statement.dataset.splitWords !== "true") {
      const fragment = document.createDocumentFragment();
      statement.childNodes.forEach((node) => {
        const highlighted = node instanceof HTMLElement && node.hasAttribute("data-hl");
        (node.textContent ?? "").split(/(\s+)/).forEach((text) => {
          if (!text) return;
          if (/^\s+$/.test(text)) {
            fragment.append(text);
            return;
          }
          const word = document.createElement("span");
          word.className = `w${highlighted ? " hl" : ""}`;
          word.textContent = text;
          fragment.append(word);
        });
      });
      statement.replaceChildren(fragment);
      statement.dataset.splitWords = "true";
    }

    const words = Array.from(document.querySelectorAll<HTMLElement>("#split .w"));
    const logRows = Array.from(document.querySelectorAll<HTMLElement>(".log-row"));
    const filterButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>(".filters button"),
    );
    filterButtons.forEach((button) => {
      const onClick = () => {
        filterButtons.forEach((item) => item.classList.toggle("on", item === button));
        const filter = button.dataset.f;
        logRows.forEach((row) => {
          row.classList.toggle("hide", filter !== "all" && row.dataset.type !== filter);
        });
        ScrollTrigger.refresh();
      };
      button.addEventListener("click", onClick);
      cleanupHandlers.push(() => button.removeEventListener("click", onClick));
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
      words.forEach((word) => {
        word.classList.add("lit");
        word.style.color = word.classList.contains("hl") ? "var(--accent)" : "var(--text)";
      });
      document.querySelectorAll<HTMLElement>(".t-row").forEach((row) => row.classList.add("on"));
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

      gsap.fromTo(
        ".next h2",
        { color: "#C6C2BA" },
        {
          color: "#121314",
          ease: "none",
          scrollTrigger: { trigger: ".next", start: "top 70%", end: "top 20%", scrub: true },
        },
      );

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

      logRows.forEach((row) =>
        gsap.from(row, {
          opacity: 0,
          y: 18,
          duration: 0.7,
          ease,
          scrollTrigger: { trigger: row, start: "top 92%" },
        }),
      );

      const preview = document.getElementById("preview");
      if (preview && window.matchMedia("(hover: hover)").matches) {
        const moveX = gsap.quickTo(preview, "x", { duration: 0.5, ease: "power3" });
        const moveY = gsap.quickTo(preview, "y", { duration: 0.5, ease: "power3" });
        const onPointerMove = (event: MouseEvent) => {
          moveX(event.clientX + 24);
          moveY(event.clientY - 120);
        };
        window.addEventListener("mousemove", onPointerMove);
        cleanupHandlers.push(() => window.removeEventListener("mousemove", onPointerMove));
        logRows.forEach((row) => {
          const onEnter = () => {
            if (row.classList.contains("tbd")) return;
            const initial = preview.querySelector("b");
            if (initial) initial.textContent = row.dataset.init ?? "--";
            preview.classList.add("show");
          };
          const onLeave = () => preview.classList.remove("show");
          row.addEventListener("mouseenter", onEnter);
          row.addEventListener("mouseleave", onLeave);
          cleanupHandlers.push(() => {
            row.removeEventListener("mouseenter", onEnter);
            row.removeEventListener("mouseleave", onLeave);
          });
        });
      }

      gsap.to("#tFill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ".timeline", start: "top 60%", end: "bottom 60%", scrub: true },
      });
      document.querySelectorAll<HTMLElement>(".t-row").forEach((row) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 62%",
          onEnter: () => row.classList.add("on"),
          onLeaveBack: () => row.classList.remove("on"),
        });
      });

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
