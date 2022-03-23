import React, { Component } from "react";
import Background from "assets/img/intro/intro-hero.jpg";
import slide01 from "assets/img/grocery/slider/slide01.jpg";
import slide02 from "assets/img/grocery/slider/slide02.jpg";
import steps01 from "assets/img/grocery/steps/01.png";
import product01 from "assets/img/grocery/catalog/01.jpg";
import { Row, Col, Form } from "react-bootstrap";
import { BrowserRouter, Router, Routes, Route, Link } from "react-router-dom";
import LoginScreen from "screens/LoginScreen/LoginScreen";
import HomeScreen from "screens/HomeScreen/HomeScreen";
import { Grid, TextField } from "@mui/material";
import axios from "axios";
import { isExpired, decodeToken } from "react-jwt";
export default class FooterLayout extends Component {
  render() {
    return (
      <>
        <div>
          {/* <!-- Footer--> */}
          <footer className="footer bg-dark pt-5">
            <div className="px-lg-3 pt-2 pb-4">
              <div className="mx-auto px-3" style={{ maxWidth: "80rem" }}>
                <div className="row">
                  <div className="col-xl-2 col-lg-3 col-sm-4 pb-2 mb-4">
                    <div className="mt-n1">
                      <a className="d-inline-block align-middle" href="#">
                        <img
                          className="d-block mb-4"
                          src="/img/footer-logo-light.png"
                          width="117"
                          alt="Cartzilla"
                        />
                      </a>
                    </div>

                  </div>
                  <div className="col-xl-3 col-lg-4 col-sm-4">
                    <div className="widget widget-links widget-light pb-2 mb-4">
                      <h3 className="widget-title text-light">
                        Product catalog
                      </h3>
                      <ul className="widget-list">
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Special offers
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Bakery
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Fruits and Vegetables
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Dairy and Eggs
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Meat and Poultry
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Fish and Seafood
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Sauces and Spices
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Canned Food and Oil
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Alcoholic Beverages
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Soft Drinks and Juice
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Packets, Cereals and Poultry
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Frozen
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Personal hygiene
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Kitchenware
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-4 col-sm-4">
                    <div className="widget widget-links widget-light pb-2 mb-4">
                      <h3 className="widget-title text-light">Company</h3>
                      <ul className="widget-list">
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            About us
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Store locator
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Careers at Cartzilla
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Contacts
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Help center
                          </a>
                        </li>
                        <li className="widget-list-item">
                          <a className="widget-list-link" href="#">
                            Actions and News
                          </a>
                        </li>
                      </ul>
                    </div>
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
                  <div className="col-xl-4 col-sm-8">
                    <div className="widget pb-2 mb-4">
                      <h3 className="widget-title text-light pb-1">
                        Download our app
                      </h3>
                      <div className="d-flex flex-wrap">
                        <div className="me-2 mb-2">
                          <a
                            className="btn-market btn-apple"
                            href="#"
                            role="button"
                          >
                            <span className="btn-market-subtitle">
                              Download on the
                            </span>
                            <span className="btn-market-title">App Store</span>
                          </a>
                        </div>
                        <div className="mb-2">
                          <a
                            className="btn-market btn-google"
                            href="#"
                            role="button"
                          >
                            <span className="btn-market-subtitle">
                              Download on the
                            </span>
                            <span className="btn-market-title">
                              Google Play
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-darker px-lg-3 py-3">
              <div
                className="d-sm-flex justify-content-between align-items-center mx-auto px-3"
                style={{ maxWidth: "80rem" }}
              >
                <div className="fs-xs text-light opacity-50 text-center text-sm-start py-3">
                  © All rights reserved
                </div>
                <div className="py-3">
                  <img
                    className="d-block mx-auto mx-sm-start"
                    src="/img/cards-alt.png"
                    width="187"
                    alt="Payment methods"
                  />
                </div>
              </div>
            </div>
          </footer>
          {/* <!-- Back To Top Button--> */}
          <a className="btn-scroll-top" href="#top" data-scroll><span className="btn-scroll-top-tooltip text-muted fs-sm me-2">Top</span><i className="btn-scroll-top-icon ci-arrow-up">   </i></a>
        </div>
      </>
    );
  }
}
