// import React, { Component } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// // import product01 from "assets/img/grocery/catalog/01.jpg";
// import { Row, Col } from "react-bootstrap";

// export default class Test extends Component {
//   render() {
//     return (
//       <>
//         <div
//           className="modal fade"
//           id="signin-modal"
//           tabIndex="-1"
//           role="dialog"
//         >
//           <div className="modal-dialog modal-dialog-centered" role="document">
//             <div className="modal-content">
//               <div className="modal-header bg-secondary">
//                 <ul className="nav nav-tabs card-header-tabs" role="tablist">
//                   <li className="nav-item">
//                     <a
//                       className="nav-link fw-medium active"
//                       href="#signin-tab"
//                       data-bs-toggle="tab"
//                       role="tab"
//                       aria-selected="true"
//                     >
//                       <i className="ci-unlocked me-2 mt-n1"></i>Sign in
//                     </a>
//                   </li>
//                   <li className="nav-item">
//                     <a
//                       className="nav-link fw-medium"
//                       href="#signup-tab"
//                       data-bs-toggle="tab"
//                       role="tab"
//                       aria-selected="false"
//                     >
//                       <i className="ci-user me-2 mt-n1"></i>Sign up
//                     </a>
//                   </li>
//                 </ul>
//                 <button
//                   className="btn-close"
//                   type="button"
//                   data-bs-dismiss="modal"
//                   aria-label="Close"
//                 ></button>
//               </div>
//               <div className="modal-body tab-content py-4">
//                 <form
//                   className="needs-validation tab-pane fade show active"
//                   autoComplete="off"
//                   noValidate
//                   id="signin-tab"
//                 >
//                   <div className="mb-3">
//                     <label className="form-label" htmlFor="si-email">
//                       Email address
//                     </label>
//                     <input
//                       className="form-control"
//                       type="email"
//                       id="si-email"
//                       placeholder="johndoe@example.com"
//                       required
//                     />
//                     <div className="invalid-feedback">
//                       Please provide a valid email address.
//                     </div>
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label" htmlFor="si-password">
//                       Password
//                     </label>
//                     <div className="password-toggle">
//                       <input
//                         className="form-control"
//                         type="password"
//                         id="si-password"
//                         required
//                       />
//                       <label
//                         className="password-toggle-btn"
//                         aria-label="Show/hide password"
//                       >
//                         <input
//                           className="password-toggle-check"
//                           type="checkbox"
//                         />
//                         <span className="password-toggle-indicator"></span>
//                       </label>
//                     </div>
//                   </div>
//                   <div className="mb-3 d-flex flex-wrap justify-content-between">
//                     <div className="form-check mb-2">
//                       <input
//                         className="form-check-input"
//                         type="checkbox"
//                         id="si-remember"
//                       />
//                       <label className="form-check-label" htmlFor="si-remember">
//                         Remember me
//                       </label>
//                     </div>
//                     <a className="fs-sm" href="#">
//                       Forgot password?
//                     </a>
//                   </div>
//                   <button
//                     className="btn btn-primary btn-shadow d-block w-100"
//                     type="submit"
//                   >
//                     Sign in
//                   </button>
//                 </form>
//                 <form
//                   className="needs-validation tab-pane fade"
//                   autoComplete="off"
//                   noValidate
//                   id="signup-tab"
//                 >
//                   <div className="mb-3">
//                     <label className="form-label" htmlFor="su-name">
//                       Full name
//                     </label>
//                     <input
//                       className="form-control"
//                       type="text"
//                       id="su-name"
//                       placeholder="John Doe"
//                       required
//                     />
//                     <div className="invalid-feedback">
//                       Please fill in your name.
//                     </div>
//                   </div>
//                   <div className="mb-3">
//                     <label htmlFor="su-email">Email address</label>
//                     <input
//                       className="form-control"
//                       type="email"
//                       id="su-email"
//                       placeholder="johndoe@example.com"
//                       required
//                     />
//                     <div className="invalid-feedback">
//                       Please provide a valid email address.
//                     </div>
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label" htmlFor="su-password">
//                       Password
//                     </label>
//                     <div className="password-toggle">
//                       <input
//                         className="form-control"
//                         type="password"
//                         id="su-password"
//                         required
//                       />
//                       <label
//                         className="password-toggle-btn"
//                         aria-label="Show/hide password"
//                       >
//                         <input
//                           className="password-toggle-check"
//                           type="checkbox"
//                         />
//                         <span className="password-toggle-indicator"></span>
//                       </label>
//                     </div>
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label" htmlFor="su-password-confirm">
//                       Confirm password
//                     </label>
//                     <div className="password-toggle">
//                       <input
//                         className="form-control"
//                         type="password"
//                         id="su-password-confirm"
//                         required
//                       />
//                       <label
//                         className="password-toggle-btn"
//                         aria-label="Show/hide password"
//                       >
//                         <input
//                           className="password-toggle-check"
//                           type="checkbox"
//                         />
//                         <span className="password-toggle-indicator"></span>
//                       </label>
//                     </div>
//                   </div>
//                   <button
//                     className="btn btn-primary btn-shadow d-block w-100"
//                     type="submit"
//                   >
//                     Sign up
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* <!-- Navbar--> */}
//         <header className="bg-light shadow-sm fixed-top" data-fixed-element>
//           <div className="navbar navbar-expand-lg navbar-light">
//             <div className="container-fluid">
//               <a
//                 className="navbar-brand d-none d-sm-block me-3 me-xl-4 flex-shrink-0"
//                 href="index.html"
//               >
//                 <img src="img/logo-dark.png" width="142" alt="BuyersCart" />
//               </a>
//               <a className="navbar-brand d-sm-none me-2" href="index.html">
//                 <img src="img/logo-icon.png" width="74" alt="BuyersCart" />
//               </a>
//               {/* <!-- Search--> */}
//               <div className="input-group d-none d-lg-flex flex-nowrap mx-4">
//                 <i className="ci-search position-absolute top-50 start-0 translate-middle-y ms-3"></i>
//                 <input
//                   className="form-control rounded-start w-100"
//                   type="text"
//                   placeholder="Search for products"
//                 />
//                 <select
//                   className="form-select flex-shrink-0"
//                   style={{ width: "14rem" }}
//                 >
//                   <option>All categories</option>
//                   <option>Bakery</option>
//                   <option>Fruits and Vegetables</option>
//                   <option>Dairy and Eggs</option>
//                   <option>Meat and Poultry</option>
//                   <option>Fish and Seafood</option>
//                   <option>Sauces and Spices</option>
//                   <option>Canned Food and Oil</option>
//                   <option>Alcoholic Beverages</option>
//                   <option>Soft Drinks and Juice</option>
//                   <option>Packets, Cereals</option>
//                   <option>Frozen</option>
//                   <option>Snaks, Sweets and Chips</option>
//                   <option>Personal hygiene</option>
//                   <option>Kitchenware</option>
//                 </select>
//               </div>
//               {/* <!-- Toolbar--> */}
//               <div className="navbar-toolbar d-flex flex-shrink-0 align-items-center ms-xl-2">
//                 <button
//                   className="navbar-toggler"
//                   type="button"
//                   data-bs-toggle="offcanvas"
//                   data-bs-target="#sideNav"
//                 >
//                   <span className="navbar-toggler-icon"></span>
//                 </button>
//                 <a
//                   className="navbar-tool d-flex d-lg-none"
//                   href="#searchBox"
//                   data-bs-toggle="collapse"
//                   role="button"
//                   aria-expanded="false"
//                   aria-controls="searchBox"
//                 >
//                   <span className="navbar-tool-tooltip">Search</span>
//                   <div className="navbar-tool-icon-box">
//                     <i className="navbar-tool-icon ci-search"></i>
//                   </div>
//                 </a>
//                 <a className="navbar-tool d-none d-lg-flex" href="#">
//                   <span className="navbar-tool-tooltip">Wishlist</span>
//                   <div className="navbar-tool-icon-box">
//                     <i className="navbar-tool-icon ci-heart"></i>
//                   </div>
//                 </a>
//                 <a
//                   className="navbar-tool ms-1 ms-lg-0 me-n1 me-lg-2"
//                   href="#signin-modal"
//                   data-bs-toggle="modal"
//                 >
//                   <div className="navbar-tool-icon-box">
//                     <i className="navbar-tool-icon ci-user"></i>
//                   </div>
//                   <div className="navbar-tool-text ms-n3">
//                     <small>Hello, Sign in</small>My Account
//                   </div>
//                 </a>
//                 <div className="navbar-tool dropdown ms-3">
//                   <a
//                     className="navbar-tool-icon-box bg-secondary dropdown-toggle"
//                     href="grocery-checkout.html"
//                   >
//                     <span className="navbar-tool-label">3</span>
//                     <i className="navbar-tool-icon ci-cart"></i>
//                   </a>
//                   <a className="navbar-tool-text" href="grocery-checkout.html">
//                     <small>My Cart</small>$25.00
//                   </a>
//                   <div className="dropdown-menu dropdown-menu-end">
//                     <div
//                       className="widget widget-cart px-3 pt-2 pb-3"
//                       style={{ width: "20rem" }}
//                     >
//                       <div
//                         style={{ height: "15rem" }}
//                         data-simplebar
//                         data-simplebar-auto-hide="false"
//                       >
//                         <div className="widget-cart-item pb-2 border-bottom">
//                           <button
//                             className="btn-close text-danger"
//                             type="button"
//                             aria-label="Remove"
//                           >
//                             <span aria-hidden="true">&times;</span>
//                           </button>
//                           <div className="d-flex align-items-center">
//                             <a className="d-block" href="grocery-single.html">
//                               <img
//                                 src="img/grocery/cart/th01.jpg"
//                                 width="64"
//                                 alt="Product"
//                               />
//                             </a>
//                             <div className="ps-2">
//                               <h6 className="widget-product-title">
//                                 <a href="grocery-single.html">
//                                   Frozen Oven-ready Poultry
//                                 </a>
//                               </h6>
//                               <div className="widget-product-meta">
//                                 <span className="text-accent me-2">
//                                   $15.<small>00</small>
//                                 </span>
//                                 <span className="text-muted">x 1</span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="widget-cart-item py-2 border-bottom">
//                           <button
//                             className="btn-close text-danger"
//                             type="button"
//                             aria-label="Remove"
//                           >
//                             <span aria-hidden="true">&times;</span>
//                           </button>
//                           <div className="d-flex align-items-center">
//                             <a className="d-block" href="grocery-single.html">
//                               <img
//                                 src="img/grocery/cart/th02.jpg"
//                                 width="64"
//                                 alt="Product"
//                               />
//                             </a>
//                             <div className="ps-2">
//                               <h6 className="widget-product-title">
//                                 <a href="grocery-single.html">
//                                   Nut Chocolate Paste (750g)
//                                 </a>
//                               </h6>
//                               <div className="widget-product-meta">
//                                 <span className="text-accent me-2">
//                                   $6.<small>50</small>
//                                 </span>
//                                 <span className="text-muted">x 1</span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="widget-cart-item py-2 border-bottom">
//                           <button
//                             className="btn-close text-danger"
//                             type="button"
//                             aria-label="Remove"
//                           >
//                             <span aria-hidden="true">&times;</span>
//                           </button>
//                           <div className="d-flex align-items-center">
//                             <a className="d-block" href="grocery-single.html">
//                               <img
//                                 src="img/grocery/cart/th03.jpg"
//                                 width="64"
//                                 alt="Product"
//                               />
//                             </a>
//                             <div className="ps-2">
//                               <h6 className="widget-product-title">
//                                 <a href="grocery-single.html">
//                                   Mozzarella Mini Cheese
//                                 </a>
//                               </h6>
//                               <div className="widget-product-meta">
//                                 <span className="text-accent me-2">
//                                   $3.<small>50</small>
//                                 </span>
//                                 <span className="text-muted">x 1</span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                       <div className="d-flex flex-wrap justify-content-between align-items-center pt-3">
//                         <div className="fs-sm me-2 py-2">
//                           <span className="text-muted">Total:</span>
//                           <span className="text-accent fs-base ms-1">
//                             $25.<small>00</small>
//                           </span>
//                         </div>
//                         <a
//                           className="btn btn-primary btn-sm"
//                           href="grocery-checkout.html"
//                         >
//                           <i className="ci-card me-2 fs-base align-middle"></i>
//                           Checkout<i className="ci-arrow-right ms-1 me-n1"></i>
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           {/* <!-- Search collapse--> */}
//           <div className="collapse" id="searchBox">
//             <div className="card pt-2 pb-4 border-0 rounded-0">
//               <div className="container">
//                 <div className="input-group">
//                   <i className="ci-search position-absolute top-50 start-0 translate-middle-y ms-3"></i>
//                   <input
//                     className="form-control rounded-start"
//                     type="text"
//                     placeholder="Search for products"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* <!-- Page--> */}
//         <main className="" style={{ paddingTop: "5rem" }}>
//           <section className="ps-lg-4 pe-lg-3 pt-4">
//             <div className="px-3 pt-2">
//               {/* <!-- Page title + breadcrumb--> */}
//               {/* <!-- Content--> */}
//               {/* <!-- Slider--> */}
//               <section className="tns-carousel mb-3 mb-md-5">
//                 <div
//                   className="tns-carousel-inner"
//                   data-carousel-options='{"items": 1, "mode": "gallery", "nav": false, "responsive": {"0": {"nav": true, "controls": false}, "576": {"nav": false, "controls": true}}}'
//                 >
//                   {/* <!-- Slide 1--> */}
//                   <div>
//                     <div
//                       className="rounded-3 px-md-5 text-center text-xl-start"
//                       style={{ backgroundColor: "#59c879" }}
//                     >
//                       <div
//                         className="d-xl-flex justify-content-between align-items-center px-4 px-sm-5 mx-auto"
//                         style={{ maxWidth: "1226px" }}
//                       >
//                         <div
//                           className="py-5 me-xl-4 mx-auto mx-xl-0"
//                           style={{ maxWidth: "490px" }}
//                         >
//                           <h2 className="h1 text-light">
//                             Fresh Foods a Click Away
//                           </h2>
//                           <p className="text-light pb-4">
//                             Order any goods from our store online and we deliver
//                             them to your door at a time convenient for you.
//                           </p>
//                           <h5 className="text-light pb-3">
//                             On the go? Try our mobile app
//                           </h5>
//                           <div className="d-flex flex-wrap justify-content-center justify-content-xl-start">
//                             <a
//                               className="btn-market btn-apple me-2 mb-2"
//                               href="#"
//                               role="button"
//                             >
//                               <span className="btn-market-subtitle">
//                                 Download on the
//                               </span>
//                               <span className="btn-market-title">
//                                 App Store
//                               </span>
//                             </a>
//                             <a
//                               className="btn-market btn-google mb-2"
//                               href="#"
//                               role="button"
//                             >
//                               <span className="btn-market-subtitle">
//                                 Download on the
//                               </span>
//                               <span className="btn-market-title">
//                                 Google Play
//                               </span>
//                             </a>
//                           </div>
//                         </div>
//                         <div>
//                           <img src={slide01} alt="Image" />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                   {/* <!-- Slide 2--> */}
//                   <div>
//                     <div
//                       className="rounded-3 px-md-5 text-center text-xl-start"
//                       style={{ backgroundColor: "#1a6fb0" }}
//                     >
//                       <div
//                         className="d-xl-flex justify-content-between align-items-center px-4 px-sm-5 mx-auto"
//                         style={{ maxWidth: "1226px" }}
//                       >
//                         <div
//                           className="py-5 me-xl-4 mx-auto mx-xl-0"
//                           style={{ maxWidth: "490px" }}
//                         >
//                           <h2 className="h1 text-light">
//                             24/7 Delivery Service
//                           </h2>
//                           <p className="text-light pb-4">
//                             Order any goods from our store online and we deliver
//                             them to your door at a time convenient for you.
//                           </p>
//                           <h5 className="text-light pb-3">
//                             On the go? Try our mobile app
//                           </h5>
//                           <div className="d-flex flex-wrap justify-content-center justify-content-xl-start">
//                             <a
//                               className="btn-market btn-apple me-2 mb-2"
//                               href="#"
//                               role="button"
//                             >
//                               <span className="btn-market-subtitle">
//                                 Download on the
//                               </span>
//                               <span className="btn-market-title">
//                                 App Store
//                               </span>
//                             </a>
//                             <a
//                               className="btn-market btn-google mb-2"
//                               href="#"
//                               role="button"
//                             >
//                               <span className="btn-market-subtitle">
//                                 Download on the
//                               </span>
//                               <span className="btn-market-title">
//                                 Google Play
//                               </span>
//                             </a>
//                           </div>
//                         </div>
//                         <div>
//                           <img src={slide01} alt="Image" />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </section>
//               {/* <!-- How it works--> */}
//               <section className="pt-4 mb-4 mb-md-5">
//                 <h2 className="h3 text-center mb-grid-gutter pt-2">
//                   How it works?
//                 </h2>
//                 <div className="row g-0 bg-light rounded-3">
//                   <div className="col-xl-4 col-lg-12 col-md-4 border-end">
//                     <div className="py-3">
//                       <div
//                         className="d-flex align-items-center mx-auto py-3 px-3"
//                         style={{ maxWidth: "362px" }}
//                       >
//                         <div className="display-3 fw-normal opacity-15 me-4">
//                           01
//                         </div>
//                         <div className="ps-2">
//                           <img
//                             className="d-block my-2"
//                             src={steps01}
//                             width="72"
//                             alt="Order online"
//                           />
//                           <p className="mb-3 pt-1">
//                             You order your favorite products online
//                           </p>
//                         </div>
//                       </div>
//                       <hr className="d-md-none d-lg-block d-xl-none" />
//                     </div>
//                   </div>
//                   <div className="col-xl-4 col-lg-12 col-md-4 border-end">
//                     <div className="py-3">
//                       <div
//                         className="d-flex align-items-center mx-auto py-3 px-3"
//                         style={{ maxWidth: "362px" }}
//                       >
//                         <div className="display-3 fw-normal opacity-15 me-4">
//                           02
//                         </div>
//                         <div className="ps-2">
//                           <img
//                             className="d-block my-2"
//                             src={steps01}
//                             width="72"
//                             alt="Grocery collected"
//                           />
//                           <p className="mb-3 pt-1">
//                             A personal assistant collects the products from your
//                             list
//                           </p>
//                         </div>
//                       </div>
//                       <hr className="d-md-none d-lg-block d-xl-none" />
//                     </div>
//                   </div>
//                   <div className="col-xl-4 col-lg-12 col-md-4">
//                     <div className="py-3">
//                       <div
//                         className="d-flex align-items-center mx-auto py-3 px-3"
//                         style={{ maxWidth: "362px" }}
//                       >
//                         <div className="display-3 fw-normal opacity-15 me-4">
//                           03
//                         </div>
//                         <div className="ps-2">
//                           <img
//                             className="d-block my-2"
//                             src={steps01}
//                             width="72"
//                             alt="Delivery"
//                           />
//                           <p className="mb-3 pt-1">
//                             We deliver to the door at a time convenient for you
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </section>
//               {/* <!-- Discounted products (Carousel)--> */}
//               <section className="pt-3 pt-md-4">
//                 {/* <!-- Heading--> */}
//                 <div className="d-flex flex-wrap justify-content-between align-items-center pt-1 border-bottom pb-4 mb-4">
//                   <h2 className="h3 mb-0 pt-3 me-3">Discounted products</h2>
//                   <div className="pt-3">
//                     <a
//                       className="btn btn-outline-accent btn-sm"
//                       href="grocery-catalog.html"
//                     >
//                       More products<i className="ci-arrow-right ms-1 me-n1"></i>
//                     </a>
//                   </div>
//                 </div>

