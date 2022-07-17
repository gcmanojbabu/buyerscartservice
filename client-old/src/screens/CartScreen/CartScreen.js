import React, { useEffect, useState } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
// import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
// import product02 from "assets/img/products/PhotoEngarvedKeychain01/02.jpg";
// import product03 from "assets/img/products/PhotoEngarvedKeychain01/03.jpg";
// import product04 from "assets/img/products/PhotoEngarvedKeychain01/04.jpg";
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
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import placeholderImage from "assets/img/products/productPlaceholder.jpg";

export default function CartScreen(props) {
  const [cartDetails, setCartDetails] = useState([{
    cartId: '',
    quantity: '',
    name: '',
    productId: '',
    media: '',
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
        window.scrollTo(0, 0)  // scroll to top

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

  const handleBack = (e) => {
    e.preventDefault()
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

  const handleCartClick = () => {
    props.history.push("/checkout")
  }


  return (
    <>
      <main className="page-wrapper" style={{ minHeight: '65vh' }}>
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
                  <li className="breadcrumb-item text-nowrap active" aria-current="page">
                    Cart
                  </li>
                </ol>
              </nav>
            </div> */}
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
                <Link className="btn btn-outline-primary btn-sm ps-2" style={{ color: '#FFFFFF' }}
                  to={''} onClick={handleBack}>
                  <ArrowBackIosNewOutlinedIcon style={{ width: '1rem', height: '1rem' }} />&nbsp;Back
                </Link>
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
              {cartDetails[0]?.productId && <div>
                {cartDetails.map((element, index) => {
                  return <div className="d-sm-flex justify-content-between align-items-center my-2 pb-3 border-bottom" key={index}>
                    <div className="d-block d-sm-flex align-items-center text-center text-sm-start">
                      <Link className="d-inline-block flex-shrink-0 mx-auto me-sm-4" to={"/product/" + element.productId}>
                        <img src={element?.media[0]?.path} onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)} width="160" alt="Product" />
                      </Link>
                      <div className="pt-2">
                        <h3 className="product-title fs-base mb-2"><Link to={"/product/" + element.productId}>{element.name}</Link></h3>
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
                      <button className="btn btn-link px-0 text-danger" type="button" onClick={() => removeCart(element.cartId)}>
                        {/* <i className="ci-close-circle me-2"></i> */}
                        <RemoveCircleOutlineIcon style={{ width: '1rem', height: '1rem' }} /> <span className="fs-sm">Remove</span>
                      </button>
                    </div>
                  </div>
                })}
              </div>}
            </section>
            {/* <!-- Sidebar--> */}
            <aside className="col-lg-4 pt-4 pt-lg-0 ps-xl-5">
              <div className="bg-white rounded-3 shadow-lg p-4">
                <div className="py-2 px-xl-2">
                  <div className="text-center mb-4 pb-3 border-bottom">
                    <h2 className="h6 mb-3 pb-1">Subtotal</h2>
                    <h3 className="fw-normal">₹ {subtotal}</h3>
                  </div>
                  <button className="btn btn-primary d-block w-100" disabled={!cartDetails.length} onClick={handleCartClick}>
                    <AccountBalanceWalletOutlinedIcon />
                    &nbsp;Proceed to Checkout</button>
                </div>
              </div>
            </aside>
          </div>
        </div >
      </main >
    </>
  )
}
