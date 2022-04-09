import React from 'react';
import ReactDOM from 'react-dom';
import Test from 'Test';
import BannerComponent from './components/BannerComponent/BannerComponent';
import FooterLayout from './layouts/FooterLayout/FooterLayout';
import HeaderLayout from './layouts/HeaderLayout/HeaderLayout';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import LoginScreen from './screens/LoginScreen/LoginScreen';
import ProductsListScreen from './screens/ProductsListScreen/ProductsListScreen';
import { BrowserRouter, Router, Switch, Route, Link } from 'react-router-dom';
import ProductScreen from 'screens/ProductScreen/ProductScreen';
import CartScreen from 'screens/CartScreen/CartScreen';
import CheckoutScreen from 'screens/CheckoutScreen/CheckoutScreen';
import OrdersScreen from 'screens/OrdersScreen/OrdersScreen';
import ProductScreenAdmin from 'screens/Admin/ProductScreenAdmin';
import withAuthHoc from 'hoc/WithAuthLayout';
import AuthScreen from 'screens/AuthScreen/AuthScreen';

export default function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderLayout />
        <Switch>
          {/* <Route path='/login' exact component={LoginScreen}></Route> */}
          <Route path='/productlist' exact component={ProductsListScreen}></Route>
          <Route
            exact
            path='/product/:productId'
            component={ProductScreen}
          ></Route>

          <Route path='/cart' component={withAuthHoc(CartScreen)}></Route>
          <Route path='/checkout' component={withAuthHoc(CheckoutScreen)}></Route>
          <Route path="/orders" component={withAuthHoc(OrdersScreen)}></Route>
          <Route path="/auth" component={AuthScreen}></Route>
          {/* <Route path="/admin" component={ProductScreenAdmin}></Route> */}
          <Route path='*' component={HomeScreen}></Route>
        </Switch>
        <FooterLayout />

      </BrowserRouter>
    </>
  );
}
