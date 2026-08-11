import profile from "../../assets/images/profile.png";
import resume from "../../assets/Naidu_Prasad_FullStack_Developer.pdf";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
} from "react-icons/fa";

import { HiDownload } from "react-icons/hi";

import FloatingBadge from "./FloatingBadge";


export default function Hero() {

return (

<section
id="home"
className="
relative
min-h-screen
overflow-hidden
bg-slate-950
text-white
"
>


{/* Background */}

<div className="absolute inset-0">

<div
className="
absolute
left-0
top-20
h-72
w-72
rounded-full
bg-cyan-500/20
blur-3xl
"
/>


<div
className="
absolute
right-0
bottom-20
h-72
w-72
rounded-full
bg-violet-600/20
blur-3xl
"
/>

</div>





<div
className="
relative

mx-auto

flex

min-h-screen

max-w-7xl


flex-col

items-center

justify-center


gap-10


px-5


pt-32

pb-10



sm:px-8



lg:flex-row

lg:gap-32

lg:px-10

"
>





{/* LEFT CONTENT */}


<motion.div

initial={{
opacity:0,
x:-60
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:.7
}}


className="
max-w-xl

text-center

lg:text-left

"

>


<span
className="
inline-block

rounded-full

border

border-cyan-400/30

bg-cyan-400/10

px-5

py-2

text-sm

text-cyan-300

backdrop-blur-xl
"
>


</span>






<h1

className="
mt-8

text-4xl

font-extrabold

leading-tight


sm:text-5xl


lg:text-7xl
"

>

Hi, I'm


<br/>


<span

className="
bg-gradient-to-r

from-cyan-400

via-blue-500

to-violet-500


bg-clip-text

text-transparent
"

>

Prasad Naidu

</span>


</h1>







<h2

className="
mt-6

text-xl

font-semibold

text-slate-300


sm:text-2xl


lg:text-3xl

"

>


<Typewriter

words={[
"Associate Product Engineer",
"Full Stack Developer",

]}

loop={0}

cursor

cursorStyle="|"

typeSpeed={70}

deleteSpeed={45}

delaySpeed={1500}

/>


</h2>







<p

className="
mx-auto

mt-6

max-w-xl

text-base

leading-7

text-slate-400


sm:text-lg


lg:mx-0

"

>

Passionate developer focused on building scalable web
applications using Python, Django, React, JavaScript and
modern web technologies.

</p>








<div className="flex flex-wrap justify-center gap-3 lg:justify-start">

  <span
    className="
      inline-block
      rounded-full
      border
      border-cyan-400/30
      bg-cyan-400/10
      px-5
      py-2
      text-sm
      font-medium
      text-cyan-300
      backdrop-blur-xl
    "
  >
    1 Year Experience
  </span>

  <span
    className="
      inline-block
      rounded-full
      border
      border-blue-400/30
      bg-blue-400/10
      px-5
      py-2
      text-sm
      font-medium
      text-blue-300
      backdrop-blur-xl
    "
  >
    Full Stack Development
  </span>

  <span
    className="
      inline-block
      rounded-full
      border
      border-violet-400/30
      bg-violet-400/10
      px-5
      py-2
      text-sm
      font-medium
      text-violet-300
      backdrop-blur-xl
    "
  >
    Production Applications
  </span>

</div>


</motion.div>









{/* RIGHT IMAGE */}



<motion.div


initial={{
opacity:0,
x:60
}}


animate={{
opacity:1,
x:0
}}


transition={{
duration:.7
}}



className="
relative

flex

items-center

justify-center


lg:translate-x-16

xl:translate-x-24

"

>


<div className="relative">





{/* Glow Ring */}


<div

className="
absolute

-inset-4

rounded-full

bg-gradient-to-r

from-cyan-500

via-blue-500

to-violet-500


blur-xl

opacity-70

"

/>







{/* Image */}


<div

className="
relative

rounded-full

border

border-white/20


bg-white/10


p-3


backdrop-blur-xl

"

>


<img

src={profile}

alt="Prasad Naidu"


className="

h-[200px]

w-[200px]


rounded-full

object-cover


sm:h-[320px]

sm:w-[320px]


lg:h-[430px]

lg:w-[430px]

"

/>


</div>








{/* Skills */}


<FloatingBadge

icon="🐍"

text="Python"

className="
absolute

-left-3

top-10

sm:-left-12

"

/>



<FloatingBadge

icon="⚛️"

text="React"

delay={0.5}

className="
absolute

-right-3

top-20

sm:-right-12

"

/>



<FloatingBadge

icon="🎯"

text="Django"

delay={1}

className="
absolute

-left-3

bottom-16

sm:-left-10

"

/>



<FloatingBadge

icon="🗄️"

text="MySQL"

delay={1.5}

className="
absolute

-right-3

bottom-10

sm:-right-10

"

/>
<FloatingBadge
  icon="☕"
  text="Java"
  delay={2}
  className="
  absolute
  -left-24
  top-1/2
  "
/>

<FloatingBadge
  icon="🍃"
  text="Spring Boot"
  delay={2.5}
  className="
  absolute
  -right-28
  top-1/2
  "
/>



<FloatingBadge
  icon="🚀"
  text="REST API "
  delay={3.5}
  className="
  absolute
  left-1/2
  -bottom-16
  -translate-x-1/2
  "
/>


</div>



</motion.div>




</div>


</section>

);

}