import Logo from "../../public/mute.png";
import Load from "../../public/Double.svg";
import { useEffect } from "react";

function Splash() {

    useEffect(() => {
        const timer = setTimeout(() => {
            window.location.href = '/home';
        }, 5000); // Redirect after 3 seconds

        return () => clearTimeout(timer);
    },[])







  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh', // Takes up full screen height to center vertically
    gap: '20px'      // Space between the logo and the loader
  };

  const loaderStyle = {
    width: '30px',   // Makes the loading icon "very small"
    height: 'auto'
  };

  const logoStyle = {
    width: '150px',  // Adjust as needed
    height: 'auto'
  };

  return (
    <div style={containerStyle}>
      <img src={Logo} alt="logo" style={logoStyle} />
      <img src={Load} alt="load" style={loaderStyle} />
    </div>
  );
}

export default Splash;