import { useTheme } from '@emotion/react';
import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material'
import { Avatar, Button, Card, CardActions, CardContent, CardMedia, Chip, Grid, IconButton, ImageList, ImageListItem, ImageListItemBar, MobileStepper, Paper, Skeleton, Typography } from '@mui/material'
import { Box, Container } from '@mui/system'
import React, { useEffect, useState } from 'react'
import './HomeScreen.css'
import { Link } from "react-router-dom";
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';
import homeScreenBackground from "../../assets/img/slider/homeScreenBackground.jpg";
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import WhatsappRoundedIcon from '@mui/icons-material/WhatsappRounded';
// import homebackgroundImage from './../../assets/img/background/homebackgroundImage.png'
import homebackgroundImage from './../../assets/img/background/homebackgroundImage02.png'
import category01 from "./../../assets/img/category/gifts.png";
import category02 from "./../../assets/img/category/electronics01.png";
import category03 from "./../../assets/img/category/more.png";
import httpClient from '../../helpers/http-common';
import { getUserId } from "./../../helpers/handleAuthToken";
import placeholderImage from "./../../assets/img/products/productPlaceholder.jpg";
import stack01 from './../../assets/img/background/stack01.png'
import stack02 from './../../assets/img/background/stack02.jpg'
import stack03 from './../../assets/img/background/stack03.png'


const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const itemData = [
  {
    img: stack01,
    title: '',
    name: '',
  },
  {
    img: stack02,
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1588436706487-9d55d73a39e3',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1574180045827-681f8a1a9622',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1530731141654-5993c3016c77',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62',
    title: '',
    name: '',
  },
  {
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4',
    title: '',
    name: '',
  },
];

const itemData_2 = [
  {
    img: 'https://images.unsplash.com/photo-1549388604-817d15aa0110',
    title: 'Bed',
    name: 'Carved Wooden Infinity Night Lamp',
  },
  {
    img: 'https://images.unsplash.com/photo-1525097487452-6278ff080c31',
    title: 'Books',
    name: 'Pavel Nekoranec',
  },
  {
    img: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6',
    title: 'Sink',
    name: 'Charles Deluvio',
  },
  {
    img: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3',
    title: 'Kitchen',
    name: 'Christian Mackie',
  },
  {
    img: 'https://images.unsplash.com/photo-1588436706487-9d55d73a39e3',
    title: 'Blinds',
    name: 'Darren Richardson',
  },
  {
    img: 'https://images.unsplash.com/photo-1574180045827-681f8a1a9622',
    title: 'Chairs',
    name: 'Taylor Simpson',
  },
  {
    img: 'https://images.unsplash.com/photo-1530731141654-5993c3016c77',
    title: 'Laptop',
    name: 'Ben Kolde',
  },
  {
    img: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61',
    title: 'Doors',
    name: 'Philipp Berndt',
  },
  {
    img: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7',
    title: 'Coffee',
    name: 'Jen P.',
  },
  {
    img: 'https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee',
    title: 'Storage',
    name: 'Douglas Sheppard',
  },
  {
    img: 'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62',
    title: 'Candle',
    name: 'Fi Bell',
  },
  {
    img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4',
    title: 'Coffee table',
    name: 'Hutomo Abrianto',
  },
];

const images = [
  {
    imgPath: homeScreenBackground,
  },
  {
    imgPath: homeScreenBackground,
  },
  {
    imgPath: homeScreenBackground,
  },
];

