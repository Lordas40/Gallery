import { useState } from 'react';
import './BuildCss/pageStyle.css';

function Header({onHighlight, propFooterLight, propNavLight}){
    const [isVisable, setVisable] = useState(true);

    const togleHeader = () => {
            setVisable(!isVisable);     
    }
    const handleClick = (e) => { 
        e.stopPropagation();
    }
    return(
        <div onClick={togleHeader} className={`headerPlace ${isVisable ? 'header-visable' : 'header-hidden'}`}>
            <header className={`header ${isVisable ? 'visable' : 'hidden'}`} >
                <h1 className='headerTitle'>Title</h1>
                    <div className='linkDiv' onClick={handleClick}>
                    <p>
                        <a className='aboutA' href="#aboutID" onClick={(e) => {e.preventDefault();
                            onHighlight();
                        }}>About</a>
                        <a className='buttonA' href="#buttonListDiv" onClick={(e) => {e.preventDefault();
                            propNavLight();
                        }}>Navigate</a>
                        <a className='infoA' href="#footer" onClick={(e) => {e.preventDefault();
                            propFooterLight();
                        }}>Info</a>
                    </p>
                </div> 
            </header>
        </div>
    );
}

export default Header;