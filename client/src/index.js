import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import FooterLayout from './layouts/FooterLayout/FooterLayout';
import HeaderLayout from './layouts/HeaderLayout/HeaderLayout';
import LoginScreen from './screens/LoginScreen/LoginScreen';

ReactDOM.render(
  <React.StrictMode>
    {/* <HeaderLayout></HeaderLayout> */}
    {/* <HomeScreen></HomeScreen>
    <Footer></Footer>0 */}
    {/* <LoginScreen></LoginScreen> */}
    <FooterLayout></FooterLayout>
  </React.StrictMode>,
  document.getElementById('root')
);