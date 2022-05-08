import React, { Component, useEffect, useState } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Grid, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import placeholderImage from "assets/img/products/productPlaceholder.jpg";
// import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
import { getUserId } from "helpers/handleAuthToken";
import httpClient from "helpers/http-common";
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ArrowForwardIosTwoToneIcon from '@mui/icons-material/ArrowForwardIosTwoTone';

export default function ProductsListScreen(props) {
  const [productsDetails, setProductsDetails] = useState([{
    name: '',
    productId: '',
    price: '',
    information: '',
    media: '',
    desc: '',
    discountId: '',
    categoryId: '',
    status: '',
    relatedProductsId: '',
    addonDetails: '',
    variation: '',
    sellerId: '',
  }])
  const [productsDetailsT, setProductsDetailsT] = useState([{}])

  const [maxWidth, setMaxWidth] = useState(false)
  const mystyle = {
    width: maxWidth ? '100%' : '200px',
    height: maxWidth ? '100%' : '200px',
  };

  useEffect(() => {

    let searchtermTemp = ''
    if (props.location.search) {
      console.log('searchterm', props.location.search.split('=')[1])
      searchtermTemp = props.location.search.split('=')[1]
    }

    const fetchData = async () => {
      window.scrollTo(0, 0)  // scroll to top

      console.log('searchTerm in fetch', searchtermTemp)
      try {
        const mediaMatch = window.matchMedia('(max-width: 500px)');
        console.log('mediaMatch.matches', mediaMatch.matches)
        setMaxWidth(mediaMatch.matches)

        let temp = [];
        console.log('productsDetailsResponse1')
        const productsDetailsResponse = await httpClient.post('/product/getBySearch/', {
          "searchTerm": searchtermTemp,
          "userId": getUserId()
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
    }
    fetchData();

  }, [
    props.location.search // whenever searchTerm from url ?search=searchTerm changes
  ]);

  return (
    <>
      <main className="page-wrapper" style={{ minHeight: '65vh' }}>
        {/* <!-- Page Title--> */}
        <div className="page-title-overlap bg-dark pt-4">
          <div className="container d-lg-flex justify-content-between py-2 py-lg-3">
            {/* <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
              <nav aria-label="breadcrumb">
                <ol
                  className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start"
                  style={{ backgroundColor: "unset" }}
                >
                  <li className="breadcrumb-item">
                    <Link className="text-nowrap" to="/">
                      <HomeOutlinedIcon style={{ width: '15px', height: '15px', marginRight: '5px' }} />
                      Home
                    </Link>
                  </li>
                  <li
                    className="breadcrumb-item  active"
                    aria-current="page"
                  >
                    <ArrowForwardIosTwoToneIcon />
                    Products
                  </li>
                </ol>
              </nav>
            </div> */}
            <div className="order-lg-1 pe-lg-4 text-center text-lg-start">
              <h1 className="h3 text-light mb-0">Product list</h1>
            </div>
          </div>
        </div>
        <div className="container pb-5 mb-2 mb-md-4">
          <div className="row">
            {/* <!-- Sidebar--> */}
            {/* <!-- Content  --> */}
            {productsDetails[0]?.productId &&
              <section className="col-lg-10">
                {/* <!-- Toolbar--> */}
                {/* <div className="d-flex justify-content-center justify-content-sm-between align-items-center pt-2 pb-4 pb-sm-5">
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
                    </select>
                    <span className="fs-sm text-light opacity-75 text-nowrap ms-2 d-none d-md-block">
                      of 287 products
                    </span>
                  </div>
                </div>
              </div> */}

                <br />
                <br />
                <br />
                <br />

                {/* <!-- Products list--> */}
                {/* <!-- Product--> */}
                {productsDetails?.map((element, index) => {
                  return <div className="card product-card product-list" key={index}>
                    {/* <button
                    className="btn-wishlist btn-sm"
                    type="button"
                    data-bs-toggle="tooltip"
                    data-bs-placement="left"
                    title="Add to wishlist"
                  >
                    <i className="ci-heart"></i>
                  </button> */}
                    <div className="d-sm-flex align-items-center" style={{ margin: 'unset' }}>
                      {/* <Link to={"/product/" + element.productId} style={{ minWidth: '200px' }}>
                      <img src={element?.media[0]?.path} alt="Product" style={{
                        width: maxWidth ? '100%' : '200px',
                        height: maxWidth ? '100%' : '200px'
                      }} />
                    </Link> */}
                      <Link to={"/product/" + element.productId} style={{ minWidth: '200px' }}>
                        <img src={element?.media[0]?.path}
                          onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                          alt="Product" style={mystyle} />
                      </Link>
                      <div className="card-body py-2">
                        {/* <a className="product-meta d-block fs-xs pb-1" href="#">
                        Sneakers &amp; Keds
                      </a> */}
                        <h3 className="product-title fs-base">
                          <Link to={"/product/" + element.productId}>
                            {element.name}
                          </Link>
                          {/* <a href={"/product/" + element.productId}>{element.name}</a> */}
                        </h3>
                        <div className="d-flex justify-content-between">
                          <div className="product-price">
                            <span className="text-accent">₹ {element.price}</span>
                          </div>
                          {/* <div className="star-rating">
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star-filled active"></i>
                          <i className="star-rating-icon ci-star"></i>
                        </div> */}
                        </div>

                        <p className="product-meta d-block fs-xs pb-1">
                          {element.desc}
                        </p>
                      </div>
                    </div>
                    <div className="border-top pt-3 mt-3"></div>
                  </div>
                })}

                {/* <!-- Banner--> */}
                <div className="d-sm-flex justify-content-between align-items-center bg-secondary overflow-hidden my-4 rounded-3">
                  <div className="py-4 my-2 my-md-0 py-md-5 px-4 ms-md-3 text-center text-sm-start">
                    <h4 className="fs-lg fw-light mb-2">Choose From Variety of Options</h4>
                    <h3 className="mb-4">Customize Your Gift As Per Your Wish</h3>
                    <Link className="btn btn-primary btn-sm" to="/productlist">
                      Shop Now
                    </Link>
                  </div>
                  {/* <img
                  className="d-block ms-auto"
                  src="img/shop/catalog/banner.jpg"
                  alt="Shop Converse"
                /> */}
                </div>
              </section>}
          </div>
        </div >
      </main >
    </>
  )
}
