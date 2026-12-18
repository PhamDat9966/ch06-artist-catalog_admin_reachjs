import Sidebar_title from "./Sidebar_title";


function Sidebar_menu(){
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
                        <li>
                        <a>
                            <i className="fa fa-home" /> Home
                        </a>
                        </li>
                        <li>
                        <a>
                            <i className="fa fa-user" /> User
                        </a>
                        </li>
                        <li>
                        <a>
                            <i className="fa fa fa-building-o" /> Category
                        </a>
                        </li>
                        <li>
                        <a>
                            <i className="fa fa-newspaper-o" /> Article
                        </a>
                        </li>
                        <li>
                        <a>
                            <i className="fa fa-sliders" /> Silders
                        </a>
                        </li>
                    </ul>
                    </div>
                </div>
                {/* /sidebar menu */}
                {/* /menu footer buttons */}
                <div className="sidebar-footer hidden-small">
                    <a data-toggle="tooltip" data-placement="top" title="Settings">
                    <span className="glyphicon glyphicon-cog" aria-hidden="true" />
                    </a>
                    <a data-toggle="tooltip" data-placement="top" title="FullScreen">
                    <span
                        className="glyphicon glyphicon-fullscreen"
                        aria-hidden="true"
                    />
                    </a>
                    <a data-toggle="tooltip" data-placement="top" title="Lock">
                    <span
                        className="glyphicon glyphicon-eye-close"
                        aria-hidden="true"
                    />
                    </a>
                    <a
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Logout"
                    href="login.html"
                    >
                    <span className="glyphicon glyphicon-off" aria-hidden="true" />
                    </a>
                </div>
                {/* /menu footer buttons */}
            </div>
        </>
    )
}

export  default  Sidebar_menu;