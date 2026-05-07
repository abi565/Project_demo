import './Navbar.css';
import { IoNotificationsOutline } from "react-icons/io5";

function App() {
  return (
    <div className="App">
      <header className="header">

        <div className="header-left">
          <button className="back-button">← Back</button>

          <div className="separator"></div>

          <h1 className="heading">SWS AI Document Hub</h1>
        </div>

        <div className="header-right">
          <button className="notification-button">
            <IoNotificationsOutline className="notification-icon" />
          </button>
        </div>
      </header>
      <body className="body">
        
      </body>
    </div>
  );
}

export default App;