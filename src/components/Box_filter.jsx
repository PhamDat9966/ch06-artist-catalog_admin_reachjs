import { useState } from 'react'

function Box_filter(){

    const [level, setLevel] = useState('default')

    return (
        <>
            <div className="x_panel">
                <div className="x_title">
                <h2>Bộ lọc</h2>
                <ul className="nav navbar-right panel_toolbox">
                    <li className="pull-right">
                    <a className="collapse-link">
                        <i className="fa fa-chevron-up" />
                    </a>
                    </li>
                </ul>
                <div className="clearfix" />
                </div>
                <div className="x_content">
                <div className="row">
                    <div className="col-md-6">
                    <a
                        href="?filter_status=all"
                        type="button"
                        className="btn btn-primary"
                    >
                        All <span className="badge bg-white">4</span>
                    </a>
                    <a
                        href="?filter_status=active"
                        type="button"
                        className="btn btn-success"
                    >
                        Active <span className="badge bg-white">2</span>
                    </a>
                    <a
                        href="?filter_status=inactive"
                        type="button"
                        className="btn btn-success"
                    >
                        Inactive <span className="badge bg-white">2</span>
                    </a>
                    </div>
                    <div className="col-md-6">
                    <div className="input-group">
                        <div className="input-group-btn">
                        <button
                            type="button"
                            className="btn btn-default dropdown-toggle btn-active-field"
                            data-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Search by All <span className="caret" />
                        </button>
                        <ul
                            className="dropdown-menu dropdown-menu-right"
                            role="menu"
                        >
                            <li>
                            <a href="#" className="select-field" data-field="all">
                                Search by All
                            </a>
                            </li>
                            <li>
                            <a href="#" className="select-field" data-field="id">
                                Search by ID
                            </a>
                            </li>
                            <li>
                            <a
                                href="#"
                                className="select-field"
                                data-field="username"
                            >
                                Search by Username
                            </a>
                            </li>
                            <li>
                            <a
                                href="#"
                                className="select-field"
                                data-field="fullname"
                            >
                                Search by Fullname
                            </a>
                            </li>
                            <li>
                            <a
                                href="#"
                                className="select-field"
                                data-field="email"
                            >
                                Search by Email
                            </a>
                            </li>
                        </ul>
                        </div>
                        <input
                        type="text"
                        className="form-control"
                        name="search_value"
                        defaultValue=""
                        />
                        <span className="input-group-btn">
                        <button
                            id="btn-clear"
                            type="button"
                            className="btn btn-success"
                            style={{ marginRight: 0 }}
                        >
                            Xóa tìm kiếm
                        </button>
                        <button
                            id="btn-search"
                            type="button"
                            className="btn btn-primary"
                        >
                            Tìm kiếm
                        </button>
                        </span>
                        <input
                        type="hidden"
                        name="search_field"
                        defaultValue="all"
                        />
                    </div>
                    </div>
                    <div className="col-md-2">
                    <select
                        name="select_filter"
                        className="form-control"
                        data-field="level"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                    >
                        <option value="default">Select Level</option>
                        <option value="admin">Admin</option>
                        <option value="member">Member</option>
                    </select>
                    </div>
                </div>
                </div>
            </div>
        </>
    )
}

export default Box_filter