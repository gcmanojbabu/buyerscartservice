import React, { useEffect, useState } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
// import product02 from "assets/img/products/PhotoEngarvedKeychain01/02.jpg";
// import product03 from "assets/img/products/PhotoEngarvedKeychain01/03.jpg";
// import product04 from "assets/img/products/PhotoEngarvedKeychain01/04.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Button, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid, Snackbar, Stack, TextField, Typography } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { getUserId } from "helpers/handleAuthToken";
import httpClient from "helpers/http-common";
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';
import placeholderImage from "assets/img/products/productPlaceholder.jpg";

export default function OrdersScreen(props) {
  const [orderDetails, setOrderDetails] = useState([{
    orderDetails: {},
    OrderItems: []
  }])

  const [index, setIndex] = useState(1)
  const [openDialog, setOpenDialog] = useState(false);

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

  const handleBack = () => {
    props.history.goBack()
  }

  const handleOrderClick = (index) => {
    console.log('inside handleOrderClick')
    setIndex(index)
    setOpenDialog(true);
  }

  const handleDialogClose = () => {
    setOpenDialog(false);
  };

  const handleDialogOpen = () => {
    setOpenDialog(true);
  };

  return (
    <>
      <main className="page-wrapper" style={{ minHeight: '65vh' }}>
        {/* <!-- Page Title--> */}
        <div className="page-title-overlap bg-dark pt-4">
          <div className="container d-lg-flex justify-content-between py-2 py-lg-3">
            {/* <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start" style={{ backgroundColor: "unset" }}>
                  <li className="breadcrumb-item">
                    <Link className="text-nowrap" to="/">
                      <i className="ci-home"></i>Home
                    </Link>
                  </li>
                  <li className="breadcrumb-item">
                    <Link className="text-nowrap" to="/cart">
                      Cart
                    </Link>
                  </li>
                  <li className="breadcrumb-item text-nowrap active" aria-current="page">
                    Orders
                  </li>
                </ol>
              </nav>
            </div> */}
            <div className="order-lg-1 pe-lg-4 text-center text-lg-start">
              <h1 className="h3 text-light mb-0">Orders</h1>
            </div>
          </div>
        </div>

        <div className="container pb-5 mb-2 mb-md-4">
          <div className="row">
            <section className="col-lg-12">
              {/* <!-- Orders list--> */}
              <div className="d-flex justify-content-between align-items-center pt-3 pb-4 pb-sm-5 mt-1">
                <h2 className="h6 text-light mb-0">Details</h2>
                <Link className="btn btn-outline-primary btn-sm ps-2" style={{ color: '#FFFFFF' }}
                  to={''} onClick={handleBack}>
                  <ArrowBackIosNewOutlinedIcon style={{ width: '1rem', height: '1rem' }} />&nbsp;Back
                </Link>
              </div>
              <div className="table-responsive fs-md mb-4">
                {!orderDetails.length && <>
                  <br />
                  <br />
                  <Typography variant="h3" style={{
                  }}>
                    Order is empty!
                  </Typography>
                </>}
                {orderDetails.length !== 0 && orderDetails[0]?.orderDetails?.createdAt ? <>
                  <table className="table table-hover mb-0">
                    <thead>
                      <tr>
                        <th>Order #</th>
                        <th>Date Purchased</th>
                        <th>Tracking ID</th>
                        <th>Tracking link</th>
                        <th>Status</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orderDetails.map((element, index) => {
                        return <tr key={index} onClick={() => { handleOrderClick(index) }}>
                          <td className="py-3">{index + 1}</td>
                          <td className="py-3">{moment(element?.orderDetails?.createdAt).format('DD MMM YYYY, h:mm a')}</td>
                          <td className="py-3">{element?.orderDetails?.tracking?.trackingId || '--'}</td>
                          {/* <td className="py-3"><Link to={element?.orderDetails?.tracking?.trackingUrl} target="_blank">{element?.orderDetails?.tracking?.trackingUrl}</Link></td> */}
                          <td className="py-3">
                            <Link to={element?.orderDetails?.tracking?.trackingUrl || ''} target="_blank">{element?.orderDetails?.tracking?.trackingUrl}
                            </Link>
                          </td>
                          {/* <td className="py-3"><span className="badge bg-info m-0">{element?.orderDetails?.status}</span></td> */}
                          <td className="py-3"><Chip color="info" size="small" label={element?.orderDetails?.status} /></td>

                          <td className="py-3">₹ {element?.orderDetails?.amount?.total}</td>

                          {/* {index >= 0 && orderDetails[index] && (
                          <td className="modal fade" id={'order-details' + index} onClick={() => { }}>
                            <div className="modal-dialog modal-lg modal-dialog-scrollable">
                              <div className="modal-content">
                                <div className="modal-header">
                                  <h5 className="modal-title">Order Id - {orderDetails[index].orderDetails.orderId}</h5>
                                  <button className="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div className="modal-body pb-0">
                                  {orderDetails[index].OrderItems.map((OrderItemsElement, index2) => {
                                    return <div className="d-sm-flex justify-content-between my-4 pb-3 pb-sm-2 border-bottom" key={index2}>
                                      <div className="d-sm-flex text-center text-sm-start"><a className="d-inline-block flex-shrink-0 mx-auto" href="#" style={{ width: '10rem' }}><img src={product01} alt="Product" /></a>
                                        <div className="ps-sm-4 pt-2">
                                          <h3 className="product-title fs-base mb-2"><a href="#">{OrderItemsElement.productId}</a></h3>
                                          <div className="fs-lg text-accent pt-2">₹ {OrderItemsElement.productPrice}</div>
                                        </div>
                                      </div>
                                      <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                                        <div className="text-muted mb-2">Quantity:</div>{OrderItemsElement.quantity}
                                      </div>
                                      <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                                        <div className="text-muted mb-2">Subtotal</div>₹ {Number(OrderItemsElement.productPrice) * Number(OrderItemsElement.quantity)}
                                      </div>
                                    </div>
                                  })}
                                </div>
                                <div className="modal-footer flex-wrap justify-content-between bg-secondary fs-md">
                                  <div className="px-2 py-1"><span className="text-muted">Subtotal:&nbsp;</span><span>₹ {orderDetails[index]?.orderDetails?.amount?.subtotal}</span></div>
                                  <div className="px-2 py-1"><span className="text-muted">Delivery Fee:&nbsp;</span><span>₹ {orderDetails[index]?.orderDetails?.amount?.deliveryFee}</span></div>
                                  <div className="px-2 py-1"><span className="text-muted">Misc:&nbsp;</span><span>₹ {orderDetails[index]?.orderDetails?.amount?.misc}</span></div>
                                  <div className="px-2 py-1"><span className="text-muted">Total:&nbsp;</span><span>₹ {orderDetails[index]?.orderDetails?.amount?.total}</span></div>
                                </div>
                              </div>
                            </div>
                          </td>
                        )} */}
                        </tr>
                      })}
                    </tbody>
                  </table>
                </> : ''}
              </div>
              <div>

                <Dialog
                  open={openDialog}
                  onClose={handleDialogClose}
                  aria-labelledby="alert-dialog-title"
                  aria-describedby="alert-dialog-description"
                  fullWidth={true}
                  maxWidth='md'
                >
                  <DialogTitle id="alert-dialog-title">
                    order Id - {orderDetails[index]?.orderDetails?.orderId}
                  </DialogTitle>
                  <hr />
                  <DialogContent style={{ padding: '0' }}>
                    <div className="modal-body pb-0" style={{ paddingTop: '0' }}>
                      {orderDetails[index]?.OrderItems?.map((OrderItemsElement, index2) => {
                        return <div className="d-sm-flex justify-content-between my-4 pb-3 pb-sm-2 border-bottom" key={index2} >
                          <div className="d-sm-flex text-center text-sm-start">
                            <Link className="d-inline-block flex-shrink-0 mx-auto" to={"/product/" + OrderItemsElement.productId} style={{ width: '10rem' }}>
                              <img src={OrderItemsElement?.media[0]?.path} onError={(e) => (e.target.onerror = null, e.target.src = placeholderImage)} alt="Product" />
                            </Link>
                            <div className="ps-sm-4 pt-2">
                              <h3 className="product-title fs-base mb-2"><Link to={"/product/" + OrderItemsElement.productId}>{OrderItemsElement.name}</Link></h3>
                              <div className="fs-lg text-accent pt-2">₹ {OrderItemsElement.productPrice}</div>
                            </div>
                          </div>
                          <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                            <div className="text-muted mb-2">Quantity:</div>{OrderItemsElement.quantity}
                          </div>
                          <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                            <div className="text-muted mb-2">Subtotal</div>₹ {Number(OrderItemsElement.productPrice) * Number(OrderItemsElement.quantity)}
                          </div>
                        </div>
                      })}
                    </div>
                  </DialogContent>
                  <DialogActions id="alert-dialog-title">
                    <Grid
                      container
                      direction="row"
                      justifyContent="space-evenly"
                      alignItems="center"
                    >
                      <Grid style={{ padding: '0 3px' }}>
                        <p className="text-muted" style={{ display: 'inline' }}>Subtotal:</p> ₹ {orderDetails[index]?.orderDetails?.amount?.subtotal}
                      </Grid>
                      <Grid style={{ padding: '0 3px' }}>
                        <p className="text-muted" style={{ display: 'inline' }}>Delivery Fee:</p> ₹ {orderDetails[index]?.orderDetails?.amount?.deliveryFee}
                      </Grid>
                      <Grid style={{ padding: '0 3px' }}>
                        <p className="text-muted" style={{ display: 'inline' }}>Misc:</p> ₹ {orderDetails[index]?.orderDetails?.amount?.misc}
                      </Grid>
                      <Grid style={{ padding: '0 3px' }}>
                        <p className="text-muted" style={{ display: 'inline' }}>Total:</p> ₹ {orderDetails[index]?.orderDetails?.amount?.total}
                      </Grid>
                    </Grid>
                  </DialogActions>
                  <DialogActions>
                    <Button variant="outlined" onClick={handleDialogClose} autoFocus>
                      Close
                    </Button>
                  </DialogActions>
                </Dialog>
              </div>
            </section>
          </div>
        </div >
      </main >
    </>
  )
}
