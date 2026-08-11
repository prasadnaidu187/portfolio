import { motion } from "framer-motion";

import {
  FaUserGraduate,
  FaUniversity,
  FaBookOpen,
  FaSchool,
} from "react-icons/fa";


const education = [
  {
    icon: <FaUserGraduate />,
    degree: "Master of Computer Applications",
    shortTitle: "MCA",
    institution: "JNTU Ananthapur",
    score: "CGPA: 8.7",
    year: "2025",
  },

  {
    icon: <FaUniversity />,
    degree: "Bachelor of Computer Science",
    shortTitle: "B.Sc Computer Science",
    institution: "Vikrama Simhapuri University, Nellore",
    score: "CGPA: 7.5",
    year: "2022",
  },

  {
    icon: <FaBookOpen />,
    degree: "Intermediate",
    shortTitle: "Intermediate",
    institution: "KAR Junior College, Buchireddypalem",
    score: "Marks: 818",
    year: "2018",
  },

  {
    icon: <FaSchool />,
    degree: "SSC",
    shortTitle: "SSC",
    institution: "PMR ZPP High School, Annareddypalem",
    score: "CGPA: 7.5",
    year: "2016",
  },
];
export default function Education() {
  return (
    <section
      id="education"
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

      {/* ================= BACKGROUND GLOW ================= */}

      <div
        className="
          absolute
          left-0
          top-20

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
          absolute
          right-0
          bottom-0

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


      {/* ================= MAIN CONTAINER ================= */}

      <div
        className="
          relative
          z-10

          mx-auto
          w-full
          max-w-5xl
        "
      >

        {/* ================= TITLE ================= */}

        <motion.h2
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
            text-3xl
            font-extrabold

            sm:mb-16
            sm:text-5xl

            bg-gradient-to-r
            from-cyan-400
            via-blue-500
            to-violet-500

            bg-clip-text
            text-transparent
          "
        >
          Education
        </motion.h2>


        {/* ================= TIMELINE ================= */}

        <div
          className="
            relative
            mx-auto
            w-full
            max-w-5xl
          "
        >

          {/* =================================================
              DESKTOP CENTER LINE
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
              MOBILE LEFT LINE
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


          {/* ================= EDUCATION ITEMS ================= */}

          <div className="space-y-5 sm:space-y-7">

            {education.map((item, index) => {

              const isLeft = index % 2 === 0;

              return (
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
                    duration: 0.5,
                    delay: index * 0.1,
                  }}

                  className="
                    relative
                    flex
                    min-h-[115px]
                    w-full
                    items-center
                  "
                >

                  {/* =================================================
                      DESKTOP LEFT CARD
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
                      <EducationCard
                        item={item}
                        index={index}
                      />
                    </div>
                  )}


                  {/* =================================================
                      DESKTOP RIGHT CARD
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
                      <EducationCard
                        item={item}
                        index={index}
                      />
                    </div>
                  )}


                  {/* =================================================
                      DESKTOP CENTER DOT
                  ================================================= */}

                  <div
                    className={`
                      absolute

                      left-1/2
                      top-1/2

                      z-20

                      hidden

                      h-9
                      w-9

                      -translate-x-1/2
                      -translate-y-1/2

                      items-center
                      justify-center

                      rounded-full

                      bg-slate-950

                      text-sm

                      sm:flex

                      ${
                        index === 0
                          ? "border border-cyan-400/60 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
                          : index === 1
                          ? "border border-blue-400/60 text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.6)]"
                          : index === 2
                          ? "border border-purple-400/60 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.6)]"
                          : "border border-orange-400/60 text-orange-300 shadow-[0_0_20px_rgba(249,115,22,0.6)]"
                      }
                    `}
                  >
                    {item.icon}
                  </div>


                  {/* =================================================
                      MOBILE DOT
                  ================================================= */}

                  <div
                    className={`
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

                      bg-slate-950

                      text-xs

                      sm:hidden

                      ${
                        index === 0
                          ? "border border-cyan-400/60 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.6)]"
                          : index === 1
                          ? "border border-blue-400/60 text-blue-300 shadow-[0_0_18px_rgba(59,130,246,0.6)]"
                          : index === 2
                          ? "border border-purple-400/60 text-purple-300 shadow-[0_0_18px_rgba(168,85,247,0.6)]"
                          : "border border-orange-400/60 text-orange-300 shadow-[0_0_18px_rgba(249,115,22,0.6)]"
                      }
                    `}
                  >
                    {item.icon}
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
                    <EducationCard
                      item={item}
                      index={index}
                    />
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


/* =============================================================
   EDUCATION CARD
============================================================= */

function EducationCard({ item, index }) {

  /* ============================================================
     DIFFERENT PREMIUM THEME FOR EACH CARD
  ============================================================ */

  const themes = [

    /* ================= MCA ================= */

    {
      border: "border-cyan-400/30",

      background:
        "from-cyan-500/20 via-emerald-500/10 to-slate-950/50",

      icon:
        "from-cyan-400 to-emerald-500",

      glow:
        "hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)]",

      title:
        "text-cyan-50",

      subtitle:
        "from-cyan-300 to-emerald-300",

      score:
        "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",

      year:
        "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",

      accent:
        "from-cyan-400 to-emerald-400",

      glowCircle:
        "bg-cyan-400/20",
    },


    /* ================= B.SC ================= */

    {
      border: "border-blue-400/30",

      background:
        "from-blue-500/20 via-indigo-500/10 to-slate-950/50",

      icon:
        "from-blue-400 to-indigo-500",

      glow:
        "hover:border-blue-400/60 hover:shadow-[0_0_35px_rgba(59,130,246,0.25)]",

      title:
        "text-blue-50",

      subtitle:
        "from-blue-300 to-indigo-300",

      score:
        "border-blue-400/30 bg-blue-400/10 text-blue-300",

      year:
        "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",

      accent:
        "from-blue-400 to-indigo-400",

      glowCircle:
        "bg-blue-400/20",
    },


    /* ================= INTERMEDIATE ================= */

    {
      border: "border-purple-400/30",

      background:
        "from-purple-500/20 via-pink-500/10 to-slate-950/50",

      icon:
        "from-purple-400 to-pink-500",

      glow:
        "hover:border-purple-400/60 hover:shadow-[0_0_35px_rgba(168,85,247,0.25)]",

      title:
        "text-purple-50",

      subtitle:
        "from-purple-300 to-pink-300",

      score:
        "border-purple-400/30 bg-purple-400/10 text-purple-300",

      year:
        "border-pink-400/30 bg-pink-400/10 text-pink-300",

      accent:
        "from-purple-400 to-pink-400",

      glowCircle:
        "bg-purple-400/20",
    },


    /* ================= SSC ================= */

    {
      border: "border-orange-400/30",

      background:
        "from-orange-500/20 via-amber-500/10 to-slate-950/50",

      icon:
        "from-orange-400 to-amber-500",

      glow:
        "hover:border-orange-400/60 hover:shadow-[0_0_35px_rgba(249,115,22,0.25)]",

      title:
        "text-orange-50",

      subtitle:
        "from-orange-300 to-amber-300",

      score:
        "border-orange-400/30 bg-orange-400/10 text-orange-300",

      year:
        "border-amber-400/30 bg-amber-400/10 text-amber-300",

      accent:
        "from-orange-400 to-amber-400",

      glowCircle:
        "bg-orange-400/20",
    },
  ];


  const theme = themes[index];


  return (
    <motion.div

      whileHover={{
        y: -4,
        scale: 1.015,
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

        bg-gradient-to-br

        ${theme.background}

        px-4
        py-4

        text-center

        backdrop-blur-xl

        shadow-[0_0_25px_rgba(0,0,0,0.20)]

        transition-all

        duration-300

        ${theme.glow}

        sm:px-5
        sm:py-5
      `}
    >


      {/* =================================================
          TOP ACCENT LINE
      ================================================= */}

      <div
        className={`
          absolute

          left-0
          right-0
          top-0

          h-[2px]

          bg-gradient-to-r

          ${theme.accent}

          opacity-80
        `}
      />


      {/* =================================================
          BACKGROUND GLOW
      ================================================= */}

      <div
        className={`
          pointer-events-none

          absolute

          -right-10
          -top-10

          h-24
          w-24

          rounded-full

          ${theme.glowCircle}

          opacity-20

          blur-2xl

          transition

          duration-300

          group-hover:opacity-40
        `}
      />


      {/* =================================================
          DEGREE
      ================================================= */}

      <h3
        className={`
          relative

          mx-auto

          max-w-full

          text-sm

          font-bold

          leading-5

          ${theme.title}

          sm:text-base

          lg:text-lg
        `}
      >
        {item.degree}
      </h3>


      {/* =================================================
          SHORT TITLE
      ================================================= */}

      <p
        className={`
          relative

          mt-1

          text-xs

          font-semibold

          bg-gradient-to-r

          ${theme.subtitle}

          bg-clip-text

          text-transparent

          sm:text-sm
        `}
      >
        {item.shortTitle}
      </p>


      {/* =================================================
          INSTITUTION
      ================================================= */}

      <p
        className="
          relative

          mx-auto

          mt-2

          max-w-full

          text-xs

          leading-5

          text-slate-400

          sm:text-sm
        "
      >
        {item.institution}
      </p>


      {/* =================================================
          SCORE + YEAR
      ================================================= */}

      <div
        className="
          relative

          mt-3

          flex

          flex-wrap

          items-center

          justify-center

          gap-2
        "
      >

        {/* SCORE */}

        <span
          className={`
            rounded-full

            border

            px-2.5
            py-1

            text-[10px]

            ${theme.score}

            sm:text-xs
          `}
        >
          {item.score}
        </span>


        {/* YEAR */}

        <span
          className={`
            rounded-full

            border

            px-2.5
            py-1

            text-[10px]

            ${theme.year}

            sm:text-xs
          `}
        >
          {item.year}
        </span>

      </div>


      {/* =================================================
          BOTTOM ACCENT
      ================================================= */}

      <div
        className={`
          absolute

          bottom-0

          left-1/2

          h-[2px]

          w-16

          -translate-x-1/2

          bg-gradient-to-r

          ${theme.accent}

          opacity-60
        `}
      />

    </motion.div>
  );
}