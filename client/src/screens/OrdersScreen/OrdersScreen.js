import React, { useEffect, useState } from "react";
import Background from "assets/img/intro/intro-hero.jpg";
import slide01 from "assets/img/grocery/slider/slide01.jpg";
import slide02 from "assets/img/grocery/slider/slide02.jpg";
import steps01 from "assets/img/grocery/steps/01.png";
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

export default function OrdersScreen(props) {
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState([{
    orderDetails: {},
    OrderItems: []
  }])
  const [subtotal, setSubtotal] = useState('')
  const [deliveryFee, setDeliveryFee] = useState('')
  const [total, setTotal] = useState('')

  const [loginFormObj, setLoginFormObj] = useState({  // from Headerlayout
    userId: 'd8e44e86-2960-4ee2-b27b-c840fd606aa8',
  })
  const [isLoggedin, setIsLoggedin] = useState(true)  // from Headerlayout

  useEffect(() => {
    const fetchData = async () => {
      try {
        // get orderDetails
        console.log('getOrderDetailsResponse1')
        const getOrderDetailsResponse = await axios.post('http://localhost:8200/api/v1/product/getOrder/', loginFormObj)
        console.log('getOrderDetailsResponse2')
        console.log('getOrderDetailsResponse', getOrderDetailsResponse)

        setOrderDetails(getOrderDetailsResponse)

      } catch (error) {
        console.error(error.message);
      }
    }
    fetchData();

  }, []);

  const handleBack = () => {
    console.log('inside handleBack')
    navigate(-1) // use history or uselocation
  }


  return (
    <>
      {/* <!-- Order products Modal--> */}
      <div className="modal fade" id="order-details">
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Order No - 34VB5540K83</h5>
              <button className="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body pb-0">
              {/* <!-- Item--> */}
              <div className="d-sm-flex justify-content-between mb-4 pb-3 pb-sm-2 border-bottom">
                <div className="d-sm-flex text-center text-sm-start"><a className="d-inline-block flex-shrink-0 mx-auto" href="shop-single-v1.html" style={{ width: '10rem' }}><img src={product01} alt="Product" /></a>
                  <div className="ps-sm-4 pt-2">
                    <h3 className="product-title fs-base mb-2"><a href="shop-single-v1.html">Women Colorblock Sneakers</a></h3>
                    <div className="fs-sm"><span className="text-muted me-2">Size:</span>8.5</div>
                    <div className="fs-sm"><span className="text-muted me-2">Color:</span>White &amp; Blue</div>
                    <div className="fs-lg text-accent pt-2">$154.<small>00</small></div>
                  </div>
                </div>
                <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                  <div className="text-muted mb-2">Quantity:</div>1
                </div>
                <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                  <div className="text-muted mb-2">Subtotal</div>$154.<small>00</small>
                </div>
              </div>
              {/* <!-- Item--> */}
              <div className="d-sm-flex justify-content-between my-4 pb-3 pb-sm-2 border-bottom">
                <div className="d-sm-flex text-center text-sm-start"><a className="d-inline-block flex-shrink-0 mx-auto" href="shop-single-v1.html" style={{ width: '10rem' }}><img src={product01} alt="Product" /></a>
                  <div className="ps-sm-4 pt-2">
                    <h3 className="product-title fs-base mb-2"><a href="shop-single-v1.html">TH Jeans City Backpack</a></h3>
                    <div className="fs-sm"><span className="text-muted me-2">Brand:</span>Tommy Hilfiger</div>
                    <div className="fs-sm"><span className="text-muted me-2">Color:</span>Khaki</div>
                    <div className="fs-lg text-accent pt-2">$79.<small>50</small></div>
                  </div>
                </div>
                <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                  <div className="text-muted mb-2">Quantity:</div>1
                </div>
                <div className="pt-2 ps-sm-3 mx-auto mx-sm-0 text-center">
                  <div className="text-muted mb-2">Subtotal</div>$79.<small>50</small>
                </div>
              </div>
            </div>
            {/* <!-- Footer--> */}
            <div className="modal-footer flex-wrap justify-content-between bg-secondary fs-md">
              <div className="px-2 py-1"><span className="text-muted">Subtotal:&nbsp;</span><span>₹ 265</span></div>
              <div className="px-2 py-1"><span className="text-muted">Delivery Fee:&nbsp;</span><span>₹ 22</span></div>
              <div className="px-2 py-1"><span className="text-muted">Total:&nbsp;</span><span className="fs-lg">₹ 297</span></div>
            </div>
          </div>
        </div>
      </div>
      <main className="page-wrapper">
        {/* <!-- Page Title--> */}
        <div className="page-title-overlap bg-dark pt-4">
          <div className="container d-lg-flex justify-content-between py-2 py-lg-3">
            <div className="order-lg-2 mb-3 mb-lg-0 pt-lg-2">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb breadcrumb-light flex-lg-nowrap justify-content-center justify-content-lg-start" style={{ backgroundColor: 'unset' }}>
                  <li className="breadcrumb-item"><a className="text-nowrap" href="index.html"><i className="ci-home"></i>Home</a></li>
                  <li className="breadcrumb-item text-nowrap"><a href="shop-grid-ls.html">Shop</a>
                  </li>
                  <li className="breadcrumb-item text-nowrap active" aria-current="page">Order</li>
                </ol>
              </nav>
            </div>
            <div className="order-lg-1 pe-lg-4 text-center text-lg-start">
              <h1 className="h3 text-light mb-0">Checkout</h1>
            </div>
          </div>
        </div>

        <div className="container pb-5 mb-2 mb-md-4">
          <div className="row">
            <section className="col-lg-12">
              {/* <!-- Orders list--> */}
              <div className="d-flex justify-content-between align-items-center pt-3 pb-4 pb-sm-5 mt-1">
                <h2 className="h6 text-light mb-0">Details</h2>
                <a className="btn btn-outline-primary btn-sm ps-2" style={{ color: '#fe696a' }}
                  onClick={handleBack}><i className="ci-arrow-left me-2"></i>Continue shopping</a>
              </div>
              <div className="table-responsive fs-md mb-4">
                <table className="table table-hover mb-0">
                  <thead>
                    <tr>
                      <th>Order #</th>
                      <th>Date Purchased</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-3"><a className="nav-link-style fw-medium fs-sm" href="#order-details" data-bs-toggle="modal">34VB5540K83</a></td>
                      <td className="py-3">May 21, 2019</td>
                      <td className="py-3"><span className="badge bg-info m-0">Ordered</span></td>
                      <td className="py-3">$358.75</td>
                    </tr>
                    <tr>
                      <td className="py-3"><a className="nav-link-style fw-medium fs-sm" href="#order-details" data-bs-toggle="modal">78A643CD409</a></td>
                      <td className="py-3">December 09, 2018</td>
                      <td className="py-3"><span className="badge bg-danger m-0">Canceled</span></td>
                      <td className="py-3"><span>$760.50</span></td>
                    </tr>
                    <tr>
                      <td className="py-3"><a className="nav-link-style fw-medium fs-sm" href="#order-details" data-bs-toggle="modal">112P45A90V2</a></td>
                      <td className="py-3">October 15, 2018</td>
                      <td className="py-3"><span className="badge bg-warning m-0">Delayed</span></td>
                      <td className="py-3">$1,264.00</td>
                    </tr>
                    <tr>
                      <td className="py-3"><a className="nav-link-style fw-medium fs-sm" href="#order-details" data-bs-toggle="modal">28BA67U0981</a></td>
                      <td className="py-3">July 19, 2018</td>
                      <td className="py-3"><span className="badge bg-success m-0">Delivered</span></td>
                      <td className="py-3">$198.35</td>
                    </tr>
                    <tr>
                      <td className="py-3"><a className="nav-link-style fw-medium fs-sm" href="#order-details" data-bs-toggle="modal">502TR872W2</a></td>
                      <td className="py-3">April 04, 2018</td>
                      <td className="py-3"><span className="badge bg-success m-0">Delivered</span></td>
                      <td className="py-3">$2,133.90</td>
                    </tr>
                    <tr>
                      <td className="py-3"><a className="nav-link-style fw-medium fs-sm" href="#order-details" data-bs-toggle="modal">47H76G09F33</a></td>
                      <td className="py-3">March 30, 2018</td>
                      <td className="py-3"><span className="badge bg-success m-0">Delivered</span></td>
                      <td className="py-3">$86.40</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* <!-- Pagination--> */}
              <nav className="d-flex justify-content-between pt-2" aria-label="Page navigation">
                <ul className="pagination">
                  <li className="page-item"><a className="page-link" href="#"><i className="ci-arrow-left me-2"></i>Prev</a></li>
                </ul>
                <ul className="pagination">
                  <li className="page-item d-sm-none"><span className="page-link page-link-static">1 / 5</span></li>
                  <li className="page-item active d-none d-sm-block" aria-current="page"><span className="page-link">1<span className="visually-hidden">(current)</span></span></li>
                  <li className="page-item d-none d-sm-block"><a className="page-link" href="#">2</a></li>
                  <li className="page-item d-none d-sm-block"><a className="page-link" href="#">3</a></li>
                  <li className="page-item d-none d-sm-block"><a className="page-link" href="#">4</a></li>
                  <li className="page-item d-none d-sm-block"><a className="page-link" href="#">5</a></li>
                </ul>
                <ul className="pagination">
                  <li className="page-item"><a className="page-link" href="#" aria-label="Next">Next<i className="ci-arrow-right ms-2"></i></a></li>
                </ul>
              </nav>
            </section>
          </div>
        </div >
      </main >
    </>
  )
}


