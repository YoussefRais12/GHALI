import styled from "styled-components"
// Components
import ProjectBox from "../Elements/ProjectBox"
import FullButton from "../Buttons/FullButton"
// Assets
import ProjectImg1 from "../../assets/img/projects/1.png"
import ProjectImg2 from "../../assets/img/projects/2.png"
import ProjectImg3 from "../../assets/img/projects/3.png"
import ProjectImg4 from "../../assets/img/projects/4.png"
import ProjectImg5 from "../../assets/img/projects/5.png"
import ProjectImg6 from "../../assets/img/projects/6.png"

export default function Products() {
  return (
    <Wrapper id="projects">
      <HeroSection>
        <HeroOverlay />
        <HeroContent>
          <h1 className="hero-title">PRODUCTS</h1>
          <Breadcrumb>
            <span className="home-icon">🏠</span>
            <span className="separator">/</span>
            <span>Products</span>
          </Breadcrumb>
        </HeroContent>
      </HeroSection>

      <SearchSection>
        <div className="container">
          <SearchRow>
            <SearchInput type="text" placeholder="Search Product Name" />
            <SearchInput type="text" placeholder="Search Product Origin" />
            <SearchInputWrapper>
              <SearchInput type="text" placeholder="Search Product Color" />
              <SearchButton>🔍</SearchButton>
            </SearchInputWrapper>
          </SearchRow>
        </div>
      </SearchSection>

      <div className="whiteBg">
        <div className="container">
          <HeaderInfo>
            <h1 className="font40 extraBold">Our Projects</h1>
            <p className="font13">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut
              <br />
              labore et dolore magna aliquyam erat, sed diam voluptua.
            </p>
          </HeaderInfo>
          <div className="row textCenter">
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
              <ProjectBox
                img={ProjectImg1}
                title="The Hangeuß"
                text="The first version of our innovative project. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor."
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
              <ProjectBox
                img={ProjectImg2}
                title="Kitchen Hangeuß"
                text="Permanant solution for your kitchen. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor."
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
              <ProjectBox
                img={ProjectImg3}
                title="House Hangeuß"
                text="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor."
                action={() => alert("clicked")}
              />
            </div>
          </div>
          <div className="row textCenter">
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
              <ProjectBox
                img={ProjectImg4}
                title="Closet Hangeuß"
                text="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor."
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
              <ProjectBox
                img={ProjectImg5}
                title="Utilities Hangeuß"
                text="Ideal for your workshop space."
                action={() => alert("clicked")}
              />
            </div>
            <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
              <ProjectBox
                img={ProjectImg6}
                title="Awesome Project"
                text="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor."
                action={() => alert("clicked")}
              />
            </div>
          </div>
          <div className="row flexCenter">
            <div style={{ margin: "50px 0", width: "200px" }}>
              <FullButton title="Load More" action={() => alert("clicked")} />
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  )
}

const Wrapper = styled.section`
  width: 100%;
`

const HeroSection = styled.div`
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&h=400&fit=crop');
  background-size: cover;
  background-position: center;
  overflow: hidden;

  @media (max-width: 860px) {
    height: 300px;
  }
`

const HeroOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
`

const HeroContent = styled.div`
  position: relative;
  z-index: 10;
  text-align: center;
  color: white;

  .hero-title {
    font-size: 4rem;
    font-family: Georgia, serif;
    letter-spacing: 0.2em;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  @media (max-width: 860px) {
    .hero-title {
      font-size: 2.5rem;
    }
  }
`

const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.875rem;

  .home-icon {
    font-size: 1rem;
  }

  .separator {
    opacity: 0.7;
  }
`

const SearchSection = styled.div`
  background-color: #f5f5f0;
  padding: 3rem 0;

  @media (max-width: 860px) {
    padding: 2rem 0;
  }
`

const SearchRow = styled.div`
  display: flex;
  gap: 1rem;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 1rem;

  @media (max-width: 860px) {
    flex-direction: column;
  }
`

const SearchInput = styled.input`
  flex: 1;
  height: 56px;
  padding: 0 1.5rem;
  background: white;
  border: 1px solid #d4d4d0;
  border-radius: 4px;
  font-size: 0.95rem;
  color: #4a4a4a;
  transition: border-color 0.2s;

  &::placeholder {
    color: #999;
  }

  &:focus {
    outline: none;
    border-color: #8b4545;
  }
`

const SearchInputWrapper = styled.div`
  flex: 1;
  display: flex;
  gap: 0.5rem;

  @media (max-width: 860px) {
    flex-direction: row;
  }
`

const SearchButton = styled.button`
  width: 56px;
  height: 56px;
  background: #8b4545;
  border: none;
  border-radius: 4px;
  color: white;
  font-size: 1.25rem;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s;

  &:hover {
    background: #6d3535;
  }

  &:active {
    transform: scale(0.98);
  }
`

const HeaderInfo = styled.div`
  @media (max-width: 860px) {
    text-align: center;
  }
`
