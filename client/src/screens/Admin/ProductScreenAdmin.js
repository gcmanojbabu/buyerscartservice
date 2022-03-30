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
import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Alert, Button, Grid, Snackbar, Stack, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
import { SnackbarProvider, useSnackbar } from 'notistack';
import moment from "moment";
import PersonIcon from '@mui/icons-material/Person';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useNavigate } from "react-router-dom";

export default function ProductScreenAdmin(props) {
  const navigate = useNavigate();
  const [cartDetails, setCartDetails] = useState([{
    cartId: '',
    quantity: '',
    name: '',
    productId: '',
    price: '',
    discountId: '',
    categoryId: '',
    status: '',
    relatedProductsId: '',
    addonDetails: '',
    variation: '',
    sellerId: '',
  }])
  const [subtotal, setSubtotal] = useState('')
  const [loginFormObj, setLoginFormObj] = useState({  // from Headerlayout
    userId: 'd8e44e86-2960-4ee2-b27b-c840fd606aa8',
  })
  const [isLoggedin, setIsLoggedin] = useState(true)  // from Headerlayout

  const [selectedFile, setSelectedFile] = useState(null)

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       // get getCartDetails
  //       let temp = [];
  //       console.log('getCartDetailsResponse1')
  //       const getCartDetailsResponse = await axios.post('http://localhost:8200/api/v1/product/getCart/', loginFormObj)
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

  const onFileChange = (e) => {
    console.log('inside onFileChange')
    setSelectedFile({ selectedFile: e.target.files[0] });
    console.log('selectedFile', selectedFile)
  }

  const onFileUpload = () => {
    console.log('inside onFileUpload')
    const formData = new FormData();

    formData.append(
      "myFile",
      this.state.selectedFile,
      this.state.selectedFile.name
    );

    console.log(this.state.selectedFile);
  }

  // const uploadImage = async (cartId, index, e) => {
  //   console.log('inside uploadImage')

  //   try {
  //     console.log('uploadImageResponse1')

  //     const uploadImageResponse = await axios.post('http://localhost:8200/api/v1/product/image/', {
  //       "userId": "d8e44e86-2960-4ee2-b27b-c840fd606aa8"
  //     })
  //     console.log('uploadImageResponse2')
  //     console.log('uploadImageResponse', uploadImageResponse)

  //   } catch (error) {
  //     console.error(error.message);
  //   }
  // }
  const [userInfo, setuserInfo] = useState({
    file: [],
    filepreview: null,
  });

  const handleInputChange = (event) => {
    setuserInfo({
      ...userInfo,
      file: event.target.files[0],
      filepreview: URL.createObjectURL(event.target.files[0]),
    });
  }

  const [isSucces, setSuccess] = useState(null);

  const submit = async () => {
    console.log('inside submit')
    const formdata = new FormData()
    formdata.append('avatar', userInfo.file);
    const delay = (ms) => new Promise(res => setTimeout(res, 2000));
    console.log('formdata', formdata)
    axios.post("http://localhost:8200/api/v1/product/image/", formdata, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(res => { // then print response status
        console.warn(res);
        if (res.data.success === 1) {
          setSuccess("Image upload successfully")
        }
      })
  }

  return (
    <>
      <main className="">
        <div className="formdesign" style={{ height: '500px', width: '500px' }}>
          {isSucces !== null ? <h4> {isSucces} </h4> : null}
          <div className="form-row">
            <label className="text-white">Select Image :</label>
            <input type="file" className="form-control" name="upload_file" onChange={handleInputChange} />
          </div>

          <button type="submit" onClick={() => submit()}>Submit</button>

          {userInfo.filepreview !== null ?
            <img className="previewimg" src={userInfo.filepreview} alt="UploadImage" />
            : null}
        </div>
      </main>
    </>
  )
}
