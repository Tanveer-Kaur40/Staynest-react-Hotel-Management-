// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import './SignUp.css';

// function SignUp() {
//   const navigate = useNavigate();
  
//   // State for form data
//   const [formData, setFormData] = useState({
//     fullName: '',
//     username: '',
//     email: '',
//     phone: '',
//     address: '',
//     password: '',
//     confirmPassword: ''
//   });

//   // State for errors
//   const [errors, setErrors] = useState({
//     fullName: '',
//     username: '',
//     email: '',
//     phone: '',
//     address: '',
//     password: '',
//     confirmPassword: ''
//   });

//   // State for password visibility
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // State for password requirements
//   const [passwordRequirements, setPasswordRequirements] = useState({
//     length: false,
//     uppercase: false,
//     lowercase: false,
//     number: false,
//     special: false
//   });

//   // State for success message
//   const [showSuccess, setShowSuccess] = useState(false);

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));

//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }

//     // Validate password in real-time
//     if (name === 'password') {
//       validatePassword(value);
//     }
//   };

//   // Validate password requirements
//   const validatePassword = (password) => {
//     setPasswordRequirements({
//       length: password.length >= 8,
//       uppercase: /[A-Z]/.test(password),
//       lowercase: /[a-z]/.test(password),
//       number: /[0-9]/.test(password),
//       special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
//     });
//   };

//   // Validate full name
//   const validateFullName = () => {
//     if (!formData.fullName.trim()) {
//       setErrors(prev => ({ ...prev, fullName: 'Please enter your full name' }));
//       return false;
//     }
//     return true;
//   };

//   // Validate username
//   const validateUsername = () => {
//     const username = formData.username.trim();
//     if (!username || username.length < 3 || username.length > 20) {
//       setErrors(prev => ({ ...prev, username: 'Please choose a username (3-20 characters)' }));
//       return false;
//     }
//     return true;
//   };

//   // Validate email
//   const validateEmail = () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!formData.email.trim() || !emailRegex.test(formData.email)) {
//       setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
//       return false;
//     }
//     return true;
//   };

//   // Validate phone
//   const validatePhone = () => {
//     const phoneRegex = /^\d{10}$/;
//     if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) {
//       setErrors(prev => ({ ...prev, phone: 'Please enter a valid 10-digit phone number' }));
//       return false;
//     }
//     return true;
//   };

//   // Validate address
//   const validateAddress = () => {
//     if (!formData.address.trim()) {
//       setErrors(prev => ({ ...prev, address: 'Please enter your address' }));
//       return false;
//     }
//     return true;
//   };

//   // Validate password
//   const validatePasswordField = () => {
//     const isValid = Object.values(passwordRequirements).every(req => req);
//     if (!isValid && formData.password) {
//       setErrors(prev => ({ ...prev, password: 'Password does not meet requirements' }));
//       return false;
//     }
//     if (!formData.password) {
//       setErrors(prev => ({ ...prev, password: 'Please create a password' }));
//       return false;
//     }
//     return isValid;
//   };

//   // Validate confirm password
//   const validateConfirmPassword = () => {
//     if (formData.password !== formData.confirmPassword) {
//       setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }));
//       return false;
//     }
//     if (!formData.confirmPassword) {
//       setErrors(prev => ({ ...prev, confirmPassword: 'Please confirm your password' }));
//       return false;
//     }
//     return true;
//   };

//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Validate all fields
//     const isFullNameValid = validateFullName();
//     const isUsernameValid = validateUsername();
//     const isEmailValid = validateEmail();
//     const isPhoneValid = validatePhone();
//     const isAddressValid = validateAddress();
//     const isPasswordValid = validatePasswordField();
//     const isConfirmPasswordValid = validateConfirmPassword();

//     if (isFullNameValid && isUsernameValid && isEmailValid && 
//         isPhoneValid && isAddressValid && isPasswordValid && isConfirmPasswordValid) {
      
//       // Show success message
//       setShowSuccess(true);

//       // Mark user as logged in and prevent popup from showing again
//       localStorage.setItem('userLoggedIn', 'true');
//       localStorage.setItem('hasSeenWelcomeModal', 'true');

//       // Redirect to home page after delay
//       setTimeout(() => {
//         alert('Registration successful! Click OK to go to the home page.');
//         navigate('/?fromSignup=true');
//       }, 100);
//     }
//   };

//   // Toggle password visibility
//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword);
//   };

//   const toggleConfirmPasswordVisibility = () => {
//     setShowConfirmPassword(!showConfirmPassword);
//   };

