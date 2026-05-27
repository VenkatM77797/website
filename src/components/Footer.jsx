import React from "react";
import { motion } from "framer-motion";
import { BsChevronDoubleUp } from "react-icons/bs";
import { FaGithub, FaLinkedinIn, FaInstagram, FaCodepen } from "react-icons/fa";
import { fadeIn } from "../utils/motion";
import style from "./styles/footer.module.css";

const socialLinks = [
  {
    id: 1,
    name: "GitHub",
    url: "https://github.com/VenkatM77797",
    Icon: FaGithub,
    className: "github",
  },
  // {
  //  id: 2,
  //  name: "LinkedIn",
  //  url: "#",
  //  Icon: FaLinkedinIn,
  //  className: "linkedin",
  // },
  {
    id: 3,
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/venkat-mandarapu/",
    Icon: FaLinkedinIn,
    className: "linkedin",
  },
  {
    id: 4,
    name: "CodePen",
    url: "https://codepen.io/venkatm77797",
    Icon: FaCodepen,
    className: "codepen",
  },
];

const Footer = () => (
  <motion.section
    id={style.footer}
    initial="hidden"
    whileInView="show"
    viewport={{ once: false, amount: 0.25 }}
  >
    <motion.div variants={fadeIn("", "", 1, 1)} className={style.up_icon_container}>
      <abbr title="back to home page">
        <button
          type="button"
          className={`${style.overlay} ${style.up_overlay}`}
          onClick={() => window.scrollTo(0, 0)}
        >
          <BsChevronDoubleUp className={`${style.icon_hover} ${style.up_icon_hover}`} />
          <BsChevronDoubleUp className={`${style.icon} ${style.up_icon}`} />
        </button>
      </abbr>
    </motion.div>

    <p className={style.title}>
      <span className={style.text}>My Social Networks</span>
    </p>

    <div className={style.icon_container}>
      {socialLinks.map(({ id, name, url, Icon, className }) => (
        <a
          key={id}
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={name}
          className={`${style.social_button} ${style[className]}`}
        >
          <span className={style.social_inner}>
            <Icon />
          </span>
        </a>
      ))}
    </div>

    <abbr title="Source Code" className={style.p}>
      <a
        href="https://github.com/VenkatM77797/website"
        target="_blank"
        className={style.a}
        rel="noreferrer"
      >
        Brought into being by <span className={style.span}>©</span> Venkat Mandarapu
      </a>
    </abbr>
  </motion.section>
);

export default Footer;