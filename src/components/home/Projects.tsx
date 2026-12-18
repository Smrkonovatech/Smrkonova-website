"use client";
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const PROJECT_ROUTES = [
  "/projects/nazr",
  "/projects/neelachandra",
  "/projects/hiro-guild",
  "/projects/rayara-tamara",
  "/projects/cineartery",
  "/projects/reading-elf",
];

const Projects = () => {
  const router = useRouter();
  const [isHovering, setIsHovering] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Mouse tracking for custom cursor (coordinates in stageRef's local layout space)
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 180, damping: 20, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 180, damping: 20, mass: 0.5 });

  const centerCursor = useCallback(() => {
    if (!stageRef.current) return;
    cursorX.set(stageRef.current.offsetWidth / 2);
    cursorY.set(stageRef.current.offsetHeight / 2);
  }, [cursorX, cursorY]);

  useEffect(() => {
    centerCursor();
    const handleResize = () => {
      if (!isHovering) {
        centerCursor();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [centerCursor, isHovering]);

  useEffect(() => {
    if (activeIndex >= 0 && !isHovering) {
      centerCursor();
    }
  }, [activeIndex, isHovering, centerCursor]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const scaleX = rect.width / stageRef.current.offsetWidth || 1;
    const scaleY = rect.height / stageRef.current.offsetHeight || 1;
    cursorX.set((e.clientX - rect.left) / scaleX);
    cursorY.set((e.clientY - rect.top) / scaleY);
    if (!isHovering) setIsHovering(true);
  };

  const handleStageMouseLeave = () => {
    setIsHovering(false);
    centerCursor();
  };

  const handleStageClick = () => {
    const targetRoute = PROJECT_ROUTES[activeIndex];
    if (targetRoute) {
      router.push(targetRoute);
    }
  };

  useEffect(() => {
    let animId: number | null = null;

    const updateProgress = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollableDistance = rect.height - viewportHeight;

      let latest = 0;
      if (rect.top <= 0 && scrollableDistance > 0) {
        latest = Math.min(1, Math.max(0, -rect.top / scrollableDistance));
      }

      let nextIndex = 5;
      if (latest < 0.107) {
        nextIndex = -1;
      } else if (latest < 0.266) {
        nextIndex = 0;
      } else if (latest < 0.425) {
        nextIndex = 1;
      } else if (latest < 0.584) {
        nextIndex = 2;
      } else if (latest < 0.743) {
        nextIndex = 3;
      } else if (latest < 0.902) {
        nextIndex = 4;
      }
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const onScroll = () => {
      if (animId) cancelAnimationFrame(animId);
      animId = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress);

    const lenis = typeof window !== "undefined" && (window as any).__lenis;
    if (lenis) {
      lenis.on("scroll", onScroll);
    }

    updateProgress();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
      if (lenis) {
        lenis.off("scroll", onScroll);
      }
    };
  }, []);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full relative"
      style={{ height: isMobile ? "870vh" : "calc(830vh / var(--desktop-scale, 1))" }}
    >
      <div
        ref={stageRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        onClick={handleStageClick}
        role={activeIndex >= 0 ? "link" : undefined}
        tabIndex={activeIndex >= 0 ? 0 : undefined}
        onKeyDown={(e) => {
          if (activeIndex >= 0 && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            handleStageClick();
          }
        }}
        className={`sticky top-0 w-full overflow-hidden ${activeIndex >= 0 ? "cursor-pointer" : ""}`}
        style={{ height: isMobile ? "100dvh" : "calc(100vh / var(--desktop-scale, 1))" }}
      >
        <AnimatePresence>
          {activeIndex === 0 && (
            <motion.div
              key="nazr"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center font-sans"
              style={{
                background: 'radial-gradient(104.83% 101.86% at 51.9% 100%, #FE1B97 0%, #FE1B97 60%, #E6007E 100%)'
              }}
            >
              {/* Giant Background Text */}
              <div className="absolute top-[25%] sm:top-[28%] md:top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none select-none z-0">
                <h1
                  className="text-center text-[18vw] md:text-[10vw] font-black font-good-times leading-none m-0 p-0 sm:tracking-tighter md:tracking-[1rem]"
                  style={{ color: '#FFFFFF4D' }}
                >
                  YOU ARE<br />SAFE
                  
                </h1>
              </div>

              {/* Main Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 pt-10 sm:pt-12 md:py-24 pb-28 sm:pb-32 flex flex-col md:flex-row items-center justify-center h-full">

                {/* Left Side: Product Images */}

                <div className="relative w-full md:w-1/2 flex items-center justify-center mt-2 sm:mt-4 md:mt-8 mb-4 sm:mb-6 md:mb-0">
                  <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, type: "spring", delay: 0.1 }}
                    className="relative w-[96%] sm:w-[100%] md:w-[110%] z-30 drop-shadow-2xl md:-ml-[10%]"
                  >
                    <Image
                      src="/images/project/nazr/nazrhome.PNG"
                      alt="Nazr Mobile App"
                      width={1000}
                      height={800}
                      className="w-full h-auto object-contain"
                    />
                  </motion.div>
                </div>

                {/* Right Side: Description */}
                <div className="w-full md:w-1/2 flex flex-col justify-center pt-0 md:pt-45  md:pl-16">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="flex flex-col"
                  >
                    {/* Logo */}
                    <div className="mb-2 md:mb-6">
                      <Image
                        src="/images/projects/logo-nazr.svg"
                        alt="NAZR"
                        width={140}
                        height={40}
                        className="w-[110px] md:w-[140px] h-auto object-contain brightness-0 invert"
                      />
                    </div>


                    {/* Paragraph */}
                    <p className="text-xs sm:text-sm font-medium leading-relaxed text-white/90 max-w-md">
                      Nazr is India’s first women’s safety ecosystem, bringing together safety tools, technology and community. We designed and built its website and app: an online store for its safety products and community, and an app with one-tap SOS that alerts your Trusted Circle with live location, plus Shield Mode, which tracks your journey and raises the alarm if you miss a check-in.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Footer Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="absolute bottom-4 md:bottom-10 left-6 right-6 md:left-12 md:right-12 flex flex-col md:flex-row justify-between items-start md:items-end z-20 gap-3 md:gap-8"
              >
                <div className="text-[9px] md:text-xs tracking-widest text-white/70 uppercase font-bold">
                  INDIA'S FIRST WOMEN’S SAFETY ECOSYSTEM | MUMBAI
                </div>

                <div className="flex gap-3.5 sm:gap-6 md:gap-16">
                  {[
                    { value: "1-TAP SOS", label: "built with live \n location sharing" },
                    { value: "5-MIN CHECK-IN", label: "Shield Mode \n check-in alerts" },
                    { value: "2 PLATFORMS", label: "Website \n and App" }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-[14px] sm:text-[15px] md:text-2xl font-bold text-white mb-1.5 md:mb-1 leading-none">{stat.value}</span>
                      <span className="text-[9px] md:text-xs text-white/60 whitespace-pre-line leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Curve Image */}
              <div className="absolute bottom-0 left-0 w-full h-auto z-1 pointer-events-none">
                <Image
                  src="/images/project/nazr/bottom.svg"
                  alt="Bottom curve"
                  width={1920}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          )}

          {activeIndex === 1 && (
            <motion.div
              key="neelachandra"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex flex-col justify-end font-sans"
              style={{
                background: 'radial-gradient(104.83% 101.86% at 51.9% 100%, #FFA700 0%, #FF7F00 82.43%, #CC5200 100%)'
              }}
            >
              {/* Giant Background Text */}
              <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none select-none z-0">
                <h1
                  className="text-center text-[18vw] md:text-[9vw] font-black font-good-times leading-none m-0 p-0 sm:tracking-tighter md:tracking-[1rem]"
                  style={{ color: '#FFFFFF4D' }}
                >
                  BUILDING<br />TRUST
                </h1>
              </div>

              {/* Main Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-32 pt-24 flex flex-col md:flex-row items-end justify-between h-full mt-auto">
                {/* Left Side: Center Image */}
                <div className="relative w-full md:w-1/2 flex items-end justify-center mb-12 md:mb-0">
                  <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, type: "spring", delay: 0.1 }}
                    className="relative w-[100%] md:w-[110%] z-30 drop-shadow-2xl md:-ml-[10%]"
                  >
                    <Image
                      src="/images/project/neelachandra/center.png"
                      alt="Neelachandra"
                      width={1000}
                      height={800}
                      className="w-full h-auto object-contain"
                    />
                  </motion.div>
                </div>

                {/* Right Side: Description */}
                <div className="w-full md:w-1/2 flex flex-col justify-end md:pl-16 pb-12">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="flex flex-col"
                  >
                    {/* Logo */}
                    <div className="mb-6">
                      <Image
                        src="/images/projects/logo-neela.svg"
                        alt="NEELACHANDRA"
                        width={200}
                        height={60}
                        className="object-contain brightness-0 invert"
                      />
                    </div>

                    {/* Paragraph */}
                    <p className="text-sm font-medium leading-relaxed text-white/90 max-w-md">
                      A complete brand transformation—from an established construction company known through word of mouth to a business with the brand identity, Webflow website, and Google Search visibility to be discovered by its next generation of customers.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Footer Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="absolute bottom-4 md:bottom-10 left-6 right-6 md:left-12 md:right-12 flex flex-col md:flex-row justify-between items-start md:items-end z-20 gap-3 md:gap-8"
              >
                <div className="text-[9px] md:text-xs tracking-widest text-white/70 uppercase font-bold">
                  REAL ESTATE CONSTRUCTION | BENGALURU
                </div>

                <div className="flex gap-4 sm:gap-6 md:gap-14">
                  {[
                    { value: "8-STEP SYSTEM", label: "Discovery to\nActivation" },
                    { value: "GMB & SEO", label: "Restored online\nvisibility" },
                    { value: "4 PLATFORMS", label: "Brand, Webflow,\nGMB & Backend" }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-[14px] sm:text-[15px] md:text-2xl font-bold text-white mb-1 leading-none">{stat.value}</span>
                      <span className="text-[9px] md:text-xs text-white/60 whitespace-pre-line leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Curve Image */}
              <div className="absolute bottom-0 left-0 w-full h-auto z-1 pointer-events-none">
                <Image
                  src="/images/project/neelachandra/bottom.svg"
                  alt="Bottom curve"
                  width={1920}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          )}

          {activeIndex === 2 && (
            <motion.div
              key="hiro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center font-sans"
              style={{
                background: 'radial-gradient(104.83% 101.86% at 51.9% 100%, #1E1E1E 0%, #1E1E1E 82.43%, #121212 100%)'
              }}
            >
              {/* Giant Background Text */}
              <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/1 w-full flex items-center justify-center pointer-events-none select-none z-0">
                <h1
                  className="text-center text-[18vw] md:text-[10vw] font-black font-good-times leading-none m-0 p-0 sm:tracking-tighter md:tracking-[1rem]"
                  style={{ color: '#FFFFFF4D' }}
                >
                  GAMIFIED
                </h1>
              </div>

              {/* Main Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-32 md:py-24 flex flex-col md:flex-row items-center justify-center h-full">
                {/* Left Side: Product Images */}
                <div className="relative w-full md:w-1/2 flex items-center justify-center mb-6 md:mb-0">
                  <div className="relative flex items-center justify-center">
                    {/* Mobile Phones */}
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, type: "spring", delay: 0.1 }}
                      className="relative z-30 drop-shadow-2xl"
                    >
                      <Image
                        src="/images/project/hiro/left.png"
                        alt="Hiro Mobile App"
                        width={434}
                        height={531}
                        className="w-[220px] sm:w-[280px] md:w-[360px] lg:w-[420px] h-auto object-contain"
                        priority
                      />
                    </motion.div>

                    {/* Route Line */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.65, delay: 0.2, type: "spring" }}
                      className="absolute left-[91%] top-[16%] w-[45.6%] z-20 pointer-events-none"
                    >
                      <Image
                        src="/images/project/hiro/right.png"
                        alt="Hiro Route Line"
                        width={198}
                        height={493}
                        className="w-full h-auto object-contain"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Right Side: Description */}
                <div className="w-full md:w-1/2 flex flex-col justify-center pt-0 md:pl-16">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="flex flex-col"
                  >
                    {/* Logo */}
                    <div className="mb-2 md:mb-6">
                      <Image
                        src="/images/projects/logo-hero.svg"
                        alt="HiroGuild"
                        width={180}
                        height={60}
                        className="w-[130px] md:w-[180px] h-auto object-contain"
                      />
                    </div>

                    {/* Paragraph */}
                    <p className="text-xs sm:text-sm font-medium leading-relaxed text-white/90 max-w-md">
                      A custom-built task marketplace designed with dual-user architecture, gamification logic, and progression systems—turning a rough product vision into a structured mobile app experience built from first principles.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Footer Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="absolute bottom-4 md:bottom-10 left-6 right-6 md:left-12 md:right-12 flex flex-col md:flex-row justify-between items-start md:items-end z-20 gap-3 md:gap-8"
              >
                <div className="text-[9px] md:text-xs tracking-widest text-white/70 uppercase font-bold">
                  GAMIFIED TASK MARKETPLACE | PRODUCT DESIGN
                </div>

                <div className="flex gap-4 sm:gap-6 md:gap-14">
                  {[
                    { value: "DUAL-USER", label: "Two distinct\nuser journeys" },
                    { value: "8 DISCIPLINES", label: "Research to\nDesign System" },
                    { value: "4 PILLARS", label: "App Design, UX,\nStrategy & Research" }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-[14px] sm:text-[15px] md:text-2xl font-bold text-white mb-1 leading-none">{stat.value}</span>
                      <span className="text-[9px] md:text-xs text-white/60 whitespace-pre-line leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Curve Image */}
              <div className="absolute bottom-0 left-0 w-full h-auto z-1 pointer-events-none">
                <Image
                  src="/images/project/hiro/bottom.svg"
                  alt="Bottom curve"
                  width={1920}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          )}

          {activeIndex === 3 && (
            <motion.div
              key="rayara"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center font-sans"
              style={{
                background: 'radial-gradient(104.83% 101.86% at 51.9% 100%, #606016 0%, #606016 82.43%, #2B2D12 100%)'
              }}
            >
              {/* Giant Background Text */}
              <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none select-none z-0">
                <h1
                  className="text-center text-[18vw] md:text-[9vw] font-black font-good-times leading-none m-0 p-0 sm:tracking-tighter md:tracking-[1rem]"
                  style={{ color: '#FFFFFF4D' }}
                >
                  TIMELESS<br />TASTE
                </h1>
              </div>

              {/* Main Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-32 md:py-24 flex flex-col md:flex-row items-center justify-center h-full">
                {/* Left Side: Product Images */}
                <div className="relative w-full md:w-1/2 flex items-center justify-center mt-2 sm:mt-4 md:mt-12 mb-4 sm:mb-6 md:mb-0">
                  <div className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[480px] lg:max-w-[521px] aspect-[521/495]">
                    
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, type: "spring", delay: 0.1 }}
                      className="absolute left-0 top-0 w-[67.75%] h-[70.71%] z-20 drop-shadow-2xl"
                    >
                      <Image
                        src="/images/project/rayara/left.png"
                        alt="Rayara Tamara Plate"
                        width={353}
                        height={350}
                        className="w-full h-full object-contain"
                        priority
                      />
                    </motion.div>

                   
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.2, type: "spring" }}
                      className="absolute left-[7.49%] top-[37.37%] w-[92.51%] h-[62.63%] z-30 drop-shadow-2xl"
                    >
                      <Image
                        src="/images/project/rayara/right.png"
                        alt="Rayara Tamara Box"
                        width={482}
                        height={310}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Right Side: Description */}
                <div className="w-full md:w-1/2 flex flex-col justify-center pt-0 md:pt-48 md:pl-16">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="flex flex-col"
                  >
                    {/* Logo */}
                    <div className="mb-2 md:mb-6">
                      <Image
                        src="/images/project/rayara/logo.svg"
                        alt="RAYARA TAMARA"
                        width={240}
                        height={60}
                        className="w-[160px] md:w-[240px] h-auto object-contain"
                      />
                    </div>

                    {/* Paragraph */}
                    <p className="text-xs sm:text-sm font-medium leading-relaxed text-white/90 max-w-md">
                      A heritage-inspired South Indian dining experience rooted in Karnataka’s traditions—translating temple-inspired hospitality, ancient copper heritage, and artisanal visual language across every physical and digital touchpoint.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Footer Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="absolute bottom-4 md:bottom-10 left-6 right-6 md:left-12 md:right-12 flex flex-col md:flex-row justify-between items-start md:items-end z-20 gap-3 md:gap-8"
              >
                <div className="text-[9px] md:text-xs tracking-widest text-white/70 uppercase font-bold">
                  HERITAGE RESTAURANT | KARNATAKA
                </div>

                <div className="flex gap-4 sm:gap-6 md:gap-14">
                  {[
                    { value: "8 PILLARS", label: "Identity, Signage\n& Collateral" },
                    { value: "8 COLOURS", label: "Copper, Stone &\nLotus Palette" },
                    { value: "4 PLATFORMS", label: "Website, Shopify,\nFlutter & Backend" }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-[14px] sm:text-[15px] md:text-2xl font-bold text-white mb-1 leading-none">{stat.value}</span>
                      <span className="text-[9px] md:text-xs text-white/60 whitespace-pre-line leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Curve Image */}
              <div className="absolute bottom-0 left-0 w-full h-auto z-1 pointer-events-none">
                <Image
                  src="/images/project/rayara/bottom.svg"
                  alt="Bottom curve"
                  width={1920}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          )}

          {activeIndex === 4 && (
            <motion.div
              key="cine"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center font-sans"
              style={{
                background: 'radial-gradient(104.83% 101.86% at 51.9% 100%, #2D2D2D 0%, #181818 82.43%, #161616 100%)'
              }}
            >
              {/* Giant Background Text */}
              <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none select-none z-0">
                <h1
                  className="text-center text-[18vw] md:text-[9vw] font-black font-good-times leading-none m-0 p-0 sm:tracking-tighter md:tracking-[1rem]"
                  style={{ color: '#FFFFFF1A' }}
                >
                  READY<br />FOR FILMS
                </h1>
              </div>

              {/* Main Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-32 md:py-24 flex flex-col md:flex-row items-center justify-center h-full">
                {/* Left Side: Product Images */}
                <div className="relative w-full md:w-1/2 h-[180px] sm:h-[240px] md:h-[700px] flex items-center justify-center mb-3 md:mb-0">
                  {/* Clapperboard (take.png) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.7, type: "spring", delay: 0.1 }}
                    className="absolute w-[65%] sm:w-[70%] md:w-[90%] z-20 drop-shadow-2xl"
                  >
                    <Image
                      src="/images/project/cine/take.png"
                      alt="Cine Take"
                      width={800}
                      height={800}
                      className="w-full h-auto max-h-[160px] sm:max-h-[220px] md:max-h-none object-contain"
                    />
                  </motion.div>

                  {/* Gallery Icon */}
                  <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45, type: "spring", delay: 0.18 }}
                    className="absolute w-[16%] md:w-[18%] left-[2%] md:left-[5%] top-[15%] md:top-[25%] z-10 drop-shadow-xl"
                  >
                    <Image src="/images/project/cine/gallery.png" alt="Gallery" width={200} height={200} className="w-full h-auto" />
                  </motion.div>

                  {/* Book Icon */}
                  <motion.div
                    initial={{ opacity: 0, x: -50, scale: 0 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.45, type: "spring", delay: 0.24 }}
                    className="absolute w-[18%] md:w-[20%] left-[5%] md:left-[10%] top-[40%] md:top-[45%] z-[15] drop-shadow-xl"
                  >
                    <Image src="/images/project/cine/book.png" alt="Book" width={200} height={200} className="w-full h-auto" />
                  </motion.div>

                  {/* Camera Icon (Pink) */}
                  <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45, type: "spring", delay: 0.3 }}
                    className="absolute w-[20%] md:w-[22%] left-[25%] md:left-[30%] bottom-[10%] md:bottom-[15%] z-30 drop-shadow-xl"
                  >
                    <Image src="/images/project/cine/camera.png" alt="Camera" width={200} height={200} className="w-full h-auto" />
                  </motion.div>

                  {/* Video Icon (Red) */}
                  <motion.div
                    initial={{ opacity: 0, x: 50, scale: 0 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.45, type: "spring", delay: 0.36 }}
                    className="absolute w-[20%] md:w-[22%] right-[10%] md:right-[20%] bottom-[12%] md:bottom-[20%] z-10 drop-shadow-xl"
                  >
                    <Image src="/images/project/cine/video.png" alt="Video" width={200} height={200} className="w-full h-auto" />
                  </motion.div>
                </div>

                {/* Right Side: Description */}
                <div className="w-full md:w-1/2 flex flex-col justify-center pt-0 md:pt-48 md:pl-16">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="flex flex-col"
                  >
                    {/* Logo */}
                    <div className="mb-2 md:mb-6">
                      <Image
                        src="/images/project/cine/logo.png"
                        alt="CineArtery"
                        width={240}
                        height={60}
                        className="w-[150px] md:w-[240px] h-auto object-contain"
                      />
                    </div>

                    {/* Paragraph */}
                    <p className="text-xs sm:text-sm font-medium leading-relaxed text-white/90 max-w-md">
                      Creative technology for entertainment—a cinematic digital platform built with Next.js, GSAP motion choreography, and scalable architecture to elevate creative collaboration and strengthen user engagement.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Footer Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="absolute bottom-4 md:bottom-10 left-6 right-6 md:left-12 md:right-12 flex flex-col md:flex-row justify-between items-start md:items-end z-20 gap-3 md:gap-8"
              >
                <div className="text-[9px] md:text-xs tracking-widest text-white/70 uppercase font-bold">
                  MEDIA &amp; ENTERTAINMENT PLATFORM
                </div>

                <div className="flex gap-4 sm:gap-6 md:gap-14">
                  {[
                    { value: "9 CAPABILITIES", label: "Cinematic Web\n& Motion Design" },
                    { value: "NEXT.JS + GSAP", label: "Scalable motion\narchitecture" },
                    { value: "4 PLATFORMS", label: "Website, Shopify,\nFlutter & Backend" }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-[14px] sm:text-[15px] md:text-2xl font-bold text-white mb-1 leading-none">{stat.value}</span>
                      <span className="text-[9px] md:text-xs text-white/60 whitespace-pre-line leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Curve Image */}
              <div className="absolute bottom-0 left-0 w-full h-auto z-1 pointer-events-none">
                <Image
                  src="/images/project/cine/bottom.svg"
                  alt="Bottom curve"
                  width={1920}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          )}

          {activeIndex === 5 && (
            <motion.div
              key="reading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center font-sans"
              style={{
                background: 'radial-gradient(104.83% 101.86% at 51.9% 100%, #E0CEBB 0%, #73706B 82.43%, #59524E 100%)'
              }}
            >
              {/* Giant Background Text */}
              <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center pointer-events-none select-none z-0">
                <h1
                  className="text-center text-[18vw] md:text-[9vw] font-black font-good-times leading-none m-0 p-0 sm:tracking-tighter md:tracking-[1rem]"
                  style={{ color: '#FFFFFF33' }}
                >
                  READING<br />SIMPLIFIED
                </h1>
              </div>

              {/* Main Content Container */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-32 md:py-24 flex flex-col md:flex-row items-center justify-center h-full">
                {/* Left Side: Product Images */}
                <div className="relative w-full md:w-1/2 flex items-center justify-center mt-2 sm:mt-4 md:mt-0 mb-4 sm:mb-6 md:mb-0">
                  <div className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[480px] lg:max-w-[517px] aspect-[517/454.4]">
                    {/* Desktop Image: 500x454 at top: 0, left: 17px (3.29%) */}
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, type: "spring", delay: 0.1 }}
                      className="absolute left-[3.29%] top-0 w-[96.71%] h-[99.91%] z-20 drop-shadow-2xl"
                    >
                      <Image
                        src="/images/project/reading/desktop.png"
                        alt="Reading Desktop"
                        width={500}
                        height={454}
                        className="w-full h-full object-contain"
                        priority
                      />
                    </motion.div>

                    {/* Mobile Image: 141.67x263.60 (12.32 deg baked into PNG) at top: 166.63px (36.67%), left: 0 */}
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.2, type: "spring" }}
                      className="absolute left-0 top-[36.67%] w-[37.65%] h-[63.33%] z-30 drop-shadow-2xl"
                    >
                      <Image
                        src="/images/project/reading/mobile.png"
                        alt="Reading Mobile"
                        width={195}
                        height={288}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Right Side: Description */}
                <div className="w-full md:w-1/2 flex flex-col justify-center pt-0 md:pt-48 md:pl-16">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="flex flex-col"
                  >
                    {/* Logo */}
                    <div className="mb-2 md:mb-6">
                      <Image
                        src="/images/project/reading/logo.png"
                        alt="The Reading Elf"
                        width={120}
                        height={120}
                        className="w-[60px] h-[60px] md:w-[120px] md:h-[120px] object-contain"
                      />
                    </div>

                    {/* Paragraph */}
                    <p className="text-xs sm:text-sm font-medium leading-relaxed text-white/90 max-w-md">
                      Turning a mother and son’s dream into a magical children’s library—translating an original child’s drawing into a cohesive brand, illustrations, custom website, and digital ecosystem built to spark young imaginations.
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Footer Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="absolute bottom-4 md:bottom-10 left-6 right-6 md:left-12 md:right-12 flex flex-col md:flex-row justify-between items-start md:items-end z-20 gap-3 md:gap-8"
              >
                <div className="text-[9px] md:text-xs tracking-widest text-white/70 uppercase font-bold">
                  CHILDREN&apos;S LIBRARY | EDUCATION
                </div>

                <div className="flex gap-4 sm:gap-6 md:gap-14">
                  {[
                    { value: "3 MONTHS", label: "From vision\nto launch" },
                    { value: "4 PLATFORMS", label: "Website, Social,\nGMB & Ads" },
                    { value: "FULL BRAND", label: "Logo, Storybooks\n& Digital Ecosystem" }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="text-[14px] sm:text-[15px] md:text-2xl font-bold text-white mb-1 leading-none">{stat.value}</span>
                      <span className="text-[9px] md:text-xs text-white/60 whitespace-pre-line leading-tight">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              {/* Bottom Curve Image */}
              <div className="absolute bottom-0 left-0 w-full h-auto z-1 pointer-events-none">
                <Image
                  src="/images/project/reading/bottom.svg"
                  alt="Bottom curve"
                  width={1920}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Centered / Cursor-Following Glass "See More" Button */}
        <motion.div
          initial={false}
          animate={{
            scale: activeIndex >= 0 ? (isHovering ? 1 : 0.94) : 0.8,
            opacity: activeIndex >= 0 ? 1 : 0,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          style={{
            x: springX,
            y: springY,
          }}
          className="absolute top-0 left-0 z-[100] pointer-events-none"
        >
          <div className="-translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-32 md:h-32 rounded-full border border-white/40 bg-white/10 backdrop-blur-md shadow-[0_8px_32px_0_rgba(255,255,255,0.15)] flex items-center justify-center text-white">
            <span className="text-[11px] md:text-[12px] font-bold tracking-widest text-center uppercase leading-tight">
              See<br />More
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
