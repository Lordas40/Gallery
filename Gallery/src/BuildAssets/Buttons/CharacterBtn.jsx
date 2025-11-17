import '../BuildCss/pageStyle.css';
import { useNavigate } from 'react-router-dom';

function CharacterBtn(){
    const charBtnNavigate = useNavigate();

    function toCharacterPage() {
        const dateClicked = new Date();
        console.log(dateClicked + ' "characterBtn" button works,');
        charBtnNavigate("/CharacterPage", {replace: true});  
    }
    
    return(
        <button className="characterBtn" onClick={toCharacterPage}>Characters</button>
    );
}
export default CharacterBtn;