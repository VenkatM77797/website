import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import style from './styles/work.module.css';
import SectionWrapper from '../hoc';
import { projects } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';

const AnimatedButton = ({ href, text }) => (
  <a href={href} target="_blank" rel="noreferrer" className={style.wave_btn}>
    {text.split('').map((letter, index) => (
      <span className={style.letter_box} key={`${letter}-${index}`}>
        <span
          className={style.letter_inner}
          style={{ transitionDelay: `${index * 0.035}s` }}
        >
          <span>{letter === ' ' ? '\u00A0' : letter}</span>
          <span>{letter === ' ' ? '\u00A0' : letter}</span>
        </span>
      </span>
    ))}
  </a>
);

const Work = () => {
  const [isOpen, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handlePopupClick = (project) => {
    setSelectedProject(project);
    setOpen(true);
  };

  const handlePopupClose = () => {
    setSelectedProject(null);
    setOpen(false);
  };

  return (
    <div className="relative">
      <motion.h1 variants={textVariant()} className={style.title}>
        My Recent Works
      </motion.h1>

      <div className={style.project_container}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={fadeIn('up', '', index * 0.4, 0.5)}
            index={index}
            className={style.card}
          >
            <img className={style.img} src={project.img} alt="project sample" loading="lazy" />

            <div className={style.card_overlay}>
              <div className={style.card_text}>
                <div className={style.text}>
                  <h2 className={style.name}>{project.name}</h2>

                  <p className={style.tech}>
                    {project.tech.map((i) => (
                      <span key={i} className={style.tech_list}>
                        {`#${i}`}
                      </span>
                    ))}
                  </p>
                </div>

                <button
                  type="button"
                  className={style.btn_container}
                  onClick={() => handlePopupClick(project)}
                >
                  <span className={style.btn_hover}>Learn more</span>
                  <span className={style.btn}>Learn more</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isOpen && selectedProject && (
          <>
            <motion.div
              className={style.backdrop}
              onClick={handlePopupClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.aside
              className={style.side_panel}
              initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            >
              <button 
                className={style.close_btn} 
                onClick={() => setOpen(false)}>
                  <span>
                    Back
                  </span>
              </button>

              <img
                src={selectedProject.img}
                alt={selectedProject.name}
                className={style.panel_img}
              />

              <div className={style.panel_content}>
                <h2>{selectedProject.name}</h2>

                <div className={style.panel_tech}>
                  {selectedProject.tech.map((tech) => (
                    <span key={tech}>#{tech}</span>
                  ))}
                </div>

                <p>{selectedProject.desc}</p>

                <div className={style.panel_links}>
                  <AnimatedButton
                    href={selectedProject.source_link}
                    text="Source Code"
                  />

                  <AnimatedButton
                    href={selectedProject.live_link}
                    text="Live Demo"
                  />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SectionWrapper(Work, 'work', 'my-8');