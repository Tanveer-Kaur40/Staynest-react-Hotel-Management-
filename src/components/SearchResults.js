// import React from 'react';

// function SearchResults({ results }) {
//   if (results.length === 0) {
//     return (
//       <section id="search-results">
//         <h2>Search Results</h2>
//         <div className="results-grid">
//           <p style={{textAlign: 'center', width: '100%', color: '#666'}}>
//             No hotels found for your search.
//           </p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section id="search-results">
//       <h2>Search Results</h2>
//       <div className="results-grid">
//         {results.map((hotel, index) => (
//           <div key={index} className="result-card">
//             <img src={hotel.img} alt={hotel.name} />
//             <div className="result-card-content">
//               <h3>{hotel.name}</h3>
//               <p><strong>City:</strong> {hotel.city}</p>
//               <p>{hotel.desc}</p>
//               <a href="sample.html" target="_blank" rel="noopener noreferrer" 
//                  style={{display: 'inline-block', marginTop: '10px', textDecoration: 'none', fontWeight: 'bold'}}>
//                 View Details
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default SearchResults;




// import React from 'react';

// function SearchResults({ results }) {
//   if (results.length === 0) {
//     return (
//       <section id="search-results">
//         <h2>Search Results</h2>
//         <div className="results-grid">
//           <p style={{textAlign: 'center', width: '100%', color: '#666'}}>
//             No hotels found for your search.
//           </p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section id="search-results">
//       <h2>Search Results</h2>
//       <div className="results-grid">
//         {results.map((hotel, index) => (
//           <div key={index} className="result-card">
//             <img src={hotel.img} alt={hotel.name} />
//             <div className="result-card-content">
//               <h3>{hotel.name}</h3>
//               <p><strong>City:</strong> {hotel.city}</p>
//               <p>{hotel.desc}</p>
//               <a href="sample.html" target="_blank" rel="noopener noreferrer" 
//                  style={{display: 'inline-block', marginTop: '10px', textDecoration: 'none', fontWeight: 'bold'}}>
//                 View Details
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default SearchResults;


// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// function SearchResults({ results }) {
//   const navigate = useNavigate();

//   const handleViewDetails = (hotel) => {
//     navigate('/hotel-details', { state: { hotel } });
//   };

//   if (results.length === 0) {
//     return (
//       <section id="search-results">
//         <h2>Search Results</h2>
//         <div className="results-grid">
//           <p style={{textAlign: 'center', width: '100%', color: '#666'}}>
//             No hotels found for your search.
//           </p>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section id="search-results">
//       <h2>Search Results</h2>
//       <div className="results-grid">
//         {results.map((hotel, index) => (
//           <div key={index} className="result-card">
//             <img src={hotel.img} alt={hotel.name} />
//             <div className="result-card-content">
//               <h3>{hotel.name}</h3>
//               <p><strong>City:</strong> {hotel.city}</p>
//               <p>{hotel.desc}</p>
//               <button 
//                 onClick={() => handleViewDetails(hotel)}
//                 style={{
//                   display: 'inline-block',
//                   marginTop: '10px',
//                   textDecoration: 'none',
//                   fontWeight: 'bold',
//                   background: '#6a0dad',
//                   color: 'white',
//                   border: 'none',
//                   padding: '8px 16px',
//                   borderRadius: '6px',
//                   cursor: 'pointer'
//                 }}
//               >
//                 View Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default SearchResults;












// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import './SearchResults.css';

// function SearchResults({ results }) {
//   const navigate = useNavigate();

//   const handleViewDetails = (hotel) => {
//     navigate('/hotel-details', { state: { hotel } });
//   };

//   if (!results || results.length === 0) {
//     return (
//       <section id="search-results" className="search-results-section">
//         <div className="container">
//           <h2>Search Results</h2>
//           <div className="no-results">
//             <p>No hotels found for your search.</p>
//             <p>Try searching with different keywords or check our popular destinations.</p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section id="search-results" className="search-results-section">
//       <div className="container">
//         <h2>Search Results</h2>
//         <p className="results-count">Found {results.length} properties</p>
        
//         <div className="results-grid">
//           {results.map((hotel, index) => (
//             <div key={index} className="result-card">
//               <img src={hotel.img} alt={hotel.name} className="hotel-image" />
//               <div className="result-card-content">
//                 <h3>{hotel.name}</h3>
//                 <p className="hotel-city"><strong>City:</strong> {hotel.city}</p>
//                 <p className="hotel-desc">{hotel.desc}</p>
//                 <p className="availability">
//                   <strong>Available:</strong> {hotel.availableFrom} to {hotel.availableTo}
//                 </p>
//                 <button 
//                   onClick={() => handleViewDetails(hotel)}
//                   className="view-details-btn"
//                 >
//                   View Details
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default SearchResults;










// src/components/SearchResults.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchResults.css';

function SearchResults({ results }) {
  const navigate = useNavigate();

  const handleViewDetails = (hotel) => {
    // Navigate to different hotel pages based on the hotel name
    if (hotel.name === "The Leela Palace") {
      navigate('/hotel/leela-palace');
    } else if (hotel.name === "Regenta Hotel") {
      navigate('/regenta');
    } else if (hotel.name === "Hotel Willow Banks") {
      navigate('/hotel/willow-banks');
    } else {
      // Default hotel details page
      navigate('/hotel-details', { state: { hotel } });
    }
  };

  if (!results || results.length === 0) {
    return (
      <section id="search-results" className="search-results-section">
        <div className="container">
          <h2>Search Results</h2>
          <div className="no-results">
            <p>No hotels found for your search.</p>
            <p>Try searching with different keywords or check our popular destinations.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="search-results" className="search-results-section">
      <div className="container">
        <h2>Search Results</h2>
        <p className="results-count">Found {results.length} properties</p>
        
        <div className="results-grid">
          {results.map((hotel, index) => (
            <div key={index} className="result-card">
              <img src={hotel.img} alt={hotel.name} className="hotel-image" />
              <div className="result-card-content">
                <h3>{hotel.name}</h3>
                <p className="hotel-city"><strong>City:</strong> {hotel.city}</p>
                <p className="hotel-desc">{hotel.desc}</p>
                <p className="availability">
                  <strong>Available:</strong> {hotel.availableFrom} to {hotel.availableTo}
                </p>
                <button 
                  onClick={() => handleViewDetails(hotel)}
                  className="view-details-btn"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SearchResults;