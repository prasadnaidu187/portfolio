import { motion } from "framer-motion";

import {
  FaMobileAlt,
  FaGlobe,
  FaUsersCog,
  FaHeadset,
  FaArrowRight,
} from "react-icons/fa";

const projects = [
  {
    title: "Superherooo App",
    icon: <FaMobileAlt />,
    description:
      "A mobile application designed to connect customers with reliable service professionals quickly and efficiently.",
    link: "https://play.google.com/store/apps/details?id=com.helpinminutes.citizen&hl=en_IN",
  },

  {
    title: "Superherooo Website",
    icon: <FaGlobe />,
    description:
      "A modern website for Superherooo that presents services, solutions, and the overall digital experience.",
    link: "https://www.superherooo.com/",
  },

  {
    title: "CRM & HRMPS",
    icon: <FaUsersCog />,
    description:
      "Business management platforms designed to handle customer relationships, employee information, and internal operations.",
    link: "https://your-crm-hrmps-link.com",
  },

  {
    title: "CustomerCare Portal",
    icon: <FaHeadset />,
    description:
      "A customer support portal designed to help manage customer requests, communication, and service-related activities.",
    link: "https://your-customercare-portal-link.com",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        bg-slate-950
        px-4
        py-20
        text-white
        sm:px-6
        sm:py-24
      "
    >
      {/* =====================================================
          BACKGROUND GLOWS
      ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          h-64
          w-64
          rounded-full
          bg-cyan-500/20
          blur-[100px]
          sm:h-96
          sm:w-96
          sm:blur-[140px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          right-0
          top-20
          h-64
          w-64
          rounded-full
          bg-violet-500/20
          blur-[100px]
          sm:h-96
          sm:w-96
          sm:blur-[140px]
        "
      />

      {/* CENTER GLOW */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[350px]
          w-[350px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-blue-500/[0.04]
          blur-[100px]
          sm:h-[500px]
          sm:w-[500px]
        "
      />

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div
        className="
          relative
          z-10
          w-full
          max-w-5xl
        "
      >
        {/* ===================================================
            TITLE
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="
            mb-12
            text-center
            sm:mb-20
          "
        >
          

          <h2
            className="
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-violet-500
              bg-clip-text
              text-3xl
              font-extrabold
              text-transparent
              sm:text-5xl
            "
          >
            My Projects
          </h2>

          
        </motion.div>

        {/* ===================================================
            PROJECT GRID
        =================================================== */}

        <div
          className="
            grid
            grid-cols-2
            gap-4
            sm:gap-6
            lg:grid-cols-4
            lg:gap-8
          "
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="
                group
                h-40
                w-full
                [perspective:1000px]
                sm:h-48
              "
            >
              {/* =================================================
                  FLIP CONTAINER
              ================================================= */}

              <div
                className="
                  relative
                  h-full
                  w-full
                  transition-transform
                  duration-700
                  [transform-style:preserve-3d]
                  group-hover:[transform:rotateY(180deg)]
                "
              >
                {/* =================================================
                    FRONT SIDE
                ================================================= */}

                <div
                  className="
                    absolute
                    inset-0
                    flex
                    h-full
                    w-full
                    flex-col
                    items-center
                    justify-center
                    gap-3
                    overflow-hidden
                    rounded-3xl
                    border
                    border-cyan-400/30
                    bg-gradient-to-br
                    from-cyan-500/10
                    via-blue-500/10
                    to-violet-500/10
                    p-4
                    text-center
                    shadow-[0_0_30px_rgba(59,130,246,0.15)]
                    backdrop-blur-xl
                    [backface-visibility:hidden]
                    sm:gap-4
                    sm:p-5
                  "
                >
                  {/* FRONT GLOW */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      left-1/2
                      top-1/2
                      h-24
                      w-24
                      -translate-x-1/2
                      -translate-y-1/2
                      rounded-full
                      bg-cyan-400/10
                      blur-2xl
                    "
                  />

                  {/* ICON */}

                  <div
                    className="
                      relative
                      z-10
                      flex
                      h-12
                      w-12
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-white/10
                      bg-gradient-to-br
                      from-cyan-400
                      via-blue-500
                      to-violet-500
                      text-xl
                      text-white
                      shadow-[0_0_25px_rgba(59,130,246,0.45)]
                      transition-transform
                      duration-500
                      group-hover:scale-110
                      sm:h-16
                      sm:w-16
                      sm:text-3xl
                    "
                  >
                    {project.icon}
                  </div>

                  {/* TITLE */}

                  <h3
                    className="
                      relative
                      z-10
                      max-w-full
                      px-1
                      text-sm
                      font-bold
                      leading-5
                      text-white
                      sm:text-lg
                      sm:leading-6
                    "
                  >
                    {project.title}
                  </h3>

                  {/* SMALL HINT */}

                  <span
                    className="
                      relative
                      z-10
                      text-[7px]
                      font-medium
                      uppercase
                      tracking-[0.2em]
                      text-slate-500
                      sm:text-[8px]
                    "
                  >
                    Hover to explore
                  </span>
                </div>

                {/* =================================================
                    BACK SIDE
                ================================================= */}

                <div
                  className="
                    absolute
                    inset-0
                    flex
                    h-full
                    w-full
                    flex-col
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-3xl
                    border
                    border-violet-400/40
                    bg-gradient-to-br
                    from-violet-500/15
                    via-blue-500/10
                    to-cyan-500/15
                    p-4
                    text-center
                    shadow-[0_0_40px_rgba(139,92,246,0.2)]
                    backdrop-blur-xl
                    [backface-visibility:hidden]
                    [transform:rotateY(180deg)]
                    sm:p-5
                  "
                >
                  {/* BACK GLOW */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      left-1/2
                      top-1/2
                      h-28
                      w-28
                      -translate-x-1/2
                      -translate-y-1/2
                      rounded-full
                      bg-violet-500/10
                      blur-3xl
                    "
                  />

                  {/* BACK ICON */}

                  <div
                    className="
                      relative
                      z-10
                      mb-2
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-violet-300/20
                      bg-violet-400/10
                      text-lg
                      text-violet-300
                      shadow-[0_0_20px_rgba(139,92,246,0.2)]
                      sm:h-11
                      sm:w-11
                      sm:text-xl
                    "
                  >
                    {project.icon}
                  </div>

                  {/* BACK TITLE */}

                  <h3
                    className="
                      relative
                      z-10
                      max-w-full
                      px-1
                      text-xs
                      font-bold
                      leading-4
                      text-white
                      sm:text-sm
                    "
                  >
                    {project.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p
                    className="
                      relative
                      z-10
                      mt-2
                      line-clamp-3
                      max-w-[210px]
                      text-[8px]
                      leading-4
                      text-slate-400
                      sm:text-[9px]
                      sm:leading-4
                    "
                  >
                    {project.description}
                  </p>

                  {/* VIEW PROJECT */}

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="
                      relative
                      z-20
                      mt-3
                      flex
                      shrink-0
                      items-center
                      justify-center
                      gap-1.5
                      rounded-full
                      border
                      border-cyan-300/20
                      bg-gradient-to-r
                      from-cyan-500
                      via-blue-600
                      to-violet-600
                      px-3
                      py-1.5
                      text-[7px]
                      font-bold
                      uppercase
                      tracking-wider
                      text-white
                      shadow-[0_0_20px_rgba(59,130,246,0.25)]
                      transition-all
                      duration-300
                      hover:scale-105
                      hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]
                      sm:px-4
                      sm:py-2
                      sm:text-[8px]
                    "
                  >
                    View Project
                    <FaArrowRight className="text-[7px]" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}