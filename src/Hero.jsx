import React, { useState, useEffect, useRef } from "react"; 
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import landscape from "./images/landscape.jpg";
import landscape1 from "./images/landscape1.jpg";
import landscape2 from "./images/landscape2.jpg";
import landscape3 from "./images/landscape3.jpg";
import logo from "./images/download1.jpg";

const slides = [landscape, landscape1, landscape2, landscape3];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  // Slide auto-advance
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Hide intro after 2.5s
  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // Progress animation
  useEffect(() => {
    let start = null;
    const duration = 5000;
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      setProgress(Math.min(elapsed / duration, 1));
      if (elapsed < duration) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [current]);

  // Carousel setup
  const carouselImages = [
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1504595403659-9088ce801e29",
    "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9",
    "https://images.unsplash.com/photo-1581091012184-0c9e3c9f4b9b",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
  ];
  const carouselDescriptions = [
    "Beautiful Garden",
    "Field Worker at Work",
    "Greenhouse Plants",
    "Farm Landscape",
    "Fresh Produce",
    "Organic Harvest",
  ];

  const [centerIndex, setCenterIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const carouselRef = useRef(null);
  const handleRef = useRef(null);

  const getTrainStyle = () => {
    const size = 96;
    const thickness = 4;
    const lineLength = 32;
    const perimeter = size * 4;
    const distance = progress * perimeter;

    let style = { position: "absolute", backgroundColor: "white" };

    if (distance <= size) {
      style.width = lineLength;
      style.height = thickness;
      style.top = -thickness / 2;
      style.left = distance - lineLength / 2;
    } else if (distance <= size * 2) {
      style.width = thickness;
      style.height = lineLength;
      style.top = distance - size - lineLength / 2;
      style.left = size - thickness / 2;
    } else if (distance <= size * 3) {
      style.width = lineLength;
      style.height = thickness;
      style.top = size - thickness / 2;
      style.left = size - (distance - 2 * size) - lineLength / 2;
    } else {
      style.width = thickness;
      style.height = lineLength;
      style.top = size - (distance - 3 * size) - lineLength / 2;
      style.left = -thickness / 2;
    }
    return style;
  };

  const updateCarousel = () => {
    const carousel = carouselRef.current;
    const handle = handleRef.current;
    const imgEls = carousel.querySelectorAll("img");

    imgEls.forEach((img, i) => {
      const offset = i - centerIndex;
      if (Math.abs(offset) > 1) {
        img.style.display = "none";
      } else {
        img.style.display = "block";
        const scale = offset === 0 ? 1 : 0.8;
        const translateY = offset === 0 ? 0 : 20;
        const rotateY = offset * 30;
        const translateX = offset * 200;
        img.style.transform = `translateX(${translateX}px) translateY(${translateY}px) scale(${scale}) rotateY(${rotateY}deg)`;
        img.style.zIndex = offset === 0 ? 10 : 5;
      }
    });

    const centerImg = imgEls[centerIndex];
    const parentRect = carousel.getBoundingClientRect();
    const imgRect = centerImg.getBoundingClientRect();
    handle.style.left = `${imgRect.left - parentRect.left + centerImg.offsetWidth / 2 - handle.offsetWidth / 2}px`;
    handle.style.top = `${imgRect.top - parentRect.top + centerImg.offsetHeight / 2 - handle.offsetHeight / 2}px`;
    handle.textContent = "Drag";
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    handleRef.current.style.transition = "none";
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    handleRef.current.style.left = `${handleRef.current.offsetLeft + dx}px`;
    setStartX(e.clientX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const handle = handleRef.current;
    handle.style.transition = "left 0.5s ease, top 0.5s ease";

    const carousel = carouselRef.current;
    const imgEls = carousel.querySelectorAll("img");
    const centerImg = imgEls[centerIndex];
    const handleCenter = handle.offsetLeft + handle.offsetWidth / 2;
    const imgCenter = centerImg.offsetLeft + centerImg.offsetWidth / 2;

    if (handleCenter < imgCenter - 30) {
      setCenterIndex(centerIndex === 0 ? carouselImages.length - 1 : centerIndex - 1);
    } else if (handleCenter > imgCenter + 30) {
      setCenterIndex((centerIndex + 1) % carouselImages.length);
    }
  };

  useEffect(() => {
    updateCarousel();
  }, [centerIndex]);

  useEffect(() => {
    window.addEventListener("resize", updateCarousel);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("resize", updateCarousel);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  });

  return (
    <div style={{ scrollBehavior: "smooth" }} className="overflow-x-hidden w-full">
      {/* Phase 1 Intro */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 1 }}
              className="text-white text-3xl font-bold"
            >
              <img src={logo} alt="Logo" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        {slides.map((img, i) => {
          const prevIndex = (current - 1 + slides.length) % slides.length;
          const isPrev = i === prevIndex;
          const isCurrent = i === current;

          return (
            <img
              key={i}
              src={img}
              alt="Farm background"
              style={{
                transformOrigin: "center center",
                transform: isCurrent
                  ? "scaleY(1)"
                  : isPrev
                  ? "scaleY(0)"
                  : "scaleY(0)",
                zIndex: isCurrent ? 0 : -1,
                transition: "transform 0.8s ease-in-out",
              }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          );
        })}

        <div className="absolute inset-0 bg-black/30" />

        {/* Navbar */}
        <motion.header
          initial={{ opacity: 0 }}
          animate={{ opacity: showIntro ? 0 : 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="absolute top-2 left-1 right-1 mx-2 flex justify-between items-center px-4 py-3 bg-white shadow-md z-50"
        >
          <nav className="hidden md:flex gap-8 text-gray-800 font-medium">
            {["About", "News", "Services", "Our Team", "Make Enquiry"].map((item) => (
              <a key={item} href="#" className="relative group">
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gray-800 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
          <button className="border border-gray-800 px-3 md:px-4 py-2 rounded-sm flex items-center gap-2 text-sm md:text-base hover:bg-gray-100 transition">
            Contact us <FiArrowRight className="text-lg" />
          </button>
          <div
            className="md:hidden ml-2 cursor-pointer"
            onClick={() => setSidebarOpen(true)}
          >
            <div className="space-y-1">
              <div className="w-6 h-0.5 bg-gray-800"></div>
              <div className="w-6 h-0.5 bg-gray-800"></div>
              <div className="w-6 h-0.5 bg-gray-800"></div>
            </div>
          </div>
        </motion.header>

        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                className="fixed inset-0 bg-black/50 z-[1000]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
              />
              <motion.div
                className="fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-[1001] p-6 flex flex-col"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.3 }}
              >
                <button
                  className="self-end text-2xl mb-6"
                  onClick={() => setSidebarOpen(false)}
                >
                  ×
                </button>
                <nav className="flex flex-col gap-6 text-gray-800 font-medium">
                  {["About", "News", "Services", "Our Team", "Make Enquiry"].map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="hover:text-green-600 transition"
                      onClick={() => setSidebarOpen(false)}
                    >
                      {item}
                    </a>
                  ))}
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Hero text */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 text-white">
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: showIntro ? 40 : 0, opacity: showIntro ? 0 : 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xs md:text-sm uppercase mb-3"
          >
            Welcome To TenTwenty Farms
          </motion.p>
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: showIntro ? 60 : 0, opacity: showIntro ? 0 : 1 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="text-3xl md:text-6xl font-bold leading-tight max-w-xl"
          >
            From Our Farms <br /> To Your Hands
          </motion.h1>

          {/* Pagination */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showIntro ? 0 : 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-6 left-6 flex items-center gap-4 md:gap-8"
          >
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border border-white" />
              <div style={getTrainStyle()} />
              <div className="absolute inset-2 overflow-hidden">
                <img
                  src={slides[(current + 1) % slides.length]}
                  alt="Next slide"
                  className="w-full h-full object-cover"
                />
                <span
                  className="absolute inset-0 flex items-center justify-center text-[10px] md:text-xs text-white cursor-pointer"
                  onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
                >
                  Next
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4 text-white text-sm md:text-base">
              <span>{String(current + 1).padStart(2, "0")}</span>
              <div className="w-8 md:w-16 h-px bg-white"></div>
              <span>{String(slides.length).padStart(2, "0")}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Products Section */}
      <section className="py-24 bg-white text-center relative z-20 w-full overflow-x-hidden">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">
          Quality Products
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-12 px-4 md:px-0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <div className="flex flex-col items-center mt-4 w-full">
          <div
            className="carousel-container"
            ref={carouselRef}
            style={{
              position: "relative",
              width: "100%", // 🔥 Full width on mobile
              maxWidth: "800px",
              height: "350px",
              perspective: "1000px",
              marginTop: "-60px",
              overflow: "hidden", // 🔥 Prevents side scroll
            }}
          >
            {carouselImages.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`carousel-${idx}`}
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "200px",
                  height: "240px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  boxShadow: "0 10px 15px rgba(0,0,0,0.3)",
                  transition: "transform 0.5s ease, zIndex 0.5s ease",
                }}
              />
            ))}
            <div
              className="drag-handle"
              ref={handleRef}
              onMouseDown={handleMouseDown}
              style={{
                position: "absolute",
                width: "80px",
                height: "40px",
                background: "#333",
                color: "white",
                borderRadius: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "grab",
                userSelect: "none",
                fontSize: "16px",
                zIndex: 20,
                transition: "left 0.5s ease, top 0.5s ease",
              }}
            >
              {isDragging ? (
                <div className="flex gap-1">
                  <FiChevronLeft size={20} />
                  <FiChevronRight size={20} />
                </div>
              ) : (
                "Drag"
              )}
            </div>
          </div>
          <p className="mt-4 text-lg font-medium text-gray-700">
            {carouselDescriptions[centerIndex]}
          </p>
        </div>
      </section>
    </div>
  );
}
