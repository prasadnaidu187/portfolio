import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-slate-950
        text-white

        flex
        items-center
        justify-center

        px-4
        sm:px-6

        py-12
        sm:py-20
      "
    >

      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
            absolute
            -left-32
            sm:-left-40

            top-1/2

            h-[280px]
            w-[280px]

            sm:h-[500px]
            sm:w-[500px]

            -translate-y-1/2

            rounded-full

            bg-cyan-500/20

            blur-3xl
          "
        />


        <div
          className="
            absolute
            -right-32
            sm:-right-40

            top-1/2

            h-[280px]
            w-[280px]

            sm:h-[500px]
            sm:w-[500px]

            -translate-y-1/2

            rounded-full

            bg-violet-600/20

            blur-3xl
          "
        />

      </div>



      <div
        className="
          relative
          z-10

          w-full
          max-w-6xl
          mx-auto
        "
      >


        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}

          className="
            mb-8
            sm:mb-12

            text-center

            text-4xl
            sm:text-5xl
            md:text-6xl

            font-extrabold

            bg-gradient-to-r
            from-cyan-400
            via-blue-500
            to-violet-500

            bg-clip-text
            text-transparent
          "
        >
          About Me
        </motion.h2>




        {/* Glass Card */}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}

          className="
            w-full
            max-w-5xl
            mx-auto

            rounded-[25px]
            sm:rounded-[35px]

            border
            border-white/10

            bg-white/5

            backdrop-blur-xl

            p-5
            sm:p-8
            md:p-14

            shadow-[0_0_80px_rgba(6,182,212,0.15)]
          "
        >


          <div
            className="
              flex
              flex-col
              items-center
              justify-center

              text-center
            "
          >


            <p
              className="
                max-w-4xl

                text-sm
                sm:text-base
                md:text-xl

                leading-7
                sm:leading-8
                md:leading-10

                text-slate-300
              "
            >

              This is{" "}


              <span
                className="
                  font-bold
                  text-white
                  drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]
                "
              >
                Prasad Naidu
              </span>


              , currently working as an{" "}


              <span className="font-bold text-cyan-400">
                Associate Product Engineer
              </span>


              {" "}at{" "}


              <span
                className="
                  font-bold

                  bg-gradient-to-r
                  from-yellow-400
                  via-orange-400
                  to-red-500

                  bg-clip-text
                  text-transparent
                "
              >
                SUPERHEROOO PRIVATE LIMITED
              </span>


              . I contribute to the development and enhancement of scalable web
              applications and digital solutions. My responsibilities include
              designing, developing, and maintaining user-focused features using
              modern technologies while collaborating with cross-functional teams
              to deliver high-quality products. I am passionate about
              problem-solving, innovation, and creating seamless user experiences
              through efficient and reliable software solutions that support
              business growth and customer satisfaction.


            </p>


          </div>


        </motion.div>


      </div>


    </section>
  );
}