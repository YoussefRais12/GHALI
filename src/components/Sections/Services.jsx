import styled from "styled-components"
// Components
import ClientSlider from "../Elements/ClientSlider"
import ServiceBox from "../Elements/ServiceBox"
import FullButton from "../Buttons/FullButton"
// Assets
import AddImage1 from "../../assets/img/add/1.png"
import AddImage2 from "../../assets/img/add/2.png"
import AddImage3 from "../../assets/img/add/3.png"
import AddImage4 from "../../assets/img/add/4.png"

export default function Services() {
  return (
    <Wrapper id="services">
      <div
        className="lightBg"
        style={{
          padding: "50px 0",
        }}
      >
        <div className="container">
          <ClientSlider />
        </div>
      </div>
      <div
        className="whiteBg"
        style={{
          padding: "60px 0",
        }}
      >
        <div className="container">
          <HeaderInfo>
            <h1 className="font40 extraBold">Premium Marble & Granite Solutions</h1>
            <p className="font13">
              Discover our exceptional range of natural stone products and services designed to elevate your spaces.
              <br />
              From selection to installation, we provide comprehensive solutions for residential and commercial
              projects.
            </p>
          </HeaderInfo>
          <ServiceBoxRow className="flex">
            <ServiceBoxWrapper>
              <ServiceBox
                icon="layout"
                title="Custom Fabrication"
                subtitle="Precision cutting and shaping of marble and granite to perfectly fit your design specifications."
              />
            </ServiceBoxWrapper>
            <ServiceBoxWrapper>
              <ServiceBox
                icon="no-drill"
                title="Expert Installation"
                subtitle="Professional installation services ensuring flawless results with minimal disruption to your space."
              />
            </ServiceBoxWrapper>
            <ServiceBoxWrapper>
              <ServiceBox
                icon="lightbulb"
                title="Design Consultation"
                subtitle="Work with our experts to select the perfect stone that complements your aesthetic vision."
              />
            </ServiceBoxWrapper>
            <ServiceBoxWrapper>
              <ServiceBox
                icon="play-button"
                title="Quality Assurance"
                subtitle="Every piece is carefully inspected to meet our rigorous standards for beauty and durability."
              />
            </ServiceBoxWrapper>
          </ServiceBoxRow>
        </div>
        <div className="lightBg">
          <div className="container">
            <Advertising className="flexSpaceCenter">
              <AddLeft>
                <h4 className="font15 semiBold">A few words about our company</h4>
                <h2 className="font40 extraBold">GHALI</h2>
                <p className="font12">
                  For over two decades, GHALI has been a trusted name in premium marble and granite. We source the
                  finest natural stones from quarries around the world, bringing timeless elegance and unmatched quality
                  to every project. Our commitment to excellence and customer satisfaction has made us the preferred
                  choice for architects, designers, and homeowners.
                </p>
                <ButtonsRow
                  className="flexNullCenter"
                  style={{
                    margin: "30px 0",
                  }}
                >
                  <div
                    style={{
                      width: "190px",
                    }}
                  >
                    <FullButton title="Get Started" action={() => alert("clicked")} />
                  </div>
                  <div
                    style={{
                      width: "190px",
                      marginLeft: "15px",
                    }}
                  >
                    <FullButton title="Contact Us" action={() => alert("clicked")} border />
                  </div>
                </ButtonsRow>
              </AddLeft>
              <AddRight>
                <AddRightInner>
                  <div className="flexNullCenter">
                    <AddImgWrapp1 className="flexCenter">
                      <img src={AddImage1 || "/placeholder.svg"} alt="office" />
                    </AddImgWrapp1>
                    <AddImgWrapp2>
                      <img src={AddImage2 || "/placeholder.svg"} alt="office" />
                    </AddImgWrapp2>
                  </div>
                  <div className="flexNullCenter">
                    <AddImgWrapp3>
                      <img src={AddImage3 || "/placeholder.svg"} alt="office" />
                    </AddImgWrapp3>
                    <AddImgWrapp4>
                      <img src={AddImage4 || "/placeholder.svg"} alt="office" />
                    </AddImgWrapp4>
                  </div>
                </AddRightInner>
              </AddRight>
            </Advertising>
          </div>
        </div>
      </div>
    </Wrapper>
  )
}

const Wrapper = styled.section`
  width: 100%;
  
  .lightBg {
    background-color: #F5F1E8;
  }
  
  .whiteBg {
    background-color: #ffffff;
  }
  
  h1, h2, h4 {
    color: #2C2C2C;
  }
  
  p {
    color: #5A5A5A;
    line-height: 1.6;
  }
`
const ServiceBoxRow = styled.div`
  @media (max-width: 860px) {
    flex-direction: column;
  }
`
const ServiceBoxWrapper = styled.div`
  width: 20%;
  margin-right: 5%;
  padding: 80px 0;
  @media (max-width: 860px) {
    width: 100%;
    text-align: center;
    padding: 40px 0;
  }
`
const HeaderInfo = styled.div`
  margin-bottom: 40px;
  
  h1 {
    color: #2C2C2C;
    margin-bottom: 20px;
  }
  
  p {
    color: #5A5A5A;
    line-height: 1.8;
  }
  
  @media (max-width: 860px) {
    text-align: center;
  }
`
const Advertising = styled.div`
  margin: 80px 0;
  padding: 100px 0;
  position: relative;
  
  @media (max-width: 1160px) {
    padding: 100px 0 40px 0;
  }
  @media (max-width: 860px) {
    flex-direction: column;
    padding: 0 0 30px 0;
    margin: 80px 0 0px 0;
  }
`
const ButtonsRow = styled.div`
  @media (max-width: 860px) {
    justify-content: space-between;
  }
`
const AddLeft = styled.div`
  width: 50%;
  
  h4 {
    color: #8B1538;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 10px;
  }
  
  h2 {
    color: #2C2C2C;
    margin-bottom: 20px;
  }
  
  p {
    max-width: 475px;
    color: #5A5A5A;
    line-height: 1.8;
  }
  
  @media (max-width: 860px) {
    width: 80%;
    order: 2;
    text-align: center;
    h2 {
      line-height: 3rem;
      margin: 15px 0;
    }
    p {
      margin: 0 auto;
    }
  }
`
const AddRight = styled.div`
  width: 50%;
  position: absolute;
  top: -70px;
  right: 0;
  @media (max-width: 860px) {
    width: 80%;
    position: relative;
    order: 1;
    top: -40px;
  }
`
const AddRightInner = styled.div`
  width: 100%;
`
const AddImgWrapp1 = styled.div`
  width: 48%;
  margin: 0 6% 10px 6%;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`
const AddImgWrapp2 = styled.div`
  width: 30%;
  margin: 0 5% 10px 5%;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`
const AddImgWrapp3 = styled.div`
  width: 20%;
  margin-left: 40%;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`
const AddImgWrapp4 = styled.div`
  width: 30%;
  margin: 0 5%auto;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`
