// not done
import React, { Component, useEffect, useState } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Avatar, Box, Button, Grid, IconButton, Menu, MenuItem, Snackbar, Tab, Tabs, TextField, Toolbar, Tooltip, Typography } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import BuyersCartlogo1 from "assets/img/logo/BuyersCartlogo1.jpg";
import { getUserSessionId, setAuthToken } from "helpers/handleAuthToken";
import { clearLocalStorage, getLocalStorageItem } from "helpers/localStorage";
import TabPanel from '@mui/lab/TabPanel';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
// import { useHistory } from "react-router-dom";

export default function AuthScreen(props) {
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [loginFormObj, setLoginFormObj] = useState({
    userId: '',
    phoneNumber: '',
    email: '',
    password: '',
    ConfirmPassword: '',
    isOtpRequested: false,
    channel: 'web',
    userType: 'customer',
    otpDetailsId: '',
    otp: '',
    isLoginAgree: false,
    isSignupAgree: false,
  })
  // const [sessionData, setSessionData] = useState({
  //   sessionDetailsId: '',
  //   authToken: ''
  // })
  const [errors, setErrors] = useState({})
  const [dataFromApi, setDataFromApi] = useState({})
  const [searchTerm, setSearchTerm] = useState('')
  const [haveAccount, setHaveAccount] = useState(true)
  // let history = useHistory();

  const [SnackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')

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
      console.log('dataFromApi, ', dataFromApi);
      setIsLoggedin(true)
      props.history.push("/");
    }
  }

  const handleSignUpSubmit = async (e) => {
    console.log('inside handleSignUpSubmit')
    e.preventDefault();

    let isValidated = false
    let signUpResponse = {}
    if (loginFormObj.password === loginFormObj.ConfirmPassword) {
      isValidated = true
    }

    if (isValidated) {
      console.log('signUpResponse1')
      signUpResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/auth/signUp', {
        phoneNumber: loginFormObj.phoneNumber,
        password: loginFormObj.password,
        channel: loginFormObj.channel,
        userType: loginFormObj.userType,
      })
      console.log('signUpResponse2')
      console.log('signUpResponse', signUpResponse);
    }

    if (signUpResponse.data.data.isUserCreated) {
      handleLogInSubmit(e)
    }

    if (signUpResponse.data.data.isUserExisted) {
      setSnackbarMessage('Account already existed! <strong> Please Login</strong>')
      handleSnackbarClick()
    }

  }

  // Snackbar bar
  const handleSnackbarClick = (value) => {
    setSnackbarOpen(true)
  };
  const handleSnackbarClose = () => {
    setSnackbarOpen(false)
  };

  const toggleForm = () => {
    console.log('inside toggleForm')
    if (haveAccount) {
      setHaveAccount(false)
    }
    else {
      setHaveAccount(true)
    }
  }

  const toggleLoginAgree = () => {
    console.log('inside toggleAgree')
    const tempObj = loginFormObj;
    if (tempObj.isLoginAgree) {
      tempObj['isLoginAgree'] = false;
    }
    else {
      tempObj['isLoginAgree'] = true;
    }

    setLoginFormObj({ ...tempObj })
  }

  const toggleSignupAgree = () => {
    console.log('inside toggleAgree')
    const tempObj = loginFormObj;
    if (tempObj.isSignupAgree) {
      tempObj['isSignupAgree'] = false;
    }
    else {
      tempObj['isSignupAgree'] = true;
    }

    setLoginFormObj({ ...tempObj })
  }


  return (
    <>
      <main className="page-wrapper">
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <div className="modal-content" style={{ width: '500px' }}>
            <div className="modal-header bg-secondary">

              {haveAccount ?
                <ul className="nav nav-tabs card-header-tabs" role="tablist">
                  <li className="nav-item">
                    <Button variant="text" >
                      <div className="nav-link fw-medium active" ><i className="ci-unlocked me-2 mt-n1"></i><p style={{ fontWeight: 'bold', display: 'inline' }}>Sign in</p></div>
                    </Button>
                  </li>
                  <li className="nav-item" >
                    <Button variant="text" onClick={toggleForm} style={{ color: "#4b566b" }}>
                      <div className="nav-link fw-medium"><i className="ci-user me-2 mt-n1"></i><p style={{ fontWeight: 'bold', display: 'inline' }}>Create Account</p></div>
                    </Button>
                  </li>
                </ul>
                :
                <ul className="nav nav-tabs card-header-tabs" role="tablist">
                  <li className="nav-item">
                    <Button variant="text" onClick={toggleForm} style={{ color: "#4b566b" }}>
                      <div className="nav-link fw-medium " ><i className="ci-unlocked me-2 mt-n1"></i><p style={{ fontWeight: 'bold', display: 'inline' }}>Sign in</p></div>
                    </Button>
                  </li>
                  <li className="nav-item">
                    <Button variant="text">
                      <div className="nav-link fw-medium active"><i className="ci-user me-2 mt-n1"></i><p style={{ fontWeight: 'bold', display: 'inline' }}>Create Account</p></div>
                    </Button>
                  </li>
                </ul>}
            </div>

            <div className="modal-body tab-content py-4">
              {haveAccount ?
                <form className="needs-validation tab-pane show active" autoComplete="off" noValidate id="signin-tab">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="si-email">Phone Number</label>
                    <input className="form-control" type="text" id="si-email" placeholder="Enter Phone number" name="phoneNumber" value={loginFormObj.phoneNumber} onChange={handleLogInChange} />
                    <div className="invalid-feedback"> Please provide a valid Phone number.</div>
                  </div>

                  {/* otp */}
                  {/* <div className="mb-3">
                    <label className="form-label" htmlFor="si-otp">Enter OTP</label>
                    <button className="btn btn-link btn-shadow fs-sm" onClick={handleGetOtp} > Get OTP </button>
                    <input className="form-control" type="text" id="si-otp" placeholder="Enter OTP" name="otp" value={loginFormObj.otp} onChange={handleLogInChange} />
                    <div className="invalid-feedback"> Please provide a valid OTP.</div>
                  </div>

                  <div className="mb-3 d-flex flex-wrap justify-content-between">
                    <label className="form-label"> <strong>OR</strong> </label>
                  </div> */}

                  <div className="mb-3">
                    <label className="form-label" htmlFor="si-password">Password</label>
                    <div className="password-toggle">
                      <input className="form-control" type="password" id="si-password" placeholder="Enter Password" name="password" value={loginFormObj.password} onChange={handleLogInChange} autoComplete="off" />
                      <label className="password-toggle-btn" aria-label="Show/hide password" >
                        <input className="password-toggle-check" type="checkbox" />
                        <span className="password-toggle-indicator"></span>
                      </label>
                    </div>
                  </div>

                  <div className="mb-3 d-flex flex-wrap justify-content-between">
                    <div className="form-check mb-2">
                      <input className="form-check-input" type="checkbox" id="si-remember" checked={loginFormObj.isLoginAgree} onChange={toggleLoginAgree} />
                      <label className="form-check-label" htmlFor="si-remember">I agree to <a href='#'>terms and conditions</a></label>
                    </div>
                  </div>
                  <button className="btn btn-primary d-block w-100" disabled={!loginFormObj.isLoginAgree} onClick={handleLogInSubmit}>Submit</button>
                </form>
                :
                <form className="needs-validation tab-pane show active" autoComplete="off" noValidate id="signup-tab">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="si-email">Phone Number</label>
                    <input className="form-control" type="text" id="si-email" placeholder="Enter Phone number" name="phoneNumber" value={loginFormObj.phoneNumber} onChange={handleLogInChange} />
                    <div className="invalid-feedback"> Please provide a valid Phone number.</div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="si-password">Password</label>
                    <div className="password-toggle">
                      <input className="form-control" type="password" id="si-password" placeholder="Enter Password" name="password" value={loginFormObj.password} onChange={handleLogInChange} autoComplete="off" />
                      <label className="password-toggle-btn" aria-label="Show/hide password" >
                        <input className="password-toggle-check" type="checkbox" />
                        <span className="password-toggle-indicator"></span>
                      </label>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="si-password">Confirm Password</label>
                    <div className="password-toggle">
                      <input className="form-control" type="password" id="si-password" placeholder="Re-Enter Password" name="ConfirmPassword" value={loginFormObj.ConfirmPassword} onChange={handleLogInChange} autoComplete="off" />
                      <label className="password-toggle-btn" aria-label="Show/hide password" >
                        <input className="password-toggle-check" type="checkbox" />
                        <span className="password-toggle-indicator"></span>
                      </label>
                    </div>
                  </div>

                  <div className="mb-3 d-flex flex-wrap justify-content-between">
                    <div className="form-check mb-2">
                      <input className="form-check-input" type="checkbox" id="si-remember" checked={loginFormObj.isSignupAgree} onChange={toggleSignupAgree} />
                      <label className="form-check-label" htmlFor="si-remember">I agree to <a href='#'>terms and conditions</a></label>
                    </div>
                  </div>
                  <button className="btn btn-primary d-block w-100" disabled={!loginFormObj.isSignupAgree} onClick={handleSignUpSubmit}>Submit</button>
                </form>}
            </div>
          </div>
        </Grid>

        <Snackbar
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          open={SnackbarOpen}
          autoHideDuration={3000}
          onClose={handleSnackbarClose}
          key={Math.random()}
        >
          <Alert onClose={handleSnackbarClose} severity="success">
            <div dangerouslySetInnerHTML={{ __html: snackbarMessage }} />
          </Alert>
        </Snackbar>
      </main >
    </>
  )
}
