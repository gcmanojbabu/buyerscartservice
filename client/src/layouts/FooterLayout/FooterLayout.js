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
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Fade, Grid, Modal, TextField, Typography, useMediaQuery, useTheme } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";


export default function FooterLayout(props) {

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <div>
        {/* <!-- Footer--> */}
        <footer className="footer  pt-5" style={{
          backgroundColor: '#353c46',
          // marginTop: 'auto'
        }}>
          <div className="px-lg-3 pt-2 pb-4">
            <div className="mx-auto px-3 justify-content-between" style={{ maxWidth: "80rem" }}>
              <div className="row">
                {/* <div className="col-xl-2 col-lg-3 col-sm-4 pb-2 mb-4"> */}
                <div className="col-xl-4 col-lg-3 col-sm-4 pb-2 mb-4">
                  <div className="mt-n1text-light">
                    {/* <a className="d-inline-block align-middle" href="#">
                        <img
                          className="d-block mb-4"
                          src="/img/footer-logo-light.png"
                          width="117"
                          alt="BuyersCart"
                        />
                      </a> */}
                    <h3 className=" text-light">
                      BuyersCart
                    </h3>
                  </div>

                </div>
                <div className="col-xl-4 col-lg-4 col-sm-4">
                  <div className="widget widget-links widget-light pb-2 mb-4">
                    <h3 className="widget-title text-light">Company</h3>
                    <ul className="widget-list">
                      {/* <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            About us
                          </a>
                        </li> */}
                      <li className="widget-list-item">
                        <div>
                          <a className="widget-list-link" href="#" onClick={handleClickOpen}>
                            About us
                          </a>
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
                      {/* <li className="widget-list-item">
                        <a className="widget-list-link" href="#">
                          Store locator
                        </a>
                      </li> */}
                      <li className="widget-list-item">
                        <a className="widget-list-link" href="callto:7868914689">
                          Contacts
                        </a>
                      </li>
                      <li className="widget-list-item">
                        <a className="widget-list-link" href="#">
                          Actions and News
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-xl-4 col-lg-4 col-sm-4">
                  <div className="widget widget-light pb-2 mb-4">
                    <h3 className="widget-title text-light">Follow us</h3>
                    <a
                      className="btn-social bs-light bs-twitter me-2 mb-2"
                      href="#"
                    >
                      <i className="ci-twitter"></i>
                    </a>
                    <a
                      className="btn-social bs-light bs-facebook me-2 mb-2"
                      href="#"
                    >
                      <i className="ci-facebook"></i>
                    </a>
                    <a
                      className="btn-social bs-light bs-instagram me-2 mb-2"
                      href="#"
                    >
                      <i className="ci-instagram"></i>
                    </a>
                    <a
                      className="btn-social bs-light bs-youtube me-2 mb-2"
                      href="#"
                    >
                      <i className="ci-youtube"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-lg-3 py-3">
            <div
              className="d-sm-flex justify-content-between align-items-center mx-auto px-3"
              style={{ maxWidth: "80rem" }}
            >
              <div className="fs-xs text-light opacity-50 text-center text-sm-start py-3">
                © All rights reserved
              </div>
              <div className="text-light opacity-100 text-center text-sm-start py-3">
                Payment methods: UPI
              </div>
              {/* <div className="py-12">
                  Payment methods <p>Cash On Delivery | UPI</p>
                </div> */}
            </div>
          </div>
        </footer>
        {/* <!-- Back To Top Button--> */}
        <a className="btn-scroll-top" href="#top" data-scroll><span className="btn-scroll-top-tooltip text-muted fs-sm me-2">Top</span><i className="btn-scroll-top-icon ci-arrow-up">   </i></a>
      </div>
    </>
  );
}
