import React, { Component, useEffect, useState } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
import slide01 from "assets/img/grocery/slider/slide01.jpg";
import slide02 from "assets/img/grocery/slider/slide02.jpg";
import steps01 from "assets/img/grocery/steps/01.png";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Grid, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";

export default function ProductsListScreen() { // to arrow
  const [productsDetails, setProductsDetails] = useState([{
    name: '',
    productId: '',
    price: '',
    information: '',
    desc: '',
    discountId: '',
    categoryId: '',
    status: '',
    relatedProductsId: '',
    addonDetails: '',
    variation: '',
    sellerId: '',
  }])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let temp = [];
        console.log('productsDetailsResponse1')
        const productsDetailsResponse = await axios.post('http://localhost:8200/api/v1/product/getBySearch/', {
          "searchTerm": "Keychains",
          "userId": "4e19c8b4-c8f2-4548-b7e2-385229bccbd0"
        })
        console.log('productsDetailsResponse2')
        console.log('productsDetailsResponse', productsDetailsResponse)
        productsDetailsResponse.data.data.map((element, index) => {
          temp.push(element)
        })

        setProductsDetails(temp)
      } catch (error) {
        console.error(error.message);
      }
      setLoading(false);
    }
    fetchData();

  }, []);

  return (
    <>
      <main className="page-wrapper">
        {/* <!-- Page Title--> */}
        <div className="page-title-overlap bg-dark pt-4">
          <div className="container d-lg-flex justify-content-between py-2 py-lg-3">
            <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
              <nav aria-label="breadcrumb">
                <ol
                  className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start"
                  style={{ backgroundColor: "unset" }}
                >
                  <li className="breadcrumb-item">
                    <a className="text-nowrap" href="index.html">
                      <i className="ci-home"></i>Home
                    </a>
                  </li>
                  <li className="breadcrumb-item text-nowrap">
                    <a href="#">Shop</a>
                  </li>
                  <li
                    className="breadcrumb-item text-nowrap active"
                    aria-current="page"
                  >
                    List left sidebar
                  </li>
                </ol>
              </nav>
            </div>
            <div className="order-lg-1 pe-lg-4 text-center text-lg-start">
              <h1 className="h3 text-light mb-0">Product list</h1>
            </div>
          </div>
        </div>
        <div className="container pb-5 mb-2 mb-md-4">
          <div className="row">
            {/* <!-- Sidebar--> */}

            {/* <!-- Content  --> */}
            <section className="col-lg-10">
              {/* <!-- Toolbar--> */}
              <div className="d-flex justify-content-center justify-content-sm-between align-items-center pt-2 pb-4 pb-sm-5">
                <div className="d-flex flex-wrap">
                  <div className="d-flex align-items-center flex-nowrap me-3 me-sm-4 pb-3">
                    <label
                      className="text-light fs-sm opacity-75 text-nowrap me-2 d-none d-sm-block"
                      htmlFor="sorting"
                    >
                      Sort by:
                    </label>
                    <select className="form-select" id="sorting">
                      <option>Popularity</option>
                      <option>Low - Hight Price</option>
                      <option>High - Low Price</option>
                      <option>Average Rating</option>
                      <option>A - Z Order</option>
                      <option>Z - A Order</option>
                    </select>
                    <span className="fs-sm text-light opacity-75 text-nowrap ms-2 d-none d-md-block">
                      of 287 products
                    </span>
                  </div>
                </div>
                <div className="d-flex pb-3">
                  <a className="nav-link-style nav-link-light me-3" href="#">
                    <i className="ci-arrow-left"></i>
                  </a>
                  <span className="fs-md text-light">1 / 5</span>
                  <a className="nav-link-style nav-link-light ms-3" href="#">
                    <i className="ci-arrow-right"></i>
                  </a>
                </div>
                <div className="d-none d-sm-flex pb-3">
                  <a
                    className="btn btn-icon nav-link-style nav-link-light me-2"
                    href="shop-grid-ls.html"
                  >
                    <i className="ci-view-grid"></i>
                  </a>
                  <a
                    className="btn btn-icon nav-link-style bg-light text-dark disabled opacity-100"
                    href="#"
                  >
                    <i className="ci-view-list"></i>
                  </a>
                </div>
              </div>

              {/* <!-- Products list--> */}
              {/* <!-- Product--> */}
              {productsDetails.map((element, index) => {
                return <div className="card product-card product-list" key={index}>
                  <button
                    className="btn-wishlist btn-sm"
                    type="button"
                    data-bs-toggle="tooltip"
                    data-bs-placement="left"
                    title="Add to wishlist"
                  >
                    <i className="ci-heart"></i>
                  </button>
                  <div className="d-sm-flex align-items-center" style={{ margin: 'unset' }}>
                    <img src={product01} alt="Product" style={{ width: '20%', height: '20%', }} />
                    <div className="card-body py-2">
                      <a className="product-meta d-block fs-xs pb-1" href="#">
                        Sneakers &amp; Keds
                      </a>
                      <h3 className="product-title fs-base">
                        <Link to={"/product" + element.productId}>
                          {element.name}
                        </Link>
                      </h3>
                      <div className="d-flex justify-content-between">
                        <div className="product-price">
                          <span className="text-accent">₹ {element.price}</span>
                        </div>
                        <div className="star-rating">
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star"></i>
                        </div>
                      </div>

                      <p
                        className="product-meta d-block fs-xs pb-1"
                        style={{
                          // width: "200px",
                          // margin: '0',
                          // marginRight: '0',
                          // whiteSpace: 'nowrap',
                          // overflow: 'hidden',
                          // textOverflow: 'ellipsis'
                        }}
                      >
                        {element.desc}
                      </p>
                      {/* <div className="card-body card-body-hidden">
                          <div className="pb-2">
                            <div className="form-check form-option form-check-inline mb-2">
                              <input
                                className="form-check-input"
                                type="radio"
                                name="size1"
                                id="s-75"
                              />
                              <label className="form-option-label" htmlFor="s-75">
                                7.5
                              </label>
                            </div>
                            <div className="form-check form-option form-check-inline mb-2">
                              <input
                                className="form-check-input"
                                type="radio"
                                name="size1"
                                id="s-80"
                                defaultChecked
                              />
                              <label className="form-option-label" htmlFor="s-80">
                                8
                              </label>
                            </div>
                            <div className="form-check form-option form-check-inline mb-2">
                              <input
                                className="form-check-input"
                                type="radio"
                                name="size1"
                                id="s-85"
                              />
                              <label className="form-option-label" htmlFor="s-85">
                                8.5
                              </label>
                            </div>
                            <div className="form-check form-option form-check-inline mb-2">
                              <input
                                className="form-check-input"
                                type="radio"
                                name="size1"
                                id="s-90"
                              />
                              <label className="form-option-label" htmlFor="s-90">
                                9
                              </label>
                            </div>
                          </div>
                          <button
                            className="btn btn-primary btn-sm mb-2"
                            type="button"
                          >
                            <i className="ci-cart fs-sm me-1"></i>Add to Cart
                          </button>
                          <div className="text-start">
                            <a
                              className="nav-link-style fs-ms"
                              href="#quick-view"
                              data-bs-toggle="modal"
                            >
                              <i className="ci-eye align-middle me-1"></i>Quick
                              view
                            </a>
                          </div>
                        </div> */}
                    </div>
                  </div>
                  <div className="border-top pt-3 mt-3"></div>
                </div>
              })}

              {/* <!-- Banner--> */}
              <div className="d-sm-flex justify-content-between align-items-center bg-secondary overflow-hidden my-4 rounded-3">
                <div className="py-4 my-2 my-md-0 py-md-5 px-4 ms-md-3 text-center text-sm-start">
                  <h4 className="fs-lg fw-light mb-2">Converse All Star</h4>
                  <h3 className="mb-4">Make Your Day Comfortable</h3>
                  <a className="btn btn-primary btn-shadow btn-sm" href="#">
                    Shop Now
                  </a>
                </div>
                <img
                  className="d-block ms-auto"
                  src="img/shop/catalog/banner.jpg"
                  alt="Shop Converse"
                />
              </div>

              {/* <!-- Pagination--> */}
              <nav
                className="d-flex justify-content-between pt-2"
                aria-label="Page navigation"
              >
                <ul className="pagination">
                  <li className="page-item">
                    <a className="page-link" href="#">
                      <i className="ci-arrow-left me-2"></i>Prev
                    </a>
                  </li>
                </ul>
                <ul className="pagination">
                  <li className="page-item d-sm-none">
                    <span className="page-link page-link-static">1 / 5</span>
                  </li>
                  <li
                    className="page-item active d-none d-sm-block"
                    aria-current="page"
                  >
                    <span className="page-link">
                      1<span className="visually-hidden">(current)</span>
                    </span>
                  </li>
                  <li className="page-item d-none d-sm-block">
                    <a className="page-link" href="#">
                      2
                    </a>
                  </li>
                  <li className="page-item d-none d-sm-block">
                    <a className="page-link" href="#">
                      3
                    </a>
                  </li>
                  <li className="page-item d-none d-sm-block">
                    <a className="page-link" href="#">
                      4
                    </a>
                  </li>
                  <li className="page-item d-none d-sm-block">
                    <a className="page-link" href="#">
                      5
                    </a>
                  </li>
                </ul>
                <ul className="pagination">
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Next">
                      Next<i className="ci-arrow-right ms-2"></i>
                    </a>
                  </li>
                </ul>
              </nav>
            </section>
          </div>
        </div >
      </main >
    </>
  )
}
