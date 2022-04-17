import React, { useEffect, useState } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
import slide01 from "assets/img/grocery/slider/slide01.jpg";
import slide02 from "assets/img/grocery/slider/slide02.jpg";
import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
import product02 from "assets/img/products/PhotoEngarvedKeychain01/02.jpg";
import product03 from "assets/img/products/PhotoEngarvedKeychain01/03.jpg";
import product04 from "assets/img/products/PhotoEngarvedKeychain01/04.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Button, Grid, Snackbar, Stack, TextField, Typography } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { getUserId } from "helpers/handleAuthToken";
import httpClient from "helpers/http-common";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function CartScreen(props) {
  const [cartDetails, setCartDetails] = useState([{
    cartId: '',
    quantity: '',
    name: '',
    productId: '',
    price: '',
    discountId: '',
    categoryId: '',
    status: '',
    relatedProductsId: '',
    addonDetails: '',
    variation: '',
    sellerId: '',
  }])
  const [subtotal, setSubtotal] = useState('')
  const [updateUseEffect, setUpdateUseEffect] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // get getCartDetails
        setUpdateUseEffect(false)
        let temp = [];
        console.log('getCartDetailsResponse1')
        const getCartDetailsResponse = await httpClient.post('/product/getCart/', {
          "userId": getUserId()
        })
        console.log('getCartDetailsResponse2')
        console.log('getCartDetailsResponse', getCartDetailsResponse)
        getCartDetailsResponse.data.data.forEach((element, index) => {
          temp.push(element)
        })

        setCartDetails(temp)
        console.log('cartDetails', cartDetails)
        console.log('temp', temp)

        // get subtotal
        let subtotalTemp = 0
        temp.map((element, index) => {  // change temp to cart details
          subtotalTemp = subtotalTemp + (element.price * Number(element.quantity))
        })
        setSubtotal(subtotalTemp.toString())

      } catch (error) {
        console.log('error')
        console.error(error.message);
      }
    }
    fetchData();
  }, [updateUseEffect]);

  const handleBack = () => {
    props.history.goBack()
  }

  const handleQuantity = async (cartId, index, e) => {
    console.log('inside handleQuantity')

    try {
      console.log('updateCartDetailsResponse1')
      const updateCartDetailsResponse = await httpClient.post('/product/updateCart/', {
        cartId: cartId,
        userId: getUserId(),
        quantity: e.target.value,
      })
      console.log('updateCartDetailsResponse2')
      console.log('updateCartDetailsResponse', updateCartDetailsResponse)

      let temp = JSON.parse(JSON.stringify(cartDetails))
      temp[index].quantity = updateCartDetailsResponse.data.data.quantity
      setCartDetails(temp)
      console.log('cartDetails', cartDetails)

    } catch (error) {
      console.error(error.message);
    }
  }

  const removeCart = async (cartId) => {
    console.log('inside removeCart')

    try {
      console.log('removeCartResponse1')
      const removeCartResponse = await httpClient.post('/product/deleteCart/', {
        cartId: cartId,
      })
      console.log('removeCartResponse2')
      console.log('removeCartResponse', removeCartResponse)
      setUpdateUseEffect(true)

    } catch (error) {
      console.error(error.message);
    }
  }


  return (
    <>
      <main className="page-wrapper">
        {/* <!-- Page Title--> */}
        <div className="page-title-overlap bg-dark pt-4">
          <div className="container d-lg-flex justify-content-between py-2 py-lg-3">
            <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start" style={{ backgroundColor: "unset" }}>
                  <li className="breadcrumb-item">
                    <a className="text-nowrap" href="/">
                      <i className="ci-home"></i>Home
                    </a>
                  </li>
                  <li className="breadcrumb-item text-nowrap active" aria-current="page">
                    Cart
                  </li>
                </ol>
              </nav>
            </div>
            <div className="order-lg-1 pe-lg-4 text-center text-lg-start">
              <h1 className="h3 text-light mb-0">Your cart</h1>
            </div>
          </div>
        </div>
        <div className="container pb-5 mb-2 mb-md-4">
          <div className="row">
            {/* <!-- List of items--> */}
            <section className="col-lg-8">
              <div className="d-flex justify-content-between align-items-center pt-3 pb-4 pb-sm-5 mt-1">
                <h2 className="h6 text-light mb-0">Products</h2>
                <a className="btn btn-outline-primary btn-sm ps-2" style={{ color: '#FFFFFF' }}
                  onClick={handleBack}><i className="ci-arrow-left me-2"></i>Back</a>
              </div>
              {!cartDetails.length && <>
                <br />
                <br />
                <Typography variant="h3" style={{
                }}>
                  Cart is empty!
                </Typography>
              </>}

              {/* <!-- Item--> */}
              {cartDetails.map((element, index) => {
                return <div className="d-sm-flex justify-content-between align-items-center my-2 pb-3 border-bottom" key={index}>
                  <div className="d-block d-sm-flex align-items-center text-center text-sm-start">
                    <a className="d-inline-block flex-shrink-0 mx-auto me-sm-4" href={"/product/" + element.productId}><img src={product01} width="160" alt="Product" /></a>
                    <div className="pt-2">
                      <h3 className="product-title fs-base mb-2"><a href={"/product/" + element.productId}>{element.name}</a></h3>
                      {element.variation ?
                        <>
                          {element.variation.map((element2, index2) => {
                            return <div key={index2}>
                              {element2.productId === element.productId ?
                                <div className="fs-sm"><span className="text-muted me-2">Variation:</span>{element2.displayName}</div>
                                : ''}
                            </div>
                          })}
                        </> : ''}
                      <div className="fs-lg text-accent pt-2">₹ {element.price}</div>
                    </div>
                  </div>
                  <div className="pt-2 pt-sm-0 ps-sm-3 mx-auto mx-sm-0 text-center text-sm-start" style={{ maxWidth: '9rem' }}>
                    <label className="form-label" htmlFor="quantity1">Quantity</label>
                    <input className="form-control" type="number" id="quantity1" min="1" value={element.quantity} onChange={(e) => handleQuantity(element.cartId, index, e)} />
                    <button className="btn btn-link px-0 text-danger" type="button" onClick={() => removeCart(element.cartId)}><i className="ci-close-circle me-2"></i><span
                      className="fs-sm">Remove</span></button>
                  </div>
                </div>
              })}
            </section>
            {/* <!-- Sidebar--> */}
            <aside className="col-lg-4 pt-4 pt-lg-0 ps-xl-5">
              <div className="bg-white rounded-3 shadow-lg p-4">
                <div className="py-2 px-xl-2">
                  <div className="text-center mb-4 pb-3 border-bottom">
                    <h2 className="h6 mb-3 pb-1">Subtotal</h2>
                    <h3 className="fw-normal">₹ {subtotal}</h3>
                  </div>
                  {/* <div className="mb-3 mb-4">
                    <label className="form-label mb-3" htmlFor="order-comments"><span
                      className="badge bg-info fs-xs me-2">Note</span><span className="fw-medium">Additional
                        comments</span></label>
                    <textarea className="form-control" rows="6" id="order-comments"></textarea>
                  </div>
                  <div className="accordion" id="order-options">
                    <div className="accordion-item">
                      <h3 className="accordion-header"><a className="accordion-button" href="#promo-code" role="button"
                        data-bs-toggle="collapse" aria-expanded="true" aria-controls="promo-code">Apply promo code</a>
                      </h3>
                      <div className="accordion-collapse collapse show" id="promo-code" data-bs-parent="#order-options">
                        <form className="accordion-body needs-validation" method="post" noValidate>
                          <div className="mb-3">
                            <input className="form-control" type="text" placeholder="Promo code" required onChange={handleBack} />
                            <div className="invalid-feedback">Please provide promo code.</div>
                          </div>
                          <button className="btn btn-outline-primary d-block w-100" type="submit">Apply promo code</button>
                        </form>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h3 className="accordion-header"><a className="accordion-button collapsed" href="#shipping-estimates"
                        role="button" data-bs-toggle="collapse" aria-expanded="true"
                        aria-controls="shipping-estimates">Shipping estimates</a></h3>
                      <div className="accordion-collapse collapse" id="shipping-estimates" data-bs-parent="#order-options">
                        <div className="accordion-body">
                          <form className="needs-validation" noValidate>
                            <div className="mb-3">
                              <select className="form-select" required>
                                <option value="">Choose your country</option>
                                <option value="Australia">Australia</option>
                                <option value="Belgium">Belgium</option>
                                <option value="Canada">Canada</option>
                                <option value="Finland">Finland</option>
                                <option value="Mexico">Mexico</option>
                                <option value="New Zealand">New Zealand</option>
                                <option value="Switzerland">Switzerland</option>
                                <option value="United States">United States</option>
                              </select>
                              <div className="invalid-feedback">Please choose your country!</div>
                            </div>
                            <div className="mb-3">
                              <select className="form-select" required>
                                <option value="">Choose your city</option>
                                <option value="Bern">Bern</option>
                                <option value="Brussels">Brussels</option>
                                <option value="Canberra">Canberra</option>
                                <option value="Helsinki">Helsinki</option>
                                <option value="Mexico City">Mexico City</option>
                                <option value="Ottawa">Ottawa</option>
                                <option value="Washington D.C.">Washington D.C.</option>
                                <option value="Wellington">Wellington</option>
                              </select>
                              <div className="invalid-feedback">Please choose your city!</div>
                            </div>
                            <div className="mb-3">
                              <input className="form-control" type="text" placeholder="ZIP / Postal code" required onChange={handleBack} />
                              <div className="invalid-feedback">Please provide a valid zip!</div>
                            </div>
                            <button className="btn btn-outline-primary d-block w-100" type="submit">Calculate shipping</button>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div> */}
                  <a className="btn btn-primary d-block w-100 mt-4" href="/checkout"><i
                    className="ci-card fs-lg me-2"></i>Proceed to Checkout</a>
                </div>
              </div>
            </aside>
          </div>
        </div >
      </main >
    </>
  )
}
