import React, { Component, useEffect, useState } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/slider/slide01.jpg";
// import slide02 from "assets/img/slider/slide02.jpg";
import homeScreenBackground from "assets/img/slider/homeScreenBackground.jpg";
import placeholderImage from "assets/img/products/productPlaceholder.jpg";
import steps01 from "assets/img/steps/01.png";
import steps02 from "assets/img/steps/02.png";
import steps03 from "assets/img/steps/03.png";
// import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import { Grid, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { getUserId } from "helpers/handleAuthToken";
import httpClient from "helpers/http-common";

export default function HomeScreen(props) {
  const [productsDetailsCollection01, setProductsDetailsCollection01] = useState([{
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

  const [productsDetailsCollection02, setProductsDetailsCollection02] = useState([{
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

  const [productsDetailsCollection03, setProductsDetailsCollection03] = useState([{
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

  const [productsDetailsCollection04, setProductsDetailsCollection04] = useState([{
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

  const [productsDetailsCollection01Name, setProductsDetailsCollection01Name] = useState('trending products')
  const [productsDetailsCollection02Name, setProductsDetailsCollection02Name] = useState('bestsellers')
  const [productsDetailsCollection03Name, setProductsDetailsCollection03Name] = useState('new arrivals')
  const [productsDetailsCollection04Name, setProductsDetailsCollection04Name] = useState('top rated')

  useEffect(() => {
    const fetchData = async () => {
      try {
        let temp = [];
        console.log('productsDetailsCollection01Response1')
        const productsDetailsCollection01Response = await httpClient.post('/product/getProductCollection/', {
          "productCollectionName": productsDetailsCollection01Name,
          "userId": getUserId()
        })
        console.log('productsDetailsCollection01Response2')
        console.log('productsDetailsCollection01Response', productsDetailsCollection01Response)
        productsDetailsCollection01Response.data.data.map((element, index) => {
          temp.push(element)
        })

        setProductsDetailsCollection01(temp)
      } catch (error) {
        console.error(error.message);
      }

      // try {
      //   let temp = [];
      //   console.log('productsDetailsCollection02Response1')
      //   const productsDetailsCollection02Response = await httpClient.post('/product/getProductCollection/', {
      //     "productCollectionName": productsDetailsCollection02Name,
      //     "userId": getUserId()
      //   })
      //   console.log('productsDetailsCollection02Response2')
      //   console.log('productsDetailsCollection02Response', productsDetailsCollection02Response)
      //   productsDetailsCollection02Response.data.data.map((element, index) => {
      //     temp.push(element)
      //   })

      //   setProductsDetailsCollection02(temp)
      // } catch (error) {
      //   console.error(error.message);
      // }

      // try {
      //   let temp = [];
      //   console.log('productsDetailsCollection03Response1')
      //   const productsDetailsCollection03Response = await httpClient.post('/product/getProductCollection/', {
      //     "productCollectionName": productsDetailsCollection03Name,
      //     "userId": getUserId()
      //   })
      //   console.log('productsDetailsCollection03Response2')
      //   console.log('productsDetailsCollection03Response', productsDetailsCollection03Response)
      //   productsDetailsCollection03Response.data.data.map((element, index) => {
      //     temp.push(element)
      //   })

      //   setProductsDetailsCollection03(temp)
      // } catch (error) {
      //   console.error(error.message);
      // }

      // try {
      //   let temp = [];
      //   console.log('productsDetailsCollection04Response1')
      //   const productsDetailsCollection04Response = await httpClient.post('/product/getProductCollection/', {
      //     "productCollectionName": productsDetailsCollection04Name,
      //     "userId": getUserId()
      //   })
      //   console.log('productsDetailsCollection04Response2')
      //   console.log('productsDetailsCollection04Response', productsDetailsCollection04Response)
      //   productsDetailsCollection04Response.data.data.map((element, index) => {
      //     temp.push(element)
      //   })

      //   setProductsDetailsCollection04(temp)
      // } catch (error) {
      //   console.error(error.message);
      // }

    }

    fetchData();

  }, []);

  return (
    <>
      {/* <!-- Page--> */}
      <main className=''>
        <section className="ps-lg-4 pe-lg-3 pt-4">
          <div className="px-3 pt-2">
            {/* <!-- Content--> */}

            <div className="card" data-background="image" style={{
              backgroundImage: `url(${homeScreenBackground})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              height: '400px'
            }}>
              <div className="card-body">
                <div
                  className="rounded-3 px-md-5 text-center text-xl-start"
                >
                  <div
                    className="d-xl-flex justify-content-between align-items-center px-4 px-sm-5 mx-auto"
                    style={{ maxWidth: "1226px" }}
                  >
                    <div
                      className="py-5 me-xl-4 mx-auto mx-xl-0"
                      style={{ maxWidth: "1200px" }}
                    >
                      <h2 className="h1"
                        style={{ color: '#7289a1ad' }}>
                        Get products directly from rural manufacturers
                      </h2>
                      {/* <h5 className="pb-3" style={{ color: '#7289a1ad' }}>
                        Take a look at Customisable gifts and etc.
                      </h5> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>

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
                          onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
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
                          src={steps02}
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
                          src={steps03}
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
            {productsDetailsCollection01[0]?.productId &&
              <section className="container pt-5">
                <div className="d-flex flex-wrap justify-content-between align-items-center pt-1 border-bottom pb-4 mb-4">
                  <h2 className="h3 mb-0 pt-3 me-2">{productsDetailsCollection01Name.charAt(0).toUpperCase() + productsDetailsCollection01Name.slice(1)}</h2>
                  <div className="pt-3">
                    <Link className="btn btn-outline-accent btn-sm" to="/productlist">More products
                      {/* <i className="ci-arrow-right ms-1 me-n1"></i> */}
                    </Link>
                  </div>
                </div>
                <div className="row pt-2 mx-n2">
                  {productsDetailsCollection01?.map((element, index) => {
                    return <div className="col-lg-3 col-md-4 col-sm-6 px-2 mb-4" key={index}>
                      <div className="card product-card">
                        {/* <div className="product-card-actions d-flex align-items-center">
                        <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                      </div> */}
                        <Link className="card-img-top d-block overflow-hidden" to={"/product/" + element.productId}>
                          {element?.media && <img
                            src={element?.media[0]?.path}
                            onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                            alt="Product" />}
                        </Link>
                        <div className="card-body py-2">
                          <h3 className="product-title fs-sm"><Link to={"/product/" + element.productId}>{element.name}</Link></h3>
                          <div className="d-flex justify-content-between">
                            <div className="product-price"><span className="text-accent">₹ {element.price}</span></div>
                            {/* <div className="star-rating">
                          <i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-half active"></i><i className="star-rating-icon ci-star"></i><i className="star-rating-icon ci-star"></i>
                        </div> */}
                          </div>
                        </div>
                      </div>
                      <hr className="d-sm-none" />
                    </div>
                  })}
                </div>
              </section>}

            {/* <!-- Bestsellers-->
            <section className="container pb-4 pb-md-5">
              <div className="row">
                <div className="col-md-4 col-sm-6 mb-2 py-3">
                  <div className="widget">
                    <h3 className="widget-title">{productsDetailsCollection02Name.charAt(0).toUpperCase() + productsDetailsCollection02Name.slice(1)}</h3>

                    {productsDetailsCollection02.map((element, index) => {
                      return <div key={index}>
                        <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href={"/product/" + element.productId}><img src={product01} width="64" alt="Product" /></a>
                          <div className="ps-2">
                            <h6 className="widget-product-title"><a href={"/product/" + element.productId}>{element.name}</a></h6>
                            <div className="widget-product-meta"><span className="text-accent">₹ {element.price}</span></div>
                          </div>
                        </div>
                      </div>
                    })}
                    <p className="mb-0">...</p><a className="fs-sm" href="/productlist">View more<i className="ci-arrow-right fs-xs ms-1"></i></a>
                  </div>
                </div>

                <!-- New arrivals-->
                <div className="col-md-4 col-sm-6 mb-2 py-3">
                  <div className="widget">
                    <h3 className="widget-title">{productsDetailsCollection03Name.charAt(0).toUpperCase() + productsDetailsCollection03Name.slice(1)}</h3>

                    {productsDetailsCollection03.map((element, index) => {
                      return <div key={index}>
                        <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href={"/product/" + element.productId}><img src={product01} width="64" alt="Product" /></a>
                          <div className="ps-2">
                            <h6 className="widget-product-title"><a href={"/product/" + element.productId}>{element.name}</a></h6>
                            <div className="widget-product-meta"><span className="text-accent">₹ {element.price}</span></div>
                          </div>
                        </div>
                      </div>
                    })}
                    <p className="mb-0">...</p><a className="fs-sm" href="/productlist">View more<i className="ci-arrow-right fs-xs ms-1"></i></a>
                  </div>
                </div>

                <!-- Top rated-->
                <div className="col-md-4 col-sm-6 mb-2 py-3">
                  <div className="widget">
                    <h3 className="widget-title">{productsDetailsCollection04Name.charAt(0).toUpperCase() + productsDetailsCollection04Name.slice(1)}</h3>

                    {productsDetailsCollection04.map((element, index) => {
                      return <div key={index}>
                        <div className="d-flex align-items-center py-2 border-bottom"><a className="d-block flex-shrink-0" href={"/product/" + element.productId}><img src={product01} width="64" alt="Product" /></a>
                          <div className="ps-2">
                            <h6 className="widget-product-title"><a href={"/product/" + element.productId}>{element.name}</a></h6>
                            <div className="widget-product-meta"><span className="text-accent">₹ {element.price}</span></div>
                          </div>
                        </div>
                      </div>
                    })}
                    <p className="mb-0">...</p><a className="fs-sm" href="/productlist">View more<i className="ci-arrow-right fs-xs ms-1"></i></a>
                  </div>
                </div>

              </div>
            </section> */}

          </div>
        </section>

      </main >
    </>
  );
}
