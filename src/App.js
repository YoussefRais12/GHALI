import React from "react";
import { Helmet } from "react-helmet";
import { Routes, Route } from "react-router-dom";
import styled from "styled-components";

import TopNavbar from "./components/Nav/TopNavbar";
import Landing from "./screens/Landing";               // your new home page (was Landing)
import ContactPage from "./screens/ContactPage"; // <-- add this
import ProductsPage from "./screens/ProductsPage";

import ScrollToTop from "./components/Utils/ScrollToTop"

const Main = styled.main`
  padding-top: 80px; /* navbar is fixed (80 → 60 on scroll), so reserve 80 */
`;

export default function App() {
  return (
    <>
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Khula:wght@400;600;800&display=swap" rel="stylesheet" />
      </Helmet>

      <TopNavbar />
      <ScrollToTop /> 

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/projects" element={<ProductsPage />} />
        <Route path="/contact" element={<ContactPage />} /> {/* <-- new */}
        <Route path="*" element={<div style={{ padding: 24 }}>Page not found</div>} />
      </Routes>
    </>
  );
}
