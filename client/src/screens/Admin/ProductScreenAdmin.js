import React, { Component, useState } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
import slide01 from "assets/img/grocery/slider/slide01.jpg";
import slide02 from "assets/img/grocery/slider/slide02.jpg";
import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
import product02 from "assets/img/products/PhotoEngarvedKeychain01/02.jpg";
import product03 from "assets/img/products/PhotoEngarvedKeychain01/03.jpg";
import product04 from "assets/img/products/PhotoEngarvedKeychain01/04.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Button, Container, FormLabel, Grid, Snackbar, Stack, TextareaAutosize, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
// import { useNavigate } from "react-router-dom";
import { InputUnstyled } from "@mui/base";

export default function ProductScreenAdmin(props) {
  const [productsDetails, setProductsDetails] = useState({
    name: "",
    price: "",
    desc: "",
    information: "",
    media: "",
    discountId: "",
    categoryId: "",
    status: "",
    relatedProductsId: "",
    addonDetails: "",
    variation: "",
    sellerId: "",
  })
  const [loginFormObj, setLoginFormObj] = useState({  // from Headerlayout
    userId: 'd8e44e86-2960-4ee2-b27b-c840fd606aa8',
  })
  const [isLoggedin, setIsLoggedin] = useState(true)  // from Headerlayout

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       // get getCartDetails
  //       let temp = [];
  //       console.log('getCartDetailsResponse1')
  //       const getCartDetailsResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/product/getCart/', loginFormObj)
  //       console.log('getCartDetailsResponse2')
  //       console.log('getCartDetailsResponse', getCartDetailsResponse)
  //       getCartDetailsResponse.data.data.map((element, index) => {
  //         temp.push(element)
  //       })

  //       setCartDetails(temp)
  //       console.log('cartDetails', cartDetails)
  //       console.log('temp', temp)

  //       // get subtotal
  //       let subtotalTemp = 0
  //       temp.map((element, index) => {  // change temp to cart details
  //         subtotalTemp = subtotalTemp + (element.price * Number(element.quantity))
  //       })
  //       setSubtotal(subtotalTemp.toString())


  //     } catch (error) {
  //       console.error(error.message);
  //     }
  //   }
  //   fetchData();
  // }, []);

  const [productImage, setProductImage] = useState({
    file: [],
    filepreview: null,
  });

  const handleFileChange = (event) => {
    setProductImage({
      ...productImage,
      file: event.target.files[0],
      filepreview: URL.createObjectURL(event.target.files[0]),
    });
  }

  const [isSucces, setSuccess] = useState(null);

  const handleFileSubmit = async () => {
    console.log('inside handleFileSubmit')
    const formdata = new FormData()
    formdata.append('productImageThumb', productImage.file);
    // const delay = (ms) => new Promise(res => setTimeout(res, 2000));
    axios.post("http://localhost:8200/api/v1/product/image/", formdata, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(res => { // then print response status
        console.warn(res);
        if (res.data.success === 1) {
          setSuccess("Image upload successfully")
        }
      })
    console.log('formdata', formdata)
  }

  const handleChange = (e) => {
    console.log('inside handleChange')
    const tempObj = productsDetails;
    tempObj[e.target.name] = e.target.value;
    console.log('tempObj', tempObj)

    setProductsDetails({
      ...tempObj
    })
  }

  const handleProductSubmit = async (e) => {
    console.log('inside handleProductSubmit')



    const handleProductResponse = await axios.post(process.env.REACT_APP_BASE_URL + '/product/add/', {
      ...productsDetails,
      userId: loginFormObj.userId
    })
    console.log('handleProductResponse', handleProductResponse)
      ``
  }

  return (
    <>
      {/* <main className="">
        <div className="formdesign" style={{ height: '200px', width: '500px' }}>
          {isSucces !== null ? <h4> {isSucces} </h4> : null}
          <div className="form-row">
            <label className="text-white">Select Image :</label>
            <input type="file" className="form-control" name="upload_file" onChange={handleFileChange} />
          </div>
          <button type="submit" onClick={() => handleFileSubmit()}>Submit</button>
          {productImage.filepreview !== null ?
            <img className="previewimg" src={productImage.filepreview} alt="UploadImage" />
            : null}
        </div>
      </main> */}

      <main className="page-wrapper">
        <div>
          <Container>
            <h1>Add Product</h1>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth id="standard-basic" label="name" variant="standard" name="name" type="text" value={productsDetails.name} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth id="standard-basic" label="price" variant="standard" name="price" type="text" value={productsDetails.price} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">desc</FormLabel>
                <TextareaAutosize placeholder="desc" style={{ width: '100%' }} name="desc" value={productsDetails.desc} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">information</FormLabel>
                <TextareaAutosize placeholder="information" style={{ width: '100%' }} name="information" value={productsDetails.information} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">addonDetails</FormLabel>
                <TextareaAutosize placeholder="addonDetails" style={{ width: '100%' }} name="addonDetails" value={productsDetails.addonDetails} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">variation</FormLabel>
                <TextareaAutosize placeholder="variation" style={{ width: '100%' }} name="variation" value={productsDetails.variation} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth id="standard-basic" label="sellerId" variant="standard" name="sellerId" type="text" value={productsDetails.sellerId} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <Grid item xs={12} sm={6}>
                  <FormLabel component="legend">Add Product Image</FormLabel>
                  <InputUnstyled className="form-control" type='file' onChange={handleFileChange} />
                  {productImage.filepreview !== null ?
                    <img className="previewimg" src={productImage.filepreview} alt="AddProductImage" />
                    : null}
                </Grid>
                <div className='d-flex justify-content-end'>
                  <Button variant="contained" type="submit" onClick={handleProductSubmit}>Add Products</Button>
                  <Button variant="contained" type="submit" onClick={handleFileSubmit}>Add Image</Button>
                </div>
              </Grid>
            </Grid>
          </Container>
        </div>
      </main>
    </>
  )
}
