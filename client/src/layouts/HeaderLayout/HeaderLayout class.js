import React, { Component } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Grid, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import BuyersCartlogo1 from "assets/img/logo/BuyersCartlogo1.jpg";

export default class HeaderLayout extends Component {

  constructor(props) {
    super(props)
    this.state = {
      isLoggedin: false,
      loginFormObj: {
        userId: '',
        phoneNumber: '',
        email: '',
        password: '',
        isOtpRequested: false,
        channel: 'web',
        userType: 'customer',
        otpDetailsId: '',
        otp: '',
      },
      sessionData: {
        sessionDetailsId: '',
        authToken: ''
      },
      errors: {},
      dataFromApi: {},
      searchTerm: '',
    }
  }

  handleLogInChange = (e) => {
    const tempObj = this.state.loginFormObj;
    tempObj[e.target.name] = e.target.value;

    this.setState({ loginFormObj: tempObj })
    console.log(tempObj);
  }

  handleGetOtp = async (e) => {
    console.log('inside handleGetOtp')
    e.preventDefault();
    let { loginFormObj } = this.state;
    loginFormObj.isOtpRequested = true
    this.setState({ loginFormObj });
    console.log('this.state.loginFormObj', this.state.loginFormObj);

    console.log('getOtpResponse1')
    const getOtpResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/auth/login', this.state.loginFormObj)
    console.log('getOtpResponse2')
    console.log('getOtpResponse', getOtpResponse);
    const token = getOtpResponse.data.data.jwtToken.message[0]
    const myDecodedToken = decodeToken(token);
    const isMyTokenExpired = isExpired(token);
    console.log('myDecodedToken', myDecodedToken);
    console.log('isMyTokenExpired', isMyTokenExpired);
    if (!isMyTokenExpired) {
      this.setState({ dataFromApi: myDecodedToken });
    }
    console.log('this.state.dataFromApi, ', this.state.dataFromApi);

  }

  handleLogInSubmit = async (e) => {
    console.log('inside handleLogInSubmit')
    e.preventDefault();
    let { loginFormObj } = this.state;
    let { sessionData } = this.state;
    loginFormObj.isOtpRequested = false
    if (!loginFormObj.password) {
      loginFormObj.userId = this.state.dataFromApi.userData.userId
      loginFormObj.otpDetailsId = this.state.dataFromApi.otpData.otpDetailsId
    }
    if (loginFormObj.password) {
      loginFormObj.userId = ''
      loginFormObj.otpDetailsId = ''
    }

    this.setState({ loginFormObj });
    console.log('this.state.loginFormObj, ', this.state.loginFormObj);

    console.log('createSessionResponse1')
    const createSessionResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/auth/login', this.state.loginFormObj)
    console.log('createSessionResponse2')
    console.log('createSessionResponse', createSessionResponse);

    const token = createSessionResponse.data.data.jwtToken.message[0]
    const myDecodedToken = decodeToken(token);
    const isMyTokenExpired = isExpired(token);
    console.log('myDecodedToken', myDecodedToken);
    console.log('isMyTokenExpired', isMyTokenExpired);
    if (!isMyTokenExpired) {
      this.setState({ dataFromApi: myDecodedToken });
      this.setState({ isLoggedin: true })
    }
    console.log('this.state.dataFromApi, ', this.state.dataFromApi);

    sessionData.sessionDetailsId = this.state.dataFromApi.sessionData.sessionDetailsId
    sessionData.authToken = this.state.dataFromApi.sessionData.authToken

    this.setState({ sessionData });
    console.log('this.state.sessionData, ', this.state.sessionData);

    document.getElementById("btn-close-signModel").click();

  }