export default function HomeScreen(props) {

  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = images.length;
  const [productsDetailsCollection01, setProductsDetailsCollection01] = useState([{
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
  }])
  const [productsDetailsCollection02, setProductsDetailsCollection02] = useState([{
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
  }])

  const [productsDetailsCollection01Name, setProductsDetailsCollection01Name] = useState('best sellings')
  const [productsDetailsCollection02Name, setProductsDetailsCollection02Name] = useState('trending products')

  useEffect(() => {
    const fetchData = async () => {
      try {
        let temp = [];
        console.log('productsDetailsCollection01Response1')
        const productsDetailsCollection01Response = await httpClient.post('/product/getProductCollection/', {
          "productCollectionName": productsDetailsCollection01Name,
          "userId": getUserId()
        })
        console.log('productsDetailsCollection01Response2')
        console.log('productsDetailsCollection01Response', productsDetailsCollection01Response)
        productsDetailsCollection01Response.data.data.map((element, index) => {
          temp.push(element)
        })

        setProductsDetailsCollection01(temp)

        temp = [];
        console.log('productsDetailsCollection02Response1')
        const productsDetailsCollection02Response = await httpClient.post('/product/getProductCollection/', {
          "productCollectionName": productsDetailsCollection02Name,
          "userId": getUserId()
        })
        console.log('productsDetailsCollection02Response2')
        console.log('productsDetailsCollection02Response', productsDetailsCollection02Response)
        productsDetailsCollection02Response.data.data.map((element, index) => {
          temp.push(element)
        })

        setProductsDetailsCollection02(temp)

      } catch (error) {
        console.error(error.message);
      }

    }

    fetchData();

  }, []);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStepChange = (step) => {
    setActiveStep(step);
  };

  return (
    <>
      <div style={{ minHeight: '79vh' }}>

        {/* for desktop */}
        <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "none", md: "none", lg: "inline" } }} >
          <Grid container >
            <Grid item xs={12} lg={6}
              container
              direction="row"
              justifyContent="flex-start"
              alignItems="center"
              style={{
                minHeight: '750px',
                backgroundImage: `url(${homebackgroundImage})`,
                backgroundPosition: 'left',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <Grid item xs={5}>
              </Grid>
              <Grid item xs={7}
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
              >
                <Grid >
                  <Typography variant="h3" component="p" style={{
                    color: '#2E3440',
                    margin: '10px 0 10px 0',
                  }}>
                    <strong>BuyersCart</strong>
                  </Typography>
                </Grid>
                <Grid>
                  <Typography variant="h6" component="p" style={{
                    color: '#7b88a1',
                    margin: '10px 0 10px 0',
                  }}>
                    <strong>Get products directly from rural manufacturers</strong>
                  </Typography>
                </Grid>
                <Grid>
                  <div className='AllBotton'>
                    <Button variant="contained"
                      onClick={() => props.history.push("/productlist")}
                      style={{
                        borderRadius: '15px',
                        // boxShadow: 'none',
                        textTransform: 'none',
                        backgroundColor: '#2E3440',
                        padding: '15px 20px',
                        fontWeight: '800',
                        margin: '10px 0 10px 0',
                      }}>
                      All Products&nbsp;
                      <ArrowForwardIosRoundedIcon />
                    </Button>
                  </div>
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
                      <Chip label="Chat with admin" variant="outlined" />
                    </IconButton>
                  </div>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={6} style={{
              height: '700px',
              margin: '25px 0px 25px 0px ',
              backgroundColor: '#F3F6F9',
              borderRadius: '10px 0 0 10px',
            }}>
              <Box sx={{ maxWidth: '95%', flexGrow: 1 }} style={{
                borderRadius: '15px',
              }}>
                <Grid
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  style={{
                    margin: '20px',
                  }}
                >
                  <Box sx={{ width: '100%', height: 660, overflowY: 'scroll' }} style={{
                    borderRadius: '15px',
                  }}>
                    <Card style={{
                      paddingLeft: '20px',
                    }}>
                      <ImageList variant="masonry" cols={3} gap={15}>
                        {itemData.map((item) => (
                          <ImageListItem key={item.img}>
                            <img
                              src={`${item.img}?w=248&fit=crop&auto=format`}
                              srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
                              alt={item.title}
                              loading="lazy"
                            />
                          </ImageListItem>
                        ))}
                      </ImageList>
                    </Card>
                  </Box>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Box >


        {/* for mobile */}
        < Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "inline", md: "inline", lg: "none" } }
        }>
          <Grid container >
            <Grid item xs={12}
              container
              direction="row"
              justifyContent="center"
              alignItems="center"
              style={{
                minHeight: '500px',
                backgroundImage: `url(${homebackgroundImage})`,
                backgroundPosition: 'right',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <Grid item xs={11} sm={8}
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
                style={{
                  display: 'block',
                }}
              >
                <Grid >
                  <Typography variant="h3" component="p" style={{
                    color: '#2E3440',
                    margin: '10px 0 10px 0',
                  }}>
                    <strong>BuyersCart</strong>
                  </Typography>
                </Grid>
                <Grid>
                  <Typography variant="h6" component="p" style={{
                    color: '#7b88a1',
                    margin: '10px 0 10px 0',
                  }}>
                    <strong>Get products directly from rural manufacturers</strong>
                  </Typography>
                </Grid>
                <Grid>
                  <div className='AllBotton'>
                    <Button variant="contained"
                      onClick={() => props.history.push("/productlist")}
                      style={{
                        borderRadius: '15px',
                        // boxShadow: 'none',
                        textTransform: 'none',
                        backgroundColor: '#2E3440',
                        padding: '15px 20px',
                        fontWeight: '800',
                        margin: '10px 0 10px 0',
                      }}>
                      All Products&nbsp;
                      <ArrowForwardIosRoundedIcon />
                    </Button>
                  </div>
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
                      <Chip label="Chat with admin" variant="outlined" />
                    </IconButton>
                  </div>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box >

        {/* main content 2 slider for mobile */}
        {/* <Box sx={{ maxWidth: '100%', flexGrow: 1 }}>
          <SwipeableViews
            axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
            index={activeStep}
            onChangeIndex={handleStepChange}
            enableMouseEvents
          >
            {images.map((step, index) => (
              <div key={index}>
                {Math.abs(activeStep - index) <= 2 ? (
                  <Card style={{
                    margin: '20px',
                    borderRadius: '15px',
                    border: '0',
                    boxShadow: 'rgba(0, 0, 0, 0.1) 0px 5px 5px, rgba(0, 0, 0, 0.04) 0px 10px 10px',
                  }}>
                    <CardContent style={{
                      padding: '0',
                    }}>
                      <div style={{
                        backgroundImage: `url(${homeScreenBackground})`,
                        backgroundPosition: 'center',
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat',
                      }}>
                        <Grid
                          container
                          direction="row"
                          // justifyContent="space-between"
                          // alignItems="center"
                          style={{
                            minHeight: '400px',
                          }}
                        >
                          <Grid item xs={2}
                            container
                            direction="row"
                            justifyContent="flex-start"
                            alignItems="center">
                            <IconButton
                              edge="start"
                              color="inherit"
                              onClick={handleBack}
                              disabled={activeStep === 0}
                              style={{
                                marginLeft: '15px',
                                borderRadius: '15px',
                                border: '1px solid #F3F6F9',
                                height: '40px',
                                width: '40px',
                              }}
                            >
                              <KeyboardArrowLeft />
                            </IconButton>
                          </Grid>
                          <Grid item xs={8}
                            container
                            direction="row"
                            justifyContent="center"
                            alignItems="flex-start">
                            <Typography variant="h4" component="p" style={{
                              color: '#4C566A',
                              textAlign: 'center',
                              paddingTop: '3rem',
                              paddingBottom: '3rem',
                            }}>
                              <strong>Get products directly from rural manufacturers</strong>
                            </Typography>
                          </Grid>
                          <Grid item xs={2}
                            container
                            direction="row"
                            justifyContent="flex-end"
                            alignItems="center"
                          >
                            <IconButton
                              edge="start"
                              color="inherit"
                              onClick={handleNext}
                              disabled={activeStep === maxSteps - 1}
                              style={{
                                marginRight: '15px',
                                borderRadius: '15px',
                                border: '1px solid #F3F6F9',
                                height: '40px',
                                width: '40px',
                              }}
                            >
                              <KeyboardArrowRight />
                            </IconButton>
                          </Grid>
                        </Grid>
                      </div>
                    </CardContent>
                  </Card>
                ) : null}
              </div>
            ))}
          </SwipeableViews>
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <MobileStepper
              steps={maxSteps}
              position="static"
              activeStep={activeStep}
              style={{
                paddingTop: '0',
                backgroundColor: 'transparent',
              }}
            >
            </MobileStepper>
          </Grid>
        </Box> */}


        <Box style={{
          marginBottom: '50px',
        }}>
          <Container maxWidth="xl" style={{
            paddingLeft: '0',
            paddingRight: '0',
          }}>
            <Typography variant="h5" component="div" style={{
              paddingLeft: '25px',
              paddingBottom: '25px',
            }}>
              <strong>Categories</strong>
            </Typography>

            <Box>
              <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
              >

                <Grid item lg={4} md={6} xs={12} >
                  <Card className='productCard' sx={{ height: 200, display: 'flex' }} style={{
                    border: '1px solid #E7EBF0',
                    borderRadius: '15px',
                    boxShadow: 'none',
                    marginBottom: '3%',
                    marginRight: '3%',
                    marginLeft: '3%',
                    backgroundColor: '#f0e8d5',
                  }}>
                    <Grid style={{
                      margin: 'auto',
                    }}>
                      <Link to="/productlist" style={{
                        textDecoration: 'none',
                        color: '#2E3440',
                        display: 'inline',
                      }}>
                        <Typography className='productCardName' variant="h6" component='p' style={{
                          padding: '10px',
                          fontWeight: '550',
                        }}>
                          Have a look at Customizable gifts
                        </Typography>
                      </Link>
                    </Grid>
                    <CardMedia
                      component="img"
                      sx={{ width: 150, height: 150 }}
                      image={category01}
                      alt="product"
                      style={{
                        margin: 'auto',
                      }}
                    />
                  </Card>
                </Grid>
                <Grid item lg={4} md={6} xs={12} >
                  <Card className='productCard' sx={{ height: 200, display: 'flex' }} style={{
                    border: '1px solid #E7EBF0',
                    borderRadius: '15px',
                    boxShadow: 'none',
                    marginBottom: '3%',
                    marginRight: '3%',
                    marginLeft: '3%',
                    backgroundColor: '#f3e8e8',
                  }}>
                    <Grid style={{
                      margin: 'auto',
                    }}>
                      <Link to="/productlist" style={{
                        textDecoration: 'none',
                        color: '#2E3440',
                        display: 'inline',
                      }}>
                        <Typography className='productCardName' variant="h6" component='p' style={{
                          padding: '10px',
                          fontWeight: '550',
                        }}>
                          Have a look at new products
                        </Typography>
                      </Link>
                    </Grid>
                    <CardMedia
                      component="img"
                      sx={{ width: 150, height: 150 }}
                      image={category02}
                      alt="product"
                      style={{
                        margin: 'auto',
                      }}
                    />
                  </Card>
                </Grid>

                <Grid item lg={4} md={6} xs={12} >
                  <Card className='productCard' sx={{ height: 200, display: 'flex' }} style={{
                    border: '1px solid #E7EBF0',
                    borderRadius: '15px',
                    boxShadow: 'none',
                    marginBottom: '3%',
                    marginRight: '3%',
                    marginLeft: '3%',
                    backgroundColor: '#e7eaf3',
                  }}>
                    <Grid style={{
                      margin: 'auto',
                    }}>
                      <Link to="/productlist" style={{
                        textDecoration: 'none',
                        color: '#2E3440',
                        display: 'inline',
                      }}>
                        <Typography className='productCardName' variant="h6" component='p' style={{
                          padding: '10px',
                          fontWeight: '550',
                        }}>
                          More Products
                        </Typography>
                      </Link>
                    </Grid>
                    <CardMedia
                      component="img"
                      sx={{ width: 150, height: 150 }}
                      image={category03}
                      alt="product"
                      style={{
                        margin: 'auto',
                      }}
                    />
                  </Card>
                </Grid>

              </Grid>
            </Box>
          </Container>
        </Box>

        <Box style={{
          marginBottom: '50px',
        }}>
          <Container maxWidth="xl" style={{
            paddingLeft: '0',
            paddingRight: '0',
          }}>
            <Typography variant="h5" component="div" style={{
              paddingLeft: '25px',
              paddingBottom: '25px',
              color: '#2E3440'
            }}>
              <strong>Best Sellings</strong>
            </Typography>

            <Box>
              <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
              >

                {/* main card */}
                {productsDetailsCollection01[0]?.productId &&
                  <>
                    {productsDetailsCollection01?.map((element, index) => (
                      <Grid item lg={4} md={6} xs={12} key={Math.random()}>
                        <Card className='productCard' sx={{ display: 'flex' }} style={{
                          border: '1px solid #E5E9F0',
                          borderRadius: '15px',
                          boxShadow: 'none',
                          marginBottom: '3%',
                          marginRight: '1%',
                          marginLeft: '1%',
                        }}>
                          <Link to={"/product/" + element.productId} style={{
                            textDecoration: 'none',
                            display: 'inline',
                            marginTop: 'auto',
                            marginBottom: 'auto',
                          }}>
                            {element?.media && <CardMedia
                              component="img"
                              sx={{ width: 150 }}
                              onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                              image={element?.media[0]?.path}
                              alt="product"
                              style={{
                                borderRadius: '15px',
                              }}
                            />}
                          </Link>
                          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flex: '1 0 auto' }} style={{
                              padding: '10px',
                            }}>
                              <Link to={"/product/" + element.productId} style={{
                                textDecoration: 'none',
                                color: '#2E3440',
                                display: 'inline',
                              }}>
                                <Typography className='productCardName' variant="" component='p'>
                                  {element.name}
                                </Typography>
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
                        </Card>
                      </Grid>
                    ))}
                  </>
                }

                {/* skeleton */}
                {!productsDetailsCollection01[0]?.productId &&
                  <>
                    {[0, 1, 2].map(i => (
                      <Grid item lg={4} md={6} xs={12} key={Math.random()}>
                        <Card className='productCard' sx={{ display: 'flex' }} style={{
                          border: '1px solid #E5E9F0',
                          borderRadius: '15px',
                          boxShadow: 'none',
                          marginBottom: '3%',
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
          </Container>
        </Box>

        <Box style={{
          marginBottom: '50px',
        }}>
          <Container maxWidth="xl" style={{
            paddingLeft: '0',
            paddingRight: '0',
          }}>
            <Typography variant="h5" component="div" style={{
              paddingLeft: '25px',
              paddingBottom: '25px',
              color: '#2E3440'
            }}>
              <strong>Trending Products</strong>
            </Typography>

            <Box>
              <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
              >

                {/* main card */}
                {productsDetailsCollection02[0]?.productId &&
                  <>
                    {productsDetailsCollection02?.map((element, index) => (
                      <Grid item lg={4} md={6} xs={12} key={Math.random()}>
                        <Card className='productCard' sx={{ display: 'flex' }} style={{
                          border: '1px solid #E5E9F0',
                          borderRadius: '15px',
                          boxShadow: 'none',
                          marginBottom: '3%',
                          marginRight: '1%',
                          marginLeft: '1%',
                        }}>
                          <Link to={"/product/" + element.productId} style={{
                            textDecoration: 'none',
                            display: 'inline',
                            marginTop: 'auto',
                            marginBottom: 'auto',
                          }}>
                            {element?.media && <CardMedia
                              component="img"
                              sx={{ width: 150 }}
                              onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)}
                              image={element?.media[0]?.path}
                              alt="product"
                              style={{
                                borderRadius: '15px',
                              }}
                            />}
                          </Link>
                          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flex: '1 0 auto' }} style={{
                              padding: '10px',
                            }}>
                              <Link to={"/product/" + element.productId} style={{
                                textDecoration: 'none',
                                color: '#2E3440',
                                display: 'inline',
                              }}>
                                <Typography className='productCardName' variant="" component='p'>
                                  {element.name}
                                </Typography>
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
                        </Card>
                      </Grid>
                    ))}
                  </>
                }

                {/* skeleton */}
                {!productsDetailsCollection02[0]?.productId &&
                  <>
                    {[0, 1, 2].map(i => (
                      <Grid item lg={4} md={6} xs={12} key={Math.random()}>
                        <Card className='productCard' sx={{ display: 'flex' }} style={{
                          border: '1px solid #E7EBF0',
                          borderRadius: '15px',
                          boxShadow: 'none',
                          marginBottom: '3%',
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
          </Container>
        </Box>



      </div >
    </>
  )
}
