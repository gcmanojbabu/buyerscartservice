import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import axios from 'axios';

// For GET requests
axios.interceptors.request.use(
  (req) => {
    // Add configurations here
    // console.log('GET requests' + req.status);
    return req;
  },
  (err) => {
    return Promise.reject(err);
  }
);

// For POST requests
axios.interceptors.response.use(
  (res) => {
    // Add configurations here
    // if (res.status === 201) {
    //   console.log('Posted Successfully');
    // }
    // console.log('Posted Successfully ' + res.status);
    return res;
  },
  (err) => {
    return Promise.reject(err);
  }
);

ReactDOM.render(
  <App />,
  document.getElementById("root")
);
