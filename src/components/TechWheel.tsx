import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { useReducedMotion } from 'framer-motion';
import { Container } from './ui';

const technologies = [
  { name: "Java",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original-wordmark.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-plain.svg" },
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Python",     logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original-wordmark.svg" },
  { name: "HTML",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg" },
  { name: "CSS",        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg" },
  { name: "React",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg" },
  { name: "Node.js",    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg" },
  { name: "SQLite",     logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original-wordmark.svg" },
  { name: "MySQL",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg" },
  { name: "Docker",     logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original-wordmark.svg" },
  { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-original-wordmark.svg" },
  { name: "Linux",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
  { name: "Git",        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original-wordmark.svg" },
  { name: "GitHub Actions", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg" },
  { name: "Jenkins",    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg" },
  { name: "Streamlit",  logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original-wordmark.svg" },
  { name: "pytest",     logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytest/pytest-original-wordmark.svg" },
  { name: "PHP",        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
];

const TechWheel: React.FC = () => {
  const swiperRef = useRef<SwiperType>();
  // Static, swipeable strip for visitors who prefer reduced motion
  const reduceMotion = useReducedMotion();

  return (
    <div className="pb-20 sm:pb-24">
      <Container>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Tools I use often</p>
          <div className="relative">
            {/* Edge fades in the section's own colour */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#111113] to-transparent sm:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#111113] to-transparent sm:w-24" />

            <div className="overflow-hidden">
              <Swiper
                modules={[Autoplay, FreeMode]}
                spaceBetween={40}
                loop={true}
                loopAdditionalSlides={technologies.length}
                speed={3000}
                freeMode={{
                  enabled: true,
                  momentum: false,
                }}
                autoplay={reduceMotion ? false : {
                  delay: 0,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                }}
                breakpoints={{
                  320:  { slidesPerView: 3, spaceBetween: 16 },
                  640:  { slidesPerView: 5, spaceBetween: 24 },
                  1024: { slidesPerView: 7, spaceBetween: 32 },
                }}
                onSwiper={(swiper) => { swiperRef.current = swiper; }}
                className="tech-swiper"
              >
                {technologies.map((tech, index) => (
                  <SwiperSlide key={`${tech.name}-${index}`}>
                    <div className="flex flex-col items-center gap-3 px-4 py-5">
                      <img
                        src={tech.logo}
                        alt=""
                        className="h-10 w-10 object-contain opacity-80 md:h-12 md:w-12"
                        loading="lazy"
                        draggable="false"
                      />
                      <span className="text-xs text-zinc-400">
                        {tech.name}
                      </span>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
      </Container>
    </div>
  );
};

export default TechWheel;
