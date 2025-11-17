import Header from "./Header";
import PlaceBtn from "./Buttons/PlaceBtn";
import RandomBtn from "./Buttons/RandomBtn";
import Footer from "./Footer";
import ReturnBtn from "./Buttons/ReturnBtn";
import { useRef, useState, useEffect } from "react";

function CharacterPage(){
    const [FavCharVisable, setFavoriteVisable] = useState(true);

    const toggleFavVisable = () => {
        setFavoriteVisable(!FavCharVisable);
    }
    const [charVisable, setCharVisable] = useState(true);
    const toggleCharVisable = () => {
        setCharVisable(!charVisable);
    }
//https://www.youtube.com/watch?v=6AzAYU8AOhQ
    let favoriteHeight = 0;
    let charHeight = 0;

    if (FavCharVisable && charVisable) {
        favoriteHeight = 40;
        charHeight = 40;
    } else if (FavCharVisable && !charVisable) {
        favoriteHeight = 90;
        charHeight = 0;
    } else if (!FavCharVisable && charVisable) {
        favoriteHeight = 0;
        charHeight = 90;
    }
       const favPicInput = useRef();
       const normalPicInput = useRef();

       const [newFavPic, setNewFavPic] = useState([]); //newFavPic - hold current list of uploaded images
       const [normalFavPic, setNormalFavPic] = useState([]);
       
        function handleClick(){
            favPicInput.current.click();
            
        }
        function handleNormalClick(){
            normalPicInput.current.click();
        }

        function handleFavFile(event) {
            const file = event.target.files[0];
            if (!file) return;
            handleFavSubmit(file);
        }

        function handleFile(event){
            const file = event.target.files[0];
            if (!file) return;
            handleSubmit(file);
        }
// -------------------------------- Normal pictures -------------------------------- 
const handleSubmit = async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("type", "normal");

    try {
        const response = await fetch('http://127.0.0.1:8000/api/upload', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error('Upload failed');

        const result = await response.json();
        setNormalFavPic(prev => [...prev, result.url]); // <-- add URL directly
        setMessage('Image was added');
    } catch (error) {
        //setMessage('There was an error posting');
        console.error(error);
    }
};       
    useEffect(()=> {
        fetch('http://127.0.0.1:8000/api/images?type=normal') // need to get the images
        .then(res => res.json())
        .then(data => setNormalFavPic(data))
        .catch(err => console.log("Error in fetching images: " + err));
    }, [])

// -------------------------------- Favorite Picures -------------------------------- 
const handleFavSubmit = async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("type", "favorites"); 

    try {
        const response = await fetch('http://127.0.0.1:8000/api/upload', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error('Upload failed');

        const result = await response.json();
        setNewFavPic(prev => [...prev, result.url]); // <-- add URL directly
        //setMessage('Image was added');
    } catch (error) {
        //setMessage('There was an error posting');
        console.error(error);
    }
};
       useEffect(()=> {
        fetch('http://127.0.0.1:8000/api/images?type=favorites') // need to get the images
        .then(res => res.json())
        .then(data => setNewFavPic(data))
        .catch(err => console.log("Error in fetching images: " + err));
    }, [])

// -------------------------------- Delete Images --------------------------------
const deleteImg = async (index, type) => {
    const confirmation = prompt("To delete the image? Write 'Delete' ");
    if (confirmation !== "Delete") {
        alert(`Image was not deleted. Typed: ${confirmation}`);
        return;
    }

    const imageUrl = type === "favorites" ? newFavPic[index] : normalFavPic[index];
    const filename = imageUrl.split("/").pop();

    try {
        const response = await fetch(`http://127.0.0.1:8000/api/images/${type}/${filename}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error("Failed to delete image");

        // Update state
        if (type === "favorites") {
            setNewFavPic(prev => prev.filter((_, i) => i !== index));
        } else {
            setNormalFavPic(prev => prev.filter((_, i) => i !== index));
        }

        alert("Image deleted successfully");
    } catch (error) {
        console.error("Deleting image error:", error);
        alert("Error deleting image from server");
    }
        } 

    return(
        <>
        <Header/>
        <main className="picture-body">
            <nav className="navigation">
                    <div className="navTop">
                        <h2 className="nav">Characters</h2>
                        <h3 className="nav">Navigation</h3>
                        <PlaceBtn/>
                        <RandomBtn/> 
                    </div>
                    <div className="hide-show-buttons">
                        <h3 className="hide-show" onClick={toggleFavVisable}>Favorite Hide/Show</h3>
                        <h3 className="hide-show" onClick={toggleCharVisable}>Pictures Hide/Show</h3>
                    </div>
                    <div className="navBottom">
                      <ReturnBtn/> 
                    </div>
                    
                </nav>
                <div className="picture-page">
                {FavCharVisable && (
                    <div className="favorite" style={{ height: `${favoriteHeight}%`, transition: "height 0.4s ease", }}>
                        <div className="favorite-function">
                            <h3 className="favorite-h3">Favorite <hr/></h3>
                            <button className="addPictureBtn" onClick={handleClick}> <span>+ Add</span></button>
                        </div>
                            <div id="holdFavChar" className="holdFavCharClass">
                                <input type="file" accept="image/*" style={{ display: "none" }} ref={favPicInput} onChange={handleFavFile}/>
                                {newFavPic.map((url, index) => (
                                    <div key={index}  className="favorite-pic">
                                        <span className="imgDel" onClick={() => deleteImg(index, "favorites")}>X</span>
                                        <img key={index}  src={url} alt={`Favorite ${index}`} />
                                    </div>
                                ))}
                            </div> 
                    </div>
                )}
                {charVisable && (
                    <div className="normal-pictures" style={{ height: `${charHeight}%`, transition: "height 0.4s ease", }}>
                       <div className="normalPic-function">
                            <h3 className="pictures-h3">Pictures <hr/></h3>
                            <button className="addPictureBtn" onClick={handleNormalClick}><span>+ Add</span></button>
                        </div>
                        <div id="holdChar" className="holdCharClass">
                            <input type="file" accept="image/*" style={{ display: "none" }} ref={normalPicInput} onChange={handleFile}/>
                            {normalFavPic.map((url, index) => (
                                    <div key={index}  className="character-pic">
                                        <span className="imgDel" onClick={() => deleteImg(index, "normal")}>X</span>
                                        <img key={index}  src={url} alt={`Character ${index}`} />
                                    </div>
                                ))}
                        </div>
                    </div>
                )}
                </div>
            </main>  
        <Footer/>   
        </>
    );
}
export default CharacterPage