import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../hoc';
import style from './styles/about.module.css';
import { textVariant, fadeIn } from '../utils/motion';

const About = () => (
  <>
    <motion.h1 variants={textVariant()} className={style.title}>
      About Me
    </motion.h1>
    <div className={style.para}>
      <motion.p variants={fadeIn('', '', 0.5, 1)} className={style.text}>
        Hey there! I&apos;m
        {' '}
        <a
          href="https://www.linkedin.com/in/venkat-mandarapu/"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          Venkat Mandarapu,
        </a>
        {' '}
        a Software Engineering and Master of Science in IT graduate with a strong interest in building real-world full-stack applications and data-driven solutions. I enjoy working with modern web technologies such as React, JavaScript, TypeScript, NestJS, PostgreSQL, and Tailwind CSS, while also exploring Python, pandas, SQL, data analysis, automation, and dashboards.
      </motion.p>
      <motion.p variants={fadeIn('', '', 1, 1)} className={style.text}>
        I focus on creating clean, practical, and user-friendly applications that solve real problems. My projects include full-stack systems, portfolio websites, data analytics projects, and tools that combine backend logic with clear frontend design. I am continuously improving my skills and looking for opportunities in software development, full-stack development, and data-related roles.
        {/* {' '}
        <a
          href="https://github.com/VenkatM77797"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          {' '}
          2500+ contributions on GitHub
        </a>
        {' '}
        in just one year. My experience in the Students&apos; Union further sharpened my problem-solving and communication abilities.
      </motion.p>
      <motion.p variants={fadeIn('', '', 1.25, 1)} className={style.text}> 
      */}
        {/*
        Ready to bring your project to life? Reach out—I&apos;m excited to collaborate!
        {' '}
        <a
          href="https://drive.google.com/file/d/1tciorak3ZNmMrPPnG_b9eSMnv94fY61_/view?usp=sharing"
          target="_blank"
          className={style.link}
          rel="noreferrer"
        >
          Check out my resume
        </a>
        {' '}
        for more insights into my journey and qualifications.*/}
      </motion.p>
    </div>
  </>
);

export default SectionWrapper(About, 'about', '');
