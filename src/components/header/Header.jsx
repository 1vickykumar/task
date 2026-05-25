import "./Header.css";
import logo from "../../assets/investmentLogo.png"
import { useState } from "react";
import { FaSearch, FaChevronDown, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const [showPartnerDropdown, setShowPartnerDropdown] = useState(false);
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navItems = [
    { title: "Invest", link: "#" },
    { title: "Market", link: "#" },
    { title: "Platforms", link: "#" },
    { title: "Learning Centre", link: "#" },
    { title: "Personal Finance", link: "#" },
    { title: "Support", link: "#" },
    { title: "MOFSL Group", link: "#" },
    { title: "NRI", link: "#", icon: false },
  ];
  const handleHamburgerClick = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  return (
    <header className="header">

    
      <div className="navContainer">
        <div className="navInner">

          {/* LOGO */}
          <a href="/" className="logo">
            <img src={logo} alt="logo" />
          </a>

          {/* SEARCH */}
          <div className="searchBox">
            <FaSearch className="searchIcon" />
            <input type="text" placeholder='Search "Motilal Oswal"' />
          </div>

          {/* RIGHT BUTTONS */}
          <div className="rightButtons">

            {/* PARTNER DROPDOWN */}
            <div
              className="dropdownWrapper"
              onMouseEnter={() => setShowPartnerDropdown(true)}
              onMouseLeave={() => setShowPartnerDropdown(false)}
            >
              <button className="partnerBtn">
                Become a Partner
                <FaChevronDown className={showPartnerDropdown ? "rotateIcon" : ""} />
              </button>

              <div className={`dropdown ${showPartnerDropdown ? "show" : ""}`}>
                <a href="#" className="dropdownItem">Become a Franchisee Partner</a>
                <a href="#" className="dropdownItem">Become a Remisier</a>
                <a href="#" className="dropdownItem">Become an IFA Partner</a>
              </div>
            </div>

            {/* LOGIN DROPDOWN */}
            <div
              className="dropdownWrapper"
              onMouseEnter={() => setShowLoginDropdown(true)}
              onMouseLeave={() => setShowLoginDropdown(false)}
            >
              <button className="loginBtn">
                Login
                <FaChevronDown className={showLoginDropdown ? "rotateIcon" : ""} />
              </button>

              <div className={`dropdown ${showLoginDropdown ? "show" : ""}`}>

                {/* NAVIGATION CLICK */}
                <div
                  className="dropdownItem"
                  onClick={() => {
                    navigate("/login");
                    setShowLoginDropdown(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  Customer Login
                </div>

                <div className="dropdownItem">Trade Login</div>
                <div className="dropdownItem">Investor Login</div>

              </div>
            </div>

            {/* BUTTON */}
            <button className="accountBtn">
              OPEN DEMAT ACCOUNT <FaArrowRight />
            </button>
            <div className="hambur" onClick={() => {handleHamburgerClick()}}>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
            </div>

          </div>
          <div className={`mobile ${showMobileMenu ? "show" : ""}`}>
            <div className="mobileMenuInner">
              <button
                className="partnerBtn"
                onClick={() => setShowPartnerDropdown(!showPartnerDropdown)}
              >
                Become a Partner
                <FaChevronDown className={showPartnerDropdown ? "rotateIcon" : ""} />
              </button>

              <div className={`dropdown ${showPartnerDropdown ? "show" : ""}`}>
                <a href="#" className="dropdownItem">Become a Franchisee Partner</a>
                <a href="#" className="dropdownItem">Become a Remisier</a>
                <a href="#" className="dropdownItem">Become an IFA Partner</a>
              </div>

              <button
                className="loginBtn"
                onClick={() => setShowLoginDropdown(!showLoginDropdown)}
              >
                Login
                <FaChevronDown className={showLoginDropdown ? "rotateIcon" : ""} />
              </button>

              <div className={`dropdown ${showLoginDropdown ? "show" : ""}`}>
                <div
                  className="dropdownItem"
                  onClick={() => {
                    navigate("/login");
                    setShowLoginDropdown(false);
                    setShowMobileMenu(false);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  Customer Login
                </div>
                <div className="dropdownItem">Trade Login</div>
                <div className="dropdownItem">Investor Login</div>
              </div>

              <button
                className="mobileAccountBtn"
                onClick={() => setShowMobileMenu(false)}
              >
                OPEN DEMAT ACCOUNT <FaArrowRight />
              </button>
            </div>
          </div>
            
        
        </div>
      </div>

      {/* BOTTOM NAV */}
      <div className="bottomNavbarWrapper">
        <ul className="bottomNavbar">

          {navItems.map((item, index) => (
            <li key={index} className="navItem">
              <a href={item.link} className="navLink">
                {item.title}
                {item.icon !== false && <FaChevronDown />}
              </a>
            </li>
          ))}

        </ul>
      </div>

    </header>
  );
}