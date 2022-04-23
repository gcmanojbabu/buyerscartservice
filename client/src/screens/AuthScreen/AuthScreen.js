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
import { Alert, AlertTitle, Avatar, Box, Button, Grid, IconButton, Menu, MenuItem, Snackbar, Tab, Tabs, TextField, Toolbar, Tooltip, Typography } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import BuyersCartlogo1 from "assets/img/logo/BuyersCartlogo1.jpg";
import { getUserSessionId, setAuthToken } from "helpers/handleAuthToken";
import { clearLocalStorage, getLocalStorageItem } from "helpers/localStorage";
import TabPanel from '@mui/lab/TabPanel';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import httpClient from "helpers/http-common";
// import { useHistory } from "react-router-dom";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';

export default function AuthScreen(props) {
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [loginFormObj, setLoginFormObj] = useState({
    userId: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    isOtpRequested: false,
    channel: 'web',
    userType: 'customer',
    otpDetailsId: '',
    otp: '',
    isLoginAgree: false,
    isSignupAgree: false,
  })
  const [loginFormObjErrors, setLoginFormObjErrors] = useState({})
  const [signupFormObjErrors, setSignupFormObjErrors] = useState({})

  const [dataFromApi, setDataFromApi] = useState({})
  const [haveAccount, setHaveAccount] = useState(true)

  const [SnackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState('')
  const [isLoggedinFailed, setIsLoggedinFailed] = useState(false)
  const [isSignnUpFormValid, setIsSignnUpFormValid] = useState(false)
  const [isLogInFormValid, setIsLogInFormValid] = useState(false)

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
    tempObj[e.target.name] = e.target.value;

    setLoginFormObj({ ...tempObj })
    console.log('tempObj', tempObj);
  }

  const handleLoginValidation = () => {
    console.log('inside handleLoginValidation')
    let fields = loginFormObj;
    let loginFormObjErrorsTemp = {}
    let isLogInFormValidTemp = true;

    if (!fields.phoneNumber || !(/^\d+$/.test(fields.phoneNumber))) {
      isLogInFormValidTemp = false;
      loginFormObjErrorsTemp.phoneNumber = "Please enter valid phone number";
      console.log('loginFormObjErrors.phoneNumber', loginFormObjErrors.phoneNumber)
    }

    if (!fields.password) {
      isLogInFormValidTemp = false;
      loginFormObjErrorsTemp.password = "Please enter valid password";
      console.log('loginFormObjErrors.password', loginFormObjErrors.password)
    }

    setLoginFormObjErrors(loginFormObjErrorsTemp)
    setIsLogInFormValid(isLogInFormValidTemp)
    return isLogInFormValidTemp
  }

  const handleSignupValidation = () => {
    console.log('inside handleSignupValidation')
    let fields = loginFormObj;
    let signupFormObjErrorsTemp = {}
    let isSignnUpFormValidTemp = true;

    if (!fields.phoneNumber || fields.phoneNumber.length !== 10 || !(/^\d+$/.test(fields.phoneNumber))) {
      isSignnUpFormValidTemp = false;
      signupFormObjErrorsTemp.phoneNumber = "Please enter valid phone number";
      console.log('signupFormObjErrorsTemp.phoneNumber', signupFormObjErrorsTemp.phoneNumber)
    }

    if (!fields.password) {
      isSignnUpFormValidTemp = false;
      signupFormObjErrorsTemp.password = "Please enter valid password";
      console.log('signupFormObjErrorsTemp.password', signupFormObjErrorsTemp.password)
    }

    if (fields.password !== fields.confirmPassword) {
      isSignnUpFormValidTemp = false;
      signupFormObjErrorsTemp.confirmPassword = "Password mismatch";
      console.log('signupFormObjErrorsTemp.confirmPassword', signupFormObjErrorsTemp.confirmPassword)
    }

    setSignupFormObjErrors(signupFormObjErrorsTemp)
    setIsSignnUpFormValid(isSignnUpFormValidTemp)
    return isSignnUpFormValidTemp
  }

  const handleGetOtp = async (e) => {
    console.log('inside handleGetOtp')
    e.preventDefault();
    loginFormObj.isOtpRequested = true
    setLoginFormObj(loginFormObj);
    console.log('loginFormObj', loginFormObj);

    console.log('getOtpResponse1')
    const getOtpResponse = await httpClient.post('/auth/login', loginFormObj)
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
    setLoginFormObj(loginFormObj);
    console.log('loginFormObj, ', loginFormObj);

    const handleLogInValidationRes = handleLoginValidation()

    try {
      if (handleLogInValidationRes) {
        console.log('createSessionResponse1')
        const createSessionResponse = await httpClient.post('/auth/login', loginFormObj)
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
    } catch (error) {
      setIsLoggedin(false)
      setIsLoggedinFailed(true)

      console.log('unable to loggin')
    }
  }

  // login with otp
  // const handleLogInSubmit = async (e) => {
  //   console.log('inside handleLogInSubmit')
  //   e.preventDefault();
  //   loginFormObj.isOtpRequested = false
  //   if (!loginFormObj.password) {
  //     loginFormObj.userId = dataFromApi.userData.userId
  //     loginFormObj.otpDetailsId = dataFromApi.otpData.otpDetailsId
  //   }
  //   if (loginFormObj.password) {
  //     loginFormObj.userId = ''
  //     loginFormObj.otpDetailsId = ''
  //   }

  //   setLoginFormObj(loginFormObj);
  //   console.log('loginFormObj, ', loginFormObj);

  //   console.log('createSessionResponse1')
  //   const createSessionResponse = await httpClient.post('/auth/login', loginFormObj)
  //   console.log('createSessionResponse2')
  //   console.log('createSessionResponse', createSessionResponse);

  //   const token = createSessionResponse.data.data.jwtToken.message[0]
  //   const myDecodedToken = decodeToken(token);
  //   const isMyTokenExpired = isExpired(token);
  //   setAuthToken(token)
  //   console.log('myDecodedToken', myDecodedToken);
  //   console.log('isMyTokenExpired', isMyTokenExpired);
  //   if (!isMyTokenExpired) {
  //     setDataFromApi(myDecodedToken);
  //     console.log('dataFromApi, ', dataFromApi);
  //     setIsLoggedin(true)
  //     props.history.push("/");
  //   }
  // }

  const handleSignUpSubmit = async (e) => {
    console.log('inside handleSignUpSubmit')
    e.preventDefault();

    const handleSignupValidationRes = handleSignupValidation()
    let signUpResponse = {}
    try {
      console.log('isSignnUpFormValid', isSignnUpFormValid)
      if (handleSignupValidationRes) {
        console.log('signUpResponse1')
        signUpResponse = await httpClient.post('/auth/signUp', {
          phoneNumber: loginFormObj.phoneNumber,
          password: loginFormObj.password,
          channel: loginFormObj.channel,
          userType: loginFormObj.userType,
        })
        console.log('signUpResponse2')
        console.log('signUpResponse', signUpResponse);

        if (signUpResponse.data.data.isUserCreated) {
          handleLogInSubmit(e)
        }

        if (signUpResponse.data.data.isUserExisted) {
          setSnackbarMessage('Account already existed! <strong> Please Login</strong>')
          handleSnackbarClick()
        }
      }
    } catch (error) {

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
      <main className="page-wrapper" style={{ minHeight: '65vh' }}>
        {/* <br />
        <br />
        <br />
        <br /> */}
        <div style={{
          justifyContent: "center",
          display: 'flex',
          marginTop: '5vh'
        }}>
          {isLoggedinFailed &&
            <>
              <Alert variant="outlined" severity="error" style={{ width: '500px', margin: 'auto', border: '0' }}>
                Signin failed <strong>Please try again</strong>
              </Alert>
              <br />
            </>}

          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
            item sm={4}
          >
            <div className="modal-content" >
              <div className="modal-header bg-secondary">

                {haveAccount ?
                  <ul className="nav nav-tabs card-header-tabs" role="tablist">
                    <li className="nav-item">
                      <Button variant="text" >
                        <div className="nav-link fw-medium active" >
                          {/* <i className="ci-unlocked me-2 mt-n1"></i> */}
                          <LockOpenOutlinedIcon />
                          <p style={{ fontWeight: 'bold', display: 'inline' }}>&nbsp;Sign in</p></div>
                      </Button>
                    </li>
                    <li className="nav-item" >
                      <Button variant="text" onClick={toggleForm} style={{ color: "#4b566b" }}>
                        <div className="nav-link fw-medium">
                          <AccountCircleOutlinedIcon />
                          <p style={{ fontWeight: 'bold', display: 'inline' }}>&nbsp;Create Account</p></div>
                      </Button>
                    </li>
                  </ul>
                  :
                  <ul className="nav nav-tabs card-header-tabs" role="tablist">
                    <li className="nav-item">
                      <Button variant="text" onClick={toggleForm} style={{ color: "#4b566b" }}>
                        <div className="nav-link fw-medium " >
                          <LockOpenOutlinedIcon />
                          <p style={{ fontWeight: 'bold', display: 'inline' }}>&nbsp;Sign in</p></div>
                      </Button>
                    </li>
                    <li className="nav-item">
                      <Button variant="text">
                        <div className="nav-link fw-medium active">
                          <AccountCircleOutlinedIcon />
                          <p style={{ fontWeight: 'bold', display: 'inline' }}>&nbsp;Create Account</p></div>
                      </Button>
                    </li>
                  </ul>}
              </div>

              <div className="modal-body tab-content py-4">
                {haveAccount ?
                  <form className="needs-validation tab-pane show active" autoComplete="off" id="signin-tab">
                    <div className="mb-3">
                      <label className="form-label" htmlFor="si-email">Phone Number</label>
                      <input className="form-control" type="text" id="si-email" placeholder="Enter Phone number" name="phoneNumber" value={loginFormObj.phoneNumber} onChange={handleLogInChange} />
                      <Alert variant="outlined" icon={false} severity="error" style={{ width: '500px', margin: '0', padding: '0', border: '0' }}>
                        <AlertTitle>{loginFormObjErrors.phoneNumber}</AlertTitle>
                      </Alert>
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
                        <Alert variant="outlined" icon={false} severity="error" style={{ width: '500px', margin: '0', padding: '0', border: '0' }}>
                          <AlertTitle>{loginFormObjErrors.password}</AlertTitle>
                        </Alert>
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
                      <Alert variant="outlined" icon={false} severity="error" style={{ width: '500px', margin: '0', padding: '0', border: '0' }}>
                        <AlertTitle>{signupFormObjErrors.phoneNumber}</AlertTitle>
                      </Alert>
                    </div>

                    <div className="mb-3">
                      <label className="form-label" htmlFor="si-password">Password</label>
                      <div className="password-toggle">
                        <input className="form-control" type="password" id="si-password" placeholder="Enter Password" name="password" value={loginFormObj.password} onChange={handleLogInChange} autoComplete="off" />
                        <Alert variant="outlined" icon={false} severity="error" style={{ width: '500px', margin: '0', padding: '0', border: '0' }}>
                          <AlertTitle>{signupFormObjErrors.password}</AlertTitle>
                        </Alert>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label" htmlFor="si-password">Confirm Password</label>
                      <div className="password-toggle">
                        <input className="form-control" type="password" id="si-password" placeholder="Re-Enter Password" name="confirmPassword" value={loginFormObj.confirmPassword} onChange={handleLogInChange} autoComplete="off" />
                        <Alert variant="outlined" icon={false} severity="error" style={{ width: '500px', margin: '0', padding: '0', border: '0' }}>
                          <AlertTitle>{signupFormObjErrors.confirmPassword}</AlertTitle>
                        </Alert>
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
          <br />
          <br />
          <br />
          <br />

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
        </div>
      </main >
    </>
  )
}
