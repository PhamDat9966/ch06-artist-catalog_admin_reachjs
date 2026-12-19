import { useState } from 'react'
import { Link,NavLink,useLocation } from "react-router-dom";
import Menu_footer_buttons from './Menu_footer_buttons';

import Sidebar_title from "./Sidebar_title";

const navbars = [
    {   to: '/',          end: true ,   name: 'Dashboard' , icon:   "fa fa-home"            },
    {   to: '/allpage',   end: true ,   name: 'Allpage'   , icon:   "fa fa fa-building-o"   },
    {   to: '/artist',    end: true ,   name: 'Artist'   , icon:    "fa fa-music"           },
];

function Sidebar_menu(){

    const { pathname }  = useLocation();

    return  (
        <>
            <div className="left_col scroll-view">
                <Sidebar_title />
                <div className="clearfix" />
                {/* menu profile quick info */}
                <div className="profile clearfix">
                    <div className="profile_pic">
                    <img
                        src="img/img.jpg"
                        alt="..."
                        className="img-circle profile_img"
                    />
                    </div>
                    <div className="profile_info">
                    <span>Welcome,</span>
                    <h2>John Doe</h2>
                    </div>
                </div>
                {/* /menu profile quick info */}
                <br />
                {/* sidebar menu */}
                <div
                    id="sidebar-menu"
                    className="main_menu_side hidden-print main_menu"
                >
                    <div className="menu_section">
                    <h3>General</h3>
                    <ul className="nav side-menu">
                        {showMenus(navbars,pathname)}
                    </ul>
                    </div>
                </div>
                {/* /sidebar menu */}
                {/* /menu footer buttons */}
                <Menu_footer_buttons />
                {/* /menu footer buttons */}
            </div>
        </>
    )
}

function showMenus(navbars,pathname){

    let xhtml = null;

    if(navbars.length > 0){
        xhtml = navbars.map((navbar, index)=>{
            /*Đây là phép tính lấy đầu pathname(url) hiện tại ra so sánh với navbar con bên trong, nếu bằng nhau thì active*/
            let isActive = (pathname === navbar.to); // true hoặc false
            if (!navbar.end) {
                isActive = pathname.startsWith(navbar.to);
            }
            // console.log("navbar.to:",navbar.to);
            // console.log("pathname:",pathname);
            // console.log("isActive:",isActive)

            return (
                <li key={index}>
                    <NavLink to={navbar.to} end={navbar.end} key={index}
                        className={""}
                    >
                        <i className={navbar.icon}></i>{navbar.name}
                    </NavLink>
                </li>
            );
        });
    }      

    return xhtml;
}


export  default  Sidebar_menu;