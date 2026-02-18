import React from "react";
import "./App.css";

import {
  FaWhatsapp,
  FaPhoneAlt,
  FaInstagram,
  FaSnapchatGhost,
  FaTiktok,
  FaClock,
} from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { HiSparkles } from "react-icons/hi2";
import { IoDiamondOutline } from "react-icons/io5";
import { GiHeartNecklace, GiRunningShoe, GiHandBag } from "react-icons/gi";

import LinkButton from "./components/LinkButton";

function App() {
  return (
    <div className="app">

      {/* Floating Sparkle Particles */}
      <div className="particles">
        <BsStars className="sparkle" />
        <HiSparkles className="sparkle" />
        <BsStars className="sparkle" />
        <HiSparkles className="sparkle" />
        <BsStars className="sparkle" />
        <HiSparkles className="sparkle" />
        <BsStars className="sparkle" />
        <HiSparkles className="sparkle" />
      </div>

      {/* Main Card */}
      <div className="card">

        {/* Logo with sparkle accents */}
        <div className="logo-wrapper">
          <div className="logo-container">
            <img src="logo.jpg" alt="Nassiba Collection" className="logo" />
          </div>
          <HiSparkles className="logo-sparkle" />
          <HiSparkles className="logo-sparkle" />
          <HiSparkles className="logo-sparkle" />
        </div>

        {/* Brand Identity */}
        <h1 className="brand-name">
          Nassiba Collection{" "}
          <span className="sparkle-emoji">✨</span>
        </h1>
        <p className="tagline">Elegance Redefined</p>
        <p className="description">
          👜 Handbags • Accessories • Shoes 👠
        </p>

        {/* Open Status Badge */}
        <div className="status-badge">
          <span className="status-dot"></span>
          <FaClock className="clock-icon" />
          <span>Open today · 09:00 – 18:00</span>
        </div>

        {/* Divider */}
        <div className="divider">
          <span className="divider-line"></span>
          <IoDiamondOutline className="divider-icon" />
          <span className="divider-line"></span>
        </div>

        {/* Social Links */}
        <div className="links">
          <LinkButton
            href="https://wa.me/255742070333"
            icon={FaWhatsapp}
            text="Chat on WhatsApp"
            subtitle="+255 742 070 333"
            colorClass="icon-whatsapp"
          />
          <LinkButton
            href="tel:+255742070333"
            icon={FaPhoneAlt}
            text="Call Us Now"
            subtitle="+255 742 070 333"
            colorClass="icon-phone"
          />
          <LinkButton
            href="https://www.instagram.com/nassiba_collection.tz?igsh=MWRmNWlmMmFldDk0Nw=="
            icon={FaInstagram}
            text="Instagram"
            subtitle="@nassiba_collection.tz"
            colorClass="icon-instagram"
          />
          <LinkButton
            href="https://story.snapchat.com/u/nassiba.ally?share_id=8_crwsFoTNihK_nz8hoNgA&locale=en_TZ"
            icon={FaSnapchatGhost}
            text="Snapchat"
            subtitle="@nassiba.ally"
            colorClass="icon-snapchat"
          />
          <LinkButton
            href="https://www.tiktok.com/@nassiba.collection?_r=1&_t=ZS-941uRNdRtiO"
            icon={FaTiktok}
            text="TikTok"
            subtitle="@nassiba.collection"
            colorClass="icon-tiktok"
          />
        </div>

        {/* Products Showcase */}
        <div className="products-section">
          <p className="products-label">What We Offer</p>
          <div className="products-row">
            <div className="product-tag">
              <div className="product-icon-circle">
                <GiHandBag />
              </div>
              <span className="product-tag-label">Handbags</span>
            </div>
            <div className="product-tag">
              <div className="product-icon-circle">
                <GiHeartNecklace />
              </div>
              <span className="product-tag-label">Accessories</span>
            </div>
            <div className="product-tag">
              <div className="product-icon-circle">
                <GiRunningShoe />
              </div>
              <span className="product-tag-label">Shoes</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p className="footer-text">
            Made with <span className="footer-heart">♥</span> for beautiful girls
          </p>
        </div>

      </div>
    </div>
  );
}

export default App;
