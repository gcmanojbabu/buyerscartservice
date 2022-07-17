import { Box, Card, CardContent, CardMedia, Container, Grid, Skeleton, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { getUserId } from '../../helpers/handleAuthToken';
import httpClient from '../../helpers/http-common';
import { Link } from "react-router-dom";
import placeholderImage from "./../../assets/img/products/productPlaceholder.jpg";
import noResultBackground from './../../assets/img/background/noResultBackground.png'
import './ProductsListScreen.css'
import axios from 'axios';

export default function ProductsListScreen(props) {
  const [productsDetails, setProductsDetails] = useState([{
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
  }])

  useEffect(() => {

    let searchtermTemp = ''
    if (props.location.search) {
      searchtermTemp = props.location.search.split('search=')[1]
    }

    const fetchData = async () => {
      window.scrollTo(0, 0)  // scroll to top

      console.log('searchTerm', searchtermTemp)
      try {

        let temp = [];
        console.log('productsDetailsResponse1')
        const productsDetailsResponse = await httpClient.post('/product/getBySearch/', {
          "searchTerm": searchtermTemp,
          "userId": getUserId()
        })
        console.log('productsDetailsResponse2')
        console.log('productsDetailsResponse', productsDetailsResponse)

        if (productsDetailsResponse.data.data.length === 0) {
          console.log('no results found')
        }

        productsDetailsResponse.data.data.map((element, index) => {
          temp.push(element)
        })
        setProductsDetails(temp)
        console.log('temp', temp)
      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();
  }, [
    props.location.search // whenever searchTerm from url ?search=searchTerm changes
  ]);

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
            {productsDetails.length === 0 ?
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
                      image={noResultBackground}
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
                      Sorry, No results found!
                    </Typography>
                  </Grid>
                  <Grid item xs={12}
                    container
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Typography variant="h6" component="div" style={{
                      color: '#4C566A',
                    }}>
                      Try searching for something else
                    </Typography>
                  </Grid>
                </Grid>
              </>
              :
              <>
                < Typography variant="h5" component="div" style={{
                  padding: '25px',
                  color: '#2E3440'
                }}>
                  <strong>Products</strong>
                </Typography>

                <Box>
                  <Grid
                    container
                    direction="row"
                    justifyContent="flex-start"
                    alignItems="center"
                  >

                    {/* main card */}
                    {productsDetails[0]?.productId &&
                      <>
                        {productsDetails?.map((element, index) => (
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
                                  // sx={{ width: 150 }}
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
                                    transition: 'color 0.25s ease-in-out',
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
                                    <Typography className='productCardName' sx={{ display: { xs: "none", md: "inline", lg: "inline" } }} variant="body2" component='p' style={{
                                      marginTop: '10px',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}>
                                      {element.desc}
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
                    {!productsDetails[0]?.productId &&
                      <>
                        {[0, 1, 2, 3, 4, 5].map(i => (
                          <Grid item lg={12} md={12} xs={12} key={Math.random()}>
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
        </Box>

      </div>
    </>
  )
}
