import React, { useEffect, useState } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
// import product02 from "assets/img/products/PhotoEngarvedKeychain01/02.jpg";
// import product03 from "assets/img/products/PhotoEngarvedKeychain01/03.jpg";
// import product04 from "assets/img/products/PhotoEngarvedKeychain01/04.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Button, Grid, Snackbar, Stack, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { getUserId } from "helpers/handleAuthToken";
import httpClient from "helpers/http-common";
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

export default function CheckoutScreen(props) {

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
  const [deliveryFee, setDeliveryFee] = useState('')
  const [misc, setMisc] = useState('')
  const [total, setTotal] = useState('')

  const [checkoutFormObj, setCheckoutFormObj] = useState({
    name: '',
    phoneNumber: '',
    shippingAddress: '',
    city: '',
    zipcode: '',
    deliveryType: 'payOnline',
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        // get getCartDetails
        let getCartDetailstTemp = [];
        console.log('getCartDetailsResponse1')
        const getCartDetailsResponse = await httpClient.post('/product/getCart/', {
          userId: getUserId()
        })
        console.log('getCartDetailsResponse2')
        console.log('getCartDetailsResponse', getCartDetailsResponse)
        getCartDetailsResponse.data.data.map((element, index) => {
          getCartDetailstTemp.push(element)
        })

        setCartDetails(getCartDetailstTemp)
        console.log('cartDetails', cartDetails)
        console.log('getCartDetailstTemp', getCartDetailstTemp)

        // get subtotal
        let subtotalTemp = 0
        let deliveryFeeTemp = 0
        let miscTemp = 0
        let totalTemp = 0
        getCartDetailstTemp.map((element, index) => {
          subtotalTemp += element.price
        })
        totalTemp = subtotalTemp + deliveryFeeTemp + miscTemp
        setSubtotal(subtotalTemp.toString())
        setDeliveryFee(deliveryFeeTemp.toString())
        setMisc(miscTemp.toString())
        setTotal(totalTemp.toString())

      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();

  }, []);

  const handleBack = () => {
    props.history.goBack()
  }

  const handleCheckoutFormChange = (e) => {
    console.log('inside handleCheckoutFormChange')
    let tempObj = JSON.parse(JSON.stringify(checkoutFormObj))
    tempObj[e.target.name] = e.target.value
    setCheckoutFormObj(tempObj)
    console.log('checkoutFormObj', checkoutFormObj)
  }

  const handleCheckoutFormSubmit = async (e) => {
    console.log('inside handleCheckoutFormSubmit')
    e.preventDefault();
    let tempObj = JSON.parse(JSON.stringify(checkoutFormObj))
    const addOrderData = {
      userId: getUserId(),
      name: tempObj.name,
      phoneNumber: tempObj.phoneNumber,
      shippingAddress: tempObj.shippingAddress,
      city: tempObj.city,
      zipcode: tempObj.zipcode,
      deliveryType: tempObj.deliveryType,
    }
    console.log('addOrderData', addOrderData)
    console.log('addOrderResponse1')
    const addOrderResponse = await httpClient.post('/product/addOrder/', addOrderData)
    console.log('addOrderResponse2')
    console.log('addOrderResponse', addOrderResponse);

    if (addOrderResponse.data.data) {
      props.history.push("/orders")
    }

  }


  return (
    <>
      <main className="page-wrapper">
        {/* <!-- Page Title--> */}
        <div className="page-title-overlap bg-dark pt-4">
          <div className="container d-lg-flex justify-content-between py-2 py-lg-3">
            {/* <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start" style={{ backgroundColor: "unset" }}>
                  <li className="breadcrumb-item">
                    <Link className="text-nowrap" to="/">
                      <i className="ci-home"></i>Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item">
                    <Link className="text-nowrap" to="/cart">
                      Cart
                    </Link>
                  </li>
                  <li className="breadcrumb-item text-nowrap active" aria-current="page">
                    Checkout
                  </li>
                </ol>
              </nav>
            </div> */}
            <div className="order-lg-1 pe-lg-4 text-center text-lg-start">
              <h1 className="h3 text-light mb-0">Checkout</h1>
            </div>
          </div>
        </div>
        <div className="container pb-5 mb-2 mb-md-4">
          <div className="row">
            {/* <!-- List of items--> */}
            <section className="col-lg-12">
              <div className="d-flex justify-content-between align-items-center pt-3 pb-4 pb-sm-5 mt-1">
                <h2 className="h6 text-light mb-0">Details</h2>
                <Link className="btn btn-outline-primary btn-sm ps-2" style={{ color: '#FFFFFF' }}
                  to={''} onClick={handleBack}>
                  <ArrowBackIosNewOutlinedIcon style={{ width: '1rem', height: '1rem' }} />&nbsp;Back
                </Link>
              </div>
              <div className="rounded-3 shadow-lg mt-4 mb-5">
                <form className="needs-validation px-3 px-sm-4 px-xl-5 pt-sm-1 pb-4 pb-sm-5" noValidate>
                  <div className="row pb-4 pt-3">
                    <div className="col-sm-6 mb-4">
                      <label className="form-label" htmlFor="fd-name">Your name<sup className="text-danger ms-1">*</sup></label>
                      <input className="form-control" type="text" required id="fd-name" onChange={handleCheckoutFormChange} name="name" value={checkoutFormObj.name} />
                      <div className="invalid-feedback">Please enter your name!</div>
                    </div>
                    <div className="col-sm-6 mb-4">
                      <label className="form-label" htmlFor="fd-phone">Phone Number<sup className="text-danger ms-1">*</sup></label>
                      <input className="form-control" type="number" required id="fd-phone" onChange={handleCheckoutFormChange} name="phoneNumber" value={checkoutFormObj.phoneNumber} />
                      <div className="invalid-feedback">Please enter your phone Number!</div>
                    </div>
                  </div>
                  <div className="row mb-4">
                    <div className="col-12 mb-4">
                      <label className="form-label mb-3" htmlFor="fd-comments">Shipping Address<sup className="text-danger ms-1">*</sup></label>
                      <textarea className="form-control" rows="5" id="fd-comments" onChange={handleCheckoutFormChange} name="shippingAddress" value={checkoutFormObj.shippingAddress}  ></textarea>
                    </div>
                    <div className="col-sm-6 mb-4">
                      <label className="form-label" htmlFor="fd-address">City<sup className="text-danger ms-1">*</sup></label>
                      <input className="form-control" type="text" placeholder="" required
                        id="fd-address" onChange={handleCheckoutFormChange} name="city" value={checkoutFormObj.city} />
                      <div className="invalid-feedback">Please enter city!</div>
                    </div>
                    <div className="col-sm-6 mb-4">
                      <label className="form-label" htmlFor="fd-address">Zipcode<sup className="text-danger ms-1">*</sup></label>
                      <input className="form-control" type="number" placeholder="" required
                        id="fd-address" onChange={handleCheckoutFormChange} name="zipcode" value={checkoutFormObj.zipcode} />
                      <div className="invalid-feedback">Please enter zipcode!</div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-sm-6 mb-4 mb-sm-0">
                      <h2 className="h5 pb-2">Delivery</h2>
                      <div className="form-check form-check-inline mb-3">
                        <input className="form-check-input" type="radio" id="cash" checked={checkoutFormObj.deliveryType === 'payOnline'} onChange={handleCheckoutFormChange} name="deliveryType" value='payOnline' />
                        <label className="form-check-label" htmlFor="cash">Pay Online</label>
                      </div>
                      <div className="form-check form-check-inline mb-3">
                        <input className="form-check-input" type="radio" disabled checked={checkoutFormObj.deliveryType === 'COD'} id="cash" onChange={handleCheckoutFormChange} name="deliveryType" value='COD' />
                        <label className="form-check-label" htmlFor="cash">Cash on delivery</label>
                      </div>
                      <button className="btn btn-primary d-block w-100 mt-3" type="submit" onClick={handleCheckoutFormSubmit}>Place Order</button>
                    </div>
                    <div className="col-sm-6">
                      <div className="d-fle flex-column h-100 rounded-3 bg-secondary px-3 px-sm-4 py-4">
                        <h2 className="h5 pb-3">Your total</h2>
                        <div className="d-flex justify-content-between fs-md border-bottom pb-3 mb-3"><span>Subtotal:</span><span
                          className="text-heading">₹ {subtotal}</span></div>
                        <div className="d-flex justify-content-between fs-md border-bottom pb-3 mb-3"><span>Delivery Fee:</span><span
                          className="text-heading">₹ {deliveryFee}</span></div>
                        <div className="d-flex justify-content-between fs-md border-bottom pb-3 mb-3"><span>Misc:</span><span
                          className="text-heading">₹ {misc}</span></div>
                        <div className="d-flex justify-content-between fs-md mb-2"><span>Total:</span><span
                          className="text-heading fw-medium">₹ {total}</span></div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div >
      </main >
    </>
  )
}


