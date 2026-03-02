import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <a
            href="https://eth-wallet-f.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="first-project-wrapper block"
            ref={rydeRef}
          >
            <div className="image-wrapper">
              <img src="/images/project1.png" alt="Ryde App Interface" />
            </div>
            <div className="text-content">
              <h2>
                On-Demand I have Made Crypto Payment App named By-Crypt
              </h2>
              <p className="text-white-50 md:text-xl">
                An app built with React Native, Samrt Contracts, and Web3.js, enabling users to make seamless cryptocurrency payments. The app integrates with popular wallets and provides a user-friendly interface for managing transactions.
              </p>
            </div>
          </a>

          <div className="project-list-wrapper overflow-hidden">
            <a
            href="https://quick-ai-ls3r.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="project block"
            ref={libraryRef}
          >
            <div className="image-wrapper bg-[#FFEFDB]">
              <img
                src="/images/project2.png"
                alt="Library Management Platform"
              />
            </div>
            <h2>
              Ai Saas app that have been made to easy the life of Lazy People,Containing all Necessary Required Things.
            </h2>
          </a>

            <a
              href="https://music-app7.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="project block"
              ref={ycDirectoryRef}
            >
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/project3.png" alt="YC Directory App" />
              </div>
              <h2>Spotify Clone - A Music Showcase App</h2>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
