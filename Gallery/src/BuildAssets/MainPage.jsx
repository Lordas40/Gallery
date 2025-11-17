import Header from "./Header";
import Footer from "./Footer";
import backgroundImage from '../assets/image.png';
import backgroundBtn from '../assets/wood.png';
import CharacterBtn from "./Buttons/CharacterBtn";
import PlaceBtn from "./Buttons/PlaceBtn";
import RandomBtn from "./Buttons/RandomBtn";
import { useRef } from "react";
import { useEffect } from "react";
//import backgroundImage from '../assets/3pic.png'; backgroundimg3
function MainPage() {

    useEffect(() => {
        const img = new Image();
        img.src = backgroundImage;
    }, []);

    const backgroundStyle = {
        backgroundColor: '#333333',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat', 
    }
    const buttonBackground = {
        backgroundImage: `linear-gradient(rgba(46, 32, 25, 0.8), rgba(46, 32, 25, 0.8)), url(${backgroundBtn})`,
        backgroundPosition:'center',
    }

    const headRef = useRef();
    const lightFooter = useRef();
    const navLight = useRef();
    
    const highlightHeading = () => {
        if(headRef.current){
            headRef.current.classList.add("highlight");
            setTimeout(() => {
                headRef.current.classList.remove("highlight");
            }, 1000)
        }
    };
    const navHighlightHeading = () => {
        if(navLight.current){
            navLight.current.classList.add("highlight");
            setTimeout(() => {
                navLight.current.classList.remove("highlight");
            }, 1000)
        }
    };

    const footerLight = () => {
        if(lightFooter.current){
            lightFooter.current.classList.add("highlight-footer");
            setTimeout(() => {
                lightFooter.current.classList.remove("highlight-footer");
            }, 1000)
        }
    }

    return(
        <>
   <main className="main-content-wrapper">
        <div className="introduction" style={backgroundStyle}> {/* introduction with background img */}
            <Header onHighlight={highlightHeading} propFooterLight={footerLight} propNavLight={navHighlightHeading}/>
                <div id="aboutID" className="aboutDiv">
                    <h1 ref={headRef} className="introductionTitle">
                        Title
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur ut, veniam, quidem accusamus quisquam veritatis odit tempore voluptas eum fugiat obcaecati nostrum quo dolore ratione cum ad dolorum officia modi?
                    </p>
                </div> 
        </div>
        <div id="buttonListDiv" className="buttonList" style={buttonBackground}> {/*Button list */}
            <h2 ref={navLight}>Navigations</h2>
            <div>
               <CharacterBtn/>
                <PlaceBtn/>
                <RandomBtn/>
            </div>    
        </div>
     </main>  
        <Footer refProp={lightFooter}/>  
        </>
    );
}
export default MainPage;