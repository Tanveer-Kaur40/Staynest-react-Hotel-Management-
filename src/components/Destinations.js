// import React from 'react';

// function Destinations() {
//   return (
//     <section className="destinations">
//       <div className="tabs-wrapper">
//         <div className="tabs">
//           <button className="tab active">Beach Vacations</button>
//           <button className="tab">Weekend Getaways</button>
//           <button className="tab">Mountains Calling</button>
//           <button className="tab">Stay Like Royals</button>
//           <button className="tab">Indian Pilgrimages</button>
//           <button className="tab">Party Destinations</button>
//         </div>
//       </div>
//       <div className="destinations-container">
//         <div className="destination-card">
//           <img src="/maldives.jpg" alt="Maldives" />
//           <h3>Maldives</h3>
//         </div>
//         <div className="destination-card">
//           <img src="/krabi.jpg" alt="Krabi" />
//           <h3>Krabi</h3>
//         </div>
//         <div className="destination-card">
//           <img src="/phuket.jpg" alt="Phuket" />
//           <h3>Phuket</h3>
//         </div>
//         <div className="destination-card">
//           <img src="/langkawi.jpg" alt="Langkawi" />
//           <h3>Langkawi</h3>
//         </div>
//         <div className="destination-card">
//           <img src="/goa.jpg" alt="Goa" />
//           <h3>Goa</h3>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Destinations;


import React from 'react';
import { Link } from 'react-router-dom';

function Destinations() {
  return (
    <section className="destinations">
      <div className="tabs-wrapper">
        <div className="tabs">
          <button className="tab active">Beach Vacations</button>
          <button className="tab">Weekend Getaways</button>
          <button className="tab">Mountains Calling</button>
          <button className="tab">Stay Like Royals</button>
          <button className="tab">Indian Pilgrimages</button>
          <button className="tab">Party Destinations</button>
        </div>
      </div>
      <div className="destinations-container">
        <div className="destination-card">
          <img src="/maldives.jpg" alt="Maldives" />
          <h3>Maldives</h3>
        </div>
        <div className="destination-card">
          <img src="/krabi.jpg" alt="Krabi" />
          <h3>Krabi</h3>
        </div>
        <div className="destination-card">
          <img src="/phuket.jpg" alt="Phuket" />
          <h3>Phuket</h3>
        </div>
        <div className="destination-card">
          <img src="/langkawi.jpg" alt="Langkawi" />
          <h3>Langkawi</h3>
        </div>
        <div className="destination-card">
          <img src="/goa.jpg" alt="Goa" />
          <h3>Goa</h3>
        </div>
        
        {/* Additional Manali Destination Card with Link */}
        <Link to="/manali-hotels" className="destination-link">
          <div className="destination-card">
            <img src="/manali.jpg" alt="Manali" />
            <h3>Manali</h3>
            <p>Explore beautiful hotels in Manali</p>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default Destinations;