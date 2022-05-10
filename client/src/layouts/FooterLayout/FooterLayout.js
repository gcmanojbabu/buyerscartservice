import React, { Component, useState } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Fade, Grid, Modal, TextField, Tooltip, Typography, useMediaQuery, useTheme } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import phoneIcon from "assets/img/icon/phone-solid.svg";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getUserId, getUserType } from "helpers/handleAuthToken";
import SearchIcon from '@mui/icons-material/Search';
import CallIcon from '@mui/icons-material/Call';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
// import youtubeLogo from "assets/img/icon/youtube-brands.svg";
import youtubeLogo from "assets/img/icon/youtube-brands.png";
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';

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
              <h5 className="text-light">BuyersCart</h5>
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
                  <a className="btn-social bs-light bs-twitter me-2 mb-2" href="tel:+91 7868914689">
                    <Tooltip title="7868914689" placement="top">
                      <i><CallIcon /></i>
                    </Tooltip>
                  </a>
                  { <a className="btn-social bs-light bs-twitter me-2 mb-2" href="tel:+91 6383183062">
                    <Tooltip title="6383183062" placement="top">
                      <i><CallIcon /></i>
                    </Tooltip>
                  </a> }
                </li>
                <li>
                  <p className="widget-list-link" style={{ display: 'inline' }}>Whatsapp:&nbsp;&nbsp;&nbsp;</p>
                  <a className="btn-social bs-light bs-twitter me-2 mb-2" href="https://wa.me/+91 7868914689" target="_blank">
                    <Tooltip title="7868914689" placement="top">
                      <i><WhatsAppIcon /></i>
                    </Tooltip>

                  </a>
                  { <a className="btn-social bs-light bs-twitter me-2 mb-2" href="https://wa.me/+91 6383183062" target="_blank">
                    <Tooltip title="6383183062" placement="top">
                      <i><WhatsAppIcon /></i>
                    </Tooltip>
                  </a> }
                </li>
                <li>
                  <p className="widget-list-link" style={{ display: 'inline' }}>Mail: &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;</p>
                  <a className="btn-social bs-light bs-twitter me-2 mb-2" href="mailto:buyerscartinfo@gmail.com">
                    <Tooltip title="buyerscartinfo@gmail.com" placement="top">
                      <i><EmailOutlinedIcon /></i>
                    </Tooltip>
                  </a>
                </li>
              </ul>
            </Grid>

            <Grid>
              <h5 className='text-light'>Follow us</h5>
              <br />
              <a className="btn-social bs-light bs-twitter me-2 mb-2" href="https://twitter.com/Buyers_cart" target="_blank">
                <i><TwitterIcon /></i>
              </a>
              <a className="btn-social bs-light bs-facebook me-2 mb-2" href="https://www.facebook.com/buyerscartshoppy-103829758922483/" target="_blank">
                <i><FacebookIcon /></i>
              </a>
              <a className="btn-social bs-light bs-instagram me-2 mb-2" href="https://instagram.com/buyerscart_shoppy/" target="_blank">
                <i><InstagramIcon /></i>
              </a>
              <a className="btn-social bs-light bs-youtube me-2 mb-2" href="" target="_blank">
                <i><YouTubeIcon /></i>
              </a>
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
