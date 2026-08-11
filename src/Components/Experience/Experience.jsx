import { motion } from "framer-motion";

import {
  FaRocket,
  FaCode,
  FaGraduationCap,
} from "react-icons/fa";


/* =========================================================
   EXPERIENCE DATA
========================================================= */

const experiences = [
  {
    icon: <FaRocket />,
    number: "01",

    role: "Associate Product Engineer",

    company: "SUPERHEROOO PRIVATE LIMITED",

    duration: "Current",

    type: "FULL TIME",

    description:
      "Building and enhancing real-world products while working on scalable applications, features, APIs, databases, debugging, and production-ready solutions.",

    skills: [
      "Python",
      "React",
      "JavaScript",
      "Java",
      "Django",
      "Spring Boot",
      "MySQL",
      "REST APIs",
    ],

    theme: "cyan",
  },

  {
    icon: <FaCode />,
    number: "02",

    role: "Python Developer",

    company: "INFOTACT IT SOLUTIONS",

    duration: "6 Months",

    type: "FULL TIME",

    description:
      "Worked on web application development, backend systems, APIs, databases, frontend integration, debugging, and project implementation.",

    skills: [
      "Python",
      "Django",
      "JavaScript",
      "HTML",
      "CSS",
      "MySQL",
      "REST APIs",
    ],

    theme: "blue",
  },

  {
    icon: <FaGraduationCap />,
    number: "03",

    role: "Founder / Coding Mentor",

    company: "PERSONAL CODING & PROJECT INITIATIVE",

    duration: "Independent",

    type: "STARTUP",

    description:
      "Founded and managed a coding and project initiative, mentoring learners in Java, Python, JavaScript, and full-stack development while helping them build real-world applications.",

    skills: [
      "Java",
      "Python",
      "JavaScript",
      "React",
      "Spring Boot",
      "Django",
      "MySQL",
      "Full Stack",
    ],

    theme: "purple",
  },
];


/* =========================================================
   EXPERIENCE SECTION
========================================================= */

