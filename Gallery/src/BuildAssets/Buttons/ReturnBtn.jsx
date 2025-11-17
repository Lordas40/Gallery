import '../BuildCss/pageStyle.css';
import { useNavigate } from 'react-router-dom';
function ReturnBtn(){
    const returnNavigate = useNavigate();

    function navReturn(){
        const returnDate = new Date();
        console.log(returnDate + ' Return button works');

        returnNavigate("/");
    }
    
    return(
        <>
            <button className="returnBtn" onClick={navReturn}>←</button>  
        
        </>
    );
}
export default ReturnBtn;