// import React from 'react';

// function WelcomeModal({ onSignup, onLogin }) {
//   return (
//     <div className="welcome-modal">
//       <div className="welcome-modal-content">
//         <h2>Welcome to StayNest</h2>
//         <p>Create an account or log in to discover amazing hotels and book your perfect stay!</p>
//         <div className="welcome-modal-buttons">
//           <button className="signup-btn" onClick={onSignup}>Sign Up Now</button>
//           <button className="login-btn" onClick={onLogin}>Log In</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default WelcomeModal;


// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// function WelcomeModal({ onClose }) {
//   const navigate = useNavigate();

//   const handleSignup = () => {
//     localStorage.setItem('hasSeenWelcomeModal', 'true');
//     onClose(); // Close the modal
//     navigate('/signup'); // Navigate to signup page
//   };

//   const handleLogin = () => {
//     localStorage.setItem('hasSeenWelcomeModal', 'true');
//     onClose(); // Close the modal
//     navigate('/login'); // Navigate to login page
//   };

//   return (
//     <div className="welcome-modal">
//       <div className="welcome-modal-content">
//         <h2>Welcome to StayNest</h2>
//         <p>Create an account or log in to discover amazing hotels and book your perfect stay!</p>
//         <div className="welcome-modal-buttons">
//           <button className="signup-btn" onClick={handleSignup}>Sign Up Now</button>
//           <button className="login-btn" onClick={handleLogin}>Log In</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default WelcomeModal;


// components/WelcomeModal.js
import React from 'react';
import './WelcomeModal.css';

const WelcomeModal = ({ onClose }) => {
  return (
    <div className="welcome-modal-overlay">
      <div className="welcome-modal">
        <h2>Welcome to StayNest! 🏨</h2>
        <p>Discover amazing hotels and book your perfect stay with us.</p>
        <button onClick={onClose} className="welcome-modal-btn">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default WelcomeModal;