import { Box, Card, CardContent, CardMedia, Container, FormControl, IconButton, Grid, InputLabel, MenuItem, Select, Skeleton, Typography, Chip, Button, Accordion, AccordionSummary, AccordionDetails, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Collapse, DialogActions, DialogContentText, DialogContent, DialogTitle, Dialog } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { getUserId } from '../../helpers/handleAuthToken';
import httpClient from '../../helpers/http-common';
import { Link } from "react-router-dom";
import placeholderImage from "./../../assets/img/products/productPlaceholder.jpg";
import emptyOrderBackground from './../../assets/img/background/emptyOrder.svg'
import './OrdersScreen.css'
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Paper from '@mui/material/Paper';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import moment from 'moment';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

export default function OrdersScreen(props) {
  const [orderDetails, setOrderDetails] = useState([{
    orderDetails: {},
    OrderItems: []
  }])

  const [openDialogue, setOpenDialogue] = useState(false)
  const [index, setIndex] = useState(1)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // get orderDetails
        console.log('getOrderDetailsResponse1')
        const getOrderDetailsResponse = await httpClient.post('/product/getOrder/', {
          userId: getUserId()
        })
        console.log('getOrderDetailsResponse2')
        console.log('getOrderDetailsResponse', getOrderDetailsResponse)

        setOrderDetails(getOrderDetailsResponse.data.data)
      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();

  }, []);

  const handleDialogueOpen = (index) => {
    setIndex(index)
    setOpenDialogue(true);
  };

  const handleDialogueClose = () => {
    setOpenDialogue(false);
  };

  const copyToClipBoard = (textToCopy) => {
    console.log('inside copyToClipBoard')
    navigator.clipboard.writeText(textToCopy);
  };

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
            {!orderDetails.length &&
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
                      image={emptyOrderBackground}
                      alt="no results"
                      style={{
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        marginTop: '10%',
                        marginBottom: '30px',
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
                      Oops! No order found
                    </Typography>
                  </Grid>
                </Grid>
              </>}
            {orderDetails.length ?
              <>
                < Typography variant="h5" component="div" style={{
                  padding: '25px',
                  color: '#2E3440',
                  fontWeight: 'bold',
                }}>
                  Orders
                </Typography>
                {orderDetails.map((element, index) => {
                  return <Box key={index}>
                    <Grid
                      container
                      direction="row"
                      justifyContent="flex-start"
                      alignItems="center"
                    >

                      {/* main card */}
                      {orderDetails.length !== 0 && orderDetails[0]?.orderDetails?.createdAt ?
                        <>
                          <Box style={{
                            width: '100%',
                            border: '1px solid #E7EBF0',
                            borderRadius: '15px',
                            margin: '10px',
                            marginBottom: '20px',
                          }}>
                            {/* for desktop */}
                            <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "none", md: "none", lg: "inline" } }}>
                              <Grid
                                container
                                direction="row"
                                justifyContent="center"
                                alignItems="center"
                              >

                                <Grid item xs={12}
                                  container
                                  direction="row"
                                  justifyContent="space-between"
                                  alignItems="center"
                                  style={{
                                    margin: '10px',
                                  }}
                                >
                                  <div>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#4C566A',
                                    }}>
                                      Date Purchased:
                                    </Typography>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#2E3440',
                                    }}>
                                      &nbsp;{moment(element?.orderDetails?.createdAt).format('DD MMM YYYY, h:mm a')}
                                    </Typography>
                                  </div>

                                  <div>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#4C566A',
                                    }}>
                                      Status:
                                    </Typography>
                                    &nbsp;&nbsp;
                                    {element?.orderDetails?.status === 'DELIVERED' ?
                                      <Chip label={element?.orderDetails?.status.charAt(0).toUpperCase() + element?.orderDetails?.status.slice(1).toLowerCase()} color="primary" variant="outlined" style={{
                                        height: '24px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        border: '1px solid #21cc66',
                                        backgroundColor: '#21cc661a',
                                        color: '#178d46',
                                      }} /> : ''}
                                    {element?.orderDetails?.status === 'CANCELLED' ?
                                      <Chip label={element?.orderDetails?.status.charAt(0).toUpperCase() + element?.orderDetails?.status.slice(1).toLowerCase()} color="primary" variant="outlined" style={{
                                        height: '24px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        border: '1px solid #ff505f',
                                        backgroundColor: '#ff505f1a',
                                        color: '#eb0014',
                                      }} /> : ''}
                                    {element?.orderDetails?.status !== 'DELIVERED' && element?.orderDetails?.status !== 'CANCELLED' ?
                                      <Chip label={element?.orderDetails?.status.charAt(0).toUpperCase() + element?.orderDetails?.status.slice(1).toLowerCase()} color="primary" variant="outlined" style={{
                                        height: '24px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        border: '1px solid #007fff',
                                        backgroundColor: '#007fff1a',
                                        color: '#0072e5',
                                      }} /> : ''}
                                  </div>

                                  <div>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#4C566A',
                                    }}>
                                      Total:
                                    </Typography>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#2E3440',
                                    }}>
                                      &nbsp;₹ {element?.orderDetails?.amount?.total}
                                    </Typography>
                                  </div>

                                  <Button
                                    endIcon={
                                      <KeyboardArrowRightRoundedIcon />}
                                    variant=""
                                    onClick={() => { handleDialogueOpen(index) }}
                                    style={{
                                      borderRadius: '15px',
                                      textTransform: 'none',
                                      fontWeight: '800',
                                      margin: '0px',
                                    }}>
                                    More Details
                                  </Button>

                                </Grid>

                                <Grid item xs={12} style={{
                                  marginTop: '10px',
                                }}>
                                  {element?.OrderItems?.map((element, index) => (
                                    <Box key={index} style={{
                                      width: '100%',
                                    }}>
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
                                                    <Link to={"/product/" + 'element.productId'} style={{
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

                                                      {/* <div style={{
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
                                                      </div> */}
                                                      <Typography variant="h6" style={{
                                                        marginTop: '10px',
                                                        paddingBottom: '0px',
                                                        color: '#007fff',
                                                      }}>
                                                        ₹ {element.productPrice}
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
                                                  // border: '1px solid #D8DEE9',
                                                  // backgroundColor: '#ECEFF4', 
                                                  // borderRadius: '15px',
                                                }}>
                                                  <Typography variant="" component="p" style={{
                                                    marginBottom: '10px !important',
                                                    color: '#4C566A',
                                                    display: 'inline',
                                                  }}>
                                                    Quantity:
                                                  </Typography>
                                                  <Typography variant="" component="p" style={{
                                                    color: '#2E3440',
                                                    display: 'inline',
                                                  }}>
                                                    &nbsp;{element.quantity}
                                                  </Typography>
                                                </Box>

                                              </Grid>
                                            </Grid>
                                          </Card>
                                        </Grid>
                                      </Box>
                                    </Box>
                                  ))}

                                </Grid>
                              </Grid>
                            </Box>

                            {/* for mobile */}
                            <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "inline", md: "inline", lg: "none" } }}>
                              <Grid
                                container
                                direction="row"
                                justifyContent="center"
                                alignItems="center"
                              >

                                <Grid item xs={12}
                                  container
                                  direction="column"
                                  justifyContent="center"
                                  alignItems="flex-start"
                                  style={{
                                    margin: '10px',
                                  }}
                                >
                                  <div>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#4C566A',
                                    }}>
                                      Date Purchased:
                                    </Typography>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#2E3440',
                                    }}>
                                      &nbsp;{moment(element?.orderDetails?.createdAt).format('DD MMM YYYY, h:mm a')}
                                    </Typography>
                                  </div>

                                  <div>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#4C566A',
                                    }}>
                                      Status:
                                    </Typography>
                                    &nbsp;&nbsp;
                                    {element?.orderDetails?.status === 'DELIVERED' ?
                                      <Chip label={element?.orderDetails?.status.charAt(0).toUpperCase() + element?.orderDetails?.status.slice(1).toLowerCase()} color="primary" variant="outlined" style={{
                                        height: '24px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        border: '1px solid #21cc66',
                                        backgroundColor: '#21cc661a',
                                        color: '#178d46',
                                      }} /> : ''}
                                    {element?.orderDetails?.status === 'CANCELLED' ?
                                      <Chip label={element?.orderDetails?.status.charAt(0).toUpperCase() + element?.orderDetails?.status.slice(1).toLowerCase()} color="primary" variant="outlined" style={{
                                        height: '24px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        border: '1px solid #ff505f',
                                        backgroundColor: '#ff505f1a',
                                        color: '#eb0014',
                                      }} /> : ''}
                                    {element?.orderDetails?.status !== 'DELIVERED' && element?.orderDetails?.status !== 'CANCELLED' ?
                                      <Chip label={element?.orderDetails?.status.charAt(0).toUpperCase() + element?.orderDetails?.status.slice(1).toLowerCase()} color="primary" variant="outlined" style={{
                                        height: '24px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        border: '1px solid #007fff',
                                        backgroundColor: '#007fff1a',
                                        color: '#0072e5',
                                      }} /> : ''}
                                  </div>

                                  <div>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#4C566A',
                                    }}>
                                      Total:
                                    </Typography>
                                    <Typography variant="subtitle1" style={{
                                      display: 'inline',
                                      color: '#2E3440',
                                    }}>
                                      &nbsp;₹ {element?.orderDetails?.amount?.total}
                                    </Typography>
                                  </div>

                                  <Button
                                    endIcon={
                                      <KeyboardArrowRightRoundedIcon />}
                                    variant=""
                                    onClick={() => { handleDialogueOpen(index) }}
                                    style={{
                                      borderRadius: '15px',
                                      textTransform: 'none',
                                      fontWeight: '800',
                                      margin: '0px',
                                      padding: '0px',
                                      borderRadius: '0px !important'
                                    }}>
                                    More Details
                                  </Button>

                                </Grid>

                                <Grid item xs={12} style={{
                                  marginTop: '10px',
                                }}>
                                  {element?.OrderItems?.map((element, index) => (
                                    <Box key={index} style={{
                                      width: '100%',
                                    }}>
                                      <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "inline", md: "inline", lg: "none" } }}>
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
                                                    <Link to={"/product/" + 'element.productId'} style={{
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

                                                      {/* <div style={{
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
                                                      </div> */}
                                                      <Typography variant="h6" style={{
                                                        marginTop: '10px',
                                                        paddingBottom: '0px',
                                                        color: '#007fff',
                                                      }}>
                                                        ₹ {element.productPrice}
                                                      </Typography>
                                                      <Typography variant="" component="p" style={{
                                                        marginBottom: '10px !important',
                                                        color: '#4C566A',
                                                        display: 'inline',
                                                      }}>
                                                        Quantity:
                                                      </Typography>
                                                      <Typography variant="" component="p" style={{
                                                        color: '#2E3440',
                                                        display: 'inline',
                                                      }}>
                                                        &nbsp;{element.quantity}
                                                      </Typography>

                                                    </Link>
                                                  </CardContent>
                                                </Box>
                                              </Grid>

                                            </Grid>
                                          </Card>
                                        </Grid>
                                      </Box>
                                    </Box>
                                  ))}

                                </Grid>
                              </Grid>
                            </Box>


                          </Box>


                        </>
                        :
                        <>
                          {[0, 1, 2, 3, 4, 5].map(i => (
                            <Grid item lg={12} md={12} xs={12} key={i}>
                              <Card className='productCard' sx={{ display: 'flex' }} style={{
                                border: '1px solid #E7EBF0',
                                borderRadius: '10px',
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
                })}
              </> : ''}

            <Dialog
              fullWidth
              open={openDialogue}
              onClose={handleDialogueClose}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
            >
              <DialogTitle id="alert-dialog-title">
                {"Order Id: "} {orderDetails[index]?.orderDetails?.orderId}
              </DialogTitle>

              <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Grid
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                  >

                    <Grid item xs={12}
                      container
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >

                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                          display: 'inline',
                        }}>
                          Tracking ID:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                          display: 'inline',
                        }}>
                          &nbsp; {orderDetails[index]?.orderDetails?.tracking?.trackingId} &nbsp;
                        </Typography>
                        <IconButton
                          color="inherit"
                          onClick={() => { copyToClipBoard(orderDetails[index]?.orderDetails?.tracking?.trackingId) }}
                          style={{
                            borderRadius: '7px',
                            color: '#7b88a1',
                            height: '35px',
                            width: '35px',
                            margin: '0px 5px 0px 0px',
                          }}
                        >
                          <ContentCopyIcon />
                        </IconButton>
                        <Button
                          href={orderDetails[index]?.orderDetails?.tracking?.trackingUrl}
                          target="_blank"
                          style={{
                            borderRadius: '15px',
                            textTransform: 'none',
                            fontWeight: '800',
                            margin: '0px',
                          }}>
                          <u>Track</u>
                        </Button>
                      </div>
                    </Grid>

                    <Grid item xs={12}
                      container
                      direction="column"
                      justifyContent="center"
                      alignItems="flex-start"
                    >

                      <div style={{
                        marginBottom: '10px',
                      }}>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#4C566A',
                          fontWeight: 'bold',
                        }}>
                          Address:
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                        }}>
                          {orderDetails[index]?.orderDetails?.orderInfo?.name}
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                        }}>
                          {orderDetails[index]?.orderDetails?.orderInfo?.phoneNumber}
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                        }}>
                          {orderDetails[index]?.orderDetails?.orderInfo?.shippingAddress}
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                        }}>
                          {orderDetails[index]?.orderDetails?.orderInfo?.city}
                        </Typography>
                        <Typography variant='subtitle1' component="div" style={{
                          color: '#2E3440',
                        }}>
                          {orderDetails[index]?.orderDetails?.orderInfo?.zipcode}
                        </Typography>
                      </div>
                    </Grid>

                    <Grid item xs={12}
                      container
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >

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
                          &nbsp;₹ {orderDetails[index]?.orderDetails?.amount?.subtotal}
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
                          &nbsp;₹ {orderDetails[index]?.orderDetails?.amount?.deliveryFee}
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
                          &nbsp;₹ {orderDetails[index]?.orderDetails?.amount?.misc}
                        </Typography>
                      </div>
                    </Grid>

                    <Grid item xs={12}
                      container
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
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
                          &nbsp;₹ {orderDetails[index]?.orderDetails?.amount?.total}
                        </Typography>
                      </div>
                    </Grid>

                  </Grid>

                </Box>
              </DialogContent>

              <DialogActions>
                <Button onClick={handleDialogueClose}>
                  Close
                </Button>
              </DialogActions>
            </Dialog>
          </Container>
        </Box >

      </div >
    </>
  )
}
