import styled from "styled-components"
// Components
import FullButton from "../Buttons/FullButton"
// Assets
import HeaderImage from "../../assets/img/header-img.png"
import QuotesIcon from "../../assets/svg/Quotes"
import Dots from "../../assets/svg/Dots"

export default function Header() {
  return (
    <Wrapper id="home" className="container flexSpaceCenter">
      <LeftSide className="flexCenter">
        <div>
          <h1 className="extraBold font60">Timeless Elegance in Stone.</h1>
          <HeaderP className="font13 semiBold">
            GHALI brings you the finest selection of premium marble and granite from around the world. Transform your
            spaces with natural stone that speaks of luxury, durability, and unmatched beauty.
          </HeaderP>
          <BtnWrapper>
            <FullButton title="Explore Collection" />
          </BtnWrapper>
        </div>
      </LeftSide>
      <RightSide>
        <ImageWrapper>
          <Img className="radius8" src={HeaderImage || "/placeholder.svg"} alt="luxury marble" style={{ zIndex: 9 }} />
          <QuoteWrapper className="flexCenter darkBg radius8">
            <QuotesWrapper>
              <QuotesIcon />
            </QuotesWrapper>
            <div>
              <p className="font15 whiteColor">
                <em>
                  GHALI transformed our vision into reality with their exquisite marble selection and impeccable
                  service.
                </em>
              </p>
              <p className="font13 orangeColor textRight" style={{ marginTop: "10px" }}>
                Sarah Mitchell, Interior Designer
              </p>
            </div>
          </QuoteWrapper>
          <DotsWrapper>
            <Dots />
          </DotsWrapper>
        </ImageWrapper>
        <GreyDiv className="lightBg"></GreyDiv>
      </RightSide>
    </Wrapper>
  )
}

const Wrapper = styled.section`
  padding-top: 80px;
  width: 100%;
  min-height: 840px;
  background: #F5F1E8;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`
const LeftSide = styled.div`
  width: 50%;
  height: 100%;
  @media (max-width: 960px) {
    width: 100%;
    order: 2;
    margin: 50px 0;
    text-align: center;
  }
  @media (max-width: 560px) {
    margin: 80px 0 50px 0;
  }
  
  h1 {
    color: #2C2C2C;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }
`
const RightSide = styled.div`
  width: 50%;
  height: 100%;
  @media (max-width: 960px) {
    width: 100%;
    order: 1;
    margin-top: 30px;
  }
`
const HeaderP = styled.div`
  max-width: 470px;
  padding: 15px 0 50px 0;
  line-height: 1.6;
  color: #5A5A5A;
  @media (max-width: 960px) {
    padding: 15px 0 50px 0;
    text-align: center;
    max-width: 100%;
  }
`
const BtnWrapper = styled.div`
  max-width: 190px;
  @media (max-width: 960px) {
    margin: 0 auto;
  }
  
  button {
    background: #8B1538;
    color: #F5F1E8;
    transition: all 0.3s ease;
    
    &:hover {
      background: #6B0F2A;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(139, 21, 56, 0.3);
    }
  }
`
const GreyDiv = styled.div`
  width: 30%;
  height: 700px;
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
  background: #E8E4DC;
  @media (max-width: 960px) {
    display: none;
  }
`
const ImageWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  position: relative;
  z-index: 9;
  @media (max-width: 960px) {
    width: 100%;
    justify-content: center;
  }
`
const Img = styled.img`
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  @media (max-width: 560px) {
    width: 80%;
    height: auto;
  }
`
const QuoteWrapper = styled.div`
  position: absolute;
  left: 0;
  bottom: 50px;
  max-width: 330px;
  padding: 30px;
  z-index: 99;
  background: #2C2C2C;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  @media (max-width: 960px) {
    left: 20px;
  }
  @media (max-width: 560px) {
    bottom: -50px;
  }
  
  .whiteColor {
    color: #F5F1E8;
    line-height: 1.6;
  }
  
  .orangeColor {
    color: #8B1538;
    font-weight: 600;
  }
`
const QuotesWrapper = styled.div`
  position: absolute;
  left: -20px;
  top: -10px;
  
  svg {
    fill: #8B1538;
  }
`
const DotsWrapper = styled.div`
  position: absolute;
  right: -100px;
  bottom: 100px;
  z-index: 2;
  @media (max-width: 960px) {
    right: 100px;
  }
  @media (max-width: 560px) {
    display: none;
  }
  
  svg {
    fill: #E8E4DC;
  }
`
