import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useDynamicRouteTitle from '../components/useDynamicRouteTitle';
import ScrollToTop from '../components/ScrollToTop';


const MainLayout = () => {

    useDynamicRouteTitle()



    return (
        <div>
          
            <Navbar></Navbar>

        <ScrollToTop></ScrollToTop>

            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;