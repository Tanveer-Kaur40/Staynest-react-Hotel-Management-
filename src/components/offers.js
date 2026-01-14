// import React from 'react';

// function Offers() {
//   return (
//     <section className="offers">
//       <h2>Offers for you</h2>
//       <div className="offers-container">
//         <a href="regenta.html" className="offer-card">
//           <img src="/image2.jpg" alt="Hotel Offer" />
//           <div className="offer-content">
//             <h3>Up to 30% off on Regenta Hotels</h3>
//             <p>Valid till: 30th Oct '25</p>
//           </div>
//         </a>
//         <a href="regenta.html" className="offer-card">
//           <img src="/image3.jpg" alt="Pilgrimage Offer" />
//           <div className="offer-content">
//             <h3>Pilgrimage Special: Food, stay & more!</h3>
//             <p>Valid till: Limited Period</p>
//           </div>
//         </a>
//         <a href="regenta.html" className="offer-card">
//           <img src="/image4.jpg" alt="Luxury Hotel" />
//           <div className="offer-content">
//             <h3>Luxury Hotels at Best Prices</h3>
//             <p>Valid till: 31st Aug '25</p>
//           </div>
//         </a>
//         <a href="regenta.html" className="offer-card">
//           <img src="/image5.jpg" alt="Luxury Hotel" />
//           <div className="offer-content">
//             <h3>Enjoy Exciting Offers on Taj Hotels in NCR!</h3>
//             <p>Valid till: 31st Aug '25</p>
//           </div>
//         </a>
//         <a href="regenta.html" className="offer-card">
//           <img src="/image6.jpg" alt="Luxury Hotel" />
//           <div className="offer-content">
//             <h3>Upto 15% off on stays & F&B | Free Breakfast</h3>
//             <p>Valid till: 7th Sep'25</p>
//           </div>
//         </a>
//       </div>
//     </section>
//   );
// }

// export default Offers;













import React from 'react';
import { Link } from 'react-router-dom';

function Offers() {
  return (
    <section className="offers">
      <h2>Offers for you</h2>
      <div className="offers-container">

        {/* Regenta offer: uses Link + location state to tell Regenta page to open modal */}
        <Link
          to="/regenta"
          state={{ openModal: true, fromOffer: 'regenta' }}
          className="offer-card"
        >
          <img src="/image2.jpg" alt="Hotel Offer" />
          <div className="offer-content">
            <h3>Up to 30% off on Regenta Hotels</h3>
            <p>Valid till: 30th Oct '25</p>
          </div>
        </Link>

        {/* Other offers — if you want them to open their own pages later, update similarly */}
        <Link to="/regenta" className="offer-card">
          <img src="/image3.jpg" alt="Pilgrimage Offer" />
          <div className="offer-content">
            <h3>Pilgrimage Special: Food, stay & more!</h3>
            <p>Valid till: Limited Period</p>
          </div>
        </Link>

        <Link to="/regenta" className="offer-card">
          <img src="/image4.jpg" alt="Luxury Hotel" />
          <div className="offer-content">
            <h3>Luxury Hotels at Best Prices</h3>
            <p>Valid till: 31st Aug '25</p>
          </div>
        </Link>

        <Link to="/regenta" className="offer-card">
          <img src="/image5.jpg" alt="Luxury Hotel" />
          <div className="offer-content">
            <h3>Enjoy Exciting Offers on Taj Hotels in NCR!</h3>
            <p>Valid till: 31st Aug '25</p>
          </div>
        </Link>

        <Link to="/regenta" className="offer-card">
          <img src="/image6.jpg" alt="Luxury Hotel" />
          <div className="offer-content">
            <h3>Upto 15% off on stays & F&B | Free Breakfast</h3>
            <p>Valid till: 7th Sep'25</p>
          </div>
        </Link>

      </div>
    </section>
  );
}

export default Offers;
