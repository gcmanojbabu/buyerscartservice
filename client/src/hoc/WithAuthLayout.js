import { getUserType, isTokenExpired, isValidToken, logout } from '../helpers/handleAuthToken';
import React, { Component } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';

function withAuthHoc(ComponentToProtect) {
    return class extends Component {
        constructor() {
            super();
            this.state = {
                loading: true,
                redirect: false,
                redirectToHome: false,
                isTimeOut: false
            };
        }

        async componentDidMount() {
            if (isValidToken()) {
                this.setState({
                    loading: false,
                    redirect: false
                });
            } else if (!isTokenExpired()) {
                logout();
                this.setState({
                    loading: false,
                    redirect: true,
                    isTimeOut: false
                });
            }
            else if ((window.location.pathname === '/admin' && isTokenExpired() && getUserType() !== 'admin')) {
                // logout();
                this.setState({
                    redirectToHome: true,
                    loading: false,
                    redirect: false,
                    isTimeOut: false
                });
                // console.log("first", getUserType(), window.location.pathname, isTokenExpired())
            }
            else {
                // logout();
                this.setState({
                    loading: false,
                    redirect: false,
                    isTimeOut: false
                });
            }
        }

        render() {
            const { loading, redirect, redirectToHome } = this.state;
            if (loading) {
                return null;
            }
            if (redirect) {
                return (<><Redirect
                    to={`/auth`}
                />
                </>)
            }
            if (redirectToHome) {
                return (<><Redirect
                    to={`/`}
                />
                </>)
            }
            // if (redirect) {
            //     return (<><Redirect
            //         to={`/`}
            //     />
            //         {document.getElementById('loginModal').click()}
            //     </>)
            // }
            return (
                <React.Fragment>
                    <ComponentToProtect {...this.props} />
                </React.Fragment>
            );
        }
    };
}

export default withAuthHoc;
