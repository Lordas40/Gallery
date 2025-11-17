import React, { useState, useRef } from 'react';
import '../BuildCss/pageStyle.css';

function RandomBtn() {
    const [isVisible, setIsVisible] = useState(false);
    const [tooltipStyle, setTooltipStyle] = useState({});
    const buttonRef = useRef(null);

    const showTooltip = () => {
    if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();

        const ARROW_HEIGHT = 8; 
        const OFFSET = 5;       
        const newStyle = {
            // Place the pop-up center at the buttons horizontal center
            left: rect.left + rect.width / 2, 
            // Place the pop-up bottom above the button
            // rect.top = top edge of the button
            top: rect.top - ARROW_HEIGHT - OFFSET, 
            //  top coordinate  where the arrow tip will be
        };
        //  Positioning
        const APPROX_POPUP_HEIGHT = 90; 
        const finalStyle = {
            left: rect.left + rect.width / 2, // btn center
            //  position for the TOP of the pop-up box
            top: rect.top - APPROX_POPUP_HEIGHT - ARROW_HEIGHT - OFFSET, 
        };

        setTooltipStyle(finalStyle);
        setIsVisible(true);
    }
};
    function debugButton(){
        console.log(tooltipStyle);
    }
    const hideTooltip = () => {
        setIsVisible(false);
    };
    return (
        <>
            <button className="randombtn" ref={buttonRef} onMouseEnter={showTooltip} onMouseLeave={hideTooltip} onClick={debugButton}>
                <span>Random</span>
            </button>
            {isVisible && (
                <div className="random-tooltip-no-wrapper" style={tooltipStyle}>
                    Not made yet
                </div>
            )}
        </>
    );
}

export default RandomBtn;