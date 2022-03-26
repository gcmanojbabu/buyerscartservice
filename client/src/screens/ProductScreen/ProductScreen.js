import React, { Component } from "react";
import Background from "assets/img/intro/intro-hero.jpg";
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
import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Button, Grid, Snackbar, Stack, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useNavigate } from "react-router-dom";

export default class ProductScreen extends Component {
  constructor(props) {
    super(props)
    this.state = {
      productDetails: {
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
      },
      feedbackDetails: [{
        feedbackId: '',
        userId: '',
        productId: '',
        status: '',
        message: '',
        rating: '',
        media: '',
      }],
      // productData: {
      //   colour: '',
      //   size: '',
      // },
      isLoggedin: true,  // from Headerlayout
      loginFormObj: {  // from Headerlayout
        userId: '9a767fb6-2f4e-4018-a10a-013d932ac16b',
      },

      feedbackFormObj: {
        userId: '',
        productId: '',
        message: '',
        rating: '',
        feedbackFrom: 'productPage',
        media: '',
        createdAt: '',
      },
      open: false,
      vertical: 'top',
      horizontal: 'center',
    }
  };

  colourChange = (e) => {
    console.log('inside colourChange')
    let { productData } = this.state;
    productData.colour = e.target.value
    this.setState({ productData })
  }

  variationChange = (e) => {
    console.log('insdie variationChange')

    // let { productData } = this.state;
    // productData.size = e.target.value
    // this.setState({ productData })
  }

  async componentDidMount() {
    let productIdFromUrl = window.location.pathname
    console.log('window.location.pathname', window.location.pathname)
    productIdFromUrl = productIdFromUrl.split('/')[2]
    const { productDetails } = this.state;
    let { productData } = this.state;
    let feedbackDetails = [];

    console.log('productDetailsResponse1')
    const productDetailsResponse = await axios.get('http://localhost:8200/api/v1/product/' + productIdFromUrl)
    console.log('productDetailsResponse2')
    console.log('productDetailsResponse', productDetailsResponse)

    productDetails.name = productDetailsResponse.data.data.name
    productDetails.productId = productDetailsResponse.data.data.productId
    productDetails.price = productDetailsResponse.data.data.price
    productDetails.information = productDetailsResponse.data.data.information
    productDetails.desc = productDetailsResponse.data.data.desc
    productDetails.discountId = productDetailsResponse.data.data.discountId
    productDetails.categoryId = productDetailsResponse.data.data.categoryId
    productDetails.status = productDetailsResponse.data.data.status
    productDetails.relatedProductsId = productDetailsResponse.data.data.relatedProductsId
    productDetails.addonDetails = productDetailsResponse.data.data.addonDetails
    productDetails.variation = productDetailsResponse.data.data.variation
    productDetails.sellerId = productDetailsResponse.data.data.sellerId

    this.setState({ productDetails });
    console.log('this.state.productDetails', this.state.productDetails);

    console.log('feedbackDetailsResponse1')
    const feedbackDetailsResponse = await axios.get('http://localhost:8200/api/v1/product/getFeedbacks/' + productIdFromUrl)
    console.log('feedbackDetailsResponse2')
    console.log('feedbackDetailsResponse', feedbackDetailsResponse)

    feedbackDetailsResponse.data.data.map((element, index) => {
      feedbackDetails.push(element)
    })

    this.setState({ feedbackDetails });
    console.log('this.state.feedbackDetails', this.state.feedbackDetails);
  }

  handleFeedbackChange = (e) => {
    const tempObj = this.state.feedbackFormObj;
    tempObj[e.target.name] = e.target.value;
    console.log('e.target.name', e.target.name)
    console.log('e.target.value', e.target.value)
    this.setState({ feedbackFormObj: tempObj })
    console.log(tempObj);
  }

