import React from "react";
import { Helmet } from "react-helmet";
import styled from "styled-components";
import Contact from "../components/Sections/Contact";
import Footer from "../components/Sections/Footer";

const Page = styled.main`
  padding-top: 100px;   /* match your max navbar height (80 -> 60 on scroll) */
`;

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact | Heuss</title>
        <meta name="description" content="Get in touch with Heuss." />
      </Helmet>
      <Page>
      <Contact />
      <Footer />
      </Page>
    </>
  );
}
