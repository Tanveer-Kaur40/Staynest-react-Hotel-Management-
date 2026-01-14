import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ManaliHotels.css';

const ManaliHotels = () => {
    const [filters, setFilters] = useState({
        freeBreakfast: false,
        freeCancellation: false,
        coupleFriendly: false,
        earlyBirdDeal: false,
        bookAtZero: false,
        flexibleCheckIn: false,
        dailyStealDeal: false,
        budgetHotels: false
    });

    const hotels = [
        {
            id: 1,
            name: "Treebo Varuna With Mountain View",
            location: "Mall Road | 1.3 km from The Mall",
            rating: 4,
            price: 1927
        },
        {
            id: 2,
            name: "Royal Orchid Hotel", 
            location: "Road | 2 km from Ridge",
            rating: 4.2,
            price: 2499
        },
        {
            id: 3,
            name: "Hotel Willow Banks",
            location: "Near Mall Road | 500 m from Church", 
            rating: 4.3,
            price: 3100
        },
        {
            id: 4,
            name: "Radisson Jass Shimla",
            location: "Shimla Bypass | 3 km from Mall Road",
            rating: 4.5, 
            price: 5200
        },
        {
            id: 5,
            name: "Hotel Combermere",
            location: "The Mall | 200 m from Ridge",
            rating: 4.1,
            price: 2800
        },
        {
            id: 6, 
            name: "Marigold Sarovar Portico",
            location: "Kufri Road | 5 km from Kufri",
            rating: 4.0,
            price: 3800
        },
        {
            id: 7,
            name: "Hotel Baljees Regency",
            location: "Circular Road | 1.5 km from Railway Station",
            rating: 3.9,
            price: 1650
        },
        {
            id: 8,
            name: "Clarkes Hotel",
            location: "The Mall | 1 km from Church", 
            rating: 4.6,
            price: 6000
        }
    ];

    const handleFilterChange = (filterName) => {
        setFilters(prev => ({
            ...prev,
            [filterName]: !prev[filterName]
        }));
    };

    return (
        <div className="manali-hotels">
            {/* Header */}
            <header className="simple-header">
                <div className="header-content">
                    <h1>StayNest</h1>
                    <nav className="simple-nav">
                        <Link to="/">Home</Link>
                        <Link to="/hotels">Hotels</Link>
                        <Link to="/account">Account</Link>
                        <Link to="/blog">Blog</Link>
                        <Link to="/cart">Cart</Link>
                        <Link to="/dashboard">Dashboard</Link>
                    </nav>
                </div>
            </header>

            <div className="simple-hotels-container">
                {/* Left Sidebar - Filters */}
                <div className="simple-filters-sidebar">
                    <div className="simple-filter-section">
                        <h3>Popular Filters</h3>
                        <div className="filter-options">
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Free Breakfast</span>
                            </label>
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Free Cancellation</span>
                            </label>
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Couple Friendly</span>
                            </label>
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Early Bird Deal</span>
                            </label>
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Book @ ₹0</span>
                            </label>
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Flexible Check-In</span>
                            </label>
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Daily Steal Deal</span>
                            </label>
                        </div>
                    </div>

                    <div className="simple-filter-section">
                        <h3>Budget Stay</h3>
                        <div className="filter-options">
                            <label className="simple-filter-checkbox">
                                <input type="checkbox" />
                                <span>Budget Hotels</span>
                            </label>
                        </div>
                    </div>

                    <div className="simple-filter-section">
                        <h3>Price Range</h3>
                        <div className="filter-options">
                            <label className="simple-filter-radio">
                                <input type="radio" name="priceRange" />
                                <span>Below ₹1,500</span>
                            </label>
                            <label className="simple-filter-radio">
                                <input type="radio" name="priceRange" />
                                <span>₹1,500 - ₹3,000</span>
                            </label>
                            <label className="simple-filter-radio">
                                <input type="radio" name="priceRange" />
                                <span>₹3,000 - ₹5,000</span>
                            </label>
                            <label className="simple-filter-radio">
                                <input type="radio" name="priceRange" />
                                <span>Above ₹5,000</span>
                            </label>
                        </div>
                    </div>

                    <div className="simple-filter-section">
                        <h3>Star Rating</h3>
                        <div className="filter-options">
                            <label className="simple-filter-radio">
                                <input type="radio" name="starRating" />
                                <span>★★★★ and more</span>
                            </label>
                            <label className="simple-filter-radio">
                                <input type="radio" name="starRating" />
                                <span>★★★</span>
                            </label>
                            <label className="simple-filter-radio">
                                <input type="radio" name="starRating" />
                                <span>★★</span>
                            </label>
                            <label className="simple-filter-radio">
                                <input type="radio" name="starRating" />
                                <span>★</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Right Content - Hotels List */}
                <div className="simple-hotels-list">
                    {hotels.map(hotel => (
                        <div key={hotel.id} className="simple-hotel-card">
                            <div className="simple-hotel-info">
                                <h3 className="simple-hotel-name">{hotel.name}</h3>
                                <p className="simple-hotel-location">{hotel.location}</p>
                                <div className="simple-hotel-rating">
                                    <span className="simple-rating-text">{hotel.rating}/5</span>
                                </div>
                                <div className="simple-hotel-price">
                                    <span className="simple-price">₹{hotel.price.toLocaleString()} / night</span>
                                </div>
                                <button className="simple-view-details-btn">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManaliHotels;