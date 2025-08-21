import {  useState } from 'react'
import SideNavbar from './component/sideNavbar';
import Popup from './component/Popup'
import Navbar from './component/Navbar'
import Card from './component/card';


function App() {
  const [showPopup, setShowPopup] = useState(true);

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
    <div className="App">
      <Navbar />
      <SideNavbar />
      {showPopup && (
        <Popup 
          onClose={handleClosePopup} 
        />
      )}
    </div>
    </>
  );
}

export default App;