//   return (
//     <div className="signup-page">
//       {/* Top Bar */}
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <div>Welcome to StayNest - Book your perfect stay today!</div>
//           <div>Contact: support@staynest.com</div>
//         </div>
//       </div>

//       {/* Header */}
//       <header>
//         <div className="nav-container">
//           <div className="logo">Stay<span>Nest</span></div>
//           <nav>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><a href="#hotels">Hotels</a></li>
//               <li><a href="#account">Account</a></li>
//               <li><a href="#blog">Blog</a></li>
//               <li><a href="#cart">Cart</a></li>
//               <li><a href="#dashboard">Dashboard</a></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <Link to="/login" className="btn btn-login">Login</Link>
//             <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main>
//         <div className="register-container">
//           <div className="register-header">
//             <h1>Create Account</h1>
//             <p>Join StayNest to book your perfect stay</p>
//           </div>

//           {/* Success Message */}
//           {showSuccess && (
//             <div className="success-message">
//               Account created successfully! Redirecting to dashboard...
//             </div>
//           )}

//           <form onSubmit={handleSubmit}>
//             {/* Full Name */}
//             <div className="form-group">
//               <label htmlFor="fullName">Full Name</label>
//               <input 
//                 type="text" 
//                 id="fullName" 
//                 name="fullName" 
//                 placeholder="Enter your full name" 
//                 value={formData.fullName}
//                 onChange={handleChange}
//                 onBlur={validateFullName}
//                 required 
//               />
//               {errors.fullName && <div className="error-message">{errors.fullName}</div>}
//             </div>

//             {/* Username */}
//             <div className="form-group">
//               <label htmlFor="username">Username</label>
//               <input 
//                 type="text" 
//                 id="username" 
//                 name="username" 
//                 placeholder="Choose a username" 
//                 value={formData.username}
//                 onChange={handleChange}
//                 onBlur={validateUsername}
//                 required 
//               />
//               {errors.username && <div className="error-message">{errors.username}</div>}
//             </div>

//             {/* Email */}
//             <div className="form-group">
//               <label htmlFor="email">Email</label>
//               <input 
//                 type="email" 
//                 id="email" 
//                 name="email" 
//                 placeholder="Enter your email address" 
//                 value={formData.email}
//                 onChange={handleChange}
//                 onBlur={validateEmail}
//                 required 
//               />
//               {errors.email && <div className="error-message">{errors.email}</div>}
//             </div>

//             {/* Phone */}
//             <div className="form-group">
//               <label htmlFor="phone">Phone Number</label>
//               <input 
//                 type="tel" 
//                 id="phone" 
//                 name="phone" 
//                 placeholder="Enter your phone number" 
//                 value={formData.phone}
//                 onChange={handleChange}
//                 onBlur={validatePhone}
//                 required 
//               />
//               {errors.phone && <div className="error-message">{errors.phone}</div>}
//             </div>

//             {/* Address */}
//             <div className="form-group">
//               <label htmlFor="address">Address</label>
//               <input 
//                 type="text" 
//                 id="address" 
//                 name="address" 
//                 placeholder="Enter your address" 
//                 value={formData.address}
//                 onChange={handleChange}
//                 onBlur={validateAddress}
//                 required 
//               />
//               {errors.address && <div className="error-message">{errors.address}</div>}
//             </div>

//             {/* Password */}
//             <div className="form-group">
//               <label htmlFor="password">Password</label>
//               <div className="input-with-icon">
//                 <input 
//                   type={showPassword ? "text" : "password"} 
//                   id="password" 
//                   name="password" 
//                   placeholder="Create a password" 
//                   value={formData.password}
//                   onChange={handleChange}
//                   required 
//                 />
//                 <i 
//                   className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} 
//                   onClick={togglePasswordVisibility}
//                 ></i>
//               </div>
//               {errors.password && <div className="error-message">{errors.password}</div>}
              