export default function Experience() {
  return (
    <section
      id="experience"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-slate-950
        px-4
        py-20
        text-white

        flex
        items-center
        justify-center

        sm:px-6
        sm:py-24
      "
    >

      {/* =====================================================
          BACKGROUND GLOW
      ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-0
          top-20

          h-64
          w-64

          rounded-full

          bg-cyan-500/15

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
          bottom-0

          h-64
          w-64

          rounded-full

          bg-violet-500/15

          blur-[100px]

          sm:h-96
          sm:w-96
          sm:blur-[140px]
        "
      />


      {/* =====================================================
          MAIN CONTAINER

          SAME CENTERING STYLE AS EDUCATION
      ===================================================== */}

      <div
        className="
          relative
          z-10

          mx-auto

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
            y: 20,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: true,
          }}

          transition={{
            duration: 0.6,
          }}

          className="
            mb-12

            text-center

            sm:mb-16
          "
        >

          <p
            className="
              mb-2

              text-[10px]
              font-semibold

              uppercase
              tracking-[0.35em]

              text-slate-500

              sm:text-xs
            "
          >
            Career Journey
          </p>


          <h2
            className="
              text-3xl
              font-extrabold

              sm:text-5xl

              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-violet-500

              bg-clip-text
              text-transparent
            "
          >
            Experience
          </h2>

        </motion.div>


        {/* ===================================================
            TIMELINE

            IMPORTANT:
            max-w-5xl + mx-auto
            keeps entire tree centered
        =================================================== */}

        <div
          className="
            relative

            mx-auto

            w-full

            max-w-5xl
          "
        >

          {/* =================================================
              CENTER LINE - DESKTOP
          ================================================= */}

          <div
            className="
              absolute

              left-1/2

              top-0
              bottom-0

              hidden

              w-[2px]

              -translate-x-1/2

              bg-gradient-to-b
              from-cyan-400
              via-blue-500
              to-violet-500

              opacity-70

              sm:block
            "
          />


          {/* =================================================
              MOBILE LINE
          ================================================= */}

          <div
            className="
              absolute

              left-4

              top-0
              bottom-0

              w-[2px]

              bg-gradient-to-b
              from-cyan-400
              via-blue-500
              to-violet-500

              opacity-70

              sm:hidden
            "
          />


          {/* =================================================
              EXPERIENCE ITEMS
          ================================================= */}

          <div
            className="
              space-y-8

              sm:space-y-10
            "
          >

            {experiences.map((item, index) => {

              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.number}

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
                    duration: 0.5,
                    delay: index * 0.12,
                  }}

                  className="
                    relative

                    flex
                    min-h-[150px]

                    w-full

                    items-center
                  "
                >

                  {/* =================================================
                      LEFT CARD

                      EXACTLY LIKE EDUCATION
                  ================================================= */}

                  {isLeft && (
                    <div
                      className="
                        absolute

                        right-[54%]

                        hidden

                        w-[40%]

                        sm:block
                      "
                    >
                      <ExperienceCard item={item} />
                    </div>
                  )}


                  {/* =================================================
                      RIGHT CARD

                      EXACTLY LIKE EDUCATION
                  ================================================= */}

                  {!isLeft && (
                    <div
                      className="
                        absolute

                        left-[54%]

                        hidden

                        w-[40%]

                        sm:block
                      "
                    >
                      <ExperienceCard item={item} />
                    </div>
                  )}


                  {/* =================================================
                      LEFT CONNECTION
                  ================================================= */}

                  {isLeft && (
                    <div
                      className="
                        absolute

                        right-1/2

                        top-1/2

                        hidden

                        h-[2px]

                        w-[4%]

                        bg-cyan-400/60

                        sm:block
                      "
                    />
                  )}


                  {/* =================================================
                      RIGHT CONNECTION
                  ================================================= */}

                  {!isLeft && (
                    <div
                      className="
                        absolute

                        left-1/2

                        top-1/2

                        hidden

                        h-[2px]

                        w-[4%]

                        bg-blue-400/60

                        sm:block
                      "
                    />
                  )}


                  {/* =================================================
                      CENTER DOT
                  ================================================= */}

                  <div
                    className="
                      absolute

                      left-1/2

                      top-1/2

                      z-20

                      hidden

                      h-10
                      w-10

                      -translate-x-1/2
                      -translate-y-1/2

                      items-center
                      justify-center

                      rounded-full

                      border
                      border-cyan-400/60

                      bg-slate-950

                      text-sm
                      text-cyan-300

                      shadow-[0_0_25px_rgba(34,211,238,0.55)]

                      sm:flex
                    "
                  >

                    <div
                      className="
                        h-2.5
                        w-2.5

                        rounded-full

                        bg-cyan-300

                        shadow-[0_0_15px_rgba(34,211,238,1)]
                      "
                    />

                  </div>


                  {/* =================================================
                      MOBILE DOT
                  ================================================= */}

                  <div
                    className="
                      absolute

                      left-4

                      top-1/2

                      z-20

                      flex

                      h-8
                      w-8

                      -translate-x-1/2
                      -translate-y-1/2

                      items-center
                      justify-center

                      rounded-full

                      border
                      border-cyan-400/60

                      bg-slate-950

                      shadow-[0_0_18px_rgba(34,211,238,0.55)]

                      sm:hidden
                    "
                  >

                    <div
                      className="
                        h-2
                        w-2

                        rounded-full

                        bg-cyan-300

                        shadow-[0_0_12px_rgba(34,211,238,1)]
                      "
                    />

                  </div>


                  {/* =================================================
                      MOBILE CARD
                  ================================================= */}

                  <div
                    className="
                      ml-10

                      w-[calc(100%-2.5rem)]

                      sm:hidden
                    "
                  >

                    <ExperienceCard item={item} />

                  </div>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}


/* =========================================================
   EXPERIENCE CARD
========================================================= */

