import useEmblaCarousel from 'embla-carousel-react';
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import headshot from '../images/headshot.png';
import headshotDark from '../images/headshotDark.png';

const GITHUB_ICON_PATH = 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z';
const YOUTUBE_ICON_PATH = 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z';

const rotatingPhrases = [
  'full-stack engineer',
  'builder of thoughtful software',
  'product architect at heart',
  'engineer chasing complex problems',
  'perpetual learner',
  'engineer who ships',
];

function TypingPhrase() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = rotatingPhrases[phraseIndex];
    let timeout;
    if (!deleting) {
      if (text.length < phrase.length) {
        timeout = setTimeout(() => setText(phrase.slice(0, text.length + 1)), 65);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2200);
      }
    } else if (text.length > 0) {
      timeout = setTimeout(() => setText(phrase.slice(0, text.length - 1)), 35);
    } else {
      setDeleting(false);
      setPhraseIndex((phraseIndex + 1) % rotatingPhrases.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  const article = /^[aeiou]/i.test(rotatingPhrases[phraseIndex]) ? 'an' : 'a';

  return (
    <>
      {article}{' '}
      <span>{text}</span>.<span className="typing-cursor" aria-hidden="true">|</span>
    </>
  );
}

export default function About() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('about');
  const [fillOrigin, setFillOrigin] = useState('50% 50%');
  const [page, setPage] = useState(0);
  const reducedMotion = useReducedMotion();
  const [viewportRef, carousel] = useEmblaCarousel({
    loop: true,
    duration: reducedMotion ? 0 : 24,
  });

  useEffect(() => {
    if (!carousel) return;
    const syncPage = () => setPage(carousel.selectedScrollSnap());
    syncPage();
    carousel.on('select', syncPage).on('reInit', syncPage);
    return () => {
      carousel.off('select', syncPage).off('reInit', syncPage);
    };
  }, [carousel]);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 300, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), springConfig);

  const handlePhotoMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePhotoMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Double click the headshot to reach the video gallery. The browser only emits `dblclick` when two
  // clicks land close together on the same element, and the photo sits inside a tilting 3D wrapper
  // that can take the hit instead — so this also counts the clicks itself as a fallback.
  const lastPhotoClick = useRef(0);
  const openViews = () => navigate('/views');
  const handlePhotoClick = () => {
    const now = Date.now();
    if (now - lastPhotoClick.current < 400) {
      lastPhotoClick.current = 0;
      openViews();
      return;
    }
    lastPhotoClick.current = now;
  };

  const tabs = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
  ];

  const experienceItems = [
    { title: 'Software Engineer Intern', subtitle: 'Microsoft • May 2026 - August 2026', link: 'https://www.microsoft.com/en-us/power-platform/products/power-bi', description: 'Power BI Growth & Distribution Team working with React, TypeScript, C#, .NET, and LLMs.' },
    { title: 'Software Engineer Intern', subtitle: 'Goldman Sachs • June 2025 - August 2025', link: 'https://marquee.gs.com/welcome/our-platform/portfolio-analytics', description: 'Marquee Portfolio Analytics Team working with React, Redux, Python, Java, and Vert.X.' },
    { title: 'Software Engineer Intern', subtitle: 'Bell Flight • June 2024 - August 2024', description: 'Innovation Flight Controls Software Team working with Python, DXL, and Azure DevOps.' },
    { title: 'Research Assistant', subtitle: 'CVMC Lab • August 2024 - November 2024', description: 'Stable Diffusion Model Development for Enhanced Audio Synthesis for Video Generation.' }
  ];

  const projectItems = [
    { title: 'Aria', subtitle: 'React, TypeScript, MCP Servers, & GitHub Copilot SDK', description: 'Proactive agentic diabetes companion on Microsoft Scout that turns live CGM data into a patient persona.', githubConfidential: true, youtube: 'https://youtu.be/6vSSxD9flPU' },
    { title: 'Horizn', subtitle: 'Python, FastAPI, PostgreSQL, React, TypeScript, & Docker', description: 'Home buying platform with ZIP-level DFW housing price forecasts powered by a SARIMAX model service.', github: 'https://github.com/elijahtwalker/horizn' },
    // { title: 'Stilus', subtitle: 'React, TypeScript, Tailwind CSS, Python, Flask, & MongoDB', description: 'Digital wardrobe implementing TryOnDiffusion for outfit suggestions of amalgamated fashionable garments.', github: 'https://github.com/elijahtwalker/stilus' },
    // { title: 'Hover', subtitle: 'React, Python, Flask, & Tello API', description: 'Visualization of multidimensional objects utilizing heuristic flight algorithms on a Tello drone.', github: 'https://github.com/elijahtwalker/hover' },
    { title: 'Aerovista', subtitle: 'Python, PyTorch, OpenCV, Tello API, & NumPy', description: 'Leveraged Mask R-CNN and RTMDet-Ins-s to enhance aerial drone SAR performance using a Tello drone.', github: 'https://github.com/elijahtwalker/aerovista' },
    { title: 'Ingrediate', subtitle: 'React, Python, Flask, MongoDB, Auth0, & Google Cloud API', description: 'Web application for informed recipe recommendations based on ingredients in their digital pantry.', github: 'https://github.com/elijahtwalker/ingrediate' },
    { title: 'Insight Invest', subtitle: 'React, Python, Flask, & Quiver API', description: "Interactive dashboard to analyze congressional respresentatives' investment patterns and news.", github: 'https://github.com/elijahtwalker/insightinvest' },
    { title: 'Scaffold', subtitle: 'C++, Reinforcement Learning, Unreal Engine, & Game Design', description: 'Dogfighting simulation confirming the effectiveness of PPO strategies by monitoring agent interactions.', github: 'https://github.com/ACM-Research/Scaffold' },
  ];

  const ITEMS_PER_PAGE = { experience: 2, projects: 2 };

  const paginate = (items, perPage) => {
    const result = [];
    for (let i = 0; i < items.length; i += perPage) {
      result.push(items.slice(i, i + perPage));
    }
    return result;
  };

  const getPages = () => {
    const map = { experience: experienceItems, projects: projectItems };
    if (!map[activeTab]) return [[]];
    return paginate(map[activeTab], ITEMS_PER_PAGE[activeTab]);
  };

  const allPages = activeTab === 'about' ? [[]] : getPages();
  const totalPages = activeTab === 'about' ? 1 : allPages.length;
  const isCarousel = activeTab === 'experience' || activeTab === 'projects';

  const handleTabChange = (tabId, event) => {
    if (tabId === activeTab) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    setFillOrigin(event.detail === 0 ? '50% 50%' :
      `${100 * (event.clientX - left) / width}% ${100 * (event.clientY - top) / height}%`);
    setPage(0);
    setActiveTab(tabId);
  };

  const contentVariants = {
    enter: { x: 40, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -40, opacity: 0 },
  };

  const renderContent = (currentPageItems) => {
    switch (activeTab) {
      case 'about':
        return (
          <motion.div
            key="about"
            variants={contentVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="space-y-6"
          >
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <div className="flex-1 space-y-3 md:space-y-4">
                <p className={`max-sm:flex max-sm:flex-col max-sm:justify-end min-h-[2.5rem] sm:min-h-0 text-[15px] leading-5 md:text-xl transition-colors duration-300
                  ${isDark ? 'text-mint_green/95' : 'text-baby_powder'}`}>
                  <span>Hi, I'm Elijah. I'm <TypingPhrase /></span>
                </p>
                <p className={`text-[15px] leading-5 md:text-xl transition-colors duration-300
                  ${isDark ? 'text-mint_green/95' : 'text-baby_powder'}`}>
                  I obsess over building meaningful, product-focused software for users worldwide.
                  I'm a recent computer science graduate with experience across the
                  technology, finance, and aerospace sectors.
                </p>
                <p className={`text-[15px] leading-5 md:text-xl transition-colors duration-300
                  ${isDark ? 'text-mint_green/95' : 'text-baby_powder'}`}>
                  Interested in connecting? Say <a href="mailto:hello@elijahwalker.me" className="hover:underline">hello@elijahwalker.me</a>
                </p>
              </div>
              <div className="flex-shrink-0" style={{ perspective: 600 }}>
                <motion.div
                  className="relative"
                  style={{ rotateX, rotateY }}
                  onMouseMove={handlePhotoMouseMove}
                  onMouseLeave={handlePhotoMouseLeave}
                  onClick={handlePhotoClick}
                  onDoubleClick={openViews}
                >
                  <img
                    src={isDark ? headshotDark : headshot}
                    alt="Elijah Walker"
                    // The wrapper carries the click handlers; clicks bubble up to it from here, so
                    // putting them on the image too would count every click twice.
                    className="w-32 h-32 md:w-56 md:h-56 rounded-full object-cover object-top shadow-lg border-4 transition-all duration-300 hover:scale-105"
                    style={{
                      borderColor: isDark ? 'rgba(245, 240, 225, 0.5)' : '#7b2d26'
                    }}
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent to-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        );

      case 'experience':
        return (
          <div className="grid max-md:h-full max-md:auto-rows-fr gap-2 md:gap-3 md:grid-cols-2">
            {currentPageItems.map((item, i) => (
              <div key={i} className={`max-md:flex max-md:flex-col max-md:justify-center p-3 rounded-lg transition-colors duration-300 min-h-[120px]
                ${isDark ? 'bg-dark-950 border border-mint_green/60' : 'bg-baby_powder/20 border border-baby_powder/60'}`}>
                <h4 className={`font-semibold text-base md:text-lg transition-colors duration-300 text-left
                  ${isDark ? 'text-mint_green' : 'text-baby_powder'}`}>
                  {item.title}
                </h4>
                <p className={`text-[13px] leading-4 md:text-sm transition-colors duration-300 text-left
                  ${isDark ? 'text-mint_green/90' : 'text-baby_powder opacity-80'}`}>
                  {item.link ? (
                    <>
                      <a
                        href={item.link}
                        data-sound="off"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-dotted underline-offset-2 hover:decoration-solid"
                      >
                        {item.subtitle.split(' • ')[0]}
                      </a>
                      {' • '}{item.subtitle.split(' • ')[1]}
                    </>
                  ) : item.subtitle}
                </p>
                <p className={`mt-1 text-sm md:mt-2 md:text-base transition-colors duration-300 text-left
                  ${isDark ? 'text-mint_green/95' : 'text-baby_powder'}`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        );

      case 'projects':
        return (
          <div className="grid h-full auto-rows-fr gap-2 md:gap-3 md:grid-cols-2">
            {currentPageItems.map((item, i) => (
              <div key={i} className={`flex flex-col justify-center p-3 rounded-lg transition-colors duration-300 min-h-[120px]
                ${isDark ? 'bg-dark-950 border border-mint_green/60' : 'bg-baby_powder/20 border border-baby_powder/60'}`}>
                <div className="flex items-center gap-2">
                  <h4 className={`font-semibold text-base md:text-lg transition-colors duration-300
                    ${isDark ? 'text-mint_green' : 'text-baby_powder'}`}>
                    {item.title}
                  </h4>
                  {item.github && (
                    <a
                      href={item.github}
                      data-sound="primary"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} on GitHub`}
                      className={`transition-colors duration-300 hover:scale-110 transform ${isDark ? 'text-mint_green/70 hover:text-mint_green' : 'text-baby_powder/70 hover:text-baby_powder'}`}
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d={GITHUB_ICON_PATH} />
                      </svg>
                    </a>
                  )}
                  {/* The repo lived on a private company platform, so the icon stays visible but disabled. */}
                  {item.githubConfidential && (
                    <span
                      tabIndex={0}
                      aria-label="GitHub was on an internal confidential company platform"
                      className={`group relative inline-flex cursor-not-allowed outline-none transition-colors duration-300
                        ${isDark ? 'text-mint_green/30' : 'text-baby_powder/35'}`}
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d={GITHUB_ICON_PATH} />
                      </svg>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-2 z-20 w-max max-w-[13rem] rounded-md px-2 py-1 text-xs leading-snug shadow-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus:opacity-100
                          ${isDark ? 'bg-mint_green text-eerie_black' : 'bg-baby_powder text-falu_red'}`}
                      >
                        GitHub was on an internal confidential company platform
                      </span>
                    </span>
                  )}
                  {item.youtube && (
                    <a
                      href={item.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} demo on YouTube`}
                      className={`transition-colors duration-300 hover:scale-110 transform ${isDark ? 'text-mint_green/70 hover:text-mint_green' : 'text-baby_powder/70 hover:text-baby_powder'}`}
                    >
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d={YOUTUBE_ICON_PATH} />
                      </svg>
                    </a>
                  )}
                </div>
                <p className={`text-[13px] leading-4 md:text-sm transition-colors duration-300
                  ${isDark ? 'text-mint_green/90' : 'text-baby_powder opacity-80'}`}>
                  {item.subtitle}
                </p>
                <p className={`mt-1 text-sm md:mt-2 md:text-base transition-colors duration-300
                  ${isDark ? 'text-mint_green' : 'text-baby_powder'}`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="about" className="relative py-10 px-3 md:py-20 md:px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className={`max-w-6xl mx-auto rounded-3xl p-3 md:px-8 md:py-4 shadow-2xl backdrop-blur-xl transition-colors duration-300 relative z-10 flex flex-col
          min-h-[29rem] min-[370px]:min-h-[26rem] md:min-h-0 md:h-[350px]
          ${isDark
            ? 'bg-gradient-to-br from-dark-800/40 via-dark-900/30 to-dark-800/40 border border-mint_green/20 shadow-[0_8px_32px_0_rgba(245,240,225,0.1)]'
            : 'bg-gradient-to-br from-baby_powder/30 via-baby_powder/20 to-baby_powder/20 border border-falu_red/20 shadow-[0_8px_32px_0_rgba(123,45,38,0.15)]'
          }`}
        style={{
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          boxShadow: isDark
            ? '0 8px 32px 0 rgba(245, 240, 225, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)'
            : '0 8px 32px 0 rgba(123, 45, 38, 0.15), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)',
        }}
      >
        {/* Living liquid blobs behind the content */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`liquid-blob liquid-blob-${n}`}
              style={{
                background: isDark
                  ? 'radial-gradient(circle at 35% 35%, rgba(245, 240, 225, 0.14), rgba(245, 240, 225, 0.02) 70%)'
                  : 'radial-gradient(circle at 35% 35%, rgba(251, 254, 249, 0.22), rgba(251, 254, 249, 0.04) 70%)',
              }}
            />
          ))}
        </div>

        {/* Navigation Tabs: one compact segmented row on phones, separate pills from md up.
            If a very narrow phone still can't fit it, the row scrolls sideways instead of wrapping. */}
        <div className={`relative z-10 flex-shrink-0 mb-3 md:mb-6 flex flex-nowrap w-full overflow-x-auto rounded-xl border p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          md:w-auto md:flex-wrap md:justify-center md:gap-2 md:overflow-visible md:rounded-none md:border-0 md:p-0
          ${isDark ? 'border-mint_green/40' : 'border-baby_powder/30'}`}>
          {tabs.map((tab) => (
            <button
              data-sound="primary"
              key={tab.id}
              onClick={(event) => handleTabChange(tab.id, event)}
              className={`relative overflow-hidden flex-[1_0_auto] md:flex-none whitespace-nowrap px-1.5 sm:px-3 md:px-5 py-1.5 rounded-lg text-xs sm:text-sm md:text-base font-medium transition-all duration-300 transform md:hover:scale-105
                ${activeTab === tab.id
                  ? isDark
                    ? 'text-eerie_black md:shadow-lg border border-transparent'
                    : 'text-falu_red md:shadow-lg border border-transparent'
                  : isDark
                    ? 'text-mint_green hover:bg-mint_green/20 border border-transparent md:border-mint_green/60'
                    : 'text-baby_powder hover:bg-baby_powder/20 border border-transparent md:border-baby_powder/30'
                }`}
            >
              {activeTab === tab.id && (
                <motion.span
                  className={`absolute inset-0 rounded-lg ${isDark ? 'bg-mint_green' : 'bg-baby_powder'}`}
                  initial={reducedMotion ? false : { clipPath: `circle(0% at ${fillOrigin})` }}
                  animate={{ clipPath: `circle(142% at ${fillOrigin})` }}
                  transition={{ duration: 0.42, ease: [0.25, 0.6, 0.35, 1] }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 max-w-3xl mx-auto w-full relative z-10 flex flex-col min-h-0">
          {/* Static section header */}
          {activeTab === 'experience' && (
            <div className="flex items-baseline justify-between gap-4 mb-2 md:mb-3 flex-shrink-0">
              <h3 className={`text-xl md:text-2xl font-bold transition-colors duration-300
                ${isDark ? 'text-mint_green' : 'text-baby_powder'}`}>
                Work Experience
              </h3>
              <a
                data-sound="primary"
                href="/Resume_Elijah_Walker.pdf"
                alt="alt text"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-[1.02]
                  ${isDark
                    ? 'bg-dark-950 border border-mint_green/60 text-mint_green hover:bg-dark-900'
                    : 'bg-baby_powder/20 border border-falu_red/30 text-baby_powder hover:bg-baby_powder/30'
                  }`}
              >
                Résumé
              </a>
            </div>
          )}
          {activeTab === 'projects' && (
            <h3 className={`text-xl max-md:leading-[34px] md:text-2xl font-bold mb-2 md:mb-3 flex-shrink-0 transition-colors duration-300
              ${isDark ? 'text-mint_green' : 'text-baby_powder'}`}>
              Technical Projects
            </h3>
          )}

          {isCarousel ? (
            <div key={activeTab} ref={viewportRef} className="min-w-0 overflow-hidden flex-1 max-md:flex max-md:flex-col">
              <div className="flex -ml-3 max-md:min-h-full max-md:flex-1 touch-pan-y select-none cursor-grab active:cursor-grabbing">
                {allPages.map((items, i) => (
                  <div key={i} inert={page !== i} className="min-w-0 flex-none w-full pl-3">
                    {renderContent(items)}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div key={activeTab} className="flex-1 relative z-10 overflow-visible max-md:grid max-md:items-center">
              {renderContent()}
            </div>
          )}

          {isCarousel && totalPages > 1 && (
            <nav aria-label={`${activeTab} pages`}
              className={`flex self-center items-center mt-2 shrink-0 rounded-full px-1 bg-white/[0.07] ring-1 ring-inset ring-white/10
                ${isDark ? 'text-mint_green' : 'text-baby_powder'}`}>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} aria-label={`Page ${i + 1} of ${totalPages}`}
                  data-sound="primary"
                  aria-current={page === i ? 'page' : undefined}
                  onClick={() => carousel?.scrollTo(i, reducedMotion)}
                  className="group grid place-items-center w-6 h-7 rounded-full">
                  <span className={`block w-2.5 h-2.5 rounded-full bg-current motion-safe:transition-all duration-200
                    ${page === i ? 'opacity-85' : 'scale-75 opacity-35 group-hover:opacity-65 group-hover:scale-100'}`} />
                </button>
              ))}
            </nav>
          )}
        </div>
      </motion.div>
    </section>
  );
}