//               {/* Password Requirements */}
//               <div className="password-requirements">
//                 <p>Password must contain:</p>
//                 <ul>
//                   <li className={passwordRequirements.length ? "requirement-met" : "requirement-not-met"}>
//                     At least 8 characters
//                   </li>
//                   <li className={passwordRequirements.uppercase ? "requirement-met" : "requirement-not-met"}>
//                     One uppercase letter
//                   </li>
//                   <li className={passwordRequirements.lowercase ? "requirement-met" : "requirement-not-met"}>
//                     One lowercase letter
//                   </li>
//                   <li className={passwordRequirements.number ? "requirement-met" : "requirement-not-met"}>
//                     One number
//                   </li>
//                   <li className={passwordRequirements.special ? "requirement-met" : "requirement-not-met"}>
//                     One special character
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* Confirm Password */}
//             <div className="form-group">
//               <label htmlFor="confirmPassword">Confirm Password</label>
//               <div className="input-with-icon">
//                 <input 
//                   type={showConfirmPassword ? "text" : "password"} 
//                   id="confirmPassword" 
//                   name="confirmPassword" 
//                   placeholder="Confirm your password" 
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   onBlur={validateConfirmPassword}
//                   required 
//                 />
//                 <i 
//                   className={`fas ${showConfirmPassword ? "fa-eye-slash" : "fa-eye"}`} 
//                   onClick={toggleConfirmPasswordVisibility}
//                 ></i>
//               </div>
//               {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
//             </div>

//             <button type="submit" className="btn-register">Register</button>

//             <div className="login-link">
//               Already have an account? <Link to="/login">Login here</Link>
//             </div>
//           </form>
//         </div>
//       </main>

//       {/* Footer */}
//       <footer>
//         <div className="footer-content">
//           <div className="footer-logo">Stay<span>Nest</span></div>
//           <h2 style={{marginBottom: '15px', color: '#a03ce7'}}>About Us</h2>
//           <div className="footer-links">
//             <a href="#contact">Contact</a>
//             <a href="#privacy">Privacy Policy</a>
//             <a href="#terms">Terms of Service</a>
//             <a href="#faq">FAQ</a>
//           </div>
//           <div className="copyright">
//             © 2025 StayNest. All rights reserved. | Book your perfect stay with us
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default SignUp;



// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import './SignUp.css';

// function SignUp() {
//   const navigate = useNavigate();
  
//   const [formData, setFormData] = useState({
//     fullName: '',
//     username: '',
//     email: '',
//     phone: '',
//     address: '',
//     password: '',
//     confirmPassword: ''
//   });

