import React, { Component } from "react";
import Background from "assets/img/intro/intro-hero.jpg";
import slide01 from "assets/img/slider/slide01.jpg";
import slide02 from "assets/img/slider/slide02.jpg";
import slide022 from "assets/img/slider/slide022.jpg";
import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
import LoginScreen from "screens/LoginScreen/LoginScreen";
import { Grid, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
export default class HomeScreen extends Component {

  render() {

    return (
      <>
        {/* <!-- Page--> */}
        <main className=''>
          <section className="ps-lg-4 pe-lg-3 pt-4">
            <div className="px-3 pt-2">
              {/* <!-- Page title + breadcrumb--> */}
              {/* <!-- Content--> */}
              {/* <!-- Slider--> */}

              <div className="card" data-background="image" style={{
                backgroundImage: `url(${slide022})`,
                backgroundPosition: 'right',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                height: '500px'
              }}>
                <div className="card-body">
                  <div
                    className="rounded-3 px-md-5 text-center text-xl-start"
                  // style={{ backgroundColor: "#59c879" }}
                  >
                    <div
                      className="d-xl-flex justify-content-between align-items-center px-4 px-sm-5 mx-auto"
                      style={{ maxWidth: "1226px" }}
                    >
                      <div
                        className="py-5 me-xl-4 mx-auto mx-xl-0"
                        style={{ maxWidth: "1200px" }}
                      >
                        <h2 className="h1 text-light">
                          Get products directly from rural manufacturers
                        </h2>
                        <p className="text-light pb-4">
                        </p>
                        <h5 className="text-light pb-3">
                          Take a look at Customisable gift and etc.
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* carousel */}
              {/* <div id="carouselExampleInterval" className="carousel slide carousel-fade" data-ride="carousel">
                <div className="carousel-inner">
                  <div className="carousel-item active" data-interval="10000">

                    <div>
                      <div
                        className="rounded-3 px-md-5 text-center text-xl-start"
                        style={{ backgroundColor: "#59c879" }}
                      >
                        <div
                          className="d-xl-flex justify-content-between align-items-center px-4 px-sm-5 mx-auto"
                          style={{ maxWidth: "1226px" }}
                        >
                          <div
                            className="py-5 me-xl-4 mx-auto mx-xl-0"
                            style={{ maxWidth: "490px" }}
                          >
                            <h2 className="h1 text-light">
                              Fresh Foods a Click Away
                            </h2>
                            <p className="text-light pb-4">
                              Order any goods from our store online and we deliver
                              them to your door at a time convenient for you.
                            </p>
                            <h5 className="text-light pb-3">
                              On the go? Try our mobile app
                            </h5>
                            <div className="d-flex flex-wrap justify-content-center justify-content-xl-start">
                              <a
                                className="btn-market btn-apple me-2 mb-2"
                                href="#"
                                role="button"
                              >
                                <span className="btn-market-subtitle">
                                  Download on the
                                </span>
                                <span className="btn-market-title">
                                  App Store
                                </span>
                              </a>
                              <a
                                className="btn-market btn-google mb-2"
                                href="#"
                                role="button"
                              >
                                <span className="btn-market-subtitle">
                                  Download on the
                                </span>
                                <span className="btn-market-title">
                                  Google Play
                                </span>
                              </a>
                            </div>
                          </div>
                          <div>
                            <img src={slide01} alt="Image" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="carousel-item" data-interval="2000">
                    <div>
                      <div
                        className="rounded-3 px-md-5 text-center text-xl-start"
                        style={{ backgroundColor: "#1a6fb0" }}
                      >
                        <div
                          className="d-xl-flex justify-content-between align-items-center px-4 px-sm-5 mx-auto"
                          style={{ maxWidth: "1226px" }}
                        >
                          <div
                            className="py-5 me-xl-4 mx-auto mx-xl-0"
                            style={{ maxWidth: "490px" }}
                          >
                            <h2 className="h1 text-light">
                              24/7 Delivery Service
                            </h2>
                            <p className="text-light pb-4">
                              Order any goods from our store online and we deliver
                              them to your door at a time convenient for you.
                            </p>
                            <h5 className="text-light pb-3">
                              On the go? Try our mobile app
                            </h5>
                            <div className="d-flex flex-wrap justify-content-center justify-content-xl-start">
                              <a
                                className="btn-market btn-apple me-2 mb-2"
                                href="#"
                                role="button"
                              >
                                <span className="btn-market-subtitle">
                                  Download on the
                                </span>
                                <span className="btn-market-title">
                                  App Store
                                </span>
                              </a>
                              <a
                                className="btn-market btn-google mb-2"
                                href="#"
                                role="button"
                              >
                                <span className="btn-market-subtitle">
                                  Download on the
                                </span>
                                <span className="btn-market-title">
                                  Google Play
                                </span>
                              </a>
                            </div>
                          </div>
                          <div>
                            <img src={slide02} alt="Image" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <a className="carousel-control-prev" href="#carouselExampleInterval" role="button" data-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="sr-only">Previous</span>
                </a>
                <a className="carousel-control-next" href="#carouselExampleInterval" role="button" data-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="sr-only">Next</span>
                </a>
              </div> */}

              {/* <!-- How it works--> */}
              <section className="container pt-4 mb-4 mb-md-5">
                <h2 className="h3 text-center mb-grid-gutter pt-2">
                  How it works?
                </h2>
                <div className="row g-0 bg-light rounded-3">
                  <div className="col-xl-4 col-lg-12 col-md-4 border-end">
                    <div className="py-3">
                      <div
                        className="d-flex align-items-center mx-auto py-3 px-3"
                        style={{ maxWidth: "362px" }}
                      >
                        <div className="display-3 fw-normal opacity-15 me-4">
                          01
                        </div>
                        <div className="ps-2">
                          <img
                            className="d-block my-2"
                            src={steps01}
                            width="72"
                            alt="Order online"
                          />
                          <p className="mb-3 pt-1">
                            You order your favorite products online
                          </p>
                        </div>
                      </div>
                      <hr className="d-md-none d-lg-block d-xl-none" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-lg-12 col-md-4 border-end">
                    <div className="py-3">
                      <div
                        className="d-flex align-items-center mx-auto py-3 px-3"
                        style={{ maxWidth: "362px" }}
                      >
                        <div className="display-3 fw-normal opacity-15 me-4">
                          02
                        </div>
                        <div className="ps-2">
                          <img
                            className="d-block my-2"
                            src={steps01}
                            width="72"
                            alt="Grocery collected"
                          />
                          <p className="mb-3 pt-1">
                            Manufacturer collects the products from your list
                          </p>
                        </div>
                      </div>
                      <hr className="d-md-none d-lg-block d-xl-none" />
                    </div>
                  </div>
                  <div className="col-xl-4 col-lg-12 col-md-4">
                    <div className="py-3">
                      <div
                        className="d-flex align-items-center mx-auto py-3 px-3"
                        style={{ maxWidth: "362px" }}
                      >
                        <div className="display-3 fw-normal opacity-15 me-4">
                          03
                        </div>
                        <div className="ps-2">
                          <img
                            className="d-block my-2"
                            src={steps01}
                            width="72"
                            alt="Delivery"
                          />
                          <p className="mb-3 pt-1">
                            We deliver to the door at a time convenient for you
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* <!-- Products grid (Trending products)--> */}
              <section className="container pt-5">
                {/* <!-- Heading--> */}
                <div className="d-flex flex-wrap justify-content-between align-items-center pt-1 border-bottom pb-4 mb-4">
                  <h2 className="h3 mb-0 pt-3 me-2">Trending products</h2>
                  <div className="pt-3"><a className="btn btn-outline-accent btn-sm" href="shop-grid-ls.html">More products<i className="ci-arrow-right ms-1 me-n1"></i></a></div>
                </div>
                {/* <!-- Grid--> */}
                <div className="row pt-2 mx-n2">
                  {/* <!-- Product--> */}
                  <div className="col-lg-3 col-md-4 col-sm-6 px-2 mb-4">
                    <div className="card product-card">
                      <div className="product-card-actions d-flex align-items-center"><a className="btn-action nav-link-style me-2" href="#"><i className="ci-compare me-1"></i>Compare</a>
                        <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                      </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="img/shop/catalog/62.jpg" alt="Product" /></a>
                      <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Wearable Electronics</a>
                        <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Fitness GPS Smart Watch</a></h3>
                        <div className="d-flex justify-content-between">
                          <div className="product-price"><span className="text-accent">$317.<small>40</small></span></div>
                          <div className="star-rating"><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-half active"></i><i className="star-rating-icon ci-star"></i><i className="star-rating-icon ci-star"></i>
                          </div>
                        </div>
                      </div>
                      <div className="card-body card-body-hidden">
                        <button className="btn btn-primary btn-sm d-block w-100 mb-2" type="button"><i className="ci-cart fs-sm me-1"></i>Add to Cart</button>
                        <div className="text-center"><a className="nav-link-style fs-ms" href="#quick-view-electro" data-bs-toggle="modal"><i className="ci-eye align-middle me-1"></i>Quick view</a></div>
                      </div>
                    </div>
                    <hr className="d-sm-none" />
                  </div>
                  {/* <!-- Product--> */}
                  <div className="col-lg-3 col-md-4 col-sm-6 px-2 mb-4">
                    <div className="card product-card">
                      <div className="product-card-actions d-flex align-items-center"><a className="btn-action nav-link-style me-2" href="#"><i className="ci-compare me-1"></i>Compare</a>
                        <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                      </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="img/shop/catalog/63.jpg" alt="Product" /></a>
                      <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Smartphones</a>
                        <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Popular Smartphone 128GB</a></h3>
                        <div className="d-flex justify-content-between">
                          <div className="product-price"><span className="text-accent">$965.<small>00</small></span></div>
                          <div className="star-rating"><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i>
                          </div>
                        </div>
                      </div>
                      <div className="card-body card-body-hidden">
                        <button className="btn btn-primary btn-sm d-block w-100 mb-2" type="button"><i className="ci-cart fs-sm me-1"></i>Add to Cart</button>
                        <div className="text-center"><a className="nav-link-style fs-ms" href="#quick-view-electro" data-bs-toggle="modal"><i className="ci-eye align-middle me-1"></i>Quick view</a></div>
                      </div>
                    </div>
                    <hr className="d-sm-none" />
                  </div>
                  {/* <!-- Product--> */}
                  <div className="col-lg-3 col-md-4 col-sm-6 px-2 mb-4">
                    <div className="card product-card"><span className="badge bg-info badge-shadow">New</span>
                      <div className="product-card-actions d-flex align-items-center"><a className="btn-action nav-link-style me-2" href="#"><i className="ci-compare me-1"></i>Compare</a>
                        <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                      </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="img/shop/catalog/64.jpg" alt="Product" /></a>
                      <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Wearable Electronics</a>
                        <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Smart Watch Series 5, Aluminium</a></h3>
                        <div className="d-flex justify-content-between">
                          <div className="product-price"><span className="text-accent">$349.<small>99</small></span></div>
                          <div className="star-rating"><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-half active"></i><i className="star-rating-icon ci-star"></i>
                          </div>
                        </div>
                      </div>
                      <div className="card-body card-body-hidden">
                        <button className="btn btn-primary btn-sm d-block w-100 mb-2" type="button"><i className="ci-cart fs-sm me-1"></i>Add to Cart</button>
                        <div className="text-center"><a className="nav-link-style fs-ms" href="#quick-view-electro" data-bs-toggle="modal"><i className="ci-eye align-middle me-1"></i>Quick view</a></div>
                      </div>
                    </div>
                    <hr className="d-sm-none" />
                  </div>
                  {/* <!-- Product--> */}
                  <div className="col-lg-3 col-md-4 col-sm-6 px-2">
                    <div className="card product-card">
                      <div className="product-card-actions d-flex align-items-center"><a className="btn-action nav-link-style me-2" href="#"><i className="ci-compare me-1"></i>Compare</a>
                        <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                      </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="img/shop/catalog/65.jpg" alt="Product" /></a>
                      <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Computers</a>
                        <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Convertible 2-in-1 HD Laptop</a></h3>
                        <div className="d-flex justify-content-between">
                          <div className="product-price"><span className="text-accent">$412.<small>00</small></span></div>
                        </div>
                      </div>
                      <div className="card-body card-body-hidden">
                        <button className="btn btn-primary btn-sm d-block w-100 mb-2" type="button"><i className="ci-cart fs-sm me-1"></i>Add to Cart</button>
                        <div className="text-center"><a className="nav-link-style fs-ms" href="#quick-view-electro" data-bs-toggle="modal"><i className="ci-eye align-middle me-1"></i>Quick view</a></div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* <!-- Product widgets--> */}
              <section className="container pb-4 pb-md-5">
                <div className="row">
                  {/* <!-- Bestsellers--> */}
                  <div className="col-md-4 col-sm-6 mb-2 py-3">
                    <div className="widget">
                      <h3 className="widget-title">Bestsellers</h3>
                      <div className="d-flex align-items-center pb-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/cart/widget/05.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Wireless Bluetooth Headphones</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$259.<small>00</small></span></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/cart/widget/06.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Cloud Security Camera</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$122.<small>00</small></span></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/cart/widget/07.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Android Smartphone S10</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$799.<small>00</small></span></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/cart/widget/08.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Android Smart TV Box</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$67.<small>00</small></span>
                            <del className="text-muted fs-xs">$90.<small>43</small></del>
                          </div>
                        </div>
                      </div>
                      <p className="mb-0">...</p><a className="fs-sm" href="shop-grid-ls.html">View more<i className="ci-arrow-right fs-xs ms-1"></i></a>
                    </div>
                  </div>
                  {/* <!-- New arrivals--> */}
                  <div className="col-md-4 col-sm-6 mb-2 py-3">
                    <div className="widget">
                      <h3 className="widget-title">New arrivals</h3>
                      <div className="d-flex align-items-center pb-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/06.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Monoblock Desktop PC</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$1,949.<small>00</small></span></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/07.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Laserjet Printer All-in-One</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$428.<small>60</small></span></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/08.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Console Controller Charger</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$14.<small>97</small></span>
                            <del className="text-muted fs-xs">$16.<small>47</small></del>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/09.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Smart Watch Series 5, Aluminium</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$349.<small>99</small></span></div>
                        </div>
                      </div>
                      <p className="mb-0">...</p><a className="fs-sm" href="shop-grid-ls.html">View more<i className="ci-arrow-right fs-xs ms-1"></i></a>
                    </div>
                  </div>
                  {/* <!-- Top rated--> */}
                  <div className="col-md-4 col-sm-6 mb-2 py-3">
                    <div className="widget">
                      <h3 className="widget-title">Top rated</h3>
                      <div className="d-flex align-items-center pb-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/10.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Android Smartphone S9</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$749.<small>99</small></span>
                            <del className="text-muted fs-xs">$859.<small>99</small></del>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/11.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Wireless Bluetooth Headphones</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$428.<small>60</small></span></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/12.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">360 Degrees Camera</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$98.<small>75</small></span></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center py-2"><a className="d-block flex-shrink-0" href="shop-single-v2.html"><img src="img/shop/widget/13.jpg" width="64" alt="Product" /></a>
                        <div className="ps-2">
                          <h6 className="widget-product-title"><a href="shop-single-v2.html">Digital Camera 40MP</a></h6>
                          <div className="widget-product-meta"><span className="text-accent">$210.<small>00</small></span>
                            <del className="text-muted fs-xs">$249.<small>00</small></del>
                          </div>
                        </div>
                      </div>
                      <p className="mb-0">...</p><a className="fs-sm" href="shop-grid-ls.html">View more<i className="ci-arrow-right fs-xs ms-1"></i></a>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </section>

        </main>
      </>
    );
  }
}
