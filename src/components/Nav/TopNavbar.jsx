// src/components/Nav/TopNavbar.jsx
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { NavLink, Link } from "react-router-dom";

// Components
import Sidebar from "../Nav/Sidebar";
import Backdrop from "../Elements/Backdrop";
// Assets
import ImageComponent from "../../assets/svg/Logo";
import BurgerIcon from "../../assets/svg/BurgerIcon";

export default function TopNavbar() {
  const [y, setY] = useState(window.scrollY);
  const [sidebarOpen, toggleSidebar] = useState(false);

  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkStyle = ({ isActive }) => ({
    padding: "10px 15px",
    textDecoration: "none",
    fontWeight: 600,
    opacity: isActive ? 1 : 0.7,
  });

  return (
    <>
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      {sidebarOpen && <Backdrop toggleSidebar={toggleSidebar} />}

      <Wrapper
        className="flexCenter animate whiteBg"
        style={y > 100 ? { height: "60px" } : { height: "80px" }}
      >
        <NavInner className="container flexSpaceCenter">
          {/* Logo → Home */}
          <Link className="pointer flexNullCenter" to="/">
            <ImageComponent />
            <h1 style={{ marginLeft: "15px" }} className="font20 extraBold">
              GHALI Batima
            </h1>
          </Link>

          {/* Mobile burger */}
          <BurgerButton
            className="pointer"
            onClick={() => toggleSidebar(!sidebarOpen)}
            aria-label="Open menu"
            aria-expanded={sidebarOpen}
          >
            <BurgerIcon />
          </BurgerButton>

          {/* Desktop links */}
          <UlWrapper className="flexNullCenter">
            <li className="semiBold font15 pointer">
              <NavLink to="/" end style={linkStyle}>
                Home
              </NavLink>
            </li>
            {/* <li className="semiBold font15 pointer">
              <NavLink to="/services" style={linkStyle}>
                Sponsors
              </NavLink>
            </li> */}
            <li className="semiBold font15 pointer">
              <NavLink to="/projects" style={linkStyle}>
                Products
              </NavLink>
            </li>
            <li className="semiBold font15 pointer">
              <NavLink to="/contact" style={linkStyle}>
                Contact
              </NavLink>
            </li>
          </UlWrapper>

          <UlWrapperRight className="flexNullCenter">
            <li className="semiBold font15 pointer flexCenter">
              {/* Send them to contact as “Get Started” */}
              <NavLink
                to="/contact"
                className="radius8 lightBg"
                style={{ padding: "10px 15px", textDecoration: "none" }}
              >
                Get Started
              </NavLink>
            </li>
          </UlWrapperRight>
        </NavInner>
      </Wrapper>
    </>
  );
}

const Wrapper = styled.nav`
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
`;
const NavInner = styled.div`
  position: relative;
  height: 100%;
`;
const BurgerButton = styled.button`
  outline: none;
  border: 0;
  background: transparent;
  height: 100%;
  padding: 0 15px;
  display: none;
  @media (max-width: 760px) {
    display: block;
  }
`;
const UlWrapper = styled.ul`
  display: flex;
  @media (max-width: 760px) {
    display: none;
  }
`;
const UlWrapperRight = styled.ul`
  @media (max-width: 760px) {
    display: none;
  }
`;
