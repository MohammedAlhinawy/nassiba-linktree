import React from "react";
import { IoChevronForward } from "react-icons/io5";

const LinkButton = ({ href, icon: Icon, text, subtitle, colorClass }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-btn"
    >
      <div className={`link-icon-wrapper ${colorClass || ""}`}>
        <Icon className="link-icon" />
      </div>
      <div className="link-text-wrapper">
        <span className="link-text">{text}</span>
        {subtitle && <span className="link-subtitle">{subtitle}</span>}
      </div>
      <IoChevronForward className="link-arrow" />
    </a>
  );
};

export default LinkButton;
