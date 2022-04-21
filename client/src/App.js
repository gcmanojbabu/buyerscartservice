import React from 'react';
import ReactDOM from 'react-dom';
import Test from 'Test';
import BannerComponent from './components/BannerComponent/BannerComponent';
import FooterLayout from './layouts/FooterLayout/FooterLayout';
import HeaderLayout from './layouts/HeaderLayout/HeaderLayout';
import HomeScreen from './screens/HomeScreen/HomeScreen';
// import LoginScreen from './screens/LoginScreen/LoginScreen';
import ProductsListScreen from './screens/ProductsListScreen/ProductsListScreen';
import { BrowserRouter, Router, Switch, Route, Link, HashRouter } from 'react-router-dom';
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
      <HashRouter>
        <Switch>
          <Route path='/' component={GlobalLayout}></Route>
        </Switch>
      </HashRouter>
    </>
  );
}

const GlobalLayout = (props) => {
  return <>
    <HeaderLayout history={props.history} />
    <Switch>
      {/* <Route path='/login' exact component={LoginScreen}></Route> */}
      <Route path='/productlist' exact component={ProductsListScreen}></Route>
      <Route path='/product/:productId' exact component={ProductScreen}></Route>
      <Route path='/cart' exact component={withAuthHoc(CartScreen)}></Route>
      <Route path='/checkout' exact component={withAuthHoc(CheckoutScreen)}></Route>
      <Route path="/orders" exact component={withAuthHoc(OrdersScreen)}></Route>
      <Route path="/auth" exact component={AuthScreen}></Route>
      {/* <Route path="/admin" component={withAuthHoc(ProductScreenAdmin)}></Route> */}
      <Route path="/admin" component={(ProductScreenAdmin)}></Route>
      {/* <Route path="/test" component={Test}></Route> */}
      <Route path='*' component={HomeScreen}></Route>
    </Switch>
    <FooterLayout />
  </>
}
