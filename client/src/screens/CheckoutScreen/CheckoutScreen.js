import { Box, Card, CardContent, CardMedia, Container, FormControl, IconButton, Grid, InputLabel, MenuItem, Select, Skeleton, Typography, Chip, Button, TextField, TextareaAutosize, Alert } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { getUserId } from '../../helpers/handleAuthToken';
import httpClient from '../../helpers/http-common';
import { Link } from "react-router-dom";
import './CheckoutScreen.css'
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';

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
    deliveryType: 'NA',
  })

  const [checkoutFormObjErrors, setCheckoutFormObjErrors] = useState({})
  const [checkoutFormFailedMessage, setCheCkoutFormFailedMessage] = useState('')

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
          subtotalTemp += (element.price * Number(element.quantity))
          console.log('element.quantity', element.quantity)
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


    const handleCheckoutFormValidationRes = handleCheckoutFormValidation()

    try {
      if (handleCheckoutFormValidationRes) {

        if (!getUserId()) {  // is not loggedin, redirect to auth paghe
          props.history.push("/auth")
        }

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
    } catch (error) {
      setCheCkoutFormFailedMessage('something went wrong! Please try again')
      console.log('something went wrong with Checkout')
    }
  }

  const handleCheckoutFormValidation = () => {
    console.log('inside handleCheckoutFormValidation')
    let fields = checkoutFormObj;
    let checkoutFormObjErrorsTemp = {}
    let CheckoutFormValidation = true;

    if (!fields.name) {
      CheckoutFormValidation = false;
      checkoutFormObjErrorsTemp.name = "Please enter valid name";
      console.log('checkoutFormObjErrorsTemp.name', checkoutFormObjErrorsTemp.name)
    }

    if (!fields.phoneNumber || fields.phoneNumber.length !== 10 || !(/^\d+$/.test(fields.phoneNumber))) {
      CheckoutFormValidation = false;
      checkoutFormObjErrorsTemp.phoneNumber = "Please enter valid phone number";
      console.log('checkoutFormObjErrorsTemp.phoneNumber', checkoutFormObjErrorsTemp.phoneNumber)
    }

    if (!fields.shippingAddress) {
      CheckoutFormValidation = false;
      checkoutFormObjErrorsTemp.shippingAddress = "Please enter valid Shipping Address";
      console.log('checkoutFormObjErrorsTemp.shippingAddress', checkoutFormObjErrorsTemp.shippingAddress)
    }

    if (!fields.city) {
      CheckoutFormValidation = false;
      checkoutFormObjErrorsTemp.city = "Please enter valid city";
      console.log('checkoutFormObjErrorsTemp.city', checkoutFormObjErrorsTemp.city)
    }

    if (!fields.zipcode || fields.zipcode.length !== 6 || !(/^\d+$/.test(fields.zipcode))) {
      CheckoutFormValidation = false;
      checkoutFormObjErrorsTemp.zipcode = "Please enter valid phone number";
      console.log('checkoutFormObjErrorsTemp.zipcode', checkoutFormObjErrorsTemp.zipcode)
    }

    setCheckoutFormObjErrors(checkoutFormObjErrorsTemp)
    return CheckoutFormValidation
  }


  return (
    <>
      <div style={{ minHeight: '79vh' }}>

        <Box style={{
          marginBottom: '50px',
        }}>
          <Container maxWidth='md' style={{
            paddingLeft: '0',
            paddingRight: '0',
          }}>

            < Typography variant="h5" component="div" style={{
              padding: '25px',
              color: '#2E3440',
              fontWeight: 'bold',
            }}>
              Checkout
            </Typography>

            <Box>
              <Grid
                className='checkout'
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
              >

                <Grid item xs={12}
                  container
                  justifyContent="center"
                  alignItems="center"
                >
                  {checkoutFormFailedMessage &&
                    <Alert variant="outlined" severity="error" style={{
                      border: '0',
                      color: '#BF616A',
                    }}>
                      {checkoutFormFailedMessage}
                    </Alert>}
                </Grid>

                {/* <Grid item xs={6} style={{ */}
                <Grid item xs={11} md={11} lg={6} style={{
                  padding: '0 10px',
                }}>
                  <TextField autoComplete='off' margin="normal" required fullWidth name="name" label="Your Name" type="text" value={checkoutFormObj.name} onChange={handleCheckoutFormChange} />
                  <Alert variant="outlined" icon={false} severity="error" style={{
                    width: '100%',
                    padding: '0',
                    border: '0',
                    color: '#BF616A',
                  }}>
                    &nbsp;{checkoutFormObjErrors.name}
                  </Alert>
                </Grid>
                {/* <Grid item xs={6} style={{ */}
                <Grid item xs={11} md={11} lg={6} style={{
                  padding: '0 10px',
                }}>
                  <TextField autoComplete='off' margin="normal" required fullWidth name="phoneNumber" label="Phone Number" type="number" value={checkoutFormObj.phoneNumber} onChange={handleCheckoutFormChange} />
                  <Alert variant="outlined" icon={false} severity="error" style={{
                    width: '100%',
                    padding: '0',
                    border: '0',
                    color: '#BF616A',
                  }}>
                    &nbsp;{checkoutFormObjErrors.phoneNumber}
                  </Alert>
                </Grid>
                <Grid item xs={11} md={11} lg={12} style={{
                  padding: '0 10px',
                }}>
                  <TextField multiline rows={4} autoComplete='off' margin="normal" required fullWidth name="shippingAddress" label="Shipping Address" type="text" value={checkoutFormObj.shippingAddress} onChange={handleCheckoutFormChange} />
                  <Alert variant="outlined" icon={false} severity="error" style={{
                    width: '100%',
                    padding: '0',
                    border: '0',
                    color: '#BF616A',
                  }}>
                    &nbsp;{checkoutFormObjErrors.shippingAddress}
                  </Alert>
                </Grid>
                {/* <Grid item xs={6} style={{ */}
                <Grid item xs={11} md={11} lg={6} style={{
                  padding: '0 10px',
                }}>
                  <TextField autoComplete='off' margin="normal" required fullWidth name="city" label="Town / City" type="text" value={checkoutFormObj.city} onChange={handleCheckoutFormChange} />
                  <Alert variant="outlined" icon={false} severity="error" style={{
                    width: '100%',
                    padding: '0',
                    border: '0',
                    color: '#BF616A',
                  }}>
                    &nbsp;{checkoutFormObjErrors.city}
                  </Alert>
                </Grid>
                {/* <Grid item xs={6} style={{ */}
                <Grid item xs={11} md={11} lg={6} style={{
                  padding: '0 10px',
                }}>
                  <TextField autoComplete='off' margin="normal" required fullWidth name="zipcode" label="Pincode" type="number" value={checkoutFormObj.zipcode} onChange={handleCheckoutFormChange} />
                  <Alert variant="outlined" icon={false} severity="error" style={{
                    width: '100%',
                    padding: '0',
                    border: '0',
                    color: '#BF616A',
                  }}>
                    &nbsp;{checkoutFormObjErrors.zipcode}
                  </Alert>
                </Grid>

                {/* for desktop */}
                <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "none", md: "none", lg: "inline" } }}>
                  <Grid item xs={12}
                    container
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-end"
                    style={{
                      marginTop: '20px',
                      padding: '10px',
                      backgroundColor: '#ECEFF4',
                      borderRadius: '15px',
                    }}
                  >
                    <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                      display: 'inline',
                      margin: '15px',
                    }}>
                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Subtotal:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {subtotal}
                        </Typography>
                      </div>
                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Delivery Fee:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {deliveryFee}
                        </Typography>
                      </div>
                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Misc:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {misc}
                        </Typography>
                      </div>
                      <div>
                        <Typography variant='h5' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Total:
                        </Typography>
                        <Typography variant='h5' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {total}
                        </Typography>
                      </div>
                    </Box>

                    <Button variant="contained"
                      onClick={handleCheckoutFormSubmit}
                      style={{
                        borderRadius: '15px',
                        // boxShadow: 'none',
                        textTransform: 'none',
                        backgroundColor: '#2E3440',
                        padding: '15px 20px',
                        fontWeight: '800',
                        margin: '10px 0 10px 0',
                      }}>
                      Place Order &nbsp;
                      <ArrowForwardIosRoundedIcon />
                    </Button>
                  </Grid>
                </Box>

                {/* for mobile */}
                <Box sx={{ flexGrow: 1, display: { xs: "inline", md: "inline", lg: "none" } }} style={{
                  margin: '10px',
                }}>
                  <Grid item xs={12}
                    container
                    direction="column"
                    justifyContent="center"
                    alignItems="flex-start"
                    style={{
                      marginTop: '20px',
                      padding: '10px',
                      backgroundColor: '#ECEFF4',
                      borderRadius: '15px',
                    }}
                  >
                    <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                      display: 'inline',
                      margin: '15px',
                    }}>
                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Subtotal:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {subtotal}
                        </Typography>
                      </div>
                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Delivery Fee:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {deliveryFee}
                        </Typography>
                      </div>
                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Misc:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {misc}
                        </Typography>
                      </div>
                      <div>
                        <Typography variant='h5' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Total:
                        </Typography>
                        <Typography variant='h5' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp;₹ {total}
                        </Typography>
                      </div>
                    </Box>

                    <Button variant="contained"
                      fullWidth
                      onClick={handleCheckoutFormSubmit}
                      style={{
                        borderRadius: '15px',
                        // boxShadow: 'none',
                        textTransform: 'none',
                        backgroundColor: '#2E3440',
                        padding: '15px 20px',
                        fontWeight: '800',
                        margin: '10px 0 10px 0',
                      }}>
                      Place Order &nbsp;
                      <ArrowForwardIosRoundedIcon />
                    </Button>
                  </Grid>
                </Box>


              </Grid>
            </Box>
          </Container>
        </Box >

      </div >
    </>
  )
}