  handleLogout = async () => {
    this.setState({ isLoggedin: false })
    let { loginFormObj } = this.state;
    let { sessionData } = this.state;

    const logoutResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/auth/logout', {
      userId: loginFormObj.userId,
      sessionDetailsId: sessionData.sessionDetailsId
    })
    console.log('logoutResponse', logoutResponse);

    loginFormObj.userId = ''
    loginFormObj.phoneNumber = ''
    loginFormObj.email = ''
    loginFormObj.password = ''
    loginFormObj.isOtpRequested = false
    loginFormObj.otpDetailsId = ''
    loginFormObj.otp = ''
    this.setState({ loginFormObj });

    sessionData.sessionDetailsId = ''
    sessionData.authToken = ''

    this.setState({ sessionData });

    console.log('loggedout');
  }

  handleSearchChange = (e) => {
    const tempObj = this.state.loginFormObj;
    tempObj[e.target.name] = e.target.value;

    this.setState({ loginFormObj: tempObj })
    console.log(tempObj);
  }

  render() {
    const { loginFormObj } = this.state;
    const { errors } = this.state;

    return (
      <>
        <div>
          <div
            className="modal fade"
            id="signin-modal"
            tabIndex="-1"
            role="dialog"
          >
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header bg-secondary">
                  <ul className="nav nav-tabs card-header-tabs" role="tablist">
                    <li className="nav-item">
                      <a
                        className="nav-link fw-medium active"
                        href="#signin-tab"
                        data-bs-toggle="tab"
                        role="tab"
                        aria-selected="true"
                      >
                        <i className="ci-unlocked me-2 mt-n1"></i>
                        Sign in / Create account
                      </a>
                    </li>
                    {/* <li className="nav-item">
                    <a
                      className="nav-link fw-medium"
                      href="#signup-tab"
                      data-bs-toggle="tab"
                      role="tab"
                      aria-selected="false"
                    >
                      <i className="ci-user me-2 mt-n1"></i>Sign up
                    </a>
                  </li> */}
                  </ul>
                  <button
                    className="btn-close"
                    id="btn-close-signModel"
                    type="button"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body tab-content py-4">
                  <Form
                    // onSubmit={this.handleLogInSubmit}
                    className="needs-validation tab-pane fade show active"
                    autoComplete="off"
                    noValidate
                    id="signin-tab"
                  >
                    {/* <form
                  className="needs-validation tab-pane fade show active"
                  autoComplete="off"
                  noValidate
                  id="signin-tab"
                  > */}
                    <div className="mb-3">
                      <label className="form-label" htmlFor="si-email">Phone number</label>
                      <input className="form-control" type="text" id="si-email" placeholder="Enter Phone number" name="phoneNumber" value={loginFormObj.phoneNumber} onChange={this.handleLogInChange} />
                      <div className="invalid-feedback"> Please provide a valid Phone number.</div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label" htmlFor="si-otp">Enter OTP</label>
                      <button className="btn btn-link btn-shadow fs-sm" onClick={this.handleGetOtp} > Get OTP </button>
                      <input className="form-control" type="text" id="si-otp" placeholder="Enter OTP" name="otp" value={loginFormObj.otp} onChange={this.handleLogInChange} />
                      <div className="invalid-feedback"> Please provide a valid OTP.</div>
                    </div>

                    <div className="mb-3 d-flex flex-wrap justify-content-between">
                      <label className="form-label"> OR </label>
                    </div>

                    <div className="mb-3">
                      <label className="form-label" htmlFor="si-password">Password</label>
                      <div className="password-toggle">
                        <input className="form-control" type="password" id="si-password" placeholder="Enter Password" name="password" value={loginFormObj.password} onChange={this.handleLogInChange} autoComplete="off" />
                        <label className="password-toggle-btn" aria-label="Show/hide password" >
                          <input className="password-toggle-check" type="checkbox" />
                          <span className="password-toggle-indicator"></span>
                        </label>
                      </div>
                    </div>

                    <div className="container">
                      <div className="row">
                        <button className="btn btn-primary d-block w-100" type="submit" onClick={this.handleLogInSubmit} > Submit </button>
                      </div>
                    </div>
                    {/* </form> */}
                  </Form>

                </div>
              </div>
            </div>
          </div>

          {/* <!-- Navbar--> */}
          <header className="bg-light shadow-sm" data-fixed-element>  {/* fixed-top */}
            <div className="navbar navbar-expand-lg navbar-light">
              <div className="container">
                <Link className="navbar-brand d-none d-sm-block me-3 me-xl-4 flex-shrink-0" to={"/"}  >
                  <img src={BuyersCartlogo1} width="142" alt="BuyersCart" style={{ height: '50px', width: '50px', display: 'inline', verticalAlign: 'middle' }} />BuyersCart
                </Link>
                <Link className="navbar-brand d-sm-none me-2" to={"/"}  >
                  <img src={BuyersCartlogo1} width="74" alt="BuyersCart" style={{ height: '50px', width: '50px', display: 'inline', verticalAlign: 'middle' }} />BuyersCart
                </Link>
                {/* <!-- Search--> */}
                <div className="input-group d-none d-lg-flex flex-nowrap mx-4">
                  <i className="ci-search position-absolute top-50 start-0 translate-middle-y ms-3"></i>
                  <input className="form-control rounded-start w-100" type="text" placeholder="Search for products" style={{ borderColor: "#dae1e7" }} />
                  <select className="form-select flex-shrink-0" style={{ width: "10.5rem" }}>
                    <option>All categories</option>
                    {/* <option>Computers</option>
                      <option>Smartphones</option>
                      <option>TV, Video, Audio</option>
                      <option>Cameras</option>
                      <option>Headphones</option>
                      <option>Wearables</option>
                      <option>Printers</option>
                      <option>Video Games</option>
                      <option>Home Music</option>
                      <option>Data Storage</option> */}
                  </select>
                </div>
                {/* <!-- Toolbar--> */}
                <div className="navbar-toolbar d-flex flex-shrink-0 align-items-center ms-xl-2">
                  <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#sideNav"
                  >
                    <span className="navbar-toggler-icon"></span>
                  </button>
                  <a
                    className="navbar-tool d-flex d-lg-none"
                    href="#searchBox"
                    data-bs-toggle="collapse"
                    role="button"
                    aria-expanded="false"
                    aria-controls="searchBox"
                  >
                    <span className="navbar-tool-tooltip">Search</span>
                    <div className="navbar-tool-icon-box">
                      <i className="navbar-tool-icon ci-search"></i>
                    </div>
                  </a>
                  {/* <a className="navbar-tool d-none d-lg-flex" href="#">
                    <span className="navbar-tool-tooltip">Wishlist</span>
                    <div className="navbar-tool-icon-box">
                      <i className="navbar-tool-icon ci-heart"></i>
                    </div>
                  </a> */}
                  <a
                    className="navbar-tool ms-1 ms-lg-0 me-n1 me-lg-2"
                    href="#signin-modal"
                    data-bs-toggle="modal"
                  >
                    <div className="navbar-tool-icon-box">
                      <i className="navbar-tool-icon ci-user"></i>
                    </div>
                    {this.state.isLoggedin ?
                      <div className="navbar-tool-text ms-n3" display='none' >
                        My Account
                      </div>
                      :
                      <div className="navbar-tool-text ms-n3">
                        Login
                      </div>
                    }
                  </a>
                  {this.state.isLoggedin && <button className="btn btn-link" type="button" onClick={this.handleLogout}>Logout</button>}
                  <div className="navbar-tool dropdown ms-3">
                    <Link to={"/cart"}
                      className="navbar-tool-icon-box bg-secondary dropdown-toggle"
                    >
                      <span className="navbar-tool-label">3</span>
                      <i className="navbar-tool-icon ci-cart"></i>
                    </Link>
                    {/* <Link to={"/cart"} className="navbar-tool-text">
                      My Cart
                    </Link> */}
                    {/* <div className="dropdown-menu dropdown-menu-end">
                      <div
                        className="widget widget-cart px-3 pt-2 pb-3"
                        style={{ width: "20rem" }}
                      >
                        <div
                          style={{ height: "15rem" }}
                          data-simplebar
                          data-simplebar-auto-hide="false"
                        >
                          <div className="widget-cart-item pb-2 border-bottom">
                            <button
                              className="btn-close text-danger"
                              type="button"
                              aria-label="Remove"
                            >
                              <span aria-hidden="true">&times;</span>
                            </button>
                            <div className="d-flex align-items-center">
                              <a className="d-block" href="grocery-single.html">
                                <img
                                  src="img/grocery/cart/th01.jpg"
                                  width="64"
                                  alt="Product"
                                />
                              </a>
                              <div className="ps-2">
                                <h6 className="widget-product-title">
                                  <a href="grocery-single.html">
                                    Frozen Oven-ready Poultry
                                  </a>
                                </h6>
                                <div className="widget-product-meta">
                                  <span className="text-accent me-2">
                                    $15.<small>00</small>
                                  </span>
                                  <span className="text-muted">x 1</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="widget-cart-item py-2 border-bottom">
                            <button
                              className="btn-close text-danger"
                              type="button"
                              aria-label="Remove"
                            >
                              <span aria-hidden="true">&times;</span>
                            </button>
                            <div className="d-flex align-items-center">
                              <a className="d-block" href="grocery-single.html">
                                <img
                                  src="img/grocery/cart/th02.jpg"
                                  width="64"
                                  alt="Product"
                                />
                              </a>
                              <div className="ps-2">
                                <h6 className="widget-product-title">
                                  <a href="grocery-single.html">
                                    Nut Chocolate Paste (750g)
                                  </a>
                                </h6>
                                <div className="widget-product-meta">
                                  <span className="text-accent me-2">
                                    $6.<small>50</small>
                                  </span>
                                  <span className="text-muted">x 1</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="widget-cart-item py-2 border-bottom">
                            <button
                              className="btn-close text-danger"
                              type="button"
                              aria-label="Remove"
                            >
                              <span aria-hidden="true">&times;</span>
                            </button>
                            <div className="d-flex align-items-center">
                              <a className="d-block" href="grocery-single.html">
                                <img
                                  src="img/grocery/cart/th03.jpg"
                                  width="64"
                                  alt="Product"
                                />
                              </a>
                              <div className="ps-2">
                                <h6 className="widget-product-title">
                                  <a href="grocery-single.html">
                                    Mozzarella Mini Cheese
                                  </a>
                                </h6>
                                <div className="widget-product-meta">
                                  <span className="text-accent me-2">
                                    $3.<small>50</small>
                                  </span>
                                  <span className="text-muted">x 1</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="d-flex flex-wrap justify-content-between align-items-center pt-3">
                          <div className="fs-sm me-2 py-2">
                            <span className="text-muted">Total:</span>
                            <span className="text-accent fs-base ms-1">
                              $25.<small>00</small>
                            </span>
                          </div>
                          <a
                            className="btn btn-primary btn-sm"
                            href="grocery-checkout.html"
                          >
                            <i className="ci-card me-2 fs-base align-middle"></i>
                            Checkout<i className="ci-arrow-right ms-1 me-n1"></i>
                          </a>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
            {/* <!-- Search collapse--> */}
            <div className="collapse" id="searchBox">
              <div className="card pt-2 pb-4 border-0 rounded-0">
                <div className="container">
                  <div className="input-group">
                    <i className="ci-search position-absolute top-50 start-0 translate-middle-y ms-3"></i>
                    <input
                      className="form-control rounded-start"
                      type="text"
                      placeholder="Search for products"
                    />
                  </div>
                </div>
              </div>
            </div>


          </header>
        </div>
      </>
    );
  }
}
