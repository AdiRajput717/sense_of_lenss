"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const polaroidImages = [
  {
    src: "/images/services/1.jpg",
    className: "hp-1",
    depth: 0.5,
  },
  {
    src: "/images/services/2.jpg",
    className: "hp-2",
    depth: 0.8,
  },
  {
    src: "/images/services/3.jpg",
    className: "hp-3",
    depth: 0.6,
  },
  {
    src: "/images/services/4.jpg",
    className: "hp-4",
    depth: 0.9,
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const heroDecor = ".h-polaroid, .hero-camera";

    /* ========================================================
       REDUCED MOTION
       ======================================================== */

    if (reduceMotion) {
      gsap.set(".reveal-up", {
        opacity: 1,
        y: 0,
      });

      gsap.set(heroDecor, {
        opacity: 1,
      });

      return;
    }

    /* ========================================================
       HERO REVEAL
       ======================================================== */

    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
      delay: 0.15,
    });

    tl.to(".hero-h1", {
      opacity: 1,
      y: 0,
      duration: 0.9,
    })
      .to(
        ".hero-tagline",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.55"
      )
      .to(
        ".hero-actions",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.6"
      )
      .fromTo(
        heroDecor,
        {
          opacity: 0,
          y: 30,
          scale: 0.85,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "back.out(1.5)",
        },
        "-=1"
      );

    /* ========================================================
       IDLE FLOAT
       ======================================================== */

    const floatTweens: gsap.core.Tween[] = [];

    gsap
      .utils
      .toArray<HTMLElement>(heroDecor)
      .forEach((element, index) => {
        const tween = gsap.to(element, {
          y: "+=12",
          duration: 2.6 + index * 0.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.25,
        });

        floatTweens.push(tween);
      });

    /* ========================================================
       MOUSE PARALLAX
       ======================================================== */

    const section = sectionRef.current;

    let mouseMoveHandler:
      | ((event: MouseEvent) => void)
      | null = null;

    if (
      section &&
      window.matchMedia("(hover: hover)").matches
    ) {
      mouseMoveHandler = (event: MouseEvent) => {
        const centerX = window.innerWidth / 2;

        const deltaX =
          (event.clientX - centerX) / centerX;

        gsap
          .utils
          .toArray<HTMLElement>(heroDecor)
          .forEach((element) => {
            const depth = parseFloat(
              element.dataset.depth || "0.5"
            );

            gsap.to(element, {
              x: deltaX * 16 * depth,
              duration: 0.6,
              ease: "power2.out",
              overwrite: "auto",
            });
          });
      };

      section.addEventListener(
        "mousemove",
        mouseMoveHandler
      );
    }

    /* ========================================================
       CLEANUP
       ======================================================== */

    return () => {
      tl.kill();

      floatTweens.forEach((tween) => {
        tween.kill();
      });

      if (section && mouseMoveHandler) {
        section.removeEventListener(
          "mousemove",
          mouseMoveHandler
        );
      }

      gsap.killTweensOf(heroDecor);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="
        relative
        flex
        items-center
        justify-center
        overflow-hidden
        min-h-[90svh]
        max-md:min-h-[45svh]
      "
      style={{
        padding: "85px var(--edge) 50px",
      }}
    >
      <div
        className="relative z-3 mx-auto text-center"
        style={{
          maxWidth: "1175px",
        }}
      >
        {/* ====================================================
            FLOATING POLAROIDS + CAMERA
            ==================================================== */}

        <div className="hero-polaroids relative h-0">

          {/* Polaroid 1 — upper left */}
          <figure
            className="h-polaroid hp-1"
            data-depth="0.5"
          >
            <img
              src={polaroidImages[0].src}
              alt=""
              draggable={false}
            />
          </figure>

          {/* Polaroid 2 — upper center */}
          <figure
            className="h-polaroid hp-2"
            data-depth="0.8"
          >
            <img
              src={polaroidImages[1].src}
              alt=""
              draggable={false}
            />
          </figure>

          {/* Camera */}
          <span
            className="hero-camera"
            data-depth="0.3"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 64 48"
              width="52"
              height="40"
              role="presentation"
            >
              <rect
                x="1"
                y="10"
                width="62"
                height="36"
                rx="4"
                fill="#161616"
              />

              <rect
                x="20"
                y="2"
                width="18"
                height="10"
                rx="2"
                fill="#161616"
              />

              <circle
                cx="32"
                cy="29"
                r="13"
                fill="#FAF6EE"
              />

              <circle
                cx="32"
                cy="29"
                r="9"
                fill="#161616"
              />

              <circle
                cx="32"
                cy="29"
                r="4"
                fill="#4A4038"
              />

              <circle
                cx="53"
                cy="18"
                r="2.4"
                fill="#FAF6EE"
              />
            </svg>
          </span>

          {/* Polaroid 3 — lower left / center */}
          <figure
            className="h-polaroid hp-3"
            data-depth="0.6"
          >
            <img
              src={polaroidImages[2].src}
              alt=""
              draggable={false}
            />
          </figure>

          {/* Polaroid 4 — upper right */}
          <figure
            className="h-polaroid hp-4"
            data-depth="0.9"
          >
            <img
              src={polaroidImages[3].src}
              alt=""
              draggable={false}
            />
          </figure>

        </div>

        {/* ====================================================
            HEADLINE
            ==================================================== */}

        <h1
          className="
            hero-h1
            reveal-up
            uppercase
            text-ink
            leading-[0.94]
            tracking-[-0.01em]
          "
          style={{
            fontSize: "clamp(2.6rem, 9vw, 6.2rem)",
            fontFamily: "var(--font-headline)",
          }}
        >
          Sense Of Lenss Photography

          <span
            className="
              inline-flex
              items-center
              justify-center
              bg-ink
              text-ivory
              rounded-full
              align-middle
              select-none
              ml-2
            "
            style={{
              width: "0.64em",
              height: "0.64em",
              fontSize: "0.32em",
              verticalAlign: "super",
              transform: "translateY(-0.1em)",
            }}
          >
            <span
              className="
                font-sans
                font-bold
                text-[0.62em]
                leading-none
              "
            >
              R
            </span>
          </span>
        </h1>

        {/* ====================================================
            TAGLINE
            ==================================================== */}

        <p
          className="
            hero-tagline
            reveal-up
            font-body
            text-[1.05rem]
            text-ink-soft
            mt-[20px]
            mb-10
          "
          style={{
            marginTop: "20px",
          }}
        >
          Wedding Photographer & Films
        </p>

        {/* ====================================================
            CTA BUTTONS
            ==================================================== */}

        <div
          className="
            hero-actions
            reveal-up
            pt-7
            flex
            gap-4
            justify-center
            flex-wrap
          "
        >
          <a
            href="#portfolio"
            className="
              font-body
              text-[0.82rem]
              font-medium
              tracking-[0.03em]
              px-7
              py-[15px]
              rounded-[2px]
              inline-block
              transition-all
              duration-250
              ease-in-out
              bg-maroon
              text-white
              hover:bg-maroon-deep
            "
            style={{
              color: "ivory",
            }}
          >
            View Weddings
          </a>

          <a
            href="#enquire"
            className="
              font-body
              text-[0.82rem]
              font-medium
              tracking-[0.03em]
              px-7
              py-[15px]
              rounded-[2px]
              inline-block
              transition-all
              duration-250
              ease-in-out
              border
              border-ink-soft
              text-ink
              hover:border-ink
              hover:bg-ink/4
            "
          >
            Plan Your Date
          </a>
        </div>
      </div>
    </section>
  );
}