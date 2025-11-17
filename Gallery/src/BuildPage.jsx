// BuildPage.jsx (Your App component)
import { Routes, Route } from 'react-router-dom';
import CharacterPage from './BuildAssets/CharacterPage';
import MainPage from './BuildAssets/MainPage'; // landing page component
import PlacesPage from './BuildAssets/PlacesPage';

function App() {
  return (
    // If the URL matches X show component Y"
    <Routes>

      <Route path="/" element={<MainPage />} /> 
      <Route path="/CharacterPage" element={<CharacterPage />} />
      <Route path="/PlacesPage" element={<PlacesPage />} />
      
    </Routes>
  );
}

export default App;