
// ==========================================
// RUINED KING — CINEMATIC GSAP ANIMATIONS
// ==========================================

window.addEventListener("load", function () {

    if (typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined") {
        console.error("GSAP or ScrollTrigger failed to load.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ease = "power3.out";

    // ======================================
    // 1. HERO INTRO
    // ======================================

    const hero = gsap.timeline({
        defaults: { ease: ease }
    });

    hero.from(".navbar", {
        y: -80,
        opacity: 0,
        duration: 1.2
    })

    .from(".hero-logo", {
        y: 80,
        scale: 0.85,
        rotationX: 8,
        opacity: 0,
        filter: "blur(8px)",
        transformPerspective: 1000,
        duration: 1.5
    }, "-=0.6")

    .from(".hero-info > *", {
        y: 45,
        opacity: 0,
        filter: "blur(5px)",
        stagger: 0.18,
        duration: 0.9
    }, "-=0.8")

    .from(".trailer-box", {
        x: 100,
        y: 30,
        scale: 0.88,
        rotationY: -8,
        opacity: 0,
        filter: "blur(6px)",
        transformPerspective: 1000,
        duration: 1.3
    }, "-=0.8");


    // ======================================
    // 2. NEWSLETTER REVEAL
    // ======================================

    gsap.from(".newsletter-content", {
        scrollTrigger: {
            trigger: ".newsletter",
            start: "top 85%",
            toggleActions: "play reverse play reverse"
        },
        y: 70,
        scale: 0.92,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.2,
        ease: ease
    });


    // ======================================
    // 3. SECTION HEADING REVEALS
    // ======================================

    gsap.utils.toArray(".section-title h2").forEach(heading => {

        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                toggleActions: "play reverse play reverse"
            },
            y: 60,
            rotationX: -35,
            scale: 0.9,
            opacity: 0,
            transformPerspective: 1000,
            transformOrigin: "center bottom",
            duration: 1.2,
            ease: "power4.out"
        });

    });


    // ======================================
    // 4. CHAMPION CARDS
    // ======================================

    gsap.from(".champion-card", {
        scrollTrigger: {
            trigger: ".champion-grid",
            start: "top 85%",
            toggleActions: "play reverse play reverse"
        },
        y: 80,
        rotationX: 12,
        rotationY: 5,
        scale: 0.88,
        opacity: 0,
        transformPerspective: 1000,
        stagger: {
            each: 0.13,
            from: "start"
        },
        duration: 1.1,
        ease: "power3.out"
    });


    // ======================================
    // 5. RISE AGAINST RUIN
    // ======================================

    gsap.from(".rise-content", {
        scrollTrigger: {
            trigger: ".rise-section",
            start: "top 85%",
            toggleActions: "play reverse play reverse"
        },
        y: 90,
        scale: 0.88,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1.5,
        ease: "power4.out"
    });


    // ======================================
    // 6. REGIONS — ALTERNATING REVEALS
    // ======================================

    gsap.utils.toArray(".region-row").forEach(row => {

        const info = row.querySelector(".region-info");
        const image = row.querySelector(".region-image");
        const reverse = row.classList.contains("reverse");

        const direction = reverse ? 1 : -1;

        if (info) {
            gsap.from(info, {
                scrollTrigger: {
                    trigger: row,
                    start: "top 85%",
                    toggleActions: "play reverse play reverse"
                },
                x: direction * 100,
                y: 25,
                opacity: 0,
                filter: "blur(5px)",
                duration: 1.2,
                ease: "power3.out"
            });
        }

        if (image) {
            gsap.from(image, {
                scrollTrigger: {
                    trigger: row,
                    start: "top 85%",
                    toggleActions: "play reverse play reverse"
                },
                x: direction * -100,
                scale: 0.85,
                opacity: 0,
                duration: 1.4,
                ease: "power3.out"
            });
        }

    });


    // ======================================
    // 7. REFRESH SCROLL TRIGGERS
    // ======================================

    ScrollTrigger.refresh();

    console.log("Ruined King cinematic animations initialized.");

});
