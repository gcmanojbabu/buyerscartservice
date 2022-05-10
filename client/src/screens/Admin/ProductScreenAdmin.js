import React, { Component, useState, useRef, useEffect } from "react";
// import Background from "assets/img/intro/intro-hero.jpg";
// import slide01 from "assets/img/grocery/slider/slide01.jpg";
// import slide02 from "assets/img/grocery/slider/slide02.jpg";
// import steps01 from "assets/img/grocery/steps/01.png";
// import product01 from "assets/img/grocery/catalog/01.jpg";
// import product01 from "assets/img/products/PhotoEngarvedKeychain01/01.jpg";
// import product02 from "assets/img/products/PhotoEngarvedKeychain01/02.jpg";
// import product03 from "assets/img/products/PhotoEngarvedKeychain01/03.jpg";
// import product04 from "assets/img/products/PhotoEngarvedKeychain01/04.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
// import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Button, Container, FormLabel, Grid, makeStyles, Snackbar, Stack, TextareaAutosize, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
// import { useNavigate } from "react-router-dom";
import { InputUnstyled } from "@mui/base";
import { getUserId, getUserType } from "helpers/handleAuthToken";
import httpClient from "helpers/http-common";
import { v4 as uuidv4 } from "uuid";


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

  const exampleInput = useRef();

  const [isSucces, setIsSucces] = useState(false);

  const [filesData, setFilesData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (getUserType() !== 'admin') {
          props.history.push("/auth");
        }
      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();

  }, []);

  const handleFileChange = (event) => {
    // filepreview: URL.createObjectURL(event.target.files[0])
    const files = Array.from(event.target.files)

    setFilesData(JSON.parse(JSON.stringify(files)))
    console.log('files', files)
  }

  const handleFileSubmit = async (e) => {
    console.log('inside handleFileSubmit')
    const inputTest = exampleInput.current.files;

    const formdata = new FormData()
    formdata.append('folderName', uuidv4());

    for (const key of Object.keys(inputTest)) {
      formdata.append('image', inputTest[key])
    }

    console.log('/product/image/')
    const imagepResponse = await httpClient.post("/product/image/", formdata, {
      headers: { "Content-Type": "multipart/form-data" }
    })
    console.log('imagepResponse', imagepResponse)
    if (imagepResponse.data.data.length !== 0) {
      const tempObj = productsDetails;
      tempObj['media'] = imagepResponse.data.data

      setProductsDetails({
        ...tempObj
      })

      handleProductSubmit()
    }
  }

  const handleProductChange = (e) => {
    console.log('inside handleProductChange')
    const tempObj = productsDetails;
    tempObj[e.target.name] = e.target.value;
    console.log('tempObj', tempObj)

    // if (e.target.name === 'information') {
    //   try {
    //     tempObj[e.target.name] = JSON.parse(e.target.value)
    //   } catch (error) {
    //   }
    // }
    // if (e.target.name === 'variation') {
    //   try {
    //     tempObj[e.target.name] = JSON.parse(e.target.value)
    //   } catch (error) {
    //   }
    // }

    setProductsDetails({
      ...tempObj
    })
  }

  const handleProductSubmit = async (e) => {
    console.log('inside handleProductSubmit')
    console.log('productsDetails', productsDetails)

    let productsDetailsTemp = JSON.parse(JSON.stringify(productsDetails))

    productsDetailsTemp.information = JSON.parse(productsDetailsTemp.information)
    productsDetailsTemp.variation = JSON.parse(productsDetailsTemp.variation)

    const handleProductResponse = await httpClient.post('/product/add/', {
      ...productsDetailsTemp,
      userId: getUserId()
    })
    console.log('handleProductResponse', handleProductResponse)

  }

  return (
    <>

      <main className="page-wrapper">
        <div>
          <Container>
            <br />
            <br />
            <h1>Add Product</h1>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth id="standard-basic" label="name" variant="standard" name="name" type="text" value={productsDetails.name} onChange={handleProductChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth id="standard-basic" label="price" variant="standard" name="price" type="text" value={productsDetails.price} onChange={handleProductChange} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">desc</FormLabel>
                <TextareaAutosize placeholder="desc" style={{ width: '100%' }} name="desc" value={productsDetails.desc} onChange={handleProductChange} minRows={5} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">addonDetails</FormLabel>
                <TextareaAutosize placeholder="addonDetails" style={{ width: '100%' }} name="addonDetails" value={productsDetails.addonDetails} onChange={handleProductChange} minRows={2} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">information</FormLabel>
                <TextareaAutosize placeholder="information" style={{ width: '100%' }} name="information" value={productsDetails.information} onChange={handleProductChange} minRows={5} />
              </Grid>
              <Grid item xs={12}>
                <FormLabel component="legend">variation</FormLabel>
                <TextareaAutosize placeholder="variation" style={{ width: '100%' }} name="variation" value={productsDetails.variation} onChange={handleProductChange} minRows={5} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth id="standard-basic" label="sellerId" variant="standard" name="sellerId" type="text" value={productsDetails.sellerId} onChange={handleProductChange} />
              </Grid>
              <Grid item xs={12}>
                <Grid item xs={6} sm={6}>
                  <FormLabel component="legend">Add Product Image</FormLabel>
                  {/* <InputUnstyled className="form-control" type='file' onChange={handleFileChange} multiple={true} /> */}
                  <input type="file" id="file" multiple name="file"
                    ref={exampleInput}
                  />
                  {/* {productImage.filepreview !== null ?
                    <img className="previewimg" src={productImage.filepreview} alt="AddProductImage" />
                    : null} */}
                </Grid>

                <Grid container justifyContent="flex-end">
                  <Grid item xs={2}>
                    <Button variant="contained" type="submit" onClick={handleFileSubmit}>Add product</Button>
                  </Grid>
                </Grid>
                <br />
                <br />
              </Grid>
            </Grid>
          </Container>
        </div>
      </main >
    </>
  )
}
