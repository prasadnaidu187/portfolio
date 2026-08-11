import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedinIn,
  FaPaperPlane,
  FaArrowRight,
  FaCode,
  FaCircle,
} from "react-icons/fa";

/* =========================================================
   CONTACT DATA
========================================================= */

const contactData = {
  email: "prasadnaidu187@gmail.com",
  phone: "919398997701",
  location: "Hyderabad",

  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
};

/* =========================================================
   CONTACT SECTION
========================================================= */

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        bg-slate-950
        px-4
        py-16
        text-white
        sm:px-6
        sm:py-20
        lg:px-8
        lg:py-24
      "
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          absolute
          -left-40
          top-[15%]
          h-80
          w-80
          rounded-full
          bg-cyan-500/10
          blur-[120px]
          sm:h-[450px]
          sm:w-[450px]
        "
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          absolute
          -bottom-40
          -right-40
          h-80
          w-80
          rounded-full
          bg-violet-500/10
          blur-[120px]
          sm:h-[450px]
          sm:w-[450px]
        "
      />

      {/* CENTER ATMOSPHERE */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-blue-500/[0.025]
          blur-[100px]
        "
      />

      {/* =====================================================
          MAIN
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-6xl
        "
      >
        {/* ===================================================
            SECTION LABEL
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
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <span
            className="
              h-px
              w-8
              bg-gradient-to-r
              from-transparent
              to-cyan-400
              sm:w-14
            "
          />

          <span
            className="
              text-[9px]
              font-bold
              uppercase
              tracking-[0.4em]
              text-cyan-400
              sm:text-[10px]
            "
          >
            GET IN TOUCH
          </span>

          <span
            className="
              h-px
              w-8
              bg-gradient-to-l
              from-transparent
              to-cyan-400
              sm:w-14
            "
          />
        </motion.div>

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
            delay: 0.1,
          }}
          className="
            mt-6
            text-center
          "
        >
          <h2
            className="
              text-4xl
              font-black
              leading-[1.05]
              tracking-tight
              text-white
              sm:text-6xl
              lg:text-7xl
            "
          >
            Let's Build
          </h2>

          <h2
            className="
              mt-2
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-violet-500
              bg-clip-text
              text-4xl
              font-black
              leading-[1.05]
              tracking-tight
              text-transparent
              sm:text-6xl
              lg:text-7xl
            "
          >
            Something Together.
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-xl
              px-4
              text-xs
              leading-6
              text-slate-400
              sm:text-sm
              sm:leading-7
            "
          >
            Have an idea, project, or opportunity?
            <br className="hidden sm:block" />
            Let's connect and create something meaningful.
          </p>
        </motion.div>

        {/* ===================================================
            CARDS
        =================================================== */}

        <div
          className="
            mt-12
            grid
            w-full
            grid-cols-1
            gap-6
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-8
          "
        >
          {/* =================================================
              LEFT CARD
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
              rotateY: 5,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              rotateY: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-[28px]
              border
              border-cyan-400/15
              bg-slate-900/40
              p-4
              shadow-[0_25px_80px_rgba(0,0,0,0.35)]
              backdrop-blur-2xl
              sm:p-5
              lg:p-6
            "
          >
            {/* CARD GLOW */}

            <div
              className="
                pointer-events-none
                absolute
                inset-0
                rounded-[28px]
                bg-gradient-to-br
                from-cyan-400/[0.07]
                via-transparent
                to-violet-500/[0.06]
              "
            />

            {/* TOP LIGHT */}

            <div
              className="
                absolute
                left-8
                right-8
                top-0
                h-px
                bg-gradient-to-r
                from-transparent
                via-cyan-400/70
                to-transparent
              "
            />

            {/* =================================================
                HEADER
            ================================================= */}

            <div
              className="
                relative
                z-10
                flex
                items-center
                justify-between
                border-b
                border-white/[0.06]
                pb-4
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-cyan-400/20
                    bg-cyan-400/[0.07]
                    text-cyan-300
                    shadow-[0_8px_20px_rgba(34,211,238,0.08)]
                  "
                >
                  <FaCode className="text-sm" />
                </div>

                <div className="text-left">
                  <p
                    className="
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.25em]
                      text-cyan-400
                    "
                  >
                    Contact Interface
                  </p>

                  <p
                    className="
                      mt-1
                      text-[10px]
                      text-slate-500
                    "
                  >
                    Let's start a conversation
                  </p>
                </div>
              </div>

              {/* ONLINE */}

              <div
                className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-emerald-400/10
                  bg-emerald-400/[0.04]
                  px-3
                  py-1.5
                "
              >
                <span
                  className="
                    h-1.5
                    w-1.5
                    rounded-full
                    bg-emerald-400
                    shadow-[0_0_10px_rgba(52,211,153,0.9)]
                  "
                />

                <span
                  className="
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-wider
                    text-emerald-300/70
                  "
                >
                  Online
                </span>
              </div>
            </div>

            {/* =================================================
                CONTACT DETAILS
            ================================================= */}

            <div
              className="
                relative
                z-10
                mt-5
                overflow-hidden
                rounded-2xl
                border
                border-white/[0.06]
                bg-black/20
                p-3
              "
            >
              {/* GRID */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  opacity-20
                  [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]
                  [background-size:25px_25px]
                "
              />

              <div
                className="
                  relative
                  z-10
                  space-y-2.5
                "
              >
                <ContactRow
                  icon={<FaEnvelope />}
                  label="EMAIL"
                  value={contactData.email}
                  href={`mailto:${contactData.email}`}
                  color="cyan"
                />

                <ContactRow
                  icon={<FaPhoneAlt />}
                  label="PHONE"
                  value={contactData.phone}
                  href={`tel:${contactData.phone}`}
                  color="blue"
                />

                <ContactRow
                  icon={<FaMapMarkerAlt />}
                  label="LOCATION"
                  value={contactData.location}
                  color="violet"
                />
              </div>
            </div>

            {/* =================================================
                RESPONSE INFO
            ================================================= */}

            <div
              className="
                relative
                z-10
                mt-4
                rounded-xl
                border
                border-white/[0.05]
                bg-white/[0.02]
                px-4
                py-3
                text-center
              "
            >
              <p
                className="
                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-slate-600
                "
              >
                RESPONSE TIME
              </p>

              <p
                className="
                  mt-1
                  text-[10px]
                  font-medium
                  text-slate-400
                "
              >
                Usually within 24 hours
              </p>
            </div>
          </motion.div>

          {/* =================================================
              RIGHT CARD
          ================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
              rotateY: -5,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              rotateY: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="
              relative
              min-h-[430px]
              overflow-hidden
              rounded-[28px]
              border
              border-violet-400/15
              bg-slate-900/40
              shadow-[0_25px_80px_rgba(0,0,0,0.35)]
              backdrop-blur-2xl
              sm:min-h-[460px]
            "
          >
            {/* BACKGROUND */}

            <div
              className="
                pointer-events-none
                absolute
                inset-0
                bg-gradient-to-br
                from-violet-500/[0.07]
                via-transparent
                to-cyan-500/[0.05]
              "
            />

            {/* TOP LINE */}

            <div
              className="
                absolute
                left-8
                right-8
                top-0
                h-px
                bg-gradient-to-r
                from-transparent
                via-violet-400/70
                to-transparent
              "
            />

            {/* =================================================
                ORBIT
            ================================================= */}

            <div
              className="
                absolute
                left-1/2
                top-[42%]
                h-52
                w-52
                -translate-x-1/2
                -translate-y-1/2
                sm:h-60
                sm:w-60
              "
            >
              {/* GLOW */}

              <div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-28
                  w-28
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-cyan-400/10
                  blur-[35px]
                "
              />

              {/* ORBIT 1 */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-32
                  w-60
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-[50%]
                  border
                  border-cyan-400/20
                  [transform:translate(-50%,-50%)_rotate(-18deg)]
                "
              >
                <span
                  className="
                    absolute
                    -right-1
                    top-1/2
                    h-2.5
                    w-2.5
                    -translate-y-1/2
                    rounded-full
                    bg-cyan-300
                    shadow-[0_0_15px_rgba(103,232,249,1)]
                  "
                />
              </motion.div>

              {/* ORBIT 2 */}

              <motion.div
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-60
                  w-32
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-[50%]
                  border
                  border-violet-400/20
                  [transform:translate(-50%,-50%)_rotate(20deg)]
                "
              >
                <span
                  className="
                    absolute
                    -top-1
                    left-1/2
                    h-2
                    w-2
                    -translate-x-1/2
                    rounded-full
                    bg-violet-300
                    shadow-[0_0_15px_rgba(196,181,253,1)]
                  "
                />
              </motion.div>

              {/* CENTER */}

              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  flex
                  h-24
                  w-24
                  -translate-x-1/2
                  -translate-y-1/2
                  items-center
                  justify-center
                  rounded-[28px]
                  border
                  border-white/10
                  bg-gradient-to-br
                  from-white/[0.12]
                  via-cyan-400/[0.07]
                  to-violet-500/[0.08]
                  shadow-[0_0_50px_rgba(34,211,238,0.12)]
                  backdrop-blur-xl
                  sm:h-28
                  sm:w-28
                "
              >
                <div
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-cyan-300/20
                    bg-cyan-300/[0.06]
                    text-cyan-300
                    shadow-[inset_0_0_25px_rgba(34,211,238,0.08)]
                  "
                >
                  <FaPaperPlane className="text-xl" />
                </div>
              </motion.div>
            </div>

            {/* =================================================
                TOP LEFT
            ================================================= */}

            <motion.div
              animate={{
                y: [0, -7, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                left-4
                top-5
                rounded-xl
                border
                border-white/[0.08]
                bg-black/20
                px-3
                py-2
                backdrop-blur-xl
                sm:left-6
                sm:top-6
              "
            >
              <div className="flex items-center gap-2">
                <FaCircle className="text-[5px] text-cyan-400" />

                <span
                  className="
                    text-[8px]
                    font-bold
                    uppercase
                    tracking-wider
                    text-slate-400
                  "
                >
                  Let's Connect
                </span>
              </div>
            </motion.div>

            {/* =================================================
                TOP RIGHT
            ================================================= */}

            <motion.div
              animate={{
                y: [0, 6, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute
                right-4
                top-5
                rounded-xl
                border
                border-violet-400/10
                bg-violet-400/[0.04]
                px-3
                py-2
                backdrop-blur-xl
                sm:right-6
                sm:top-6
              "
            >
              <span
                className="
                  text-[8px]
                  font-semibold
                  text-violet-300/70
                "
              >
                AVAILABLE
              </span>
            </motion.div>

            {/* =================================================
                CONNECT LABEL
            ================================================= */}

            <div
              className="
                absolute
                bottom-[110px]
                left-1/2
                z-20
                flex
                -translate-x-1/2
                items-center
                gap-2
                whitespace-nowrap
              "
            >
              <span
                className="
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-violet-400
                  shadow-[0_0_12px_rgba(167,139,250,0.9)]
                "
              />

              <span
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.3em]
                  text-slate-500
                "
              >
                Connect With Me
              </span>

              <span
                className="
                  h-1.5
                  w-1.5
                  rounded-full
                  bg-violet-400
                  shadow-[0_0_12px_rgba(167,139,250,0.9)]
                "
              />
            </div>

            {/* =================================================
                SOCIAL BUTTONS
            ================================================= */}

            <div
              className="
                absolute
                bottom-14
                left-1/2
                z-20
                flex
                -translate-x-1/2
                items-center
                justify-center
                gap-4
              "
            >
              <SocialButton
                icon={<FaGithub />}
                label="GitHub"
                href={contactData.github}
              />

              <SocialButton
                icon={<FaLinkedinIn />}
                label="LinkedIn"
                href={contactData.linkedin}
              />
            </div>

            {/* =================================================
                STATUS
            ================================================= */}

            <div
              className="
                absolute
                bottom-4
                left-1/2
                flex
                -translate-x-1/2
                items-center
                gap-2
                whitespace-nowrap
              "
            >
              <span
                className="
                  h-1.5
                  w-1.5
                  animate-pulse
                  rounded-full
                  bg-emerald-400
                  shadow-[0_0_12px_rgba(52,211,153,0.9)]
                "
              />

              <span
                className="
                  text-[8px]
                  font-medium
                  text-emerald-300/70
                  sm:text-[9px]
                "
              >
                Available for new opportunities
              </span>
            </div>
          </motion.div>
        </div>

        

        

        {/* BOTTOM LINE */}

        <motion.div
          initial={{
            width: 0,
            opacity: 0,
          }}
          whileInView={{
            width: "60%",
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
            delay: 0.6,
          }}
          className="
            mx-auto
            mt-8
            h-px
            bg-gradient-to-r
            from-transparent
            via-cyan-400/20
            to-transparent
          "
        />
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT ROW
========================================================= */

function ContactRow({
  icon,
  label,
  value,
  href,
  color,
}) {
  const colors = {
    cyan: {
      icon:
        "text-cyan-300 bg-cyan-400/[0.07] border-cyan-400/15",
      hover:
        "hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]",
      glow:
        "group-hover:shadow-[0_0_25px_rgba(34,211,238,0.08)]",
      value:
        "group-hover:text-cyan-200",
    },

    blue: {
      icon:
        "text-blue-300 bg-blue-400/[0.07] border-blue-400/15",
      hover:
        "hover:border-blue-400/30 hover:bg-blue-400/[0.04]",
      glow:
        "group-hover:shadow-[0_0_25px_rgba(59,130,246,0.08)]",
      value:
        "group-hover:text-blue-200",
    },

    violet: {
      icon:
        "text-violet-300 bg-violet-400/[0.07] border-violet-400/15",
      hover:
        "hover:border-violet-400/30 hover:bg-violet-400/[0.04]",
      glow:
        "group-hover:shadow-[0_0_25px_rgba(139,92,246,0.08)]",
      value:
        "group-hover:text-violet-200",
    },
  };

  const theme = colors[color];

  const content = (
    <motion.div
      whileHover={{
        x: 2,
      }}
      className={`
        group
        relative
        flex
        min-h-[68px]
        w-full
        items-center
        gap-3
        overflow-hidden
        rounded-xl
        border
        border-white/[0.06]
        bg-slate-950/40
        px-3
        py-3
        backdrop-blur-xl
        transition-all
        duration-300

        ${theme.hover}
        ${theme.glow}

        sm:min-h-[72px]
        sm:px-4
      `}
    >
      {/* SIDE LIGHT */}

      <div
        className="
          absolute
          bottom-0
          left-0
          top-0
          w-[2px]
          bg-gradient-to-b
          from-cyan-400
          via-blue-500
          to-violet-500
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      {/* ICON */}

      <div
        className={`
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          border
          text-sm
          transition-all
          duration-300
          group-hover:-translate-y-0.5
          group-hover:scale-105

          ${theme.icon}

          sm:h-12
          sm:w-12
        `}
      >
        {icon}
      </div>

      {/* CENTER CONTENT */}

      <div
        className="
          min-w-0
          flex-1
          text-center
        "
      >
        <p
          className="
            text-[8px]
            font-bold
            uppercase
            tracking-[0.25em]
            text-slate-600
            sm:text-[9px]
          "
        >
          {label}
        </p>

        <p
          className={`
            mt-1
            truncate
            text-[11px]
            font-semibold
            text-slate-300
            transition-colors
            duration-300

            ${theme.value}

            sm:text-xs
          `}
        >
          {value}
        </p>
      </div>

      {/* ACTION ARROW */}

      {href && (
        <div
          className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-white/[0.025]
            text-[8px]
            text-slate-600
            transition-all
            duration-300
            group-hover:translate-x-1
            group-hover:bg-white/[0.05]
            group-hover:text-slate-300
          "
        >
          <FaArrowRight />
        </div>
      )}
    </motion.div>
  );

  if (!href) {
    return content;
  }

  return (
    <a
      href={href}
      className="block w-full"
    >
      {content}
    </a>
  );
}

/* =========================================================
   SOCIAL BUTTON
========================================================= */

function SocialButton({
  icon,
  label,
  href,
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{
        y: -6,
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.96,
      }}
      className="
        group
        flex
        h-[54px]
        min-w-[125px]
        items-center
        justify-center
        gap-3
        rounded-xl
        border
        border-white/[0.10]
        bg-black/25
        px-4
        shadow-[0_10px_25px_rgba(0,0,0,0.25)]
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-cyan-400/40
        hover:bg-cyan-400/[0.06]
        hover:shadow-[0_14px_35px_rgba(34,211,238,0.16)]
        sm:min-w-[140px]
        sm:h-[58px]
      "
    >
      {/* ICON */}

      <span
        className="
          flex
          h-9
          w-9
          shrink-0
          items-center
          justify-center
          rounded-lg
          bg-white/[0.035]
          text-lg
          text-slate-400
          transition-all
          duration-300
          group-hover:-translate-y-1
          group-hover:rotate-[-4deg]
          group-hover:text-cyan-300
          group-hover:drop-shadow-[0_8px_10px_rgba(34,211,238,0.35)]
          sm:h-10
          sm:w-10
          sm:text-xl
        "
      >
        {icon}
      </span>

      {/* LABEL */}

      <span
        className="
          whitespace-nowrap
          text-[9px]
          font-semibold
          tracking-wide
          text-slate-500
          transition-colors
          duration-300
          group-hover:text-white
          sm:text-[10px]
        "
      >
        {label}
      </span>
    </motion.a>
  );
}

/* =========================================================
   MINI TAG
========================================================= */

function MiniTag({
  text,
}) {
  return (
    <span
      className="
        rounded-full
        border
        border-white/[0.06]
        bg-white/[0.025]
        px-3
        py-1.5
        text-[8px]
        font-medium
        text-slate-600
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-cyan-400/20
        hover:bg-cyan-400/[0.04]
        hover:text-cyan-300
      "
    >
      {text}
    </span>
  );
}