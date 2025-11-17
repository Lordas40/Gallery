import '../BuildCss/pageStyle.css';
import { useNavigate } from 'react-router-dom';
function PlaceBtn(){
    const placeNavBtn = useNavigate();
    
    function placeNavigate(){
        const placeDate = new Date();
        console.log(placeDate + ' Place button works');

        placeNavBtn("/PlacesPage", {replace: true});
    }

    return(
        <button className="placeBtn" onClick={placeNavigate}><span>Places</span></button>
    );
}
export default PlaceBtn;