function ExperienceCard({ item }) {

  const themeStyles = {

    cyan: {
      border: "border-cyan-400/25",
      hover: "hover:border-cyan-400/60",

      background:
        "from-cyan-500/10 via-blue-500/5 to-slate-950",

      icon:
        "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",

      title:
        "from-cyan-300 to-emerald-300",

      badge:
        "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",

      glow:
        "hover:shadow-[0_0_35px_rgba(34,211,238,0.18)]",
    },


    blue: {
      border: "border-blue-400/25",
      hover: "hover:border-blue-400/60",

      background:
        "from-blue-500/10 via-indigo-500/5 to-slate-950",

      icon:
        "border-blue-400/30 bg-blue-400/10 text-blue-300",

      title:
        "from-blue-300 to-indigo-300",

      badge:
        "border-blue-400/20 bg-blue-400/10 text-blue-300",

      glow:
        "hover:shadow-[0_0_35px_rgba(59,130,246,0.18)]",
    },


    purple: {
      border: "border-purple-400/25",
      hover: "hover:border-purple-400/60",

      background:
        "from-purple-500/10 via-pink-500/5 to-slate-950",

      icon:
        "border-purple-400/30 bg-purple-400/10 text-purple-300",

      title:
        "from-purple-300 to-pink-300",

      badge:
        "border-purple-400/20 bg-purple-400/10 text-purple-300",

      glow:
        "hover:shadow-[0_0_35px_rgba(168,85,247,0.18)]",
    },

  };


  const theme = themeStyles[item.theme];


  return (
    <motion.div
      whileHover={{
        y: -4,
      }}

      transition={{
        duration: 0.25,
      }}

      className={`
        group

        relative

        w-full

        overflow-hidden

        rounded-2xl

        border
        ${theme.border}
        ${theme.hover}

        bg-gradient-to-br
        ${theme.background}

        px-4
        py-4

        text-center

        backdrop-blur-xl

        shadow-[0_0_25px_rgba(59,130,246,0.08)]

        transition-all
        duration-300

        ${theme.glow}

        sm:px-5
        sm:py-5
      `}
    >

      {/* =================================================
          TOP ACCENT
      ================================================= */}

      <div
        className="
          absolute

          left-0
          top-0

          h-[2px]
          w-16

          bg-gradient-to-r
          from-cyan-400
          via-blue-500
          to-violet-500

          transition-all
          duration-300

          group-hover:w-24
        "
      />


      {/* =================================================
          LARGE NUMBER
      ================================================= */}

      <span
        className="
          pointer-events-none

          absolute

          right-2
          top-0

          text-[60px]

          font-black

          leading-none

          text-white/[0.035]

          sm:text-[70px]
        "
      >
        {item.number}
      </span>


      {/* =================================================
          CONTENT
      ================================================= */}

      <div
        className="
          relative
          z-10
        "
      >

        {/* ICON + TYPE */}

        <div
          className="
            flex

            items-center
            justify-between
          "
        >

          <div
            className={`
              flex

              h-8
              w-8

              items-center
              justify-center

              rounded-xl

              border

              ${theme.icon}

              sm:h-9
              sm:w-9
            `}
          >
            {item.icon}
          </div>


          <span
            className={`
              rounded-full

              border

              px-2
              py-1

              text-[8px]

              font-bold

              uppercase

              tracking-wide

              ${theme.badge}
            `}
          >
            {item.type}
          </span>

        </div>


        {/* ROLE */}

        <h3
          className="
            mt-3

            text-sm

            font-extrabold

            leading-tight

            text-white

            sm:text-base
          "
        >
          {item.role}
        </h3>


        {/* COMPANY */}

        <p
          className={`
            mt-1

            text-[9px]

            font-bold

            uppercase

            tracking-wide

            bg-gradient-to-r

            ${theme.title}

            bg-clip-text

            text-transparent

            sm:text-[10px]
          `}
        >
          {item.company}
        </p>


        {/* DURATION */}

        <p
          className="
            mt-1

            text-[9px]

            text-slate-500

            sm:text-[10px]
          "
        >
          {item.duration}
        </p>


        {/* DIVIDER */}

        <div
          className="
            my-2.5

            h-px

            bg-white/10
          "
        />


        {/* DESCRIPTION */}

        <p
          className="
            text-[10px]

            leading-4

            text-slate-400

            sm:text-xs
            sm:leading-5
          "
        >
          {item.description}
        </p>


        {/* SKILLS */}

        <div
          className="
            mt-3

            flex

            flex-wrap

            justify-center

            gap-1
          "
        >

          {item.skills.map((skill, index) => (
            <span
              key={index}

              className="
                rounded-full

                border
                border-white/10

                bg-white/[0.035]

                px-2
                py-0.5

                text-[8px]

                text-slate-300

                sm:text-[9px]
              "
            >
              {skill}
            </span>
          ))}

        </div>

      </div>


      {/* =================================================
          BOTTOM ACCENT
      ================================================= */}

      <div
        className="
          absolute

          bottom-0
          left-0

          h-[2px]

          w-8

          bg-gradient-to-r
          from-cyan-400
          to-violet-500

          transition-all
          duration-300

          group-hover:w-16
        "
      />

    </motion.div>
  );
}