//   const [errors, setErrors] = useState({
//     fullName: '',
//     username: '',
//     email: '',
//     phone: '',
//     address: '',
//     password: '',
//     confirmPassword: ''
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [passwordRequirements, setPasswordRequirements] = useState({
//     length: false,
//     uppercase: false,
//     lowercase: false,
//     number: false,
//     special: false
//   });

//   const [showSuccess, setShowSuccess] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));

//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }

//     if (name === 'password') {
//       validatePassword(value);
//     }
//   };

//   const validatePassword = (password) => {
//     setPasswordRequirements({
//       length: password.length >= 8,
//       uppercase: /[A-Z]/.test(password),
//       lowercase: /[a-z]/.test(password),
//       number: /[0-9]/.test(password),
//       special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
//     });
//   };

//   const validateFullName = () => {
//     if (!formData.fullName.trim()) {
//       setErrors(prev => ({ ...prev, fullName: 'Please enter your full name' }));
//       return false;
//     }
//     return true;
//   };

//   const validateUsername = () => {
//     const username = formData.username.trim();
//     if (!username || username.length < 3 || username.length > 20) {
//       setErrors(prev => ({ ...prev, username: 'Please choose a username (3-20 characters)' }));
//       return false;
//     }
//     return true;
//   };

//   const validateEmail = () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!formData.email.trim() || !emailRegex.test(formData.email)) {
//       setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
//       return false;
//     }
//     return true;
//   };

//   const validatePhone = () => {
//     const phoneRegex = /^\d{10}$/;
//     if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) {
//       setErrors(prev => ({ ...prev, phone: 'Please enter a valid 10-digit phone number' }));
//       return false;
//     }
//     return true;
//   };

//   const validateAddress = () => {
//     if (!formData.address.trim()) {
//       setErrors(prev => ({ ...prev, address: 'Please enter your address' }));
//       return false;
//     }
//     return true;
//   };

//   const validatePasswordField = () => {
//     const isValid = Object.values(passwordRequirements).every(req => req);
//     if (!isValid && formData.password) {
//       setErrors(prev => ({ ...prev, password: 'Password does not meet requirements' }));
//       return false;
//     }
//     if (!formData.password) {
//       setErrors(prev => ({ ...prev, password: 'Please create a password' }));
//       return false;
//     }
//     return isValid;
//   };

//   const validateConfirmPassword = () => {
//     if (formData.password !== formData.confirmPassword) {
//       setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }));
//       return false;
//     }
//     if (!formData.confirmPassword) {
//       setErrors(prev => ({ ...prev, confirmPassword: 'Please confirm your password' }));
//       return false;
//     }
//     return true;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const isFullNameValid = validateFullName();
//     const isUsernameValid = validateUsername();
//     const isEmailValid = validateEmail();
//     const isPhoneValid = validatePhone();
//     const isAddressValid = validateAddress();
//     const isPasswordValid = validatePasswordField();
//     const isConfirmPasswordValid = validateConfirmPassword();

//     if (isFullNameValid && isUsernameValid && isEmailValid && 
//         isPhoneValid && isAddressValid && isPasswordValid && isConfirmPasswordValid) {
      
//       // ✅ STORE USER DATA IN LOCALSTORAGE
//       const userData = {
//         fullName: formData.fullName,
//         username: formData.username,
//         email: formData.email,
//         phone: formData.phone,
//         address: formData.address,
//         joinDate: new Date().toISOString().split('T')[0]
//       };
      
//       localStorage.setItem('userProfile', JSON.stringify(userData));
//       localStorage.setItem('userLoggedIn', 'true');
//       localStorage.setItem('hasSeenWelcomeModal', 'true');

//       // Show success message
//       setShowSuccess(true);

//       // ✅ REDIRECT TO HOME PAGE AFTER 2 SECONDS
//       setTimeout(() => {
//         navigate('/');
//       }, 2000);
//     }
//   };

//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword);
//   };

//   const toggleConfirmPasswordVisibility = () => {
//     setShowConfirmPassword(!showConfirmPassword);
//   };

//   return (
//     <div className="signup-page">
//       {/* Top Bar */}
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <div>Welcome to StayNest - Book your perfect stay today!</div>
//           <div>Contact: support@staynest.com</div>
//         </div>
//       </div>

//       {/* Header */}
//       <header>
//         <div className="nav-container">
//           <div className="logo">Stay<span>Nest</span></div>
//           <nav>
//             <ul>
//               <li><Link to="/">Home</Link></li>
//               <li><a href="#hotels">Hotels</a></li>
//               <li><a href="#account">Account</a></li>
//               <li><a href="#blog">Blog</a></li>
//               <li><a href="#cart">Cart</a></li>
//               <li><Link to="/dashboard">Dashboard</Link></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <Link to="/login" className="btn btn-login">Login</Link>
//             <Link to="/signup" className="btn btn-signup">Sign Up</Link>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main>
//         <div className="register-container">
//           <div className="register-header">
//             <h1>Create Account</h1>
//             <p>Join StayNest to book your perfect stay</p>
//           </div>

//           {showSuccess && (
//             <div className="success-message">
//               Account created successfully! Redirecting to home page...
//             </div>
//           )}

//           <form onSubmit={handleSubmit}>
//             {/* Form fields remain the same */}
//             <div className="form-group">
//               <label htmlFor="fullName">Full Name</label>
//               <input 
//                 type="text" 
//                 id="fullName" 
//                 name="fullName" 
//                 placeholder="Enter your full name" 
//                 value={formData.fullName}
//                 onChange={handleChange}
//                 onBlur={validateFullName}
//                 required 
//               />
//               {errors.fullName && <div className="error-message">{errors.fullName}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="username">Username</label>
//               <input 
//                 type="text" 
//                 id="username" 
//                 name="username" 
//                 placeholder="Choose a username" 
//                 value={formData.username}
//                 onChange={handleChange}
//                 onBlur={validateUsername}
//                 required 
//               />
//               {errors.username && <div className="error-message">{errors.username}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="email">Email</label>
//               <input 
//                 type="email" 
//                 id="email" 
//                 name="email" 
//                 placeholder="Enter your email address" 
//                 value={formData.email}
//                 onChange={handleChange}
//                 onBlur={validateEmail}
//                 required 
//               />
//               {errors.email && <div className="error-message">{errors.email}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="phone">Phone Number</label>
//               <input 
//                 type="tel" 
//                 id="phone" 
//                 name="phone" 
//                 placeholder="Enter your phone number" 
//                 value={formData.phone}
//                 onChange={handleChange}
//                 onBlur={validatePhone}
//                 required 
//               />
//               {errors.phone && <div className="error-message">{errors.phone}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="address">Address</label>
//               <input 
//                 type="text" 
//                 id="address" 
//                 name="address" 
//                 placeholder="Enter your address" 
//                 value={formData.address}
//                 onChange={handleChange}
//                 onBlur={validateAddress}
//                 required 
//               />
//               {errors.address && <div className="error-message">{errors.address}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="password">Password</label>
//               <div className="input-with-icon">
//                 <input 
//                   type={showPassword ? "text" : "password"} 
//                   id="password" 
//                   name="password" 
//                   placeholder="Create a password" 
//                   value={formData.password}
//                   onChange={handleChange}
//                   required 
//                 />
//                 <i 
//                   className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} 
//                   onClick={togglePasswordVisibility}
//                 ></i>
//               </div>
//               {errors.password && <div className="error-message">{errors.password}</div>}
              
//               <div className="password-requirements">
//                 <p>Password must contain:</p>
//                 <ul>
//                   <li className={passwordRequirements.length ? "requirement-met" : "requirement-not-met"}>
//                     At least 8 characters
//                   </li>
//                   <li className={passwordRequirements.uppercase ? "requirement-met" : "requirement-not-met"}>
//                     One uppercase letter
//                   </li>
//                   <li className={passwordRequirements.lowercase ? "requirement-met" : "requirement-not-met"}>
//                     One lowercase letter
//                   </li>
//                   <li className={passwordRequirements.number ? "requirement-met" : "requirement-not-met"}>
//                     One number
//                   </li>
//                   <li className={passwordRequirements.special ? "requirement-met" : "requirement-not-met"}>
//                     One special character
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             <div className="form-group">
//               <label htmlFor="confirmPassword">Confirm Password</label>
//               <div className="input-with-icon">
//                 <input 
//                   type={showConfirmPassword ? "text" : "password"} 
//                   id="confirmPassword" 
//                   name="confirmPassword" 
//                   placeholder="Confirm your password" 
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   onBlur={validateConfirmPassword}
//                   required 
//                 />
//                 <i 
//                   className={`fas ${showConfirmPassword ? "fa-eye-slash" : "fa-eye"}`} 
//                   onClick={toggleConfirmPasswordVisibility}
//                 ></i>
//               </div>
//               {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
//             </div>

//             <button type="submit" className="btn-register">Register</button>

//             <div className="login-link">
//               Already have an account? <Link to="/login">Login here</Link>
//             </div>
//           </form>
//         </div>
//       </main>

//       {/* Footer */}
//       <footer>
//         <div className="footer-content">
//           <div className="footer-logo">Stay<span>Nest</span></div>
//           <h2 style={{marginBottom: '15px', color: '#a03ce7'}}>About Us</h2>
//           <div className="footer-links">
//             <a href="#contact">Contact</a>
//             <a href="#privacy">Privacy Policy</a>
//             <a href="#terms">Terms of Service</a>
//             <a href="#faq">FAQ</a>
//           </div>
//           <div className="copyright">
//             © 2025 StayNest. All rights reserved. | Book your perfect stay with us
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default SignUp;



// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './SignUp.css';

// const SignUp = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     fullName: '',
//     username: '',
//     email: '',
//     phone: '',
//     address: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [success, setSuccess] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
//     if (!formData.username.trim() || formData.username.length < 3) 
//       newErrors.username = 'Username must be at least 3 characters';
//     if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email is required';
//     if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Valid 10-digit phone number is required';
//     if (!formData.address.trim()) newErrors.address = 'Address is required';
    
//     // Password validation
//     if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
//     if (!formData.password.match(/[A-Z]/)) newErrors.password = 'Password must contain uppercase letter';
//     if (!formData.password.match(/[a-z]/)) newErrors.password = 'Password must contain lowercase letter';
//     if (!formData.password.match(/[0-9]/)) newErrors.password = 'Password must contain number';
//     if (!formData.password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)) 
//       newErrors.password = 'Password must contain special character';
//     if (formData.password !== formData.confirmPassword) 
//       newErrors.confirmPassword = 'Passwords do not match';

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (validateForm()) {
//       // Create user data object
//       const userData = {
//         fullName: formData.fullName,
//         username: formData.username,
//         email: formData.email,
//         phone: formData.phone,
//         address: formData.address,
//         bookings: [],
//         savedHotels: []
//       };

//       // Store in localStorage
//       localStorage.setItem('currentUser', JSON.stringify(userData));
//       localStorage.setItem('isLoggedIn', 'true');

//       // Show success and redirect
//       setSuccess(true);
//       setTimeout(() => {
//         navigate('/'); // Redirect to home page
//       }, 2000);
//     }
//   };

//   return (
//     <div className="signup-container">
//       <div className="register-container">
//         <div className="register-header">
//           <h1>Create Account</h1>
//           <p>Join StayNest to book your perfect stay</p>
//         </div>

//         {success && (
//           <div className="success-message">
//             Account created successfully! Redirecting to home page...
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="fullName">Full Name</label>
//             <input
//               type="text"
//               id="fullName"
//               name="fullName"
//               value={formData.fullName}
//               onChange={handleChange}
//               placeholder="Enter your full name"
//               required
//             />
//             {errors.fullName && <div className="error-message">{errors.fullName}</div>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="username">Username</label>
//             <input
//               type="text"
//               id="username"
//               name="username"
//               value={formData.username}
//               onChange={handleChange}
//               placeholder="Choose a username"
//               required
//             />
//             {errors.username && <div className="error-message">{errors.username}</div>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Enter your email address"
//               required
//             />
//             {errors.email && <div className="error-message">{errors.email}</div>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="phone">Phone Number</label>
//             <input
//               type="tel"
//               id="phone"
//               name="phone"
//               value={formData.phone}
//               onChange={handleChange}
//               placeholder="Enter your phone number"
//               required
//             />
//             {errors.phone && <div className="error-message">{errors.phone}</div>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="address">Address</label>
//             <input
//               type="text"
//               id="address"
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               placeholder="Enter your address"
//               required
//             />
//             {errors.address && <div className="error-message">{errors.address}</div>}
//           </div>

//           <div className="form-group">
//             <label htmlFor="password">Password</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Create a password"
//               required
//             />
//             {errors.password && <div className="error-message">{errors.password}</div>}
            
//             <div className="password-requirements">
//               <p>Password must contain:</p>
//               <ul>
//                 <li className={formData.password.length >= 8 ? 'requirement-met' : 'requirement-not-met'}>
//                   At least 8 characters
//                 </li>
//                 <li className={formData.password.match(/[A-Z]/) ? 'requirement-met' : 'requirement-not-met'}>
//                   One uppercase letter
//                 </li>
//                 <li className={formData.password.match(/[a-z]/) ? 'requirement-met' : 'requirement-not-met'}>
//                   One lowercase letter
//                 </li>
//                 <li className={formData.password.match(/[0-9]/) ? 'requirement-met' : 'requirement-not-met'}>
//                   One number
//                 </li>
//                 <li className={formData.password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/) ? 'requirement-met' : 'requirement-not-met'}>
//                   One special character
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <div className="form-group">
//             <label htmlFor="confirmPassword">Confirm Password</label>
//             <input
//               type="password"
//               id="confirmPassword"
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               placeholder="Confirm your password"
//               required
//             />
//             {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
//           </div>

//           <button type="submit" className="btn-register">
//             Register
//           </button>

//           <div className="login-link">
//             Already have an account? <a href="/login">Login here</a>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default SignUp;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './SignUp.css';

// const SignUp = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     fullName: '',
//     username: '',
//     email: '',
//     phone: '',
//     address: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [success, setSuccess] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
//     if (!formData.username.trim() || formData.username.length < 3) 
//       newErrors.username = 'Username must be at least 3 characters';
//     if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email is required';
//     if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Valid 10-digit phone number is required';
//     if (!formData.address.trim()) newErrors.address = 'Address is required';
    
//     // Password validation
//     if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
//     if (!formData.password.match(/[A-Z]/)) newErrors.password = 'Password must contain uppercase letter';
//     if (!formData.password.match(/[a-z]/)) newErrors.password = 'Password must contain lowercase letter';
//     if (!formData.password.match(/[0-9]/)) newErrors.password = 'Password must contain number';
//     if (!formData.password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)) 
//       newErrors.password = 'Password must contain special character';
//     if (formData.password !== formData.confirmPassword) 
//       newErrors.confirmPassword = 'Passwords do not match';

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (validateForm()) {
//       // Create user data object
//       const userData = {
//         fullName: formData.fullName,
//         username: formData.username,
//         email: formData.email,
//         phone: formData.phone,
//         address: formData.address,
//         bookings: [],
//         savedHotels: []
//       };

//       // Store in localStorage
//       localStorage.setItem('currentUser', JSON.stringify(userData));
//       localStorage.setItem('isLoggedIn', 'true');

//       // Show success and redirect
//       setSuccess(true);
//       setTimeout(() => {
//         navigate('/'); // Redirect to home page
//       }, 2000);
//     }
//   };

//   return (
//     <div className="signup-page">
//       {/* Top Bar */}
//       <div className="top-bar">
//         <div className="top-bar-content">
//           <div>Welcome to StayNest - Book your perfect stay today!</div>
//           <div>Contact: support@staynest.com</div>
//         </div>
//       </div>

//       {/* Header */}
//       <header>
//         <div className="nav-container">
//           <div className="logo">Stay<span>Nest</span></div>
//           <nav>
//             <ul>
//               <li><a href="/">Home</a></li>
//               <li><a href="#">Hotels</a></li>
//               <li><a href="#">Account</a></li>
//               <li><a href="/blog">Blog</a></li>
//               <li><a href="#">Cart</a></li>
//               <li><a href="/dashboard">Dashboard</a></li>
//             </ul>
//           </nav>
//           <div className="auth-buttons">
//             <a href="/login" className="btn btn-login">Login</a>
//             <a href="/signup" className="btn btn-signup">Sign Up</a>
//           </div>
//         </div>
//       </header>

//       {/* Main Content - Centered */}
//       <main className="signup-main">
//         <div className="register-container">
//           <div className="register-header">
//             <h1>Create Account</h1>
//             <p>Join StayNest to book your perfect stay</p>
//           </div>

//           {success && (
//             <div className="success-message">
//               Account created successfully! Redirecting to home page...
//             </div>
//           )}

//           <form onSubmit={handleSubmit}>
//             <div className="form-group">
//               <label htmlFor="fullName">Full Name</label>
//               <input
//                 type="text"
//                 id="fullName"
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={handleChange}
//                 placeholder="Enter your full name"
//                 required
//               />
//               {errors.fullName && <div className="error-message">{errors.fullName}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="username">Username</label>
//               <input
//                 type="text"
//                 id="username"
//                 name="username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 placeholder="Choose a username"
//                 required
//               />
//               {errors.username && <div className="error-message">{errors.username}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="email">Email</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Enter your email address"
//                 required
//               />
//               {errors.email && <div className="error-message">{errors.email}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="phone">Phone Number</label>
//               <input
//                 type="tel"
//                 id="phone"
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 placeholder="Enter your phone number"
//                 required
//               />
//               {errors.phone && <div className="error-message">{errors.phone}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="address">Address</label>
//               <input
//                 type="text"
//                 id="address"
//                 name="address"
//                 value={formData.address}
//                 onChange={handleChange}
//                 placeholder="Enter your address"
//                 required
//               />
//               {errors.address && <div className="error-message">{errors.address}</div>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="password">Password</label>
//               <div className="input-with-icon">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   id="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   placeholder="Create a password"
//                   required
//                 />
//                 <i 
//                   className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}
//                   onClick={() => setShowPassword(!showPassword)}
//                 ></i>
//               </div>
//               {errors.password && <div className="error-message">{errors.password}</div>}
              
//               <div className="password-requirements">
//                 <p>Password must contain:</p>
//                 <ul>
//                   <li className={formData.password.length >= 8 ? 'requirement-met' : 'requirement-not-met'}>
//                     At least 8 characters
//                   </li>
//                   <li className={formData.password.match(/[A-Z]/) ? 'requirement-met' : 'requirement-not-met'}>
//                     One uppercase letter
//                   </li>
//                   <li className={formData.password.match(/[a-z]/) ? 'requirement-met' : 'requirement-not-met'}>
//                     One lowercase letter
//                   </li>
//                   <li className={formData.password.match(/[0-9]/) ? 'requirement-met' : 'requirement-not-met'}>
//                     One number
//                   </li>
//                   <li className={formData.password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/) ? 'requirement-met' : 'requirement-not-met'}>
//                     One special character
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             <div className="form-group">
//               <label htmlFor="confirmPassword">Confirm Password</label>
//               <div className="input-with-icon">
//                 <input
//                   type={showConfirmPassword ? "text" : "password"}
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   placeholder="Confirm your password"
//                   required
//                 />
//                 <i 
//                   className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 ></i>
//               </div>
//               {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
//             </div>

//             <button type="submit" className="btn-register">
//               Register
//             </button>

//             <div className="login-link">
//               Already have an account? <a href="/login">Login here</a>
//             </div>
//           </form>
//         </div>
//       </main>

//       {/* Footer */}
//       <footer>
//         <div className="footer-content">
//           <div className="footer-logo">Stay<span>Nest</span></div>
//           <h2 style={{marginBottom: '15px', color: '#a03ce7'}}>About Us</h2>
//           <div className="footer-links">
//             <a href="/contact">Contact</a>
//             <a href="#">Privacy Policy</a>
//             <a href="#">Terms of Service</a>
//             <a href="#">FAQ</a>
//           </div>
//           <div className="copyright">
//             © 2025 StayNest. All rights reserved. | Book your perfect stay with us
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default SignUp;




import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignUp.css';

const SignUp = (props) => { // ✅ Added props parameter
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.username.trim() || formData.username.length < 3) 
      newErrors.username = 'Username must be at least 3 characters';
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = 'Valid email is required';
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Valid 10-digit phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    
    // Password validation
    if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (!formData.password.match(/[A-Z]/)) newErrors.password = 'Password must contain uppercase letter';
    if (!formData.password.match(/[a-z]/)) newErrors.password = 'Password must contain lowercase letter';
    if (!formData.password.match(/[0-9]/)) newErrors.password = 'Password must contain number';
    if (!formData.password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)) 
      newErrors.password = 'Password must contain special character';
    if (formData.password !== formData.confirmPassword) 
      newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Create user data object
      const userData = {
        fullName: formData.fullName,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        password: formData.password, // ✅ Added password storage
        bookings: [],
        savedHotels: []
      };

      // Store in localStorage
      localStorage.setItem('currentUser', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');

      // ✅ Update login state in App.js if prop is provided
      if (props.setIsLoggedIn) {
        props.setIsLoggedIn(true);
      }

      // Show success and redirect
      setSuccess(true);
      setTimeout(() => {
        navigate('/'); // Redirect to home page
      }, 2000);
    }
  };

  return (
    <div className="signup-page">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <div>Welcome to StayNest - Book your perfect stay today!</div>
          <div>Contact: support@staynest.com</div>
        </div>
      </div>

      {/* Header */}
      <header>
        <div className="nav-container">
          <div className="logo">Stay<span>Nest</span></div>
          <nav>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/hotels">Hotels</a></li> {/* ✅ Fixed hotels link */}
              <li><a href="#">Account</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="#">Cart</a></li>
              <li><a href="/dashboard">Dashboard</a></li>
            </ul>
          </nav>
          <div className="auth-buttons">
            <a href="/login" className="btn btn-login">Login</a>
            <a href="/signup" className="btn btn-signup">Sign Up</a>
          </div>
        </div>
      </header>

      {/* Main Content - Centered */}
      <main className="signup-main">
        <div className="register-container">
          <div className="register-header">
            <h1>Create Account</h1>
            <p>Join StayNest to book your perfect stay</p>
          </div>

          {success && (
            <div className="success-message">
              Account created successfully! Redirecting to home page...
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
              {errors.fullName && <div className="error-message">{errors.fullName}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                required
              />
              {errors.username && <div className="error-message">{errors.username}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                required
              />
              {errors.email && <div className="error-message">{errors.email}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
              {errors.phone && <div className="error-message">{errors.phone}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                required
              />
              {errors.address && <div className="error-message">{errors.address}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                />
                <i 
                  className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}
                  onClick={() => setShowPassword(!showPassword)}
                ></i>
              </div>
              {errors.password && <div className="error-message">{errors.password}</div>}
              
              <div className="password-requirements">
                <p>Password must contain:</p>
                <ul>
                  <li className={formData.password.length >= 8 ? 'requirement-met' : 'requirement-not-met'}>
                    At least 8 characters
                  </li>
                  <li className={formData.password.match(/[A-Z]/) ? 'requirement-met' : 'requirement-not-met'}>
                    One uppercase letter
                  </li>
                  <li className={formData.password.match(/[a-z]/) ? 'requirement-met' : 'requirement-not-met'}>
                    One lowercase letter
                  </li>
                  <li className={formData.password.match(/[0-9]/) ? 'requirement-met' : 'requirement-not-met'}>
                    One number
                  </li>
                  <li className={formData.password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/) ? 'requirement-met' : 'requirement-not-met'}>
                    One special character
                  </li>
                </ul>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-with-icon">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                />
                <i 
                  className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                ></i>
              </div>
              {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
            </div>

            <button type="submit" className="btn-register">
              Register
            </button>

            <div className="login-link">
              Already have an account? <a href="/login">Login here</a>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-logo">Stay<span>Nest</span></div>
          <h2 style={{marginBottom: '15px', color: '#a03ce7'}}>About Us</h2>
          <div className="footer-links">
            <a href="/contact">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">FAQ</a>
          </div>
          <div className="copyright">
            © 2025 StayNest. All rights reserved. | Book your perfect stay with us
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SignUp;