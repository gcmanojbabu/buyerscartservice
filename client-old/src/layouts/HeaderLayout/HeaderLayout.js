import React, { Component, useEffect, useState } from "react";
// // import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Avatar, Box, Button, Grid, IconButton, Menu, MenuItem, TextField, Toolbar, Tooltip, Typography } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import BuyersCartlogo1 from "assets/img/logo/BuyersCartlogo1.jpg";
import { getUserId, getUserSessionId, setAuthToken } from "helpers/handleAuthToken";
import { clearLocalStorage, getLocalStorageItem } from "helpers/localStorage";
import SearchIcon from '@mui/icons-material/Search';
import httpClient from "helpers/http-common";
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';


export default function HeaderLayout(props) {

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {

        if (getUserSessionId()) {
          setIsLoggedin(true)
        }

      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();
  }, [getUserSessionId()]);

  const handleLogout = async () => {
    console.log('inside handleLogout')

    // remove local storage
    clearLocalStorage()

    let userId = getUserId()
    handleCloseUserMenu()
    setIsLoggedin(false)
    console.log('isLoggedin', isLoggedin)

    const logoutResponse = await httpClient.post('/auth/logout', {
      userId: userId,
      sessionDetailsId: getUserSessionId()
    })
    console.log('logoutResponse', logoutResponse);


    console.log('loggedout');
    window.location.reload();

  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter') {
      props.history.push("/productlist?search=" + searchTerm)
    }
  }

  const handleSearchClick = () => {
    props.history.push("/productlist?search=" + searchTerm)
  }


  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleOrderClick = () => {
    console.log('inside handleOrderClick')
    handleCloseUserMenu()
    props.history.push('/orders')
  }

  const handleLoginClick = () => {
    console.log('inside handleLoginClick')
    handleCloseUserMenu()
    props.history.push('/auth')
  }

  return (
    <>
      <div>
        {/* <!-- Navbar--> */}
        <header className="bg-light shadow-sm" data-fixed-element>  {/* fixed-top */}
          <div className="navbar navbar-expand-lg navbar-light" style={{
            paddingTop: '0px',
            paddingBottom: '0px',
          }}>
            <div className="container">

              <Link className="navbar-brand d-none d-sm-block me-3 me-xl-4 flex-shrink-0" to={"/"}  >
                <img src={BuyersCartlogo1} width="142" alt="BuyersCart" style={{ height: '50px', width: '50px', display: 'inline', verticalAlign: 'middle' }} />BuyersCart
              </Link>
              <Link className="navbar-brand d-sm-none me-2" to={"/"}  >
                <img src={BuyersCartlogo1} width="74" alt="BuyersCart" style={{ height: '40px', width: '40px', display: 'inline', verticalAlign: 'middle' }} />BuyersCart
              </Link>

              {/* <!-- Search--> */}
              <div className="input-group d-none d-lg-flex flex-nowrap mx-4">
                <SearchIcon className="position-absolute top-50 start-0 translate-middle-y ms-3" />
                <input className="form-control rounded-start w-100" type="text" placeholder="Search for products" style={{ borderColor: "#dae1e7" }} onKeyDown={handleSearchKeyDown} value={searchTerm} onChange={handleSearchChange} />
                <Button variant="outlined" onClick={handleSearchClick}>Search</Button>

                {/* <select className="form-select flex-shrink-0" style={{ width: "10.5rem" }}>
                  <option>All categories</option>
                </select> */}
              </div>
              {/* <!-- Toolbar--> */}
              <div className="navbar-toolbar d-flex flex-shrink-0 align-items-center ms-xl-2">
                <a
                  className="navbar-tool d-flex d-lg-none"
                  href="#searchBox"
                  data-bs-toggle="collapse"
                  role="button"
                  aria-expanded="false"
                  aria-controls="searchBox"
                  style={{ marginRight: '1rem' }}
                >
                  {/* <span className="navbar-tool-tooltip">Search</span> */}
                  <div className="navbar-tool-icon-box">
                    <SearchIcon className="position-absolute top-50 start-0 translate-middle-y ms-3" style={{ width: '35px', height: '35px' }} />
                  </div>
                </a>

                <div>
                  <Toolbar disableGutters>
                    <Box sx={{ flexGrow: 0 }}>
                      <Tooltip title="Account">
                        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                          <Avatar alt="" />
                        </IconButton>
                      </Tooltip>
                      {isLoggedin ?
                        <Menu
                          sx={{ mt: '45px' }}
                          id="menu-appbar"
                          anchorEl={anchorElUser}
                          anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          keepMounted
                          transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          open={Boolean(anchorElUser)}
                          onClose={handleCloseUserMenu}
                        >
                          {/* <MenuItem>
                            <Typography textAlign="center">Account</Typography>
                          </MenuItem> */}
                          <MenuItem>
                            <Typography textAlign="center">
                              <Button variant="text" onClick={() => { handleOrderClick() }} style={{ padding: '0px' }} >Orders</Button>
                            </Typography>
                          </MenuItem>
                          <MenuItem>
                            <Typography textAlign="center">
                              <Button variant="text" onClick={() => { handleLogout() }} style={{ padding: '0px' }} >Logout</Button>
                            </Typography>
                          </MenuItem>
                        </Menu>
                        :
                        <Menu
                          sx={{ mt: '45px' }}
                          id="menu-appbar"
                          anchorEl={anchorElUser}
                          anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          keepMounted
                          transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                          }}
                          open={Boolean(anchorElUser)}
                          onClose={handleCloseUserMenu}
                        >
                          <MenuItem>
                            <Typography textAlign="center">
                              <Button variant="text" onClick={() => { handleLoginClick() }} style={{ padding: '0px' }} >Login</Button>
                            </Typography>
                          </MenuItem>
                        </Menu>}
                    </Box>
                  </Toolbar>
                </div>

                <div className="navbar-tool dropdown ms-3">
                  <Link to={"/cart"} className="navbar-tool-icon-box bg-secondary">
                    <LocalMallOutlinedIcon />
                  </Link>
                  <Link className="navbar-tool-icon-box d-none d-sm-block me-3 me-xl-4 flex-shrink-0" to={"/cart"}  >
                    <span className="dropdown-toggle" >Cart</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Search collapse--> */}
          <div className="collapse" id="searchBox">
            <div className="card pt-2 pb-4 border-0 rounded-0">
              <div className="container">
                <div className="input-group">
                  <SearchIcon className="position-absolute top-50 start-0 translate-middle-y ms-3" />
                  <input className="form-control rounded-start w-100" type="text" placeholder="Search for products" style={{ borderColor: "#dae1e7" }} onKeyDown={handleSearchKeyDown} value={searchTerm} onChange={handleSearchChange} />
                </div>
              </div>
            </div>
          </div>

        </header>
      </div >
    </>
  );
}