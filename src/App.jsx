import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link ,useRoutes } from "react-router-dom";

import Sidebar_menu from './components/elements/sidebar_menu'
import Top_nav from './components/elements/top_nav'
import Footer from './components/elements/Footer'
import Pagination from './components/elements/Pagination'

import Page_header from './components/templates/Page_header'

// import Box_filter from './components/Box_filter'
import Box_filter from './components/Box_filter'
import Page from './components/Page'

import routes from './components/route-config';

function App() {

  return (
    <>
    <BrowserRouter>
        <div className="container body">
            <div className="main_container">
                <div className="col-md-3 left_col">
                    <Sidebar_menu />
                </div>
                {/* top navigation */}
                <Top_nav />
                {/* /top navigation */}
                {/* page content */}
                <div className="right_col" role="main">
                    {/* <Page_header /> */}
                    <AppRoutes />
                </div>    
                {/* /page content */}
                {/* footer */}
                    <Footer />
                {/* /footer */}
            </div>
        </div>
    </BrowserRouter>
    </>
  )
}

/* Hàm nhận diện route dựng sẵn của ReachJS mà không cần đệ quy */
function AppRoutes() {
    return useRoutes(routes);
}   

export default App
