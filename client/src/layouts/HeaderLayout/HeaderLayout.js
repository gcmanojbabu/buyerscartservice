import React, { Component, useEffect, useState } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Avatar, Box, Grid, IconButton, Menu, MenuItem, TextField, Toolbar, Tooltip, Typography } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import BuyersCartlogo1 from "assets/img/logo/BuyersCartlogo1.jpg";
import { getUserSessionId, setAuthToken } from "helpers/handleAuthToken";
import { clearLocalStorage, getLocalStorageItem } from "helpers/localStorage";

export default function HeaderLayout(props) {

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [loginFormObj, setLoginFormObj] = useState({
    userId: '',
    phoneNumber: '',
    email: '',
    password: '',
    isOtpRequested: false,
    channel: 'web',
    userType: 'customer',
    otpDetailsId: '',
    otp: '',
  })
  // const [sessionData, setSessionData] = useState({
  //   sessionDetailsId: '',
  //   authToken: ''
  // })
  const [errors, setErrors] = useState({})
  const [dataFromApi, setDataFromApi] = useState({})
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {

        if (getUserSessionId()) {
          setIsLoggedin(true)
        }

      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();
  }, []);

  const handleLogInChange = (e) => {
    const tempObj = loginFormObj;
    console.log(tempObj);
    tempObj[e.target.name] = e.target.value;

    setLoginFormObj({ ...tempObj })
    console.log(tempObj);
  }

  const handleGetOtp = async (e) => {
    console.log('inside handleGetOtp')
    e.preventDefault();
    loginFormObj.isOtpRequested = true
    setLoginFormObj(loginFormObj);
    console.log('loginFormObj', loginFormObj);

    console.log('getOtpResponse1')
    const getOtpResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/auth/login', loginFormObj)
    console.log('getOtpResponse2')
    console.log('getOtpResponse', getOtpResponse);
    const token = getOtpResponse.data.data.jwtToken.message[0]

    const myDecodedToken = decodeToken(token);
    const isMyTokenExpired = isExpired(token);
    console.log('myDecodedToken', myDecodedToken);
    console.log('isMyTokenExpired', isMyTokenExpired);
    if (!isMyTokenExpired) {
      setDataFromApi(myDecodedToken)
    }
    console.log('dataFromApi, ', dataFromApi);

  }

  const handleLogInSubmit = async (e) => {
    console.log('inside handleLogInSubmit')
    e.preventDefault();
    loginFormObj.isOtpRequested = false
    if (!loginFormObj.password) {
      loginFormObj.userId = dataFromApi.userData.userId
      loginFormObj.otpDetailsId = dataFromApi.otpData.otpDetailsId
    }
    if (loginFormObj.password) {
      loginFormObj.userId = ''
      loginFormObj.otpDetailsId = ''
    }

    setLoginFormObj(loginFormObj);
    console.log('loginFormObj, ', loginFormObj);

    console.log('createSessionResponse1')
    const createSessionResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/auth/login', loginFormObj)
    console.log('createSessionResponse2')
    console.log('createSessionResponse', createSessionResponse);

    const token = createSessionResponse.data.data.jwtToken.message[0]
    const myDecodedToken = decodeToken(token);
    const isMyTokenExpired = isExpired(token);
    setAuthToken(token)
    console.log('myDecodedToken', myDecodedToken);
    console.log('isMyTokenExpired', isMyTokenExpired);
    if (!isMyTokenExpired) {
      setDataFromApi(myDecodedToken);
      setIsLoggedin(true)
    }
    console.log('dataFromApi, ', dataFromApi);

    // sessionData.sessionDetailsId = dataFromApi.sessionData.sessionDetailsId
    // sessionData.authToken = dataFromApi.sessionData.authToken

    // setSessionData(sessionData);
    // console.log('sessionData, ', sessionData);

    document.getElementById("btn-close-signModel").click();
  }

  const handleLogout = async () => {
    console.log('inside handleLogout')
    setIsLoggedin(false)
    console.log('isLoggedin', isLoggedin)

    const logoutResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/auth/logout', {
      userId: loginFormObj.userId,
      sessionDetailsId: getUserSessionId()
      // sessionDetailsId: sessionData.sessionDetailsId
    })
    console.log('logoutResponse', logoutResponse);

    loginFormObj.userId = ''
    loginFormObj.phoneNumber = ''
    loginFormObj.email = ''
    loginFormObj.password = ''
    loginFormObj.isOtpRequested = false
    loginFormObj.otpDetailsId = ''
    loginFormObj.otp = ''
    setLoginFormObj({ ...loginFormObj });

    // sessionData.sessionDetailsId = ''
    // sessionData.authToken = ''

    // setSessionData(sessionData);

    // remove local storage
    const clearLocalStorageRes = clearLocalStorage()

    console.log('loggedout');
  }

  const handleSearchChange = (e) => {
    // const tempObj = loginFormObj;
    // tempObj[e.target.name] = e.target.value;

    // setLoginFormObj(tempObj)
    // console.log(tempObj);
  }
  const handleKeyDown = (event) => {
    console.log('inside handleSearchChange')
    if (event.key === 'Enter') {
      console.log('do validate')
    }
  }

  // const settingsLogin = ['Account', 'Login'];
  // const settingsLogout = ['Account', 'Logout'];
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <>
      <div>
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
                <input className="form-control rounded-start w-100" type="text" placeholder="Search for products" style={{ borderColor: "#dae1e7" }} onKeyDown={handleKeyDown} />
                <select className="form-select flex-shrink-0" style={{ width: "10.5rem" }}>
                  <option>All categories</option>
                </select>
              </div>
              {/* <!-- Toolbar--> */}
              <div className="navbar-toolbar d-flex flex-shrink-0 align-items-center ms-xl-2">
                {/* <button
                  className="navbar-toggler"
                  type="button"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#sideNav"
                >
                  <span className="navbar-toggler-icon"></span>
                </button> */}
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

                {/* <div className="navbar-tool-icon-box">
                  <i className="navbar-tool-icon ci-user"></i>
                </div>
                {isLoggedin ?
                  <>
                    <div className="navbar-tool-text ms-n3" display='none' >
                      My Account
                    </div>
                    <button className="btn btn-link" type="button" onClick={handleLogout}>Logout</button>
                  </>
                  :
                  <>
                    <div className="navbar-tool-text ms-n3">
                      <a
                        className="navbar-tool ms-1 ms-lg-0 me-n1 me-lg-2"
                        href="#signin-modal"
                        id="loginModal"
                        data-bs-toggle="modal"
                      >
                        Login
                      </a>
                    </div>
                  </>} */}

                <div>
                  <Toolbar disableGutters>
                    <Box sx={{ flexGrow: 0 }}>
                      <Tooltip title="Open settings">
                        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                          <Avatar alt="" />
                        </IconButton>
                      </Tooltip>
                      {isLoggedin ?
                        <Menu
                          sx={{ mt: '45px' }}
                          id="menu-appbar"
                          anchorEl={anchorElUser}
                          anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          keepMounted
                          transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          open={Boolean(anchorElUser)}
                          onClose={handleCloseUserMenu}
                        >
                          <MenuItem>
                            <Typography textAlign="center">Account</Typography>
                          </MenuItem>
                          <MenuItem>
                            <Typography textAlign="center">Orders</Typography>
                          </MenuItem>
                          <MenuItem>
                            <Typography textAlign="center">
                              <a
                                className="navbar-tool ms-1 ms-lg-0 me-n1 me-lg-2"
                                onClick={handleLogout}
                              >Logout</a>
                              {/* <button className="btn btn-link" type="button" onClick={handleLogout}>Logout</button> */}
                            </Typography>
                          </MenuItem>
                          {/* {settingsLogin.map((setting) => (
                          <MenuItem key={setting} onClick={handleCloseUserMenu}>
                            <Typography textAlign="center">{setting}</Typography>
                          </MenuItem>
                        ))} */}
                        </Menu>
                        :
                        <Menu
                          sx={{ mt: '45px' }}
                          id="menu-appbar"
                          anchorEl={anchorElUser}
                          anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          keepMounted
                          transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          open={Boolean(anchorElUser)}
                          onClose={handleCloseUserMenu}
                        >
                          <MenuItem>
                            <Typography textAlign="center">
                              <a
                                className="navbar-tool ms-1 ms-lg-0 me-n1 me-lg-2"
                                href="#signin-modal"
                                id="loginModal"
                                data-bs-toggle="modal"
                                onClick={handleCloseUserMenu}
                              >
                                <Link to={"/auth"}
                                >Login</Link>
                              </a>
                            </Typography>
                          </MenuItem>
                          {/* {settingsLogin.map((setting) => (
                          <MenuItem key={setting} onClick={handleCloseUserMenu}>
                            <Typography textAlign="center">{setting}</Typography>
                          </MenuItem>
                        ))} */}
                        </Menu>}
                    </Box>
                  </Toolbar>
                </div>

                <div className="navbar-tool dropdown ms-3">
                  <Link to={"/cart"}
                    className="navbar-tool-icon-box bg-secondary"
                  >
                    {/* <span className="navbar-tool-label">3</span> */}
                    <div>
                      <i className="navbar-tool-icon ci-cart"></i>
                    </div>
                  </Link>
                  <Link to={"/cart"}
                    className="navbar-tool-icon-box dropdown-toggle"
                  >
                    <span className="dropdown-toggle" >Cart</span>
                  </Link>
                  {/* <Link to={"/cart"} className="navbar-tool-text">
                      My Cart
                    </Link> */}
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