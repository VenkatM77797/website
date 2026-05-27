import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../hoc";
import { technologies } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import style from "./styles/techstack.module.css";

const TechStack = () => {
  const [stack, setStack] = useState("all");

  const stacks = ['all', 'frontend', 'backend', 'database', 'tools'];

  return (
    <>
      <motion.p variants={fadeIn("", "", 0.5, 1)} className={style.title}>
        Here are a few technologies I’ve been working with recently:
      </motion.p>

      <motion.div variants={textVariant()} className={style.btn_container}>
        {stacks.map((currentStack) => (
          <button
            key={currentStack}
            type="button"
            className={currentStack === stack ? style.btn_active : style.btn}
            onClick={() => setStack(currentStack)}
          >
            {currentStack}
          </button>
        ))}
      </motion.div>

      <div className={style.tech_container}>
        {technologies
          .filter((technology) => technology.stack.includes(stack))
          .map((tech, index) => (
            <motion.div
              key={`${stack}-${tech.name}`}
              initial="hidden"
              whileInView="show"
              variants={fadeIn("up", "", index * 0.1, 0.45)}
              className={style.tech_motion}
            >
              <div className={style.tech_card}>
                <img className={style.tech_img} src={tech.icon} alt={tech.name} loading="lazy" />
                <span className={style.tech_name}>{tech.name}</span>
              </div>
            </motion.div>
          ))}
      </div>
    </>
  );
};

export default SectionWrapper(TechStack, "", "");