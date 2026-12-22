import { motion, useReducedMotion } from 'framer-motion';
import ShinyText from '@/components/ShinyText';
import portrait from '@/assets/profile-photo3.jpg';

const capabilities = [
  {
    title: 'Navigation and SLAM',
    body: 'ROS2, Nav2 and frontier exploration, with AMCL-based localisation, path planning and obstacle avoidance.',
  },
  {
    title: 'Physical AI and VLA',
    body: 'Exploring vision-language-action models, imitation learning and reinforcement learning for robots that learn new skills.',
  },
  {
    title: 'Computer vision and edge AI',
    body: 'OpenCV, YOLO and TensorFlow pipelines running in real time on NVIDIA Jetson, with no cloud connection.',
  },
  {
    title: 'Sensor fusion and embedded',
    body: 'LiDAR, depth camera, IMU and wheel encoder data combined on Linux-based real-time systems.',
  },
];

const About = () => {
  const reduce = useReducedMotion();

  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section id="about" className="band">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <motion.div {...reveal} className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <div className="photo-blob aspect-square">
              <img
                src={portrait}
                alt="Sarath Kumar S K in the robotics lab, beside a Leo Rover fitted with a robotic arm"
                width={941}
                height={941}
                loading="lazy"
                decoding="async"
                className="h-full w-full origin-[0%_35%] scale-[1.12] object-cover"
              />
            </div>
          </motion.div>

          <motion.div {...reveal}>
            <h2 className="display max-w-[20ch] text-4xl font-semibold md:text-5xl">
              <ShinyText
                text="From simulation to robots that work in the real world"
                speed={3.6}
                delay={4.5}
                spread={110}
                disabled={Boolean(reduce)}
              />
            </h2>

            <div className="mt-8 grid max-w-[62ch] gap-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                I am a robotics engineer with an MSc in Robotics with Distinction from the University of Manchester and a
                BTech in Computer Science with AI and Robotics from VIT Chennai. I work across ROS2 navigation and SLAM,
                sensor fusion, computer vision, reinforcement learning, edge AI and control, using C, C++ and Python on
                Linux.
              </p>
              <p>
                I like to take ideas past simulation and onto real hardware. I have developed a Leo Rover mobile
                manipulator that explores and maps unknown spaces, and put a defect detection system to work on a live
                production line.
              </p>
              <p>
                For my MSc dissertation, I built a hardware prototype to research how underwater acoustic devices can be
                authenticated at the physical layer.
              </p>
              <p>
                My main interest is physical AI: robots that learn their skills through reinforcement learning, imitation
                learning and vision-language-action (VLA) models. I am also interested in human-robot interaction and
                space robotics.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-x-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {capabilities.map((item, index) => (
            <motion.div
              key={item.title}
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, y: 16 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.4 },
                    transition: { duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] as const },
                  })}
              className="border-t border-border py-7"
            >
              <h3 className="text-base font-semibold">{item.title}</h3>
              <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
