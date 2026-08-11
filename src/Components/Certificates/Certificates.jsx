import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Infotact Solutions",
    description:
      "Completed comprehensive training in full-stack web development, covering frontend and backend technologies, database integration, REST APIs, and application development.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Python",
      "Django",
      "REST APIs",
      "MySQL",
    ],
    image: "/certificates/fullstack.png",
    link: "#",
  },

  {
    title: "Python Programming",
    issuer: "Infotact Solutions",
    description:
      "Completed Python programming training with a focus on object-oriented programming, data structures, problem solving, and backend development.",
    skills: [
      "Python",
      "OOP",
      "Data Structures",
      "Functions",
      "Exception Handling",
      "APIs",
    ],
    image: "/certificates/python.png",
    link: "#",
  },

  {
    title: "React.js Development",
    issuer: "Infotact Solutions",
    description:
      "Developed practical knowledge of React.js for building modern, responsive, and component-based web applications.",
    skills: [
      "React.js",
      "JavaScript",
      "Components",
      "Hooks",
      "Props & State",
      "REST APIs",
      "Responsive UI",
    ],
    image: "/certificates/react.png",
    link: "#",
  },

  {
    title: "Java Full Stack Development",
    issuer: "Organization Name",
    description:
      "Gained practical experience in Java-based backend development, REST APIs, database integration, and modern web application architecture.",
    skills: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "MySQL",
      "JPA / Hibernate",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    image: "/certificates/java.png",
    link: "#",
  },
];

export default function Certificates() {
  const [current, setCurrent] = useState(0);

  /* ================= AUTO CAROUSEL ================= */

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === certificates.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* ================= NEXT ================= */

  const nextCertificate = () => {
    setCurrent((prev) =>
      prev === certificates.length - 1 ? 0 : prev + 1
    );
  };

  /* ================= PREVIOUS ================= */

  const previousCertificate = () => {
    setCurrent((prev) =>
      prev === 0 ? certificates.length - 1 : prev - 1
    );
  };

  const certificate = certificates[current];

  return (
    <section
      id="certificates"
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
      ====================================================== */}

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

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative
          z-10

          mx-auto
          flex
          w-full
          max-w-5xl
          flex-col
          items-center
        "
      >

        {/* =====================================================
            TITLE
        ====================================================== */}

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

            w-full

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
          My Certificates
        </motion.h2>


        {/* =====================================================
            CAROUSEL
        ====================================================== */}

        <div
          className="
            relative
            mx-auto

            flex
            w-full
            max-w-2xl

            justify-center
          "
        >

          {/* =====================================================
              CERTIFICATE IMAGE
          ====================================================== */}

          <AnimatePresence mode="wait">

            <motion.div
              key={current}

              initial={{
                opacity: 0,
                x: 50,
              }}

              animate={{
                opacity: 1,
                x: 0,
              }}

              exit={{
                opacity: 0,
                x: -50,
              }}

              transition={{
                duration: 0.5,
                ease: "easeInOut",
              }}

              className="
                mx-auto

                w-[280px]
                sm:w-[380px]
                md:w-[480px]

                rounded-2xl

                border
                border-cyan-400/30

                bg-gradient-to-br
                from-cyan-500/10
                via-blue-500/10
                to-violet-500/10

                p-2

                shadow-[0_0_30px_rgba(59,130,246,0.15)]

                backdrop-blur-xl
              "
            >

              <img
                src={certificate.image}
                alt={certificate.title}

                className="
                  h-[180px]
                  w-full

                  rounded-xl

                  object-contain

                  sm:h-[240px]

                  md:h-[300px]
                "
              />

            </motion.div>

          </AnimatePresence>


          {/* =====================================================
              PREVIOUS BUTTON
          ====================================================== */}

          <button
            onClick={previousCertificate}
            aria-label="Previous certificate"

            className="
              absolute

              left-0
              top-1/2

              -translate-y-1/2

              flex
              h-8
              w-8

              items-center
              justify-center

              rounded-full

              border
              border-cyan-400/40

              bg-slate-950/90

              text-sm
              text-cyan-300

              backdrop-blur-xl

              transition
              duration-300

              hover:border-cyan-400
              hover:text-white

              sm:left-2

              sm:h-10
              sm:w-10

              sm:text-lg
            "
          >
            ←
          </button>


          {/* =====================================================
              NEXT BUTTON
          ====================================================== */}

          <button
            onClick={nextCertificate}
            aria-label="Next certificate"

            className="
              absolute

              right-0
              top-1/2

              -translate-y-1/2

              flex
              h-8
              w-8

              items-center
              justify-center

              rounded-full

              border
              border-cyan-400/40

              bg-slate-950/90

              text-sm
              text-cyan-300

              backdrop-blur-xl

              transition
              duration-300

              hover:border-cyan-400
              hover:text-white

              sm:right-2

              sm:h-10
              sm:w-10

              sm:text-lg
            "
          >
            →
          </button>

        </div>


        {/* =====================================================
            CERTIFICATE DETAILS
        ====================================================== */}

        <AnimatePresence mode="wait">

          <motion.div
            key={`details-${current}`}

            initial={{
              opacity: 0,
              y: 15,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: -15,
            }}

            transition={{
              duration: 0.4,
            }}

            className="
              mx-auto
              mt-6

              flex
              w-full
              max-w-3xl
              flex-col
              items-center

              text-center
            "
          >

            {/* =================================================
                TITLE
            ================================================== */}

            <h3
              className="
                text-xl
                font-bold

                sm:text-2xl

                bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-violet-500

                bg-clip-text
                text-transparent
              "
            >
              {certificate.title}
            </h3>


            {/* =================================================
                ISSUER
            ================================================== */}

            <p
              className="
                mt-2

                text-sm
                font-medium

                text-slate-400

                sm:text-base
              "
            >
              {certificate.issuer}
            </p>


            {/* =================================================
                DESCRIPTION
            ================================================== */}

            <p
              className="
                mx-auto
                mt-4

                w-full
                max-w-2xl

                text-center
                text-sm
                leading-6

                text-slate-400

                sm:text-base
                sm:leading-7
              "
            >
              {certificate.description}
            </p>


            {/* =================================================
                SKILLS
            ================================================== */}

            <div
              className="
                mt-5

                flex
                flex-wrap

                items-center
                justify-center

                gap-2
              "
            >

              {certificate.skills.map((skill, index) => (
                <span
                  key={index}

                  className="
                    rounded-full

                    border
                    border-cyan-400/20

                    bg-cyan-400/5

                    px-3
                    py-1

                    text-xs
                    text-cyan-300

                    sm:text-sm
                  "
                >
                  {skill}
                </span>
              ))}

            </div>


            ine-block

                rounded-full

                bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-violet-500

                px-6
                py-2.5

                text{/* =================================================
                VIEW CERTIFICATE BUTTON
            ================================================== */}

            

          </motion.div>

        </AnimatePresence>


        {/* =====================================================
            CAROUSEL DOTS
        ====================================================== */}

        <div
          className="
            mt-7

            flex
            items-center
            justify-center

            gap-2
          "
        >

          {certificates.map((_, index) => (
            <button
              key={index}

              onClick={() => setCurrent(index)}

              aria-label={`Go to certificate ${index + 1}`}

              className={`
                h-2
                rounded-full

                transition-all
                duration-300

                ${
                  current === index
                    ? "w-7 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                    : "w-2 bg-slate-600 hover:bg-slate-400"
                }
              `}
            />
          ))}

        </div>

      </div>
    </section>
  );
}