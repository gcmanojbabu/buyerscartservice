import React, { Component, useState } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Fade, Grid, Modal, TextField, Tooltip, Typography, useMediaQuery, useTheme } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import phoneIcon from "assets/img/icon/phone-solid.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getUserId, getUserType } from "helpers/handleAuthToken";

export default function FooterLayout(props) {

  const [open, setOpen] = useState(false);

  const handleClickOpen = (e) => {
    e.preventDefault()
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>


      <hr />
      <div style={{
        backgroundColor: '#353c46'
      }} >
        <div className="container" >
          <Grid
            container
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"

          >
            <Grid item xs={12}>
              <br />
            </Grid>
            <Grid>
              <h3 className="text-light">BuyersCart</h3>
              <br />
              <div className="widget widget-links widget-light pb-2 mb-4">
                <ul className="widget-list">
                  <li className="widget-list-item">
                    <div>
                      <Link className="widget-list-link" to={'/'} onClick={handleClickOpen}>
                        About us
                      </Link>
                      <Dialog
                        open={open}
                        onClose={handleClose}
                        aria-labelledby="alert-dialog-title"
                        aria-describedby="alert-dialog-description"
                      >
                        <DialogTitle id="alert-dialog-title">
                          {"About Us"}
                        </DialogTitle>
                        <DialogContent>
                          <DialogContentText id="alert-dialog-description">
                            BuyersCart is a place to buy products directly from rural manufacturers
                          </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                          <Button onClick={handleClose} autoFocus>
                            Close
                          </Button>
                        </DialogActions>
                      </Dialog>
                    </div>
                  </li>
                </ul>
              </div>
            </Grid>

            <Grid>
              <h5 className='text-light'>Contact</h5>
              <br />
              <ul className="widget-list widget-light">
                <li className="widget-list-item">
                  <p className="widget-list-link" style={{ display: 'inline' }}>Call: &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;</p>
                  <Link className="btn-social bs-light bs-twitter me-2 mb-2" to={"callto:7358965885"}>
                    <Tooltip title="7358965885" placement="top">
                      <i className="ci-phone"></i>
                    </Tooltip>
                  </Link>
                  <Link className="btn-social bs-light bs-twitter me-2 mb-2" to="callto:7868914689">
                    <Tooltip title="7868914689" placement="top">
                      <i className="ci-phone"></i>
                    </Tooltip>
                  </Link>
                </li>
                <li>
                  <p className="widget-list-link" style={{ display: 'inline' }}>Whatsapp:&nbsp;&nbsp;&nbsp;</p>
                  <Link className="btn-social bs-light bs-twitter me-2 mb-2" to="https://wa.me/7358965885">
                    <Tooltip title="7358965885" placement="top">
                      <i className="ci-whatsapp"></i>
                    </Tooltip>
                  </Link>
                  <Link className="btn-social bs-light bs-twitter me-2 mb-2" to="https://wa.me/7868914689">
                    <Tooltip title="7868914689" placement="top">
                      <i className="ci-whatsapp"></i>
                    </Tooltip>
                  </Link>
                </li>
                <li>
                  <p className="widget-list-link" style={{ display: 'inline' }}>Mail: &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;</p>
                  <Link className="btn-social bs-light bs-twitter me-2 mb-2" to="mailto:buyerscartinfo@gmail.com">
                    <Tooltip title="buyerscartinfo@gmail.com" placement="top">
                      <i className="ci-mail"></i>
                    </Tooltip>
                  </Link>
                </li>
              </ul>
            </Grid>

            <Grid>
              <h5 className='text-light'>Follow us</h5>
              <br />
              <Link
                className="btn-social bs-light bs-twitter me-2 mb-2"
                to="https://twitter.com/Buyers_cart"
              >
                <i className="ci-twitter"></i>
              </Link>
              <Link
                className="btn-social bs-light bs-facebook me-2 mb-2"
                to="https://www.facebook.com/buyerscartshoppy-103829758922483/"
              >
                <i className="ci-facebook"></i>
              </Link>
              <Link
                className="btn-social bs-light bs-instagram me-2 mb-2"
                to="https://instagram.com/buyerscart_shoppy/"
              >
                <i className="ci-instagram"></i>
              </Link>
              <Link
                className="btn-social bs-light bs-youtube me-2 mb-2"
                to=""
              >
                <i className="ci-youtube"></i>
              </Link>
            </Grid>
            <Grid item xs={12}>
              <br />
            </Grid>
          </Grid>
        </div>
      </div>
    </>
  );
}
