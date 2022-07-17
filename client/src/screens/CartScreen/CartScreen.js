import { Box, Card, CardContent, CardMedia, Container, FormControl, IconButton, Grid, InputLabel, MenuItem, Select, Skeleton, Typography, Chip, Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { getUserId } from '../../helpers/handleAuthToken';
import httpClient from '../../helpers/http-common';
import { Link } from "react-router-dom";
import placeholderImage from "./../../assets/img/products/productPlaceholder.jpg";
import emptyCaartBackground from './../../assets/img/background/emptyCaart.svg'
import './CartScreen.css'
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';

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
        let getCartDetailsResponseTemp = [];
        console.log('getCartDetailsResponse1')
        const getCartDetailsResponse = await httpClient.post('/product/getCart/', {
          "userId": getUserId()
        })
        console.log('getCartDetailsResponse2')
        console.log('getCartDetailsResponse', getCartDetailsResponse)
        getCartDetailsResponse.data.data.forEach((element, index) => {
          getCartDetailsResponseTemp.push(element)
        })

        setCartDetails(getCartDetailsResponseTemp)
        console.log('cartDetails', cartDetails)
        console.log('getCartDetailsResponseTemp', getCartDetailsResponseTemp)

        // get subtotal
        let subtotalTemp = 0
        getCartDetailsResponseTemp.map((element, index) => {  // change getCartDetailsResponse to cart details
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

  const handleQuantity = async (cartId, index, UpdatedQuantity) => {
    console.log('inside handleQuantity')

    try {
      console.log('updateCartDetailsResponse1')
      const updateCartDetailsResponse = await httpClient.post('/product/updateCart/', {
        cartId: cartId,
        userId: getUserId(),
        quantity: UpdatedQuantity,
      })
      console.log('updateCartDetailsResponse2')
      console.log('updateCartDetailsResponse', updateCartDetailsResponse)

      let temp = JSON.parse(JSON.stringify(cartDetails))
      temp[index].quantity = updateCartDetailsResponse.data.data.quantity
      setCartDetails(temp)
      console.log('cartDetails', cartDetails)
      setUpdateUseEffect(true)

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
            {cartDetails.length === 0 ?
              <>
                <Grid
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Grid item xs={12}>
                    <CardMedia
                      component="img"
                      sx={{ width: 200 }}
                      onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                      image={emptyCaartBackground}
                      alt="no results"
                      style={{
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        marginTop: '10%',
                        marginBottom: '30px',
                        borderRadius: '15px',
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Typography variant="h5" component="p" style={{
                      color: '#2E3440',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                    }}>
                      Oops! Cart is empty
                    </Typography>
                  </Grid>
                </Grid>
              </>
              :
              <>
                < Typography variant="h5" component="div" style={{
                  padding: '25px',
                  color: '#2E3440',
                  fontWeight: 'bold',
                }}>
                  Cart
                </Typography>

                <Box>
                  <Grid
                    container
                    direction="row"
                    justifyContent="flex-start"
                    alignItems="center"
                  >

                    {/* main card */}
                    {cartDetails[0]?.productId ?
                      <>
                        {cartDetails?.map((element, index) => (
                          <Box key={index} style={{
                            width: '100%',
                          }}>
                            {/* for desktop */}
                            <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "none", md: "none", lg: "inline" } }}>
                              <Grid item lg={12} md={12} xs={12} key={Math.random()}>
                                <Card className='productCard' sx={{ display: 'flex' }} style={{
                                  border: '1px solid #E7EBF0',
                                  borderRadius: '15px',
                                  boxShadow: 'none',
                                  marginBottom: '10px',
                                  marginRight: '1%',
                                  marginLeft: '1%',
                                }}>
                                  <Link to={"/product/" + element.productId} style={{
                                    textDecoration: 'none',
                                    transition: 'color 0.25s ease-in-out',
                                    display: 'inline',
                                    marginTop: 'auto',
                                    marginBottom: 'auto',
                                  }}>
                                    {element?.media && <CardMedia
                                      className='productCardMedia'
                                      component="img"
                                      sx={{ maxWidth: 150 }}
                                      onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                                      image={element?.media[0]?.path}
                                      alt="product"
                                      style={{
                                        borderRadius: '15px',
                                      }}
                                    />}
                                  </Link>

                                  <Grid
                                    container
                                    direction="row"
                                    justifyContent="center"
                                  // alignItems="center"
                                  >

                                    <Grid item xs={12} md={12} lg={9}>
                                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                        <CardContent sx={{ flex: '1 0 auto' }} style={{
                                          padding: '10px',
                                        }}>
                                          <Link to={"/product/" + element.productId} style={{
                                            textDecoration: 'none',
                                            color: '#2E3440',
                                            marginBottom: '10px !important',
                                            paddingnBottom: '10px !important',
                                            transition: 'color 0.25s ease-in-out',
                                          }}>
                                            <Typography className='productCardName' variant="" component='p' style={{
                                              marginBottom: '10px !important',
                                            }}>
                                              {element.name}
                                            </Typography>

                                            <div style={{
                                              display: 'inline',
                                              marginTop: '10px !important',
                                            }}>
                                              <Typography variant="" component="p" style={{
                                                marginBottom: '10px !important',
                                                color: '#4C566A',
                                                display: 'inline',
                                              }}>
                                                Variation:
                                              </Typography>
                                              {element.variation &&
                                                <>
                                                  {element.variation.map((cartElement, index) => (
                                                    <Typography variant="" key={index} component="p" style={{
                                                      color: '#2E3440',
                                                      display: 'inline',
                                                    }}>
                                                      {element.productId === cartElement.productId &&
                                                        <>
                                                          &nbsp; {cartElement.displayName}
                                                        </>}
                                                    </Typography>
                                                  ))}
                                                </>}
                                            </div>
                                            <Typography variant="h6" style={{
                                              marginTop: '10px',
                                              paddingBottom: '0px',
                                              color: '#007fff',
                                            }}>
                                              ₹ {element.price}
                                            </Typography>

                                          </Link>
                                        </CardContent>
                                      </Box>
                                    </Grid>

                                    <Grid item xs={3}
                                      container
                                      direction="column"
                                      // direction="row"
                                      justifyContent="space-evenly"
                                      alignItems="center"
                                    >
                                      <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                                        display: 'inline',
                                        border: '1px solid #D8DEE9',
                                        // backgroundColor: '#ECEFF4', 
                                        borderRadius: '15px',
                                      }}>
                                        <IconButton
                                          disabled={element.quantity === '1'}
                                          onClick={() => handleQuantity(element.cartId, index, Number(element.quantity) - 1)}
                                          style={{
                                            borderRadius: '15px',
                                            height: '40px',
                                            width: '40px',
                                          }}
                                        >
                                          <RemoveRoundedIcon />
                                        </IconButton>
                                        <IconButton
                                          style={{
                                            borderRadius: '15px',
                                            height: '40px',
                                            width: '40px',
                                            cursor: 'default',
                                          }}>
                                          <Typography variant="h6" component="p" style={{
                                            color: '#4C566A',
                                            display: 'inline',
                                          }}>
                                            {element.quantity}
                                          </Typography>
                                        </IconButton>

                                        <IconButton
                                          onClick={() => handleQuantity(element.cartId, index, Number(element.quantity) + 1)}
                                          style={{
                                            borderRadius: '15px',
                                            height: '40px',
                                            width: '40px',
                                          }}
                                        >
                                          <AddRoundedIcon />
                                        </IconButton>
                                      </Box>

                                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                        <Chip
                                          label="Remove"
                                          onClick={() => removeCart(element.cartId)}
                                          onDelete={() => removeCart(element.cartId)}
                                          style={{
                                            color: '#5a6978',
                                            backgroundColor: '#e5e8ec',
                                            fontWeight: 'bold',
                                          }}
                                        />
                                      </Box>
                                    </Grid>
                                  </Grid>
                                </Card>
                              </Grid>
                            </Box>

                            {/* for mobile */}
                            <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "inline", md: "inline", lg: "none" } }}>
                              <Grid item lg={12} md={12} xs={12} key={Math.random()} style={{
                                border: '1px solid #E7EBF0',
                                borderRadius: '15px',
                                boxShadow: 'none',
                                marginBottom: '10px',
                                marginRight: '1%',
                                marginLeft: '1%',
                              }}>
                                <Card className='productCard' sx={{ display: 'flex' }} style={{
                                  boxShadow: 'none',
                                }}>
                                  <Link to={"/product/" + element.productId} style={{
                                    textDecoration: 'none',
                                    transition: 'color 0.25s ease-in-out',
                                    display: 'inline',
                                    marginTop: 'auto',
                                    marginBottom: 'auto',
                                  }}>
                                    {element?.media && <CardMedia
                                      className='productCardMedia'
                                      component="img"
                                      sx={{ maxWidth: 120 }}
                                      onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                                      image={element?.media[0]?.path}
                                      alt="product"
                                      style={{
                                        borderRadius: '15px',
                                      }}
                                    />}
                                  </Link>

                                  <Grid
                                    container
                                    direction="row"
                                    justifyContent="center"
                                  // alignItems="center"
                                  >

                                    <Grid item xs={12} md={12}>
                                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                        <CardContent sx={{ flex: '1 0 auto' }} style={{
                                          padding: '10px',
                                        }}>
                                          <Link to={"/product/" + element.productId} style={{
                                            textDecoration: 'none',
                                            color: '#2E3440',
                                            marginBottom: '10px !important',
                                            paddingnBottom: '10px !important',
                                            transition: 'color 0.25s ease-in-out',
                                          }}>
                                            <Typography className='productCardName' variant="" component='p' style={{
                                              marginBottom: '10px !important',
                                            }}>
                                              {element.name}
                                            </Typography>

                                            <div style={{
                                              display: 'inline',
                                              marginTop: '10px !important',
                                            }}>
                                              <Typography variant="" component="p" style={{
                                                marginBottom: '10px !important',
                                                color: '#4C566A',
                                                display: 'inline',
                                              }}>
                                                Variation:
                                              </Typography>
                                              {element.variation &&
                                                <>
                                                  {element.variation.map((cartElement, index) => (
                                                    <Typography variant="" key={index} component="p" style={{
                                                      color: '#2E3440',
                                                      display: 'inline',
                                                    }}>
                                                      {element.productId === cartElement.productId &&
                                                        <>
                                                          &nbsp; {cartElement.displayName}
                                                        </>}
                                                    </Typography>
                                                  ))}
                                                </>}
                                            </div>
                                            <Typography variant="h6" style={{
                                              marginTop: '10px',
                                              paddingBottom: '0px',
                                              color: '#007fff',
                                            }}>
                                              ₹ {element.price}
                                            </Typography>

                                          </Link>
                                        </CardContent>
                                      </Box>
                                    </Grid>

                                  </Grid>
                                </Card>

                                <Grid
                                  container
                                  direction="row"
                                  justifyContent="space-between"
                                  alignItems="center"
                                  style={{
                                    padding: '10px',
                                  }}
                                >
                                  <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                                    display: 'inline',
                                    border: '1px solid #D8DEE9',
                                    // backgroundColor: '#ECEFF4',
                                    borderRadius: '15px',
                                  }}>
                                    <IconButton
                                      disabled={element.quantity === '1'}
                                      onClick={() => handleQuantity(element.cartId, index, Number(element.quantity) - 1)}
                                      style={{
                                        borderRadius: '15px',
                                        height: '40px',
                                        width: '40px',
                                      }}
                                    >
                                      <RemoveRoundedIcon />
                                    </IconButton>
                                    <IconButton
                                      style={{
                                        borderRadius: '15px',
                                        height: '40px',
                                        width: '40px',
                                        cursor: 'default',
                                      }}>
                                      <Typography variant="h6" component="p" style={{
                                        color: '#4C566A',
                                        display: 'inline',
                                      }}>
                                        {element.quantity}
                                      </Typography>
                                    </IconButton>

                                    <IconButton
                                      onClick={() => handleQuantity(element.cartId, index, Number(element.quantity) + 1)}
                                      style={{
                                        borderRadius: '15px',
                                        height: '40px',
                                        width: '40px',
                                      }}
                                    >
                                      <AddRoundedIcon />
                                    </IconButton>
                                  </Box>

                                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <Chip
                                      label="Remove"
                                      onClick={() => removeCart(element.cartId)}
                                      onDelete={() => removeCart(element.cartId)}
                                      style={{
                                        color: '#5a6978',
                                        backgroundColor: '#e5e8ec',
                                        fontWeight: 'bold',
                                      }}
                                    />
                                  </Box>
                                </Grid>
                              </Grid>
                            </Box>
                          </Box>
                        ))}

                        {/* for desktop */}
                        <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "none", md: "none", lg: "inline" } }}>
                          <Grid item xs={12}
                            container
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            style={{
                              marginTop: '10px',
                              padding: '10px',
                              backgroundColor: '#ECEFF4',
                              borderRadius: '15px',
                            }}
                          >
                            <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                              display: 'inline',
                              margin: '15px',
                            }}>
                              <Typography variant='h5' component="div" style={{
                                color: '#4C566A',
                                fontWeight: 'bold',
                                display: 'inline',
                              }}>
                                Subtotal:
                              </Typography>
                              <Typography variant='h5' component="div" style={{
                                color: '#2E3440',
                                display: 'inline',
                              }}>
                                &nbsp;₹ {subtotal}
                              </Typography>
                            </Box>
                            <Button variant="contained"
                              onClick={() => props.history.push("/checkout")}
                              style={{
                                borderRadius: '15px',
                                // boxShadow: 'none',
                                textTransform: 'none',
                                backgroundColor: '#2E3440',
                                padding: '15px 20px',
                                fontWeight: '800',
                                margin: '10px 0 10px 0',
                              }}>
                              Proceed to Checkout &nbsp;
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
                            alignItems="center"
                            style={{
                              marginTop: '10px',
                              padding: '10px',
                              backgroundColor: '#ECEFF4',
                              borderRadius: '15px',
                            }}
                          >
                            <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                              display: 'inline',
                              margin: '15px',
                            }}>
                              <Typography variant='h5' component="div" style={{
                                color: '#4C566A',
                                fontWeight: 'bold',
                                display: 'inline',
                              }}>
                                Subtotal:
                              </Typography>
                              <Typography variant='h5' component="div" style={{
                                color: '#2E3440',
                                display: 'inline',
                              }}>
                                &nbsp;₹ {subtotal}
                              </Typography>
                            </Box>
                            <Button variant="contained"
                              fullWidth
                              onClick={() => props.history.push("/checkout")}
                              style={{
                                borderRadius: '15px',
                                // boxShadow: 'none',
                                textTransform: 'none',
                                backgroundColor: '#2E3440',
                                padding: '15px 20px',
                                fontWeight: '800',
                                margin: '10px 0 10px 0',
                              }}>
                              Proceed to Checkout &nbsp;
                              <ArrowForwardIosRoundedIcon />
                            </Button>
                          </Grid>
                        </Box>
                      </>
                      :
                      <>
                        {[0, 1, 2, 3, 4, 5].map(i => (
                          <Grid item lg={12} md={12} xs={12} key={i}>
                            <Card className='productCard' sx={{ display: 'flex' }} style={{
                              border: '1px solid #E7EBF0',
                              borderRadius: '15px',
                              boxShadow: 'none',
                              marginBottom: '10px',
                              marginRight: '1%',
                              marginLeft: '1%',
                            }}>
                              <Skeleton variant="rectangular" width={150} height={150} />
                              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                <CardContent sx={{ flex: '1 0 auto' }} style={{
                                  padding: '10px',
                                }}>
                                  <Skeleton variant="text" style={{
                                    // paddingRight: '200px',
                                  }} />
                                  <Skeleton />
                                  <Skeleton />
                                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                  <Skeleton variant="text" style={{
                                    width: '50px',
                                  }} />
                                </CardContent>
                              </Box>
                            </Card>
                          </Grid>
                        ))}
                      </>
                    }

                  </Grid>
                </Box>
              </>}
          </Container>
        </Box >

      </div >
    </>
  )
}