  handleFeedbackSubmit = async (e) => {
    console.log('inside handleFeedbackSubmit')
    e.preventDefault();
    let { feedbackFormObj } = this.state;
    if (this.state.isLoggedin) {
      feedbackFormObj.userId = this.state.loginFormObj.userId
      feedbackFormObj.productId = this.state.productId

      console.log('addFeedbackResponse1')
      const addFeedbackResponse = await axios.post('http://localhost:8200/api/v1/product/addFeedback/', this.state.feedbackFormObj)
      console.log('addFeedbackResponse2')
      console.log('addFeedbackResponse', addFeedbackResponse);

      if (addFeedbackResponse) {
        feedbackFormObj.rating = ''
        feedbackFormObj.message = ''
        feedbackFormObj.media = ''

        console.log('call handleClick')
        this.handleClick({ vertical: 'top', horizontal: 'right' })
      }

      this.setState({ feedbackFormObj });
    }
  }


  handleClick = (value) => {
    console.log('vertical', value.vertical)
    console.log('horizontal', value.horizontal)
    this.setState({ open: true })
    this.setState({ vertical: value.vertical })
    this.setState({ horizontal: value.horizontal })
  };

  handleClose = () => {
    this.setState({ open: false })
  };

  render() {
    const { productDetails } = this.state;
    const { feedbackDetails } = this.state;
    const { productData } = this.state;
    const { feedbackFormObj } = this.state;

    return (
      <>
        <main className="page-wrapper" >
          {/* <!-- Custom page title--> */}
          <div className="page-title-overlap bg-dark pt-4">
            <div className="container d-lg-flex justify-content-between py-2 py-lg-3">
              <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start" style={{ backgroundColor: 'unset' }}>
                    <li className="breadcrumb-item"><a className="text-nowrap" href="index.html"><i className="ci-home"></i>Home</a></li>
                    <li className="breadcrumb-item text-nowrap"><a href="#">Shop</a>
                    </li>
                    <li className="breadcrumb-item text-nowrap active" aria-current="page">Product Page v.2</li>
                  </ol>
                </nav>
              </div>
              <div className="order-lg-1 pe-lg-4 text-center text-lg-start">
                <h1 className="h3 text-light mb-2">{productDetails.name}</h1>
                <div>
                  <div className="star-rating"><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star-filled active"></i><i className="star-rating-icon ci-star"></i>
                  </div><span className="d-inline-block fs-sm text-white opacity-70 align-middle mt-1 ms-1">74 Reviews</span>
                </div>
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
                              <img className="image-zoom" src={product01} data-zoom="/img/shop/single/gallery/08.jpg" alt="Product image" style={{ width: '100%', height: '100%' }} />
                              <div className="image-zoom-pane"></div>
                            </div>

                          </div>
                          <div className="product-gallery-thumblist order-sm-1">
                            <a className="product-gallery-thumblist-item active" href="#first"><img src={product01} alt="Product thumb" /></a>
                            <a className="product-gallery-thumblist-item" href="#second"><img src={product02} alt="Product thumb" /></a>
                            <a className="product-gallery-thumblist-item" href="#third"><img src={product03} alt="Product thumb" /></a>
                            <a className="product-gallery-thumblist-item" href="#fourth"><img src={product04} alt="Product thumb" /></a>
                            <a className="product-gallery-thumblist-item video-item" href="https://www.youtube.com/watch?v=nrQevwouWn0">
                              <div className="product-gallery-thumblist-item-text"><i className="ci-video"></i>Video</div>
                            </a>
                          </div>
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
                              < div className="product-badge product-available mt-n1"><i className="ci-security-check"></i>Product available</div> :
                              < div className="product-badge product-not-available mt-n1"><i className="ci-security-check"></i>Out of stock</div>}
                          </div>

                          <br />
                          {productDetails.variation ?
                            <div className="h3 fw-normal text-accent mb-3 me-1">
                              <div className="fs-sm mb-4"><span className="text-heading fw-medium me-1">Variation:</span></div>
                              <div className="position-relative me-n4 mb-3">
                                <select className="form-select me-3" onClick={this.variationChange} style={{ width: '15rem' }}>
                                  {productDetails.variation.map((element, index) => {
                                    return <option value={element.displayName} key={index} >{element.displayName.charAt(0).toUpperCase() + element.displayName.slice(1)}</option>
                                  })}
                                </select>
                              </div>
                            </div> : ''}

                          <div className="d-flex align-items-center pt-2 pb-4">
                            {productDetails.status !== 'NOTAVAILABLE' ?
                              <button className="btn btn-primary btn-shadow d-block w-100" type="button"><i className="ci-cart fs-lg me-2"></i>Add to Cart</button> :
                              <button className="btn btn-primary btn-shadow d-block w-100" disabled type="button"><i className="ci-cart fs-lg me-2"></i>Add to Cart</button>}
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

            {/* <!-- Reviews--> */}
            <div className="border-top border-bottom my-lg-3 py-5">
              <div className="container pt-md-2" id="reviews">
                <h2 className="h3 pb-2">Reviews</h2>
                <div className="row pt-4">
                  {/* <!-- Reviews list--> */}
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
                    {/* <!-- Review--> */}
                    {feedbackDetails.map((element, index) => {
                      return <div className="product-review pb-4 mb-4 border-bottom" key={index}>
                        <div className="d-flex mb-3">
                          <div className="d-flex align-items-center me-4 pe-2">
                            {/* <img className="rounded-circle" src="/img/shop/reviews/011.svg" width="50" alt="Rafael Marquez" /> */}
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
                  {/* <!-- Leave review form--> */}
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
                                <button className="btn btn-primary btn-shadow d-block w-100" type="submit" onClick={this.handleFeedbackSubmit} >Submit a Review</button>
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
            </div>
          </div>

          {/* <!-- Product list (You may also like)--> */}
          <div className="container pt-lg-2 pb-5 mb-md-3">
            <h2 className="h3 text-center pb-4">You may also like</h2>
            {/* <!-- Products grid (Trending products)--> */}
            <section className="container pt-5">
              {/* <!-- Grid--> */}
              <div className="row pt-2 mx-n2">
                {/* <!-- Product--> */}
                <div className="col-lg-3 col-md-4 col-sm-6 px-2 mb-4">
                  <div className="card product-card">
                    <div className="product-card-actions d-flex align-items-center">
                      <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                    </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="/img/shop/catalog/62.jpg" alt="Product" /></a>
                    <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Wearable Electronics</a>
                      <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Fitness GPS Smart Watch</a></h3>
                      <div className="d-flex justify-content-between">
                        <div className="product-price"><span className="text-accent">₹317.<small>40</small></span></div>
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
                    <div className="product-card-actions d-flex align-items-center">
                      <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                    </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="/img/shop/catalog/63.jpg" alt="Product" /></a>
                    <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Smartphones</a>
                      <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Popular Smartphone 128GB</a></h3>
                      <div className="d-flex justify-content-between">
                        <div className="product-price"><span className="text-accent">₹965.<small>00</small></span></div>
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
                    <div className="product-card-actions d-flex align-items-center">
                      <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                    </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="/img/shop/catalog/64.jpg" alt="Product" /></a>
                    <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Wearable Electronics</a>
                      <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Smart Watch Series 5, Aluminium</a></h3>
                      <div className="d-flex justify-content-between">
                        <div className="product-price"><span className="text-accent">₹349</span></div>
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
                    <div className="product-card-actions d-flex align-items-center">
                      <button className="btn-wishlist btn-sm" type="button" data-bs-toggle="tooltip" data-bs-placement="left" title="Add to wishlist"><i className="ci-heart"></i></button>
                    </div><a className="card-img-top d-block overflow-hidden" href="shop-single-v2.html"><img src="/img/shop/catalog/65.jpg" alt="Product" /></a>
                    <div className="card-body py-2"><a className="product-meta d-block fs-xs pb-1" href="#">Computers</a>
                      <h3 className="product-title fs-sm"><a href="shop-single-v2.html">Convertible 2-in-1 HD Laptop</a></h3>
                      <div className="d-flex justify-content-between">
                        <div className="product-price"><span className="text-accent">₹412.<small>00</small></span></div>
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
          </div>
        </main>
      </>
    );
  }
}
