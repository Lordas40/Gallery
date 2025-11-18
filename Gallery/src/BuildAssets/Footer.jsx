import backgroundFooter from '../assets/diagmonds.png';
import Header from './Header';
function Footer({refProp}){
    const footerBack = {
        backgroundImage: `linear-gradient(60deg,
    rgba(17, 2, 54, 0.6), rgba(32, 24, 59, 0.5),rgba(43, 43, 57, 0.4),
    rgba(32, 24, 59, 0.5), rgba(17, 2, 54, 0.6)),
    linear-gradient(120deg,
    rgba(60, 60, 66, 0.4), rgba(29, 29, 55, 0.6),rgba(17, 17, 67, 0.5),
    rgba(29, 29, 55, 0.6), rgba(60, 60, 66, 0.4)), url(${backgroundFooter})`,

    }
    return(
        <footer ref={refProp} id="footer" style={footerBack}>
            <div className="info">
                <div className="creator-info">
                    <p>Creator: Me</p>
                </div>
                    
                <div className="contacto-info">
                    <p>Contact: magician4476</p>
                </div>
            </div>
                <div className="date">
                       <b>2025</b>
                </div>
        </footer>
    );
}
export default Footer;
