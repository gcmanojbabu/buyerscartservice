import React, { useEffect, useState } from 'react'
import './HeaderLayout.css'
import { AppBar, Avatar, Button, Container, Grid, IconButton, InputAdornment, ListItemIcon, Menu, MenuItem, OutlinedInput, Tooltip, Typography } from "@mui/material";
import { Box } from '@mui/system';
import BuyersCartlogo1 from "../../assets/img/logo/BuyersCartlogo1.jpg";
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import SettingsIcon from '@mui/icons-material/Settings';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import FormatListBulletedRoundedIcon from '@mui/icons-material/FormatListBulletedRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ExitToAppRoundedIcon from '@mui/icons-material/ExitToAppRounded';
import { Link } from "react-router-dom";
import { getUserId, getUserSessionId } from "./../../helpers/handleAuthToken";
import { clearLocalStorage } from '../../helpers/localStorage';
import httpClient from '../../helpers/http-common';

export default function HeaderLayout(props) {
  const [anchorElUser, setAnchorElUser] = useState(null);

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

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleLoginClick = () => {
    console.log('inside handleLoginClick')
    handleCloseUserMenu()
    props.history.push('/auth')
  }

  const handleLogout = async () => {
    console.log('inside handleLogout')

    // remove local storage
    clearLocalStorage()
    handleCloseUserMenu()

    let userId = getUserId()
    setIsLoggedin(false)
    console.log('isLoggedin', isLoggedin)

    const logoutResponse = await httpClient.post('/auth/logout', {
      userId: userId,
      sessionDetailsId: getUserSessionId()
    })
    console.log('logoutResponse', logoutResponse);

    window.location.reload();
  }

  const ordersRedirect = () => {
    handleCloseUserMenu()
    props.history.push("/orders")
  }
  const handleSearchClick = () => {
    props.history.push("/productlist?search=" + searchTerm)
  }

  const handleSearchChange = (event) => {
    console.log('inside handleSearchChange')
    console.log(event.target.value)
    setSearchTerm(event.target.value)
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter') {
      props.history.push("/productlist?search=" + searchTerm)
    }
  }


  return (
    <>
      <div>
        {/* for desktop */}
        <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "none", md: "none", lg: "inline" } }} >
          <AppBar position="static" style={{
            backgroundColor: 'white',
            color: 'black',
            boxShadow: 'none',
            borderBottom: '1px solid #F3F6F9',
          }}>
            <Container maxWidth="xl">
              <Grid
                className="productSearchField"
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
                style={{
                  marginTop: '10px',
                  marginBottom: '10px',
                }}>
                {/* icon avator */}
                <Link to={"/"} style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'inherit',
                }}>
                  <Avatar alt="BuyersCart" src={BuyersCartlogo1}></Avatar>
                  <Typography variant="h6" gutterBottom component="div" style={{
                    margin: 'auto 0',
                    marginLeft: '10px',
                    color: '#2E3440',
                  }}>
                    <strong>BuyersCart</strong>
                  </Typography>
                </Link>

                <OutlinedInput
                  id="outlined-adornment-weight"
                  autoComplete='off'
                  placeholder='Search for products'
                  onKeyDown={handleSearchKeyDown}
                  value={searchTerm}
                  onChange={handleSearchChange}
                  endAdornment={
                    <Button variant="contained" style={{
                      boxShadow: 'none',
                      height: '100%',
                      borderRadius: '10px',
                      backgroundColor: '#4C566A',
                    }}>
                      <SearchRoundedIcon onClick={handleSearchClick} style={{
                        height: '30px',
                        width: '30px',
                      }} />
                    </Button>}
                  style={{
                    // width: '72%',
                    width: '60%',
                    height: '45px',
                    marginLeft: '15px',
                    borderRadius: '10px',
                    paddingRight: '0px',
                  }}
                />
                <Link to={"/cart"}>
                  <Tooltip title="Cart">
                    <IconButton
                      // component="a"
                      edge="start"
                      color="inherit"
                      // onClick={() => props.history.push("/cart")}
                      style={{
                        marginLeft: '15px',
                        borderRadius: '10px',
                        border: '1px solid #D8DEE9',
                        height: '40px',
                        width: '40px',
                        color: '#4C566A',
                      }}
                    >
                      <LocalMallOutlinedIcon />
                    </IconButton>
                  </Tooltip>
                </Link>

                <Box>
                  <Tooltip title="Account">
                    {isLoggedin ?
                      <IconButton
                        onClick={handleOpenUserMenu}
                        component="a"
                        edge="start"
                        color="inherit"
                        style={{
                          marginLeft: '15px',
                          borderRadius: '10px',
                          border: '1px solid #D8DEE9',
                          height: '40px',
                          width: '40px',
                          color: '#4C566A',
                        }}
                      >
                        <ManageAccountsIcon />
                      </IconButton>
                      :
                      <IconButton
                        onClick={handleLoginClick}
                        component="a"
                        edge="start"
                        color="inherit"
                        style={{
                          marginLeft: '15px',
                          borderRadius: '10px',
                          border: '1px solid #D8DEE9',
                          height: '40px',
                          width: '80px',
                          fontSize: '15px',
                          color: '#4C566A',
                        }}
                      >
                        Login
                      </IconButton>}
                  </Tooltip>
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
                    <MenuItem
                      onClick={ordersRedirect}
                      style={{
                        margin: '5px',
                      }}>
                      <ListItemIcon>
                        <FormatListBulletedRoundedIcon />
                      </ListItemIcon>
                      <Typography textAlign="center">Orders</Typography>
                    </MenuItem>
                    <MenuItem onClick={handleLogout} style={{
                      margin: '5px',
                    }}>
                      <ListItemIcon>
                        <ExitToAppRoundedIcon />
                      </ListItemIcon>
                      <Typography textAlign="center">Logout</Typography>
                    </MenuItem>
                  </Menu>
                </Box>
              </Grid>

            </Container>
          </AppBar>
        </Box>


        {/* for mobile */}
        <Box sx={{ maxWidth: '100%', flexGrow: 1, display: { xs: "inline", md: "inline", lg: "none" } }}>
          <AppBar position="static" style={{
            backgroundColor: 'white',
            color: 'black',
            boxShadow: 'none',
            borderBottom: '1px solid #F3F6F9',
          }}>
            <Container maxWidth="xl">
              <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
                style={{
                  marginTop: '10px',
                  marginBottom: '10px',

                }}>
                {/* icon avator */}
                <Grid item container md={6} sm={6} xs={6}>
                  <Link to={"/"} style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'inherit',
                  }}>
                    <Avatar alt="BuyersCart" src={BuyersCartlogo1}></Avatar>
                    <Typography variant="h6" gutterBottom component="div" style={{
                      margin: 'auto 0',
                      marginLeft: '10px',
                      color: '#2E3440',
                    }}>
                      <strong>BuyersCart</strong>
                    </Typography>
                  </Link>
                </Grid>

                <Grid item md={6} sm={6} xs={6}
                  container
                  direction="row"
                  justifyContent="flex-end"
                  alignItems="center"
                >

                  {/* icon button */}
                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    onClick={() => props.history.push("/cart")}
                    style={{
                      marginLeft: '15px',
                      borderRadius: '10px',
                      border: '1px solid #D8DEE9',
                      height: '40px',
                      width: '40px',
                      color: '#4C566A',
                    }}
                  >
                    <LocalMallOutlinedIcon />
                  </IconButton>

                  <Box>
                    {isLoggedin ?
                      <>
                        <Tooltip title="Account">
                          <IconButton
                            onClick={handleOpenUserMenu}
                            component="a"
                            edge="start"
                            color="inherit"
                            style={{
                              marginLeft: '15px',
                              borderRadius: '10px',
                              border: '1px solid #D8DEE9',
                              height: '40px',
                              width: '40px',
                              color: '#4C566A',
                            }}
                          >
                            <ManageAccountsIcon />
                          </IconButton>
                        </Tooltip>
                      </>
                      :
                      <IconButton
                        onClick={handleLoginClick}
                        component="a"
                        edge="start"
                        color="inherit"
                        style={{
                          marginLeft: '15px',
                          borderRadius: '10px',
                          border: '1px solid #D8DEE9',
                          height: '40px',
                          width: '80px',
                          fontSize: '15px',
                          color: '#4C566A',
                        }}
                      >
                        Login
                      </IconButton>}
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
                      {/* <MenuItem onClick={handleCloseUserMenu} style={{
                        margin: '5px',
                      }}>
                        <ListItemIcon>
                          <SettingsIcon />
                        </ListItemIcon>
                        <Typography textAlign="center">Account</Typography>
                      </MenuItem> */}
                      <MenuItem
                        onClick={ordersRedirect}
                        style={{
                          margin: '5px',
                        }}>
                        <ListItemIcon>
                          <FormatListBulletedRoundedIcon />
                        </ListItemIcon>
                        <Typography textAlign="center">Orders</Typography>
                      </MenuItem>
                      <MenuItem onClick={handleLogout} style={{
                        margin: '5px',
                      }}>
                        <ListItemIcon>
                          <ExitToAppRoundedIcon />
                        </ListItemIcon>
                        <Typography textAlign="center">Logout</Typography>
                      </MenuItem>
                    </Menu>
                  </Box>
                </Grid>
              </Grid>

              <Grid item xs={12}
                className="productSearchField"
                container style={{
                  marginTop: '10px',
                }}>
                <OutlinedInput
                  autoComplete='off'
                  id="outlined-adornment-weight"
                  placeholder='Search for products'
                  onKeyDown={handleSearchKeyDown}
                  value={searchTerm}
                  onChange={handleSearchChange}
                  endAdornment={
                    <Button variant="contained" style={{
                      boxShadow: 'none',
                      height: '100%',
                      borderRadius: '10px',
                      backgroundColor: '#4C566A',
                    }}>
                      <SearchRoundedIcon onClick={handleSearchClick} onKeyDown={handleSearchKeyDown} value={searchTerm} onChange={handleSearchChange} style={{
                        height: '30px',
                        width: '30px',
                      }} />
                    </Button>}
                  style={{
                    width: '100%',
                    height: '45px',
                    borderRadius: '10px',
                    paddingRight: '0px',
                  }}
                />
              </Grid>
            </Container>
          </AppBar>
        </Box>
      </div>
    </>
  )
}
