import { getUserType, isTokenExpired, isValidToken, logout } from 'helpers/handleAuthToken';
import React, { Component } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';

function withAuthHoc(ComponentToProtect) {
    return class extends Component {
        constructor() {
            super();
            this.state = {
                loading: true,
                redirect: false,
                isTimeOut: false
            };
        }

        async componentDidMount() {
            if (isValidToken()) {
                this.setState({
                    loading: false,
                    redirect: false
                });
            } else if (isTokenExpired()) {
                logout();
                this.setState({
                    loading: false,
                    redirect: true,
                    isTimeOut: false
                });
            } else {
                logout();
                this.setState({
                    loading: false,
                    redirect: true,
                    isTimeOut: false
                });
            }

            if ((window.location.pathname === '/admin' && isTokenExpired() && getUserType() !== 'admin')) {
                logout();
                this.setState({
                    loading: false,
                    redirect: true,
                    isTimeOut: false
                });
                // console.log("first", getUserType(), window.location.pathname, isTokenExpired())
                // alert('Inside')
            }
        }

        render() {
            const { loading, redirect, } = this.state;
            if (loading) {
                return null;
            }
            if (redirect) {
                return (<><Redirect
                    to={`/auth`}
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
