import { Box, Button, Container, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid, IconButton, Link, Tooltip, Typography } from '@mui/material'
import React, { useState } from 'react'
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import CallIcon from '@mui/icons-material/Call';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

export default function FooterLayout() {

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
      <div style={{
        position: 'absolute',
        backgroundColor: '#132F4C',
        width: '100%',
        paddingTop: '30px',
        overflow: 'hidden',
        minHeight: '150px',
      }}>
        <Container maxWidth="xl">
          <Box>
            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="center"
              style={{
                color: 'white',
              }}>
              <Grid item lg={4} xs={12} style={{
                marginBottom: '30px',
              }}>
                <Grid item xs={12}
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Typography variant="h6" gutterBottom component="div">
                    <strong>BuyersCart</strong>
                  </Typography>
                </Grid>
                <Grid item xs={12}
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  style={{
                    marginTop: '10px',
                  }}>
                  <Link onClick={handleClickOpen} style={{
                    textDecorationLine: 'none',
                    color: '#7b88a1',
                  }}>
                    <Typography variant="subtitle1" gutterBottom component="div" style={{
                      cursor: 'pointer',
                    }}>
                      About us
                    </Typography>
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
                      <Button onClick={handleClose}>
                        Close
                      </Button>
                    </DialogActions>
                  </Dialog>
                </Grid>
              </Grid>

              <Grid item lg={4} xs={12} style={{
                marginBottom: '30px'
              }}>
                <Grid item xs={12}
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Typography variant="h6" gutterBottom component="div">
                    <strong>Contact</strong>
                  </Typography>
                </Grid>
                <Grid item xs={12}
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  style={{
                    marginTop: '10px',
                  }}>

                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    href="tel:+916383183062"
                    style={{
                      borderRadius: '7px',
                      color: '#7b88a1',
                      height: '35px',
                      width: '35px',
                      margin: '0px 5px',
                    }}
                  >
                    <Tooltip title="6383183062" placement="top">
                      <CallIcon />
                    </Tooltip>
                  </IconButton>
                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    href="https://wa.me/+916383183062"
                    target="_blank"
                    style={{
                      borderRadius: '7px',
                      color: '#7b88a1',
                      height: '35px',
                      width: '35px',
                      margin: '0px 5px',
                    }}
                  >
                    <Tooltip title="6383183062" placement="top">
                      <WhatsAppIcon />
                    </Tooltip>
                  </IconButton>
                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    href="mailto:buyerscartinfo@gmail.com"
                    style={{
                      borderRadius: '7px',
                      color: '#7b88a1',
                      height: '35px',
                      width: '35px',
                      margin: '0px 5px',
                    }}
                  >
                    <Tooltip title="buyerscartinfo@gmail.com" placement="top">
                      <EmailOutlinedIcon />
                    </Tooltip>
                  </IconButton>

                </Grid>
              </Grid>

              <Grid item lg={4} xs={12} style={{
                marginBottom: '30px'
              }}>
                <Grid item xs={12}
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Typography variant="h6" gutterBottom component="div">
                    <strong>Follow us</strong>
                  </Typography>
                </Grid>
                <Grid item xs={12}
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                  style={{
                    marginTop: '10px',
                  }}>

                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    href='https://twitter.com/Buyers_cart'
                    target="_blank"
                    style={{
                      borderRadius: '7px',
                      color: '#7b88a1',
                      height: '35px',
                      width: '35px',
                      margin: '0px 5px',
                    }}
                  >
                    <TwitterIcon />
                  </IconButton>
                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    href='https://www.facebook.com/buyerscartshoppy-103829758922483/'
                    target="_blank"
                    style={{
                      borderRadius: '7px',
                      color: '#7b88a1',
                      height: '35px',
                      width: '35px',
                      margin: '0px 5px',
                    }}
                  >
                    <FacebookIcon />
                  </IconButton>
                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    href="https://instagram.com/buyerscart_shoppy/"
                    target="_blank"
                    style={{
                      borderRadius: '7px',
                      color: '#7b88a1',
                      height: '35px',
                      width: '35px',
                      margin: '0px 5px',
                    }}
                  >
                    <InstagramIcon />
                  </IconButton>
                  <IconButton
                    component="a"
                    edge="start"
                    color="inherit"
                    href=""
                    target="_blank"
                    style={{
                      borderRadius: '7px',
                      color: '#7b88a1',
                      height: '35px',
                      width: '35px',
                      margin: '0px 5px',
                    }}
                  >
                    <YouTubeIcon />
                  </IconButton>

                </Grid>
              </Grid>

            </Grid>
          </Box>
        </Container>
      </div>
    </>
  )
}