//                 {/* <div className="tns-carousel "> */}
//                 <div
//                   className="tns-carousel-inner"
//                   data-carousel-options='{"items": 2, "gutter": 16, "controls": true, "autoHeight": true, "responsive": {"0":{"items":1}, "480":{"items":2}, "720":{"items":3}, "991":{"items":2}, "1140":{"items":3}, "1300":{"items":4}, "1500":{"items":5}}}'
//                 >
//                   {/* <div className="">
//                     <div className="" style={{ width: "100%" }}> */}
//                   {/* <!-- Product--> */}
//                   <div style={{ width: "270px", height: "320px" }}>
//                     <div className="card product-card card-static pb-3">
//                       <span className="badge bg-danger badge-shadow">Sale</span>
//                       <button
//                         className="btn-wishlist btn-sm"
//                         type="button"
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="left"
//                         title="Add to wishlist"
//                       >
//                         <i className="ci-heart"></i>
//                       </button>
//                       <a
//                         className="card-img-top d-block overflow-hidden"
//                         href="grocery-single.html"
//                       >
//                         {/* <img src={product01} alt="Product" /> */}
//                       </a>
//                       <div className="card-body py-2">
//                         <a className="product-meta d-block fs-xs pb-1" href="#">
//                           Fruits and Vegetables
//                         </a>
//                         <h3 className="product-title fs-sm text-truncate">
//                           <a href="grocery-single.html">
//                             Coconut, Indonesia (piece)
//                           </a>
//                         </h3>
//                         <div className="product-price">
//                           <span className="text-accent">
//                             $1.<small>99</small>
//                           </span>
//                           <del className="fs-sm text-muted">
//                             $2.<small>99</small>
//                           </del>
//                         </div>
//                       </div>
//                       <div className="product-floating-btn">
//                         <button
//                           className="btn btn-primary btn-shadow btn-sm"
//                           type="button"
//                         >
//                           +<i className="ci-cart fs-base ms-1"></i>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                   {/* <!-- Product--> */}
//                   <div style={{ width: "270px", height: "320px" }}>
//                     <div className="card product-card card-static pb-3">
//                       <span className="badge bg-danger badge-shadow">Sale</span>
//                       <button
//                         className="btn-wishlist btn-sm"
//                         type="button"
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="left"
//                         title="Add to wishlist"
//                       >
//                         <i className="ci-heart"></i>
//                       </button>
//                       <a
//                         className="card-img-top d-block overflow-hidden"
//                         href="grocery-single.html"
//                       >
//                         <img src={product01} alt="Product" />
//                       </a>
//                       <div className="card-body py-2">
//                         <a className="product-meta d-block fs-xs pb-1" href="#">
//                           Dairy and Eggs
//                         </a>
//                         <h3 className="product-title fs-sm text-truncate">
//                           <a href="grocery-single.html">
//                             Soft Creme Cheese (200g)
//                           </a>
//                         </h3>
//                         <div className="product-price">
//                           <span className="text-accent">
//                             $2.<small>99</small>
//                           </span>
//                           <del className="fs-sm text-muted">
//                             $3.<small>99</small>
//                           </del>
//                         </div>
//                       </div>
//                       <div className="product-floating-btn">
//                         <button
//                           className="btn btn-primary btn-shadow btn-sm"
//                           type="button"
//                         >
//                           +<i className="ci-cart fs-base ms-1"></i>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                   {/* <!-- Product--> */}
//                   <div>
//                     <div className="card product-card card-static pb-3">
//                       <span className="badge bg-danger badge-shadow">Sale</span>
//                       <button
//                         className="btn-wishlist btn-sm"
//                         type="button"
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="left"
//                         title="Add to wishlist"
//                       >
//                         <i className="ci-heart"></i>
//                       </button>
//                       <a
//                         className="card-img-top d-block overflow-hidden"
//                         href="grocery-single.html"
//                       >
//                         <img src={product01} alt="Product" />
//                       </a>
//                       <div className="card-body py-2">
//                         <a className="product-meta d-block fs-xs pb-1" href="#">
//                           Soft Drinks and Juice
//                         </a>
//                         <h3 className="product-title fs-sm text-truncate">
//                           <a href="grocery-single.html">
//                             Pepsi Soda Can (.33ml)
//                           </a>
//                         </h3>
//                         <div className="product-price">
//                           <span className="text-accent">
//                             $1.<small>00</small>
//                           </span>
//                           <del className="fs-sm text-muted">
//                             $1.<small>25</small>
//                           </del>
//                         </div>
//                       </div>
//                       <div className="product-floating-btn">
//                         <button
//                           className="btn btn-primary btn-shadow btn-sm"
//                           type="button"
//                         >
//                           +<i className="ci-cart fs-base ms-1"></i>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                   {/* <!-- Product--> */}
//                   <div>
//                     <div className="card product-card card-static pb-3">
//                       <span className="badge bg-danger badge-shadow">Sale</span>
//                       <button
//                         className="btn-wishlist btn-sm"
//                         type="button"
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="left"
//                         title="Add to wishlist"
//                       >
//                         <i className="ci-heart"></i>
//                       </button>
//                       <a
//                         className="card-img-top d-block overflow-hidden"
//                         href="grocery-single.html"
//                       >
//                         <img src={product01} alt="Product" />
//                       </a>
//                       <div className="card-body py-2">
//                         <a className="product-meta d-block fs-xs pb-1" href="#">
//                           Fruits and Vegetables
//                         </a>
//                         <h3 className="product-title fs-sm text-truncate">
//                           <a href="grocery-single.html">
//                             Fresh Orange, Spain (1kg)
//                           </a>
//                         </h3>
//                         <div className="product-price">
//                           <span className="text-accent">
//                             $1.<small>15</small>
//                           </span>
//                           <del className="fs-sm text-muted">
//                             $1.<small>75</small>
//                           </del>
//                         </div>
//                       </div>
//                       <div className="product-floating-btn">
//                         <button
//                           className="btn btn-primary btn-shadow btn-sm"
//                           type="button"
//                         >
//                           +<i className="ci-cart fs-base ms-1"></i>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                   {/* <!-- Product--> */}
//                   <div>
//                     <div className="card product-card card-static pb-3">
//                       <span className="badge bg-danger badge-shadow">Sale</span>
//                       <button
//                         className="btn-wishlist btn-sm"
//                         type="button"
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="left"
//                         title="Add to wishlist"
//                       >
//                         <i className="ci-heart"></i>
//                       </button>
//                       <a
//                         className="card-img-top d-block overflow-hidden"
//                         href="grocery-single.html"
//                       >
//                         <img src={product01} alt="Product" />
//                       </a>
//                       <div className="card-body py-2">
//                         <a className="product-meta d-block fs-xs pb-1" href="#">
//                           Personal hygiene
//                         </a>
//                         <h3 className="product-title fs-sm text-truncate">
//                           <a href="grocery-single.html">
//                             Moisture Body Lotion (250ml)
//                           </a>
//                         </h3>
//                         <div className="product-price">
//                           <span className="text-accent">
//                             $4.<small>20</small>
//                           </span>
//                           <del className="fs-sm text-muted">
//                             $5.<small>99</small>
//                           </del>
//                         </div>
//                       </div>
//                       <div className="product-floating-btn">
//                         <button
//                           className="btn btn-primary btn-shadow btn-sm"
//                           type="button"
//                         >
//                           +<i className="ci-cart fs-base ms-1"></i>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                   {/* <!-- Product--> */}
//                   <div>
//                     <div className="card product-card card-static pb-3">
//                       <span className="badge bg-danger badge-shadow">Sale</span>
//                       <button
//                         className="btn-wishlist btn-sm"
//                         type="button"
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="left"
//                         title="Add to wishlist"
//                       >
//                         <i className="ci-heart"></i>
//                       </button>
//                       <a
//                         className="card-img-top d-block overflow-hidden"
//                         href="grocery-single.html"
//                       >
//                         <img src={product01} alt="Product" />
//                       </a>
//                       <div className="card-body py-2">
//                         <a className="product-meta d-block fs-xs pb-1" href="#">
//                           Snacks, Sweets and Chips
//                         </a>
//                         <h3 className="product-title fs-sm text-truncate">
//                           <a href="grocery-single.html">
//                             Nut Chocolate Paste (750g)
//                           </a>
//                         </h3>
//                         <div className="product-price">
//                           <span className="text-accent">
//                             $6.<small>50</small>
//                           </span>
//                           <del className="fs-sm text-muted">
//                             $7.<small>99</small>
//                           </del>
//                         </div>
//                       </div>
//                       <div className="product-floating-btn">
//                         <button
//                           className="btn btn-primary btn-shadow btn-sm"
//                           type="button"
//                         >
//                           +<i className="ci-cart fs-base ms-1"></i>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                   {/* <!-- Product--> */}
//                   <div>
//                     <div className="card product-card card-static pb-3">
//                       <span className="badge bg-danger badge-shadow">Sale</span>
//                       <button
//                         className="btn-wishlist btn-sm"
//                         type="button"
//                         data-bs-toggle="tooltip"
//                         data-bs-placement="left"
//                         title="Add to wishlist"
//                       >
//                         <i className="ci-heart"></i>
//                       </button>
//                       <a
//                         className="card-img-top d-block overflow-hidden"
//                         href="grocery-single.html"
//                       >
//                         <img src={product01} alt="Product" />
//                       </a>
//                       <div className="card-body py-2">
//                         <a className="product-meta d-block fs-xs pb-1" href="#">
//                           Dairy and Eggs
//                         </a>
//                         <h3 className="product-title fs-sm text-truncate">
//                           <a href="grocery-single.html">
//                             Mozzarella Mini Cheese
//                           </a>
//                         </h3>
//                         <div className="product-price">
//                           <span className="text-accent">
//                             $3.<small>50</small>
//                           </span>
//                           <del className="fs-sm text-muted">
//                             $4.<small>99</small>
//                           </del>
//                         </div>
//                       </div>
//                       <div className="product-floating-btn">
//                         <button
//                           className="btn btn-primary btn-shadow btn-sm"
//                           type="button"
//                         >
//                           +<i className="ci-cart fs-base ms-1"></i>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 {/* </div> */}
//               </section>
//               {/* <!-- Bestsellers (Carousel)--> */}
//               <section className="pt-5 pb-4">
//                 {/* <!-- Heading--> */}
//                 <div className="d-flex flex-wrap justify-content-between align-items-center pt-1 border-bottom pb-4 mb-4">
//                   <h2 className="h3 mb-0 pt-3 me-3">Bestsellers</h2>
//                   <div className="pt-3">
//                     <a
//                       className="btn btn-outline-accent btn-sm"
//                       href="grocery-catalog.html"
//                     >
//                       More products<i className="ci-arrow-right ms-1 me-n1"></i>
//                     </a>
//                   </div>
//                 </div>
//                 <div className="tns-carousel tns-controls-static tns-controls-outside tns-dots-enabled pt-2">
//                   <div
//                     className="tns-carousel-inner"
//                     data-carousel-options='{"items": 2, "gutter": 16, "controls": true, "autoHeight": true, "responsive": {"0":{"items":1}, "480":{"items":2}, "720":{"items":3}, "991":{"items":2}, "1140":{"items":3}, "1300":{"items":4}, "1500":{"items":5}}}'
//                   >
//                     {/* <!-- Product--> */}
//                     <div>
//                       <div className="card product-card card-static pb-3">
//                         <button
//                           className="btn-wishlist btn-sm"
//                           type="button"
//                           data-bs-toggle="tooltip"
//                           data-bs-placement="left"
//                           title="Add to wishlist"
//                         >
//                           <i className="ci-heart"></i>
//                         </button>
//                         <a
//                           className="card-img-top d-block overflow-hidden"
//                           href="grocery-single.html"
//                         >
//                           <img src={product01} alt="Product" />
//                         </a>
//                         <div className="card-body py-2">
//                           <a
//                             className="product-meta d-block fs-xs pb-1"
//                             href="#"
//                           >
//                             Dairy and Eggs
//                           </a>
//                           <h3 className="product-title fs-sm text-truncate">
//                             <a href="grocery-single.html">
//                               Mozzarella Cheese (125g)
//                             </a>
//                           </h3>
//                           <div className="product-price">
//                             <span className="text-accent">
//                               $4.<small>30</small>
//                             </span>
//                           </div>
//                         </div>
//                         <div className="product-floating-btn">
//                           <button
//                             className="btn btn-primary btn-shadow btn-sm"
//                             type="button"
//                           >
//                             +<i className="ci-cart fs-base ms-1"></i>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     {/* <!-- Product--> */}
//                     <div>
//                       <div className="card product-card card-static pb-3">
//                         <button
//                           className="btn-wishlist btn-sm"
//                           type="button"
//                           data-bs-toggle="tooltip"
//                           data-bs-placement="left"
//                           title="Add to wishlist"
//                         >
//                           <i className="ci-heart"></i>
//                         </button>
//                         <a
//                           className="card-img-top d-block overflow-hidden"
//                           href="grocery-single.html"
//                         >
//                           <img src="img/grocery/catalog/09.jpg" alt="Product" />
//                         </a>
//                         <div className="card-body py-2">
//                           <a
//                             className="product-meta d-block fs-xs pb-1"
//                             href="#"
//                           >
//                             Personal hygiene
//                           </a>
//                           <h3 className="product-title fs-sm text-truncate">
//                             <a href="grocery-single.html">
//                               Men’s Shampoo (400ml)
//                             </a>
//                           </h3>
//                           <div className="product-price">
//                             <span className="text-accent">
//                               $5.<small>99</small>
//                             </span>
//                           </div>
//                         </div>
//                         <div className="product-floating-btn">
//                           <button
//                             className="btn btn-primary btn-shadow btn-sm"
//                             type="button"
//                           >
//                             +<i className="ci-cart fs-base ms-1"></i>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     {/* <!-- Product--> */}
//                     <div>
//                       <div className="card product-card card-static pb-3">
//                         <button
//                           className="btn-wishlist btn-sm"
//                           type="button"
//                           data-bs-toggle="tooltip"
//                           data-bs-placement="left"
//                           title="Add to wishlist"
//                         >
//                           <i className="ci-heart"></i>
//                         </button>
//                         <a
//                           className="card-img-top d-block overflow-hidden"
//                           href="grocery-single.html"
//                         >
//                           <img src="img/grocery/catalog/10.jpg" alt="Product" />
//                         </a>
//                         <div className="card-body py-2">
//                           <a
//                             className="product-meta d-block fs-xs pb-1"
//                             href="#"
//                           >
//                             Meat and Poultry
//                           </a>
//                           <h3 className="product-title fs-sm text-truncate">
//                             <a href="grocery-single.html">
//                               Frozen Oven-ready Poultry
//                             </a>
//                           </h3>
//                           <div className="product-price">
//                             <span className="text-accent">
//                               $12.<small>00</small>
//                             </span>
//                           </div>
//                         </div>
//                         <div className="product-floating-btn">
//                           <button
//                             className="btn btn-primary btn-shadow btn-sm"
//                             type="button"
//                           >
//                             +<i className="ci-cart fs-base ms-1"></i>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     {/* <!-- Product--> */}
//                     <div>
//                       <div className="card product-card card-static pb-3">
//                         <button
//                           className="btn-wishlist btn-sm"
//                           type="button"
//                           data-bs-toggle="tooltip"
//                           data-bs-placement="left"
//                           title="Add to wishlist"
//                         >
//                           <i className="ci-heart"></i>
//                         </button>
//                         <a
//                           className="card-img-top d-block overflow-hidden"
//                           href="grocery-single.html"
//                         >
//                           <img src="img/grocery/catalog/11.jpg" alt="Product" />
//                         </a>
//                         <div className="card-body py-2">
//                           <a
//                             className="product-meta d-block fs-xs pb-1"
//                             href="#"
//                           >
//                             Snacks, Sweets and Chips
//                           </a>
//                           <h3 className="product-title fs-sm text-truncate">
//                             <a href="grocery-single.html">
//                               Dark Chocolate with Nuts
//                             </a>
//                           </h3>
//                           <div className="product-price">
//                             <span className="text-accent">
//                               $2.<small>50</small>
//                             </span>
//                           </div>
//                         </div>
//                         <div className="product-floating-btn">
//                           <button
//                             className="btn btn-primary btn-shadow btn-sm"
//                             type="button"
//                           >
//                             +<i className="ci-cart fs-base ms-1"></i>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     {/* <!-- Product--> */}
//                     <div>
//                       <div className="card product-card card-static pb-3">
//                         <button
//                           className="btn-wishlist btn-sm"
//                           type="button"
//                           data-bs-toggle="tooltip"
//                           data-bs-placement="left"
//                           title="Add to wishlist"
//                         >
//                           <i className="ci-heart"></i>
//                         </button>
//                         <a
//                           className="card-img-top d-block overflow-hidden"
//                           href="grocery-single.html"
//                         >
//                           <img src="img/grocery/catalog/12.jpg" alt="Product" />
//                         </a>
//                         <div className="card-body py-2">
//                           <a
//                             className="product-meta d-block fs-xs pb-1"
//                             href="#"
//                           >
//                             Canned Food and Oil
//                           </a>
//                           <h3 className="product-title fs-sm text-truncate">
//                             <a href="grocery-single.html">
//                               Corn Oil Bottle (500ml)
//                             </a>
//                           </h3>
//                           <div className="product-price">
//                             <span className="text-accent">
//                               $3.<small>10</small>
//                             </span>
//                           </div>
//                         </div>
//                         <div className="product-floating-btn">
//                           <button
//                             className="btn btn-primary btn-shadow btn-sm"
//                             type="button"
//                           >
//                             +<i className="ci-cart fs-base ms-1"></i>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     {/* <!-- Product--> */}
//                     <div>
//                       <div className="card product-card card-static pb-3">
//                         <button
//                           className="btn-wishlist btn-sm"
//                           type="button"
//                           data-bs-toggle="tooltip"
//                           data-bs-placement="left"
//                           title="Add to wishlist"
//                         >
//                           <i className="ci-heart"></i>
//                         </button>
//                         <a
//                           className="card-img-top d-block overflow-hidden"
//                           href="grocery-single.html"
//                         >
//                           <img src="img/grocery/catalog/13.jpg" alt="Product" />
//                         </a>
//                         <div className="card-body py-2">
//                           <a
//                             className="product-meta d-block fs-xs pb-1"
//                             href="#"
//                           >
//                             Fish and Seafood
//                           </a>
//                           <h3 className="product-title fs-sm text-truncate">
//                             <a href="grocery-single.html">
//                               Steak Salmon Fillet (1kg)
//                             </a>
//                           </h3>
//                           <div className="product-price">
//                             <span className="text-accent">
//                               $17.<small>99</small>
//                             </span>
//                           </div>
//                         </div>
//                         <div className="product-floating-btn">
//                           <button
//                             className="btn btn-primary btn-shadow btn-sm"
//                             type="button"
//                           >
//                             +<i className="ci-cart fs-base ms-1"></i>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     {/* <!-- Product--> */}
//                     <div>
//                       <div className="card product-card card-static pb-3">
//                         <button
//                           className="btn-wishlist btn-sm"
//                           type="button"
//                           data-bs-toggle="tooltip"
//                           data-bs-placement="left"
//                           title="Add to wishlist"
//                         >
//                           <i className="ci-heart"></i>
//                         </button>
//                         <a
//                           className="card-img-top d-block overflow-hidden"
//                           href="grocery-single.html"
//                         >
//                           <img src="img/grocery/catalog/14.jpg" alt="Product" />
//                         </a>
//                         <div className="card-body py-2">
//                           <a
//                             className="product-meta d-block fs-xs pb-1"
//                             href="#"
//                           >
//                             Canned Food and Oil
//                           </a>
//                           <h3 className="product-title fs-sm text-truncate">
//                             <a href="grocery-single.html">
//                               Sardine in Tomato Sauce (105g)
//                             </a>
//                           </h3>
//                           <div className="product-price">
//                             <span className="text-accent">
//                               $3.<small>25</small>
//                             </span>
//                           </div>
//                         </div>
//                         <div className="product-floating-btn">
//                           <button
//                             className="btn btn-primary btn-shadow btn-sm"
//                             type="button"
//                           >
//                             +<i className="ci-cart fs-base ms-1"></i>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </section>
//               {/* <!-- Reviews--> */}
//               <section className="py-5 bg-light rounded-3 my-4 my-md-5 px-3 px-sm-4">
//                 <h2 className="h3 py-4 text-center">Customer reviews</h2>
//                 <div className="tns-carousel mb-3">
//                   <div
//                     className="tns-carousel-inner"
//                     data-carousel-options='{"items": 2, "gutter": 20, "controls": false, "autoplay": true, "autoplayTimeout": 5000, "responsive": {"0":{"items":1}, "576":{"items":2},"1200":{"items":3},"1560":{"items":4}}}'
//                   >
//                     <blockquote className="mb-2">
//                       <div className="card border-0">
//                         <div className="card-body px-3 fs-md text-muted">
//                           <div className="mb-2">
//                             <div className="star-rating">
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star"></i>
//                             </div>
//                           </div>
//                           Lorem ipsum dolor sit amet, quia non consectetur
//                           adipiscing elit, sed do eiusmod tempor incididunt ut
//                           labore et dolore magna aliqua porro quisquam est.
//                         </div>
//                       </div>
//                       <footer className="d-flex justify-content-center align-items-center pt-4">
//                         <img
//                           className="rounded-circle"
//                           src="img/testimonials/03.jpg"
//                           width="50"
//                           alt="Richard Davis"
//                         />
//                         <div className="ps-3">
//                           <h6 className="fs-sm mb-n1">Richard Davis</h6>
//                           <span className="fs-ms text-muted opacity-75">
//                             Feb 14, 2020
//                           </span>
//                         </div>
//                       </footer>
//                     </blockquote>
//                     <blockquote className="mb-2">
//                       <div className="card border-0">
//                         <div className="card-body px-3 fs-md text-muted">
//                           <div className="mb-2">
//                             <div className="star-rating">
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                             </div>
//                           </div>
//                           Lorem ipsum dolor sit amet, quia non consectetur
//                           adipiscing elit, sed do eiusmod tempor incididunt ut
//                           labore et dolore magna aliqua porro quisquam est.
//                         </div>
//                       </div>
//                       <footer className="d-flex justify-content-center align-items-center pt-4">
//                         <img
//                           className="rounded-circle"
//                           src="img/testimonials/04.jpg"
//                           width="50"
//                           alt="Laura Willson"
//                         />
//                         <div className="ps-3">
//                           <h6 className="fs-sm mb-n1">Laura Willson</h6>
//                           <span className="fs-ms text-muted opacity-75">
//                             Feb 05, 2020
//                           </span>
//                         </div>
//                       </footer>
//                     </blockquote>
//                     <blockquote className="mb-2">
//                       <div className="card border-0">
//                         <div className="card-body px-3 fs-md text-muted">
//                           <div className="mb-2">
//                             <div className="star-rating">
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star"></i>
//                               <i className="star-rating-icon ci-star"></i>
//                             </div>
//                           </div>
//                           Lorem ipsum dolor sit amet, quia non consectetur
//                           adipiscing elit, sed do eiusmod tempor incididunt ut
//                           labore et dolore magna aliqua porro quisquam est.
//                         </div>
//                       </div>
//                       <footer className="d-flex justify-content-center align-items-center pt-4">
//                         <img
//                           className="rounded-circle"
//                           src="img/testimonials/01.jpg"
//                           width="50"
//                           alt="Mary Grant"
//                         />
//                         <div className="ps-3">
//                           <h6 className="fs-sm mb-n1">Mary Alice Grant</h6>
//                           <span className="fs-ms text-muted opacity-75">
//                             Jan 27, 2020
//                           </span>
//                         </div>
//                       </footer>
//                     </blockquote>
//                     <blockquote className="mb-2">
//                       <div className="card border-0">
//                         <div className="card-body px-3 fs-md text-muted">
//                           <div className="mb-2">
//                             <div className="star-rating">
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star"></i>
//                             </div>
//                           </div>
//                           Lorem ipsum dolor sit amet, quia non consectetur
//                           adipiscing elit, sed do eiusmod tempor incididunt ut
//                           labore et dolore magna aliqua porro quisquam est.
//                         </div>
//                       </div>
//                       <footer className="d-flex justify-content-center align-items-center pt-4">
//                         <img
//                           className="rounded-circle"
//                           src="img/shop/reviews/01.jpg"
//                           width="50"
//                           alt="Rafael Marquez"
//                         />
//                         <div className="ps-3">
//                           <h6 className="fs-sm mb-n1">Rafael Marquez</h6>
//                           <span className="fs-ms text-muted opacity-75">
//                             Dec 19, 2020
//                           </span>
//                         </div>
//                       </footer>
//                     </blockquote>
//                     <blockquote className="mb-2">
//                       <div className="card border-0">
//                         <div className="card-body px-3 fs-md text-muted">
//                           <div className="mb-2">
//                             <div className="star-rating">
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                             </div>
//                           </div>
//                           Lorem ipsum dolor sit amet, quia non consectetur
//                           adipiscing elit, sed do eiusmod tempor incididunt ut
//                           labore et dolore magna aliqua porro quisquam est.
//                         </div>
//                       </div>
//                       <footer className="d-flex justify-content-center align-items-center pt-4">
//                         <img
//                           className="rounded-circle"
//                           src="img/testimonials/02.jpg"
//                           width="50"
//                           alt="Adrian Lewis"
//                         />
//                         <div className="ps-3">
//                           <h6 className="fs-sm mb-n1">Adrian Lewis</h6>
//                           <span className="fs-ms text-muted opacity-75">
//                             Dec 13, 2020
//                           </span>
//                         </div>
//                       </footer>
//                     </blockquote>
//                     <blockquote className="mb-2">
//                       <div className="card border-0">
//                         <div className="card-body px-3 fs-md text-muted">
//                           <div className="mb-2">
//                             <div className="star-rating">
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star-filled active"></i>
//                               <i className="star-rating-icon ci-star"></i>
//                               <i className="star-rating-icon ci-star"></i>
//                             </div>
//                           </div>
//                           Lorem ipsum dolor sit amet, quia non consectetur
//                           adipiscing elit, sed do eiusmod tempor incididunt ut
//                           labore et dolore magna aliqua porro quisquam est.
//                         </div>
//                       </div>
//                       <footer className="d-flex justify-content-center align-items-center pt-4">
//                         <img
//                           className="rounded-circle"
//                           src="img/shop/reviews/03.jpg"
//                           width="50"
//                           alt="Daniel Adams"
//                         />
//                         <div className="ps-3">
//                           <h6 className="fs-sm mb-n1">Daniel Adams</h6>
//                           <span className="fs-ms text-muted opacity-75">
//                             Dec 04, 2020
//                           </span>
//                         </div>
//                       </footer>
//                     </blockquote>
//                   </div>
//                 </div>
//               </section>
//               <div className="pb-3"></div>
//             </div>
//           </section>
//           {/* <!-- Footer--> */}
//           <footer className="footer bg-dark pt-5">
//             <div className="px-lg-3 pt-2 pb-4">
//               <div className="mx-auto px-3" style={{ maxWidth: "80rem" }}>
//                 <div className="row">
//                   <div className="col-xl-2 col-lg-3 col-sm-4 pb-2 mb-4">
//                     <div className="mt-n1">
//                       <a className="d-inline-block align-middle" href="#">
//                         <img
//                           className="d-block mb-4"
//                           src="img/footer-logo-light.png"
//                           width="117"
//                           alt="BuyersCart"
//                         />
//                       </a>
//                     </div>
//                     <div className="btn-group dropdown disable-autohide">
//                       <button
//                         className="btn btn-outline-light border-light btn-sm dropdown-toggle px-2"
//                         type="button"
//                         data-bs-toggle="dropdown"
//                       >
//                         <img
//                           className="me-2"
//                           src="img/flags/en.png"
//                           width="20"
//                           alt="English"
//                         />
//                         Eng / $
//                       </button>
//                       <ul className="dropdown-menu my-1">
//                         <li className="dropdown-item">
//                           <select className="form-select form-select-sm">
//                             <option value="usd">$ USD</option>
//                             <option value="eur">€ EUR</option>
//                             <option value="ukp">£ UKP</option>
//                             <option value="jpy">¥ JPY</option>
//                           </select>
//                         </li>
//                         <li>
//                           <a className="dropdown-item pb-1" href="#">
//                             <img
//                               className="me-2"
//                               src="img/flags/fr.png"
//                               width="20"
//                               alt="Français"
//                             />
//                             Français
//                           </a>
//                         </li>
//                         <li>
//                           <a className="dropdown-item pb-1" href="#">
//                             <img
//                               className="me-2"
//                               src="img/flags/de.png"
//                               width="20"
//                               alt="Deutsch"
//                             />
//                             Deutsch
//                           </a>
//                         </li>
//                         <li>
//                           <a className="dropdown-item" href="#">
//                             <img
//                               className="me-2"
//                               src="img/flags/it.png"
//                               width="20"
//                               alt="Italiano"
//                             />
//                             Italiano
//                           </a>
//                         </li>
//                       </ul>
//                     </div>
//                   </div>
//                   <div className="col-xl-3 col-lg-4 col-sm-4">
//                     <div className="widget widget-links widget-light pb-2 mb-4">
//                       <h3 className="widget-title text-light">
//                         Product catalog
//                       </h3>
//                       <ul className="widget-list">
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Special offers
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Bakery
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Fruits and Vegetables
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Dairy and Eggs
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Meat and Poultry
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Fish and Seafood
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Sauces and Spices
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Canned Food and Oil
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Alcoholic Beverages
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Soft Drinks and Juice
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Packets, Cereals and Poultry
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Frozen
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Personal hygiene
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Kitchenware
//                           </a>
//                         </li>
//                       </ul>
//                     </div>
//                   </div>
//                   <div className="col-xl-3 col-lg-4 col-sm-4">
//                     <div className="widget widget-links widget-light pb-2 mb-4">
//                       <h3 className="widget-title text-light">Company</h3>
//                       <ul className="widget-list">
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             About us
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Store locator
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Careers at Cartzilla
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Contacts
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Help center
//                           </a>
//                         </li>
//                         <li className="widget-list-item">
//                           <a className="widget-list-link" href="#">
//                             Actions and News
//                           </a>
//                         </li>
//                       </ul>
//                     </div>
//                     <div className="widget widget-light pb-2 mb-4">
//                       <h3 className="widget-title text-light">Follow us</h3>
//                       <a
//                         className="btn-social bs-light bs-twitter me-2 mb-2"
//                         href="#"
//                       >
//                         <i className="ci-twitter"></i>
//                       </a>
//                       <a
//                         className="btn-social bs-light bs-facebook me-2 mb-2"
//                         href="#"
//                       >
//                         <i className="ci-facebook"></i>
//                       </a>
//                       <a
//                         className="btn-social bs-light bs-instagram me-2 mb-2"
//                         href="#"
//                       >
//                         <i className="ci-instagram"></i>
//                       </a>
//                       <a
//                         className="btn-social bs-light bs-youtube me-2 mb-2"
//                         href="#"
//                       >
//                         <i className="ci-youtube"></i>
//                       </a>
//                     </div>
//                   </div>
//                   <div className="col-xl-4 col-sm-8">
//                     <div className="widget pb-2 mb-4">
//                       <h3 className="widget-title text-light pb-1">
//                         Stay informed
//                       </h3>
//                       <form
//                         className="subscription-form validate"
//                         action="https://studio.us12.list-manage.com/subscribe/post?u=c7103e2c981361a6639545bd5&amp;amp;id=29ca296126"
//                         method="post"
//                         name="mc-embedded-subscribe-form"
//                         target="_blank"
//                         noValidate
//                       >
//                         <div className="input-group flex-nowrap">
//                           <i className="ci-mail position-absolute top-50 translate-middle-y text-muted fs-base ms-3"></i>
//                           <input
//                             className="form-control rounded-start"
//                             type="email"
//                             name="EMAIL"
//                             placeholder="Your email"
//                             required
//                           />
//                           <button
//                             className="btn btn-primary"
//                             type="submit"
//                             name="subscribe"
//                           >
//                             Subscribe*
//                           </button>
//                         </div>
//                         {/* <!-- real people should not fill this in and expect good things - do not remove this or risk form bot signups--> */}
//                         <div
//                           style={{ position: "absolute", left: "-5000px" }}
//                           aria-hidden="true"
//                         >
//                           <input
//                             className="subscription-form-antispam"
//                             type="text"
//                             name="b_c7103e2c981361a6639545bd5_29ca296126"
//                             tabIndex="-1"
//                           />
//                         </div>
//                         <div className="form-text text-light opacity-50">
//                           *Subscribe to our newsletter to receive early discount
//                           offers, updates and new products info.
//                         </div>
//                         <div className="subscription-status"></div>
//                       </form>
//                     </div>
//                     <div className="widget pb-2 mb-4">
//                       <h3 className="widget-title text-light pb-1">
//                         Download our app
//                       </h3>
//                       <div className="d-flex flex-wrap">
//                         <div className="me-2 mb-2">
//                           <a
//                             className="btn-market btn-apple"
//                             href="#"
//                             role="button"
//                           >
//                             <span className="btn-market-subtitle">
//                               Download on the
//                             </span>
//                             <span className="btn-market-title">App Store</span>
//                           </a>
//                         </div>
//                         <div className="mb-2">
//                           <a
//                             className="btn-market btn-google"
//                             href="#"
//                             role="button"
//                           >
//                             <span className="btn-market-subtitle">
//                               Download on the
//                             </span>
//                             <span className="btn-market-title">
//                               Google Play
//                             </span>
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="bg-darker px-lg-3 py-3">
//               <div
//                 className="d-sm-flex justify-content-between align-items-center mx-auto px-3"
//                 style={{ maxWidth: "80rem" }}
//               >
//                 <div className="fs-xs text-light opacity-50 text-center text-sm-start py-3">
//                   © All rights reserved. Made by{" "}
//                   <a
//                     className="text-light"
//                     href="https://createx.studio/"
//                     target="_blank"
//                     rel="noopener"
//                   >
//                     Createx Studio
//                   </a>
//                 </div>
//                 <div className="py-3">
//                   <img
//                     className="d-block mx-auto mx-sm-start"
//                     src="img/cards-alt.png"
//                     width="187"
//                     alt="Payment methods"
//                   />
//                 </div>
//               </div>
//             </div>
//           </footer>
//         </main>
//       </>
//     );
//   }
// }
