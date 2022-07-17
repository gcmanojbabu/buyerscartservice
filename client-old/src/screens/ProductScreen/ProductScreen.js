import React, { Component, useEffect, useState } from "react";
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
import { Alert, Button, Grid, Snackbar, Stack, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { getUserId } from "helpers/handleAuthToken";
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import httpClient from "helpers/http-common";
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import placeholderImage from "assets/img/products/productPlaceholder.jpg";
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';

export default function ProductScreen(props) {

  const [productDetails, setProductDetails] = useState({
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
  })

  const [feedbackDetails, setFeedbackDetails] = useState([{
    feedbackId: '',
    userId: '',
    productId: '',
    status: '',
    message: '',
    rating: '',
    media: '',
  }])

  const [feedbackFormObj, setFeedbackFormObj] = useState({
    userId: '',
    productId: '',
    message: '',
    rating: '',
    feedbackFrom: 'productPage',
    media: '',
    createdAt: '',
  })

  // snackbar
  const [open, setOpen] = useState(false)
  const [vertical, setVertical] = useState('top')
  const [horizontal, setHorizontal] = useState('center')

  const [isAddedToCart, setIsAddedToCart] = useState(false)
  const [productIdFromUrl, setProductIdFromUrl] = useState('')
  const [productIndex, setProductIndex] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        window.scrollTo(0, 0)  // scroll to top

        let productIdFromUrlTemp = window.location.href
        console.log('window.location.href', window.location.href)
        productIdFromUrlTemp = productIdFromUrlTemp.split('product/')[1]
        setProductIdFromUrl(productIdFromUrlTemp)
        console.log('productIdFromUrlTemp', productIdFromUrlTemp)

        let productDetailsTemp = {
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
        }
        let feedbackDetailsTemp = []

        setProductDetails(productDetailsTemp)
        setFeedbackDetails([{
          feedbackId: '',
          userId: '',
          productId: '',
          status: '',
          message: '',
          rating: '',
          media: '',
        }])
        setIsAddedToCart(false)

        // productDetails
        console.log('productDetailsResponse1')
        const productDetailsResponse = await httpClient.get('/product/' + productIdFromUrlTemp)
        console.log('productDetailsResponse2')
        console.log('productDetailsResponse', productDetailsResponse)

        productDetailsTemp.name = productDetailsResponse.data.data.name
        productDetailsTemp.productId = productDetailsResponse.data.data.productId
        productDetailsTemp.price = productDetailsResponse.data.data.price
        productDetailsTemp.information = productDetailsResponse.data.data.information
        productDetailsTemp.media = productDetailsResponse.data.data.media
        productDetailsTemp.desc = productDetailsResponse.data.data.desc
        productDetailsTemp.discountId = productDetailsResponse.data.data.discountId
        productDetailsTemp.categoryId = productDetailsResponse.data.data.categoryId
        productDetailsTemp.status = productDetailsResponse.data.data.status
        productDetailsTemp.relatedProductsId = productDetailsResponse.data.data.relatedProductsId
        productDetailsTemp.addonDetails = productDetailsResponse.data.data.addonDetails
        productDetailsTemp.variation = productDetailsResponse.data.data.variation
        productDetailsTemp.sellerId = productDetailsResponse.data.data.sellerId

        setProductDetails(productDetailsTemp)
        console.log('productDetailsTemp', productDetailsTemp);

        // feedbackDetails
        console.log('feedbackDetailsResponse1')
        const feedbackDetailsResponse = await httpClient.get('/product/getFeedbacks/' + productIdFromUrlTemp)
        console.log('feedbackDetailsResponse2')
        console.log('feedbackDetailsResponse', feedbackDetailsResponse)

        feedbackDetailsResponse.data.data.map((element, index) => {
          feedbackDetailsTemp.push(element)
        })

        setFeedbackDetails(feedbackDetailsTemp)
        console.log('feedbackDetailsTemp', feedbackDetailsTemp);

        // cartDetails
        if (getUserId()) {
          console.log('cartDetailsResponse1')
          const cartDetailsResponse = await httpClient.post('/product/getCart/', {
            "userId": getUserId()
          })
          console.log('cartDetailsResponse2')
          console.log('cartDetailsResponse', cartDetailsResponse)
          if (cartDetailsResponse.data.data.some(e => e.productId === productIdFromUrlTemp)) {
            setIsAddedToCart(true) // set isAddedToCart to true if product is in cart 
          }
        }

      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();
  }, [window.location.href]);

  const variationChange = (productId) => {
    console.log('insdie variationChange')
    props.history.push('/product/' + productId)
    console.log('productDetails.media', productDetails.media[0].folderName)

  }

  const handleFeedbackChange = (e) => {
    const tempObj = feedbackFormObj;
    tempObj[e.target.name] = e.target.value;
    console.log('e.target.name', e.target.name)
    console.log('e.target.value', e.target.value)
    setFeedbackFormObj(tempObj)
    console.log(tempObj);
  }

  const handleFeedbackSubmit = async (e) => {
    console.log('inside handleFeedbackSubmit')
    e.preventDefault();
    let feedbackFormObjTemp = feedbackFormObj
    if (getUserId()) {
      feedbackFormObjTemp.userId = getUserId()
      feedbackFormObjTemp.productId = productIdFromUrl

      console.log('addFeedbackResponse1')
      const addFeedbackResponse = await httpClient.post('/product/addFeedback/', feedbackFormObjTemp)
      console.log('addFeedbackResponse2')
      console.log('addFeedbackResponse', addFeedbackResponse);

      if (addFeedbackResponse) {
        feedbackFormObjTemp.rating = ''
        feedbackFormObjTemp.message = ''
        feedbackFormObjTemp.media = ''

        console.log('call handleClick')
        handleClick({ vertical: 'top', horizontal: 'right' })
      }

      setFeedbackFormObj(feedbackFormObjTemp)
    }
  }

  const handleClick = (value) => {
    console.log('vertical', value.vertical)
    console.log('horizontal', value.horizontal)
    setOpen(true)
    setVertical(value.vertical)
    setHorizontal(value.horizontal)
  };

  const handleClose = () => {
    setOpen(false)
  };

  const handleGoToCart = () => {
    props.history.push('/cart')
  }

  const handleAddToCart = async () => {
    console.log('inside handleAddToCart')

    if (!getUserId()) {
      props.history.push('/auth/')
    }

    try {
      console.log('addCartDetailsResponse1')
      const addCartDetailsResponse = await httpClient.post('/product/addCart/', {
        "userId": getUserId(),
        "productId": productIdFromUrl,
        "quantity": "1"
      })
      console.log('addCartDetailsResponse2')
      console.log('addCartDetailsResponse', addCartDetailsResponse)

      if (addCartDetailsResponse.data.data) {
        setIsAddedToCart(true)
      }

    } catch (error) {
      console.error(error.message);
    }
  }

  const handlProductIndexChange = (index) => {
    console.log('inside handlProductIndexChange')
    setProductIndex(index)
  }

  const handleBack = () => {
    props.history.goBack()
  }

  return (
    <>
      <main className="page-wrapper" >
        {/* <!-- Custom page title--> */}
        <div className="page-title-overlap bg-dark pt-4">
          <div className="container py-2 py-lg-3">
            {/* <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start" style={{ backgroundColor: "unset" }}>
                  <li className="breadcrumb-item">
                    <Link className="text-nowrap" to="/">
                      <i className="ci-home"></i>Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item text-nowrap active" aria-current="page">
                    Product
                  </li>
                </ol>
              </nav>
            </div> */}
            <div className="d-flex justify-content-between align-items-center pt-3 pb-4 pb-sm-5 mt-1">
              <h1 className="h3 text-light mb-2">{productDetails.name}</h1>
              {/* <div>
                <div className="star-rating"><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star"></i>
                </div><span className="d-inline-block fs-sm text-white opacity-70 align-middle mt-1 ms-1">74 Reviews</span>
              </div> */}
              <Link className="btn btn-outline-primary btn-sm ps-2" style={{ color: '#FFFFFF' }}
                to={''} onClick={handleBack}>
                <ArrowBackIosNewOutlinedIcon style={{ width: '1rem', height: '1rem' }} />&nbsp;Back
              </Link>
            </div>
          </div>
        </div>
        <div className=" ">
          <div className="container bg-light shadow-lg rounded-3">
            <br />
            <div className="px-4 pt-lg-3 pb-3 mb-5">
              <div className="tab-content px-lg-3">
                {/* <!-- General info tab--> */}
                <div className="tab-pane fade show active" id="general" role="tabpanel">
                  <div className="row">
                    {/* <!-- Product gallery--> */}
                    <div className="col-lg-7 pe-lg-0">
                      <div className="product-gallery">
                        <div className="product-gallery-preview order-sm-2">
                          <div className="product-gallery-preview-item active" id="first" >
                            <img className="image-zoom" alt="product" src={productDetails?.media[productIndex]?.path} onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)} style={{ width: '100%', height: '100%' }} />
                          </div>
                        </div>

                        <div className="product-gallery-thumblist order-sm-1">
                          {Object.keys(productDetails?.media).map((element, index) => {
                            return <button className="product-gallery-thumblist-item" onClick={() => { handlProductIndexChange(index) }} key={index} style={{ padding: '0' }}><img src={productDetails?.media[element]?.path} onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)} alt="Product" /></button>
                          })}
                          <a className="product-gallery-thumblist-item" href="https://wa.me/+91 6383183062" target="_blank">
                            <div className="product-gallery-thumblist-item-text" >
                              <WhatsAppIcon style={{ width: '100%', height: '100%' }} />
                            </div>
                          </a>
                        </div>

                        {/* <div className="product-gallery-thumblist order-sm-1">
                          <a className="product-gallery-thumblist-item active" href="#first"><img src={product01} alt="Product thumb" /></a>
                          <a className="product-gallery-thumblist-item" href="#second"><img src={product02} alt="Product thumb" /></a>
                          <a className="product-gallery-thumblist-item" href="#third"><img src={product03} alt="Product thumb" /></a>
                          <a className="product-gallery-thumblist-item" href="#fourth"><img src={product04} alt="Product thumb" /></a>
                          <a className="product-gallery-thumblist-item" href="https://wa.me/6383183062" rel="noopener noreferrer">
                            <div className="product-gallery-thumblist-item-text" >
                              <WhatsAppIcon style={{width: '100%',height: '100%'}} />
                              </div>
                              </a>
                            </div> */}
                      </div>
                    </div>
                    {/* <!-- Product details--> */}
                    <div className="col-lg-5 pt-4 pt-lg-0">
                      <div className="product-details ms-auto pb-3">
                        <div className="h3 fw-normal text-accent mb-3 me-1">
                          ₹ {productDetails.price}
                        </div>
                        <div className="position-relative me-n4 mb-3">
                          {productDetails.status !== 'NOTAVAILABLE' ?
                            < div className="product-badge product-available mt-n1">Product available</div> :
                            < div className="product-badge product-not-available mt-n1">Out of stock</div>}
                        </div>

                        <br />
                        {productDetails.variation ?
                          <div className="h3 fw-normal text-accent mb-3 me-1">
                            <div className="fs-sm mb-4"><span className="text-heading fw-medium me-1">Variation:</span></div>
                            <div className="position-relative me-n4 mb-3">
                              <select className="form-select me-3" defaultValue={productIdFromUrl} onChange={(event) => variationChange(event.target.value)} style={{ width: '15rem' }}>
                                {productDetails.variation.map((element, index) => {
                                  return <option key={index} value={element.productId} >{element.displayName.charAt(0).toUpperCase() + element.displayName.slice(1)}</option>
                                })}
                              </select>

                            </div>
                          </div> : ''}

                        <div className="d-flex align-items-center pt-2 pb-4">
                          {isAddedToCart ?
                            <button className="btn btn-primary d-block w-100" type="button" onClick={handleGoToCart}>
                              <LocalMallOutlinedIcon />&nbsp;Go to Cart</button>
                            :
                            <button className="btn btn-primary d-block w-100" disabled={productDetails.status === 'NOTAVAILABLE'} type="button" onClick={handleAddToCart}>
                              <LocalMallOutlinedIcon />&nbsp; Add to Cart</button>}
                        </div>
                        <div className="d-flex mb-4">
                          {/* <div className="w-100 me-3"> */}
                          {/* <button className="btn btn-secondary d-block w-100" type="button"><i className="ci-heart fs-lg me-2"></i><span className='d-none d-sm-inline'>Add to </span>Wishlist</button> */}
                          {/* </div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Product description--> */}
          <div className="container pt-lg-3 pb-4 pb-sm-5">
            <div className="row justify-content-center">
              <h2 className="h3 pb-2">About</h2>
              <p>{productDetails.desc}</p>
            </div>
          </div>

          {/* <!-- Product note--> */}
          <div className="container pt-lg-3 pb-4 pb-sm-5">
            <div className="row justify-content-center">
              <h2 className="h3 pb-2">Note</h2>
              <p>{productDetails.addonDetails}</p>
            </div>
          </div>

          {/* <!-- Product specifications--> */}
          <div className="container pt-lg-3 pb-4 pb-sm-5">
            {/* <div className="col-lg-5 col-sm-6"> */}
            <div className="row d-flex justify-content-between">
              <h2 className="h3 pb-2">Specifications</h2>
              {Object.keys(productDetails.information).map((element, index) => {
                return < ul className="list-unstyled fs-sm pb-2 col-lg-5 col-sm-6" key={index}>
                  <li className="d-flex justify-content-between pb-2 border-bottom"><span className="text-muted">{element.charAt(0).toUpperCase() + element.slice(1)}</span><span>{productDetails.information[element].charAt(0).toUpperCase() + productDetails.information[element].slice(1)}</span></li>
                </ul>
              })}
            </div>
          </div>

          {/* <!-- Reviews--> // TODO: Needs to be fixed 
            <div className="border-top border-bottom my-lg-3 py-5">
              <div className="container pt-md-2" id="reviews">
                <h2 className="h3 pb-2">Reviews</h2>
                <div className="row pt-4">
                  <!-- Reviews list-->
                  <div className="col-md-7" >
                    <div className="d-flex justify-content-end pb-4">
                      <div className="d-flex align-items-center flex-nowrap">
                        <label className="fs-sm text-muted text-nowrap me-2 d-none d-sm-block" htmlFor="sort-reviews">Sort by:</label>
                        <select className="form-select form-select-sm" id="sort-reviews">
                          <option>Newest</option>
                          <option>Oldest</option>
                          <option>Popular</option>
                          <option>High rating</option>
                          <option>Low rating</option>
                        </select>
                      </div>
                    </div>
                    <!-- Review-->
                    {feedbackDetails.map((element, index) => {
                      return <div className="product-review pb-4 mb-4 border-bottom" key={index}>
                        <div className="d-flex mb-3">
                          <div className="d-flex align-items-center me-4 pe-2">
                            <PersonIcon className="rounded-circle" width="50" alt="" fontSize="large" />
                            <div className="ps-3">
                              <h6 className="fs-sm mb-0">Rafael Marquez</h6><span className="fs-ms text-muted">{moment(element.createdAt).format('DD-MMM-YYYY')}</span>
                            </div>
                          </div>
                          <div>
                            <div className="star-rating">
                              {[...Array(Number(element.rating))].map((e, i) => {
                                return <i className="star-rating-icon ci-star-filled active" key={i}></i>
                              })}
                              {[...Array(5 - Number(element.rating))].map((e, i) => {
                                return <i className="star-rating-icon ci-star" key={i}></i>
                              })}
                            </div>
                          </div>
                        </div>
                        <p className="fs-md mb-2">{element.message}</p>
                      </div>
                    })}
                    <div className="text-center">
                      <button className="btn btn-outline-accent" type="button"><i className="ci-reload me-2"></i>Load more reviews</button>
                    </div>
                  </div>
                  <!-- Leave review form-->
                  <div className="col-md-5 mt-2 pt-4 mt-md-0 pt-md-0">
                    <div className="row pb-3">
                      <div className="border-bottom pb-4 mb-4 ">
                        <h2 className="h3 mb-4">74 Reviews</h2>
                        <div className="star-rating me-2"><i className="ci-star-filled fs-sm text-accent me-1"></i><i className="ci-star-filled fs-sm text-accent me-1"></i><i className="ci-star-filled fs-sm text-accent me-1"></i><i className="ci-star-filled fs-sm text-accent me-1"></i><i className="ci-star fs-sm text-muted me-1"></i></div><span className="d-inline-block align-middle">4.1 Overall rating</span>
                      </div>
                      <div className="border-bottom pb-4 mb-4 ">
                        <div className="d-flex align-items-center mb-2">
                          <div className="text-nowrap me-3"><span className="d-inline-block align-middle text-muted">5</span><i className="ci-star-filled fs-xs ms-1"></i></div>
                          <div className="w-100">
                            <div className="progress" style={{ height: '4px' }}>
                              <div className="progress-bar bg-success" role="progressbar" style={{ width: '60%' }} aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                          </div><span className="text-muted ms-3">43</span>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                          <div className="text-nowrap me-3"><span className="d-inline-block align-middle text-muted">4</span><i className="ci-star-filled fs-xs ms-1"></i></div>
                          <div className="w-100">
                            <div className="progress" style={{ height: '4px' }}>
                              <div className="progress-bar" role="progressbar" style={{ width: '27%', backgroundColor: '#a7e453' }} aria-valuenow="27" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                          </div><span className="text-muted ms-3">16</span>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                          <div className="text-nowrap me-3"><span className="d-inline-block align-middle text-muted">3</span><i className="ci-star-filled fs-xs ms-1"></i></div>
                          <div className="w-100">
                            <div className="progress" style={{ height: '4px' }}>
                              <div className="progress-bar" role="progressbar" style={{ width: '17%', backgroundColor: '#ffda75' }} aria-valuenow="17" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                          </div><span className="text-muted ms-3">9</span>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                          <div className="text-nowrap me-3"><span className="d-inline-block align-middle text-muted">2</span><i className="ci-star-filled fs-xs ms-1"></i></div>
                          <div className="w-100">
                            <div className="progress" style={{ height: '4px' }}>
                              <div className="progress-bar" role="progressbar" style={{ width: ' 9%', backgroundColor: '#fea569' }} aria-valuenow="9" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                          </div><span className="text-muted ms-3">4</span>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="text-nowrap me-3"><span className="d-inline-block align-middle text-muted">1</span><i className="ci-star-filled fs-xs ms-1"></i></div>
                          <div className="w-100">
                            <div className="progress" style={{ height: '4px' }}>
                              <div className="progress-bar bg-danger" role="progressbar" style={{ width: '4%' }} aria-valuenow="4" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                          </div><span className="text-muted ms-3">2</span>
                        </div>
                      </div>

                      <div className="pb-4 mb-4">
                        <div className="accordion-item">
                          <h2 className="accordion-header" id="headingTwo">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">Write a review</button>
                          </h2>
                          <div className="accordion-collapse collapse" id="collapseTwo" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                            <div className="bg-secondary py-grid-gutter px-grid-gutter rounded-3">
                              <Form className="needs-validation" noValidate>
                                <div className="mb-3">
                                  <label className="form-label" htmlFor="review-rating">Rating<span className="text-danger">*</span></label>
                                  <select className="form-select" required id="review-rating" name="rating" value={feedbackFormObj.rating} onChange={this.handleFeedbackChange} >
                                    <option value="">Choose rating</option>
                                    <option value="5">5 stars</option>
                                    <option value="4">4 stars</option>
                                    <option value="3">3 stars</option>
                                    <option value="2">2 stars</option>
                                    <option value="1">1 star</option>
                                  </select>
                                  <div className="invalid-feedback">Please choose rating!</div>
                                </div>
                                <div className="mb-3">
                                  <label className="form-label" htmlFor="review-text">Review<span className="text-danger">*</span></label>
                                  <textarea className="form-control" rows="6" required id="review-text" name="message" value={feedbackFormObj.message} onChange={this.handleFeedbackChange}></textarea>
                                  <div className="invalid-feedback">Please write a review!</div>
                                </div>
                                <button className="btn btn-primary d-block w-100" type="submit" onClick={this.handleFeedbackSubmit} >Submit a Review</button>
                              </Form>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Snackbar
                    anchorOrigin={{ vertical: this.state.vertical, horizontal: this.state.horizontal }}
                    open={this.state.open}
                    autoHideDuration={5000}
                    onClose={this.handleClose}
                    key={Math.random()}
                  >
                    <Alert onClose={this.handleClose} severity="success">
                      Review Submitted!
                    </Alert>
                  </Snackbar>
                </div>
              </div>
            </div> */}

        </div>

      </main>
    </>
  );
}
