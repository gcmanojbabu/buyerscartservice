import React, { useEffect, useState } from 'react'
import { Button, Card, CardContent, CardMedia, Chip, FormControl, Grid, IconButton, InputLabel, MenuItem, MobileStepper, Select, Skeleton, Typography } from '@mui/material'
import { Box, Container, fontSize } from '@mui/system'
import placeholderImage from "./../../assets/img/products/productPlaceholder.jpg";
import product from "./../../assets/img/products/product.jpg";
import { Link } from "react-router-dom";
import './ProductScreen.css';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import WhatsappRoundedIcon from '@mui/icons-material/WhatsappRounded';
import httpClient from '../../helpers/http-common';
import axios from 'axios';
import { getUserId } from '../../helpers/handleAuthToken';
import SwipeableViews from 'react-swipeable-views';
import { useTheme } from '@emotion/react';
import homeScreenBackground from "../../assets/img/slider/homeScreenBackground.jpg";
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';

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

        setProductDetails(productDetailsTemp)
        setIsAddedToCart(false)

        // productDetails
        console.log('productDetailsResponse1')
        const productDetailsResponse = await httpClient.get('/product/' + productIdFromUrlTemp)
        console.log('productDetailsResponse2')
        console.log('productDetailsResponse', productDetailsResponse)

        productDetailsTemp = {
          name: productDetailsResponse.data.data.name,
          productId: productDetailsResponse.data.data.productId,
          price: productDetailsResponse.data.data.price,
          information: productDetailsResponse.data.data.information,
          media: productDetailsResponse.data.data.media,
          desc: productDetailsResponse.data.data.desc,
          discountId: productDetailsResponse.data.data.discountId,
          categoryId: productDetailsResponse.data.data.categoryId,
          status: productDetailsResponse.data.data.status,
          relatedProductsId: productDetailsResponse.data.data.relatedProductsId,
          addonDetails: productDetailsResponse.data.data.addonDetails,
          variation: productDetailsResponse.data.data.variation,
          sellerId: productDetailsResponse.data.data.sellerId,
        }

        setProductDetails(productDetailsTemp)
        console.log('productDetailsTemp', productDetailsTemp);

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

  return (
    <>
      <div style={{ minHeight: '79vh' }}>
        <Box>
          <Container maxWidth="xl" style={{
            paddingLeft: '2%',
            paddingRight: '2%',
          }}>

            {/* desktop */}
            <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "none", md: "none", lg: "inline" } }} >

              <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="flex-start"
                style={{
                  marginTop: '30px',
                }}
              >
                <Grid item xs={5}>
                  <Card sx={{ display: 'flex' }} style={{
                    boxShadow: 'none',
                  }}>
                    <Grid item xs={2}
                      style={{
                        marginRight: '2%',
                      }}>

                      {Object.keys(productDetails?.media).map((element, index) => (
                        <div key={index} style={{
                          borderRadius: '15px',
                          border: productIndex === index ? '1px solid #2E3440' : '1px solid #D8DEE9',
                          marginBottom: '10px',
                          opacity: productIndex === index ? '1' : '0.8',
                        }}>
                          <div style={{
                            borderRadius: '15px',
                            margin: '5px',
                          }}>
                            <CardMedia
                              component="img"
                              sx={{ width: '100%' }}
                              onClick={() => handlProductIndexChange(index)}
                              onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                              image={productDetails?.media[element]?.path}
                              alt="product"
                              style={{
                                borderRadius: '15px',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </Grid>

                    <Grid item xs={10}
                      style={{
                        marginRight: '2%',
                      }}>
                      {!productDetails.productId ?
                        <Skeleton variant="rectangular" width={'100%'} height={'400px'} />
                        :
                        <CardMedia
                          component="img"
                          sx={{ width: '100%' }}
                          onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                          image={productDetails?.media[productIndex]?.path}
                          alt="product"
                          style={{
                            borderRadius: '20px',
                            border: '1px solid #D8DEE9',
                          }}
                        />}
                    </Grid>
                  </Card>
                </Grid>

                {!productDetails.productId ?
                  <Grid item xs={7}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                      padding: '10px',
                    }}>
                      <Skeleton style={{
                        height: '2rem',
                      }} />
                      <Skeleton style={{
                        height: '2rem',
                      }} />
                      <Skeleton style={{
                        height: '2rem',
                        width: '100px',
                      }} />
                    </Box>
                  </Grid>
                  :
                  <Grid item xs={7}>
                    <Box classproductIdName="mainDetails" sx={{ display: 'flex', flexDirection: 'column' }} style={{
                      padding: '10px',
                    }}>
                      <Typography variant="h5" component="p" style={{
                        color: '#2E3440',
                      }}>
                        {productDetails.name}
                      </Typography>
                      <Typography variant="h5" style={{
                        marginTop: '20px',
                        color: '#007fff',
                      }}>
                        ₹ {productDetails.price}
                      </Typography>

                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant="h6" component="div" style={{
                          color: '#4C566A',
                          display: 'inline',
                        }}>
                          Variation:
                        </Typography>
                        <div style={{
                          display: 'inline',
                        }}>
                          <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }} style={{
                            margin: '0',
                            marginLeft: '10px',
                            verticalAlign: 'bottom',
                          }}>
                            <InputLabel id=""></InputLabel>
                            {productDetails.variation &&
                              <>
                                <Select
                                  labelId=""
                                  id="demo-simple-select-standard"
                                  value={productIdFromUrl}
                                  onChange={(event) => variationChange(event.target.value)}
                                // label="Age"
                                >
                                  {productDetails.variation.map((element, index) => (
                                    <MenuItem value={element.productId} key={index}>{element.displayName.charAt(0).toUpperCase() + element.displayName.slice(1)}</MenuItem>
                                  ))}
                                </Select>
                              </>}
                          </FormControl>
                        </div>
                      </div>
                      {isAddedToCart ?
                        <Button
                          variant="contained"
                          onClick={() => props.history.push("/cart")}
                          style={{
                            borderRadius: '15px',
                            // boxShadow: 'none',
                            textTransform: 'none',
                            backgroundColor: '#2E3440',
                            padding: '15px 20px',
                            fontWeight: '800',
                            margin: '20px 0 20px 0',
                            width: '220px',
                          }}>
                          <LocalMallOutlinedIcon />
                          &nbsp; Go to Cart
                        </Button>
                        :
                        <div>
                          <Button
                            variant="outlined"
                            disabled={productDetails.status === 'NOTAVAILABLE'}
                            onClick={handleAddToCart}
                            style={{
                              borderRadius: '15px',
                              // boxShadow: 'none',
                              textTransform: 'none',
                              padding: '15px 20px',
                              fontWeight: '800',
                              margin: '20px 0 20px 0',
                              width: '220px',
                              opacity: productDetails.status === 'NOTAVAILABLE' ? '0.7' : '1',
                            }}>
                            <LocalMallOutlinedIcon />
                            &nbsp; Add to Cart
                          </Button>
                        </div>
                      }
                      <div className='WhatsappTooltip'>
                        <IconButton
                          component="a"
                          edge="start"
                          color="inherit"
                          href="https://wa.me/+916383183062"
                          target="_blank"
                          style={{
                            marginLeft: '0px',
                            borderRadius: '15px',
                            // border: '1px solid #4C566A',
                            height: '55px',
                            width: '55px',
                            // padding: '0',
                          }}
                        >
                          <WhatsappRoundedIcon style={{
                            height: '40px',
                            width: '40px',
                            color: '#128C7E',
                          }}></WhatsappRoundedIcon>
                        </IconButton>
                        <IconButton
                          component="a"
                          edge="start"
                          color="inherit"
                          href="https://wa.me/+916383183062"
                          target="_blank"
                          style={{
                            borderRadius: '100px',
                            padding: '0',
                            marginLeft: '0px'
                          }}
                        >
                          <Chip label="Chat for more info" variant="outlined" />
                        </IconButton>
                      </div>
                    </Box>
                  </Grid>
                }
              </Grid>
            </Box>

            {/* mobile */}
            <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "inline", md: "inline", lg: "none" } }}>
              <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="flex-start"
                style={{
                  marginTop: '10px',
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Grid item xs={12} style={{
                    margin: '8px',
                  }}>
                    {!productDetails.productId ?
                      <Skeleton variant="rectangular" width={'100%'} height={'400px'} />
                      :
                      <CardMedia
                        component="img"
                        sx={{ width: '100%' }}
                        onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                        image={productDetails?.media[productIndex]?.path}
                        alt="product"
                        style={{
                          borderRadius: '20px',
                          border: '1px solid #D8DEE9',
                        }}
                      />}
                  </Grid>

                  <Grid item xs={12} style={{
                    margin: '10px',
                    display: 'inline',
                  }}><Grid
                    container
                    direction="row"
                    justifyContent="flex-start"
                    alignItems="center"
                  >
                      {Object.keys(productDetails?.media).map((element, index) => (
                        <div key={index} style={{
                          borderRadius: '15px',
                          border: productIndex === index ? '1px solid #2E3440' : '1px solid #D8DEE9',
                          marginBottom: '10px',
                          opacity: productIndex === index ? '1' : '0.8',
                          width: '70px',
                          margin: '5px',
                        }}>
                          <div style={{
                            borderRadius: '15px',
                            margin: '5px',
                          }}>
                            <CardMedia
                              component="img"
                              sx={{ width: '100%' }}
                              // sx={{ height: '50px', width: '50px' }}
                              onClick={() => handlProductIndexChange(index)}
                              onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                              image={productDetails?.media[element]?.path}
                              alt="product"
                              style={{
                                borderRadius: '15px',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </Grid>
                  </Grid>
                </Box>
                {!productDetails.productId ?
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }} style={{
                      padding: '10px',
                    }}>
                      <Skeleton style={{
                        height: '2rem',
                      }} />
                      <Skeleton style={{
                        height: '2rem',
                      }} />
                      <Skeleton style={{
                        height: '2rem',
                        width: '100px',
                      }} />
                    </Box>
                  </Grid>
                  :
                  <Grid item xs={12}>
                    <Box classproductIdName="mainDetails" sx={{ display: 'flex', flexDirection: 'column' }} style={{
                      padding: '10px',
                    }}>
                      <Typography variant="h6" component="p" style={{
                        color: '#2E3440',
                      }}>
                        {productDetails.name}
                      </Typography>

                      <Grid
                        container
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Grid>
                          <Typography variant="h5" style={{
                            marginTop: '20px',
                            color: '#007fff',
                          }}>
                            ₹ {productDetails.price}
                          </Typography>
                        </Grid>

                      </Grid>

                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant="h6" component="div" style={{
                          color: '#4C566A',
                          display: 'inline',
                        }}>
                          Variation:
                        </Typography>
                        <div style={{
                          display: 'inline',
                        }}>
                          <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }} style={{
                            margin: '0',
                            marginLeft: '10px',
                            verticalAlign: 'bottom',
                          }}>
                            {productDetails.variation &&
                              <>
                                <Select
                                  labelId=""
                                  id="demo-simple-select-standard"
                                  value={productIdFromUrl}
                                  onChange={(event) => variationChange(event.target.value)}
                                // label="Age"
                                >
                                  {productDetails.variation.map((element, index) => (
                                    <MenuItem value={element.productId} key={index}>{element.displayName.charAt(0).toUpperCase() + element.displayName.slice(1)}</MenuItem>
                                  ))}
                                </Select>
                              </>}
                          </FormControl>
                        </div>
                      </div>
                      {isAddedToCart ?
                        <Button
                          variant="contained"
                          onClick={() => props.history.push("/cart")}
                          fullWidth
                          style={{
                            borderRadius: '15px',
                            // boxShadow: 'none',
                            textTransform: 'none',
                            backgroundColor: '#2E3440',
                            padding: '15px 20px',
                            fontWeight: '800',
                            margin: '20px 0 20px 0',
                          }}>
                          <LocalMallOutlinedIcon />
                          &nbsp; Go to Cart
                        </Button>
                        :
                        <div>
                          <Button
                            variant="outlined"
                            disabled={productDetails.status === 'NOTAVAILABLE'}
                            onClick={handleAddToCart}
                            fullWidth
                            style={{
                              borderRadius: '15px',
                              // boxShadow: 'none',
                              textTransform: 'none',
                              padding: '15px 20px',
                              fontWeight: '800',
                              margin: '20px 0 20px 0',
                              opacity: productDetails.status === 'NOTAVAILABLE' ? '0.7' : '1',
                            }}>
                            <LocalMallOutlinedIcon />
                            &nbsp; Add to Cart
                          </Button>
                        </div>
                      }
                      <div className='WhatsappTooltip'>
                        <IconButton
                          component="a"
                          edge="start"
                          color="inherit"
                          href="https://wa.me/+916383183062"
                          target="_blank"
                          style={{
                            marginLeft: '0px',
                            borderRadius: '15px',
                            // border: '1px solid #4C566A',
                            height: '55px',
                            width: '55px',
                            // padding: '0',
                          }}
                        >
                          <WhatsappRoundedIcon style={{
                            height: '40px',
                            width: '40px',
                            color: '#128C7E',
                          }}></WhatsappRoundedIcon>
                        </IconButton>
                        <IconButton
                          component="a"
                          edge="start"
                          color="inherit"
                          href="https://wa.me/+916383183062"
                          target="_blank"
                          style={{
                            borderRadius: '100px',
                            padding: '0',
                            marginLeft: '0px'
                          }}
                        >
                          <Chip label="Chat for more info" variant="outlined" />
                        </IconButton>
                      </div>
                    </Box>
                  </Grid>
                }
              </Grid>
            </Box>
            {/* mobile ends */}

            <Grid
              container
              direction="row"
              justifyContent="flex-start"
              alignItems="flex-start"
            >
              {!productDetails.productId ?
                <Grid item xs={12}>
                  <Box classproductIdName="mainDetails" sx={{ display: 'flex', flexDirection: 'column' }} style={{
                    padding: '10px',
                  }}>
                    <Skeleton style={{
                      height: '2rem',
                    }} />
                    <Skeleton style={{
                      height: '2rem',
                    }} />
                    <Skeleton style={{
                      height: '2rem',
                    }} />
                    <Skeleton style={{
                      height: '2rem',
                    }} />
                  </Box>
                </Grid>
                :
                <Box className="mainDetails" sx={{ display: 'flex', flexDirection: 'column' }} style={{
                  marginBottom: '100px',
                }}>

                  <Grid>
                    <Typography sx={{ typography: { xs: 'h5', sm: 'h5', md: 'h5', lg: 'h4' } }} component="div" style={{
                      marginTop: '50px',
                      color: '#D8DEE9',
                      fontWeight: 'bold',
                    }}>
                      About
                    </Typography>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'body1', md: 'body1', lg: 'h6' } }} component="div" style={{
                      marginTop: '20px',
                      color: '#2E3440',
                    }}>
                      &nbsp;&nbsp;&nbsp;&nbsp;{productDetails.desc}
                    </Typography>
                  </Grid>

                  <Grid>
                    <Typography sx={{ typography: { xs: 'h5', sm: 'h5', md: 'h5', lg: 'h4' } }} component="div" style={{
                      marginTop: '50px',
                      color: '#D8DEE9',
                      fontWeight: 'bold',
                    }}>
                      Note
                    </Typography>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'body1', md: 'body1', lg: 'h6' } }} component="div" style={{
                      marginTop: '20px',
                      color: '#2E3440',
                    }}>
                      &nbsp;&nbsp;&nbsp;&nbsp;{productDetails.addonDetails}
                    </Typography>
                  </Grid>

                  <Grid
                    style={{
                      display: 'inline',
                    }}>
                    <Typography sx={{ typography: { xs: 'h5', sm: 'h5', md: 'h5', lg: 'h4' } }} component="div" style={{
                      marginTop: '50px',
                      color: '#D8DEE9',
                      fontWeight: 'bold',
                    }}>
                      Specifications
                    </Typography>
                    <Box>
                      <Grid
                        container
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        style={{
                          marginTop: '20px',
                        }}
                      >
                        {Object.keys(productDetails.information).map((element, index) => (
                          <Grid item lg={5} md={5} xs={12} key={index}
                            container
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            style={{
                              borderBottom: '1px solid #ECEFF4',
                              marginBottom: '30px',
                            }}
                          >
                            <Typography variant="subtitle1" component="p" style={{
                              marginLeft: '5%',
                              color: '#7b88a1',
                            }}>
                              {element.charAt(0).toUpperCase() + element.slice(1)}
                            </Typography>
                            <Typography variant="subtitle1" component='p' style={{
                              color: '#2E3440',
                              marginRight: '5%',
                            }}>
                              {productDetails.information[element].charAt(0).toUpperCase() + productDetails.information[element].slice(1)}
                            </Typography>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </Grid>
                </Box>}
            </Grid>

          </Container>
        </Box >
      </div >
    </>
  )
}
