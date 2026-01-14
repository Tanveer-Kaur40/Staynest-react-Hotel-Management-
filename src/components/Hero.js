// import React, { useState } from 'react';

// function Hero({ onSearch }) {
//   const [place, setPlace] = useState('');
//   const [date, setDate] = useState('');
//   const [category, setCategory] = useState('All Categories');

//   const handleSearch = () => {
//     if (!place && !date) {
//       alert("Please enter a place or select a date to search.");
//       return;
//     }
//     onSearch(place, date, category);
//   };

//   return (
//     <section className="hero">
//       <div className="hero-content">
//         <h1>Book Unique Experiences</h1>
//         <p>Discover top rated hotels, shops and restaurants around the world</p>
//         <div className="search-bar">
//           <select 
//             value={place} 
//             onChange={(e) => setPlace(e.target.value)}
//           >
//             <option value="">Select City / Hotel</option>
//             <option value="Mumbai">Taj Mahal Palace, Mumbai</option>
//             <option value="Jaipur">Regenta Hotel, Jaipur</option>
//             <option value="Manali">Mountain View Retreat, Manali</option>
//             <option value="Goa">Beachside Resort, Goa</option>
//             <option value="Delhi">The Leela Palace, New Delhi</option>
//           </select>
//           <input 
//             type="date" 
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             placeholder="Select Booking Date" 
//           />
//           <select 
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//           >
//             <option>All Categories</option>
//             <option>Hotels</option>
//             <option>Restaurants</option>
//             <option>Shops</option>
//           </select>
//           <button onClick={handleSearch}>Search</button>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;








import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Hero({ onSearch }) {
  const [place, setPlace] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('All Categories');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!place && !date) {
      alert("Please enter a place or select a date to search.");
      return;
    }
    
    // Check if searching for The Leela Palace
    if (place === 'Delhi' || place.toLowerCase().includes('leela') || place.toLowerCase().includes('delhi')) {
      navigate('/hotel/leela-palace');
      return;
    }
    
    // For other searches, use the normal search functionality
    onSearch(place, date, category);
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Book Unique Experiences</h1>
        <p>Discover top rated hotels, shops and restaurants around the world</p>
        <div className="search-bar">
          <select 
            value={place} 
            onChange={(e) => setPlace(e.target.value)}
          >
            <option value="">Select City / Hotel</option>
            <option value="Mumbai">Taj Mahal Palace, Mumbai</option>
            <option value="Jaipur">Regenta Hotel, Jaipur</option>
            <option value="Manali">Mountain View Retreat, Manali</option>
            <option value="Goa">Beachside Resort, Goa</option>
            <option value="Delhi">The Leela Palace, New Delhi</option>
          </select>
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="Select Booking Date" 
          />
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All Categories</option>
            <option>Hotels</option>
            <option>Restaurants</option>
            <option>Shops</option>
          </select>
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;