// src/screens/ProductsPage.jsx
import React from "react";
import { Helmet } from "react-helmet";
import styled from "styled-components";
import Products from "../components/Sections/Products";
import Footer from "../components/Sections/Footer";

const Page = styled.main`
  padding-top: 100px;   /* match your max navbar height (80 -> 60 on scroll) */
`;

export default function ProductsPage() {
  return (
    <>
      <Helmet>
        <title>Products | GHALI</title>
        <meta name="description" content="Browse Heuss products." />
      </Helmet>
      <Page>
        <Products />
        <Footer />
      </Page>
    </>
  );
}
