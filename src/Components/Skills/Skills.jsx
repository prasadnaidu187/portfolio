import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";


const skills = [
  {
    name: "Python",
    level: 85,
  },
  {
    name: "React",
    level: 80,
  },
  {
    name: "Django",
    level: 75,
  },
  {
    name: "Java",
    level: 70,
  },
  {
    name: "Spring Boot",
    level: 70,
  },
  {
    name: "SQL",
    level: 80,
  },
  {
    name: "REST APIs",
    level: 85,
  },
  {
    name: "Git & GitHub",
    level: 80,
  },
];





function SkillCircle({ skill, index, isHovered }) {


  const radius = 45;

  const circumference = 2 * Math.PI * radius;



  const progress = useMotionValue(0);



  const [percentage, setPercentage] = useState(0);



  const dashOffset = useTransform(

    progress,

    (value) =>
      circumference -
      (value / 100) * circumference

  );




  useEffect(() => {


    const animation = animate(

      progress,

      isHovered ? skill.level : 0,

      {

        duration:1.5,

        ease:"easeOut"

      }

    );



    const unsubscribe = progress.on(

      "change",

      (value)=>{

        setPercentage(Math.round(value));

      }

    );



    return ()=>{

      animation.stop();

      unsubscribe();

    };



  },[

    isHovered,

    skill.level,

    progress

  ]);





  return (

    <motion.div

      className="
        flex
        flex-col
        items-center
        justify-center
        gap-4
      "

    >



      <div

        className="
          relative
          h-32
          w-32

          transition
          duration-300

          hover:scale-110
        "

      >




        <svg

          className="
            h-full
            w-full
            -rotate-90
          "

          viewBox="0 0 120 120"

        >




          {/* Background Circle */}



          <circle

            cx="60"

            cy="60"

            r={radius}

            fill="transparent"

            stroke="currentColor"

            strokeWidth="8"

            className="text-white/10"

          />







          {/* Animated Circle */}



          <motion.circle


            cx="60"

            cy="60"

            r={radius}


            fill="transparent"


            stroke={`url(#skillGradient-${index})`}


            strokeWidth="8"


            strokeLinecap="round"


            strokeDasharray={circumference}


            style={{

              strokeDashoffset: dashOffset

            }}



          />







          <defs>



            <linearGradient

              id={`skillGradient-${index}`}

              x1="0%"

              y1="0%"

              x2="100%"

              y2="100%"

            >



              <stop

                offset="0%"

                stopColor="#22d3ee"

              />




              <stop

                offset="100%"

                stopColor="#c026d3"

              />



            </linearGradient>



          </defs>





        </svg>







        {/* Percentage */}



        <div

          className="
            absolute
            inset-0

            flex
            items-center
            justify-center

            text-xl
            font-bold

            text-white
          "

        >

          {percentage}%

        </div>




      </div>






      <p

        className="
          text-sm
          sm:text-base

          font-semibold

          text-white
        "

      >

        {skill.name}

      </p>




    </motion.div>

  );

}









export default function Skills(){



const [hovered,setHovered] = useState(false);





return (

<section

id="skills"

className="

relative

min-h-screen

overflow-hidden


bg-slate-950


px-6

py-24


text-white


flex

items-center

justify-center

"

>





{/* Background Glow */}



<div

className="

absolute

top-20

left-10

h-80

w-80

rounded-full

bg-purple-600/30

blur-[120px]

"

/>






<div

className="

absolute

right-10

bottom-20

h-80

w-80

rounded-full

bg-cyan-500/20

blur-[120px]

"

/>









<div

className="

relative

z-10

w-full

max-w-6xl

"

>





<motion.h2


initial={{

opacity:0,

y:30

}}


whileInView={{

opacity:1,

y:0

}}



viewport={{

once:true

}}



transition={{

duration:0.6

}}



className="

mb-14

text-center


text-4xl

sm:text-5xl


font-bold


bg-gradient-to-r

from-cyan-400

to-purple-500


bg-clip-text

text-transparent

"

>

My Skills

</motion.h2>









{/* Glass Card */}




<div


onMouseEnter={()=>setHovered(true)}

onMouseLeave={()=>setHovered(false)}



className="


mx-auto


max-w-5xl


rounded-[35px]


border

border-white/10


bg-white/5


backdrop-blur-xl


p-8

sm:p-12


shadow-2xl


grid


grid-cols-2


sm:grid-cols-3


lg:grid-cols-4


gap-x-10


gap-y-12


justify-items-center


cursor-pointer

"

>






{

skills.map((skill,index)=>(


<SkillCircle

key={index}

skill={skill}

index={index}

isHovered={hovered}


/>


))


}





</div>





</div>





</section>


);


}