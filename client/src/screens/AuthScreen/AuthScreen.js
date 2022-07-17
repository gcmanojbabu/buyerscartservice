import { Alert, Button, Checkbox, Grid, TextField, Typography } from '@mui/material'
import { Box, Container } from '@mui/system'
import React, { useEffect, useState } from 'react'
import './AuthScreen.css'
import httpClient from "./../../helpers/http-common";
import { getUserSessionId, setAuthToken } from "./../../helpers/handleAuthToken";
import { isExpired, decodeToken } from "react-jwt";
import { Link } from 'react-router-dom/cjs/react-router-dom';
import axios from 'axios';

export default function AuthScreen(props) {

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
  const [haveAccount, setHaveAccount] = useState(true)
  const [loginFormObjErrors, setLoginFormObjErrors] = useState({})
  const [signupFormObjErrors, setSignupFormObjErrors] = useState({})
  const [dataFromApi, setDataFromApi] = useState({})
  const [AuthFailedMessage, setAuthFailedMessage] = useState('')

  const handleLogInChange = (e) => {
    const tempObj = loginFormObj;
    tempObj[e.target.name] = e.target.value;

    setLoginFormObj({ ...tempObj })
    console.log('tempObj', tempObj);
  }

  const toggleForm = () => {
    console.log('inside toggleForm')
    setHaveAccount(!haveAccount)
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
    return isLogInFormValidTemp
  }

  const handleLogInSubmit = async (e) => {
    console.log('inside handleLogInSubmit')
    e.preventDefault();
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
          props.history.push("/");
        }
      }
    } catch (error) {
      setAuthFailedMessage('Login Failed! Please try again')
      console.log('unable to login')
    }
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
    return isSignnUpFormValidTemp
  }

  const handleSignUpSubmit = async (e) => {
    console.log('inside handleSignUpSubmit')
    e.preventDefault();

    const handleSignupValidationRes = handleSignupValidation()
    let signUpResponse = {}
    try {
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
          handleLogInSubmit(e)
          setAuthFailedMessage('Account already existed! Please Login')
        }
      }
    } catch (error) {
      setAuthFailedMessage('SignUp Failed! Please try again')
    }
  }

  return (
    <>
      <div style={{ minHeight: '79vh' }}>
        <Box style={{
        }}>
          <Container maxWidth="xl">
            <Container>
              <Grid
                container
                justifyContent="center"
                alignItems="center"
                style={{
                  paddingTop: '10%',
                }}
              >
                <Grid item xs={12}
                  container
                  justifyContent="center"
                  alignItems="center"
                >
                  {AuthFailedMessage &&
                    <Alert variant="outlined" severity="error" style={{
                      border: '0',
                      color: '#BF616A',
                    }}>
                      {AuthFailedMessage}
                    </Alert>}
                </Grid>
                {haveAccount ?
                  // login
                  <Grid item lg={6}
                    container
                    justifyContent="center"
                    alignItems="center"
                    className='login'
                  >

                    <Typography variant="h4" component="h4" style={{
                      textAlign: 'center',
                      color: '#2E3440',
                      margin: '10px 0 10px 0',
                    }}>
                      <strong>Login</strong>
                    </Typography>
                    <TextField autoComplete='off' margin="normal" required autoFocus fullWidth name="phoneNumber" label="Phone Number" type="number" id="phoneNumber" value={loginFormObj.phoneNumber} onChange={handleLogInChange} />
                    <Alert variant="outlined" icon={false} severity="error" style={{
                      width: '100%',
                      padding: '0',
                      border: '0',
                      color: '#BF616A',
                    }}>
                      {loginFormObjErrors.phoneNumber}
                    </Alert>
                    <TextField autoComplete='off' margin="normal" required fullWidth name="password" label="Password" type="password" id="password" value={loginFormObj.password} onChange={handleLogInChange} />
                    <Alert variant="outlined" icon={false} severity="error" style={{
                      width: '100%',
                      padding: '0',
                      border: '0',
                      color: '#BF616A',
                    }}>
                      {loginFormObjErrors.password}
                    </Alert>
                    <Button type="" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} onClick={handleLogInSubmit} style={{
                      borderRadius: '15px',
                      border: '1px solid #2E3440',
                      backgroundColor: '#2E3440',
                      // boxShadow: 'none',
                      marginBottom: '24px',
                    }}>
                      Login
                    </Button>
                    <Link to={"/auth"} onClick={toggleForm} style={{
                      textDecoration: 'none',
                      color: '#2E3440',
                    }}>
                      Click here to&nbsp;<strong><u>Create Account</u></strong>
                    </Link>
                  </Grid>
                  :
                  // create account
                  <Grid item lg={6}
                    container
                    justifyContent="center"
                    alignItems="center"
                    className='signup'
                  >
                    <Typography variant="h4" component="p" style={{
                      color: '#2E3440',
                      margin: '10px 0 10px 0',
                    }}>
                      <strong>Create Account</strong>
                    </Typography>
                    <TextField autoComplete='off' margin="normal" required fullWidth autoFocus type="number" name="phoneNumber" label="Phone Number" id="phoneNumber" value={loginFormObj.phoneNumber} onChange={handleLogInChange} />
                    <Alert variant="outlined" icon={false} severity="error" style={{
                      width: '100%',
                      padding: '0',
                      border: '0',
                      color: '#BF616A',
                    }}>
                      {signupFormObjErrors.phoneNumber}
                    </Alert>
                    <TextField autoComplete='off' margin="normal" required fullWidth name="password" label="Password" type="password" id="password" value={loginFormObj.password} onChange={handleLogInChange} />
                    <Alert variant="outlined" icon={false} severity="error" style={{
                      width: '100%',
                      padding: '0',
                      border: '0',
                      color: '#BF616A',
                    }}>
                      {signupFormObjErrors.password}
                    </Alert>
                    <TextField autoComplete='off' margin="normal" required fullWidth name="confirmPassword" label="Confirm Password" type="password" id="password" value={loginFormObj.confirmPassword} onChange={handleLogInChange} />
                    <Alert variant="outlined" icon={false} severity="error" style={{
                      width: '100%',
                      padding: '0',
                      border: '0',
                      color: '#BF616A',
                    }}>
                      {signupFormObjErrors.confirmPassword}
                    </Alert>
                    {/* <Checkbox />
                    <Typography variant="" component="div" style={{
                      color: '#2E3440',
                      margin: '10px 0 10px 0',
                    }}>
                      I agree to&nbsp;
                      <Link to={"/terms"} style={{
                        textDecoration: 'none',
                      }}>
                        terms and conditions
                      </Link>
                    </Typography> */}
                    <Button type="" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }} onClick={handleSignUpSubmit} style={{
                      borderRadius: '15px',
                      border: '1px solid #2E3440',
                      backgroundColor: '#2E3440',
                      // boxShadow: 'none',
                      marginBottom: '24px',
                    }}>
                      Create Account
                    </Button>
                    <Link to={"/auth"} onClick={toggleForm} style={{
                      textDecoration: 'none',
                      color: '#2E3440',
                    }}>
                      Click here to&nbsp;<strong><u>Login</u></strong>
                    </Link>
                  </Grid>}
              </Grid>
            </Container>
          </Container>
        </Box>

      </div>
    </>
  )
}
