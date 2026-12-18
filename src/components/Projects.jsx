import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FiGithub as Github } from "react-icons/fi";

import "./Projects.css";

import fiveRosePosImg from "../assets/images/5rose-pos.webp";
import erangaDrivingImg from "../assets/images/eranga-driving-new.webp";
import jamiulAzharImg from "../assets/images/jamiul_azhar.png";
import sparkleSalonImg from "../assets/images/sparkle_salon.png";
import abdulPortfolioImg from "../assets/images/abdul_portfolio.png";

const projects = [
  {
    number: "01",
    title: "5ROSE Cool Spot",
    subtitle: "Point of Sale & Customer Feedback",
    description:
      "Built for a juice bar in Kurunegala. Staff can bill orders, issue receipts, update products and categories, moderate customer feedback, and review daily sales totals from one admin dashboard.",
    tags: ["PHP", "Laravel 13", "Blade", "Tailwind CSS 4", "Vite", "SQLite"],
    github: "https://github.com/abdulahadh3148/5rose-feedback-saas",
    image: fiveRosePosImg,
    imageAlt: "5ROSE Cool Spot POS overview with a menu item and checkout illustration",
  },
  {
    number: "02",
    title: "Eranga Driving School",
    subtitle: "Booking & Content Management Platform",
    description:
      "Learners can browse courses and prices, request lessons online, and contact the school on WhatsApp. An admin dashboard lets staff manage course pricing, booking requests, offers, gallery images, and website content.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Tailwind CSS", "Vite"],
    github: "https://github.com/abdulahadh3148/ErangaDrivingNew",
    image: erangaDrivingImg,
    imageAlt: "Eranga Driving School course browsing and lesson booking website",
  },
  {
    number: "03",
    title: "Jamiul Azhar Mosque",
    subtitle: "Community Web Platform",
    description:
      "A modern web platform created to provide a clean and accessible digital presence for Jamiul Azhar Mosque and its community.",
    tags: [
      "Web Development",
      "Responsive UI",
      "JavaScript",
    ],
    github:
      "https://github.com/abdulahadh3148/Jamiul-Azhar-Mosque",
    image: jamiulAzharImg,
  },
  {
    number: "04",
    title: "Sparkle Salon",
    subtitle: "Beauty & Wellness Platform",
    description:
      "An elegant digital solution designed to streamline salon bookings, manage services, and provide a premium experience for clients.",
    tags: [
      "React.js",
      "Web Design",
      "Frontend",
    ],
    github:
      "https://github.com/abdulahadh3148",
    image: sparkleSalonImg,
  },
  {
    number: "05",
    title: "Abdul Ahadh — Portfolio 2.0",
    subtitle: "Personal Developer Platform",
    description:
      "A fast, modern personal portfolio engineered to showcase engineering projects, core CS fundamentals, and interactive web experiences with custom typography, responsive design, and smooth animations.",
    tags: [
      "React.js",
      "Vite",
      "Framer Motion",
      "CSS3",
    ],
    github:
      "https://github.com/abdulahadh3148/MY-Potfolio-2.0",
    live: "#hero",
    isCurrentSite: true,
    image: abdulPortfolioImg,
  },
];

function ProjectVisual({ image, imageAlt, title, isCurrentSite }) {
  return (
    <div className="project-mockup">
      <div className="mockup-window">
        <div className="mockup-browser">
          <div className="browser-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>{title}</p>

          {isCurrentSite && (
            <span className="mockup-live-indicator">
              <span className="live-pulse-dot"></span> LIVE
            </span>
          )}
        </div>

        <img 
          src={image} 
          alt={imageAlt ?? title}
          style={{ width: '100%', height: 'auto', display: 'block' }} 
        />
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section
      className="projects"
      id="projects"
    >
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <p className="section-label">
            FEATURED WORK
          </p>

          <h2>
            Selected projects
            <br />
            I've <span>worked on.</span>
          </h2>

          <p>
            A selection of projects where I
            turned practical ideas into
            functional digital solutions.
          </p>
        </motion.div>

        <div className="projects-list">

          {projects.map(
            (project) => (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.8,
                }}
              >
                <div className="project-info">

                  <div className="project-number">
                    {project.number}
                  </div>

                  <div>
                    <p className="project-type">
                      FEATURED PROJECT
                    </p>

                    <h3>
                      {project.title}
                    </h3>

                    <h4>
                      {project.subtitle}
                    </h4>

                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="project-tags">
                      {project.tags.map(
                        (tag) => (
                          <span key={tag}>
                            {tag}
                          </span>
                        )
                      )}
                    </div>

                    <div className="project-buttons">
                      {project.live && (
                        <a
                          href={project.live}
                          className="project-live-button"
                          onClick={(e) => {
                            if (project.isCurrentSite) {
                              e.preventDefault();
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                          }}
                        >
                          <span className="live-pulse-dot"></span>
                          {project.isCurrentSite ? "Live Site · You're Here" : "Live Demo"}
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className={project.live ? "project-secondary-button" : "project-primary-button"}
                      >
                        <Github size={16} />

                        View GitHub

                        <ArrowUpRight
                          size={15}
                        />
                      </a>
                    </div>
                  </div>

                </div>

                <motion.div
                  className="project-visual"
                  whileHover={{
                    scale: 1.015,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                >
                  <ProjectVisual
                    image={project.image}
                    imageAlt={project.imageAlt}
                    title={project.title}
                    isCurrentSite={project.isCurrentSite}
                  />
                </motion.div>

              </motion.article>
            )
          )}

        </div>

        <div className="projects-footer">
          <p>
            More projects available on
            GitHub.
          </p>

          <a
            href="https://github.com/abdulahadh3148"
            target="_blank"
            rel="noreferrer"
          >
            View all projects
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
