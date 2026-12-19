function Page(){
    return (
        <>
            <div className="x_panel">
                <div className="x_title">
                <h2>Danh sách</h2>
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
                <div className="table-responsive">
                    <table className="table table-striped jambo_table bulk_action">
                    <thead>
                        <tr className="headings">
                        <th className="column-title">#</th>
                        <th className="column-title">Username</th>
                        <th className="column-title">Email</th>
                        <th className="column-title">Fullname</th>
                        <th className="column-title">Avatar</th>
                        <th className="column-title">Trạng thái</th>
                        <th className="column-title">Level</th>
                        <th className="column-title">Tạo mới</th>
                        <th className="column-title">Chỉnh sửa</th>
                        <th className="column-title">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="even pointer">
                        <td className="">1</td>
                        <td width="10%">admin</td>
                        <td>admin@gmail.com</td>
                        <td>admin</td>
                        <td width="5%">
                            <img
                            src="img/img.jpg"
                            alt="admin"
                            className="zvn-thumb"
                            />
                        </td>
                        <td>
                            <a
                            href="/change-status-active/1"
                            type="button"
                            className="btn btn-round btn-success"
                            >
                            Active
                            </a>
                        </td>
                        <td width="10%">
                            <select
                            name="select_change_attr"
                            className="form-control"
                            data-url="/change-level-value_new/1"
                            >
                            <option value="admin" selected="selected">
                                Admin
                            </option>
                            <option value="member">Member</option>
                            </select>
                        </td>
                        <td>
                            <p>
                            <i className="fa fa-user" /> admin
                            </p>
                            <p>
                            <i className="fa fa-clock-o" /> 10/12/2014
                            </p>
                        </td>
                        <td>
                            <p>
                            <i className="fa fa-user" /> hailan
                            </p>
                            <p>
                            <i className="fa fa-clock-o" /> 10/12/2014
                            </p>
                        </td>
                        <td className="last">
                            <div className="zvn-box-btn-filter">
                            <a
                                href="/form/1"
                                type="button"
                                className="btn btn-icon btn-success"
                                data-toggle="tooltip"
                                data-placement="top"
                                data-original-title="Edit"
                            >
                                <i className="fa fa-pencil" />
                            </a>
                            <a
                                href="/delete/1"
                                type="button"
                                className="btn btn-icon btn-danger btn-delete"
                                data-toggle="tooltip"
                                data-placement="top"
                                data-original-title="Delete"
                            >
                                <i className="fa fa-trash" />
                            </a>
                            </div>
                        </td>
                        </tr>
                        <tr className="odd pointer">
                        <td className="">2</td>
                        <td width="10%">member</td>
                        <td>member@gmail.com</td>
                        <td>member</td>
                        <td width="5%">
                            <img
                            src="img/img.jpg"
                            alt="hailan"
                            className="zvn-thumb"
                            />
                        </td>
                        <td>
                            <a
                                href="/change-status-active/2"
                                type="button"
                                className="btn btn-round btn-success"
                            >
                            Active
                            </a>
                        </td>
                        <td width="10%">
                            <select
                                name="select_change_attr"
                                className="form-control"
                                data-url="/change-level-value_new/2"
                            >
                            <option value="admin">Admin</option>
                            <option value="member" selected="selected">
                                Member
                            </option>
                            </select>
                        </td>
                        <td>
                            <p>
                            <i className="fa fa-user" /> admin
                            </p>
                            <p>
                            <i className="fa fa-clock-o" /> 13/12/2014
                            </p>
                        </td>
                        <td>
                            <p>
                            <i className="fa fa-user" /> hailan
                            </p>
                            <p>
                            <i className="fa fa-clock-o" /> 13/12/2014
                            </p>
                        </td>
                        <td className="last">
                            <div className="zvn-box-btn-filter">
                            <a
                                href="/form/2"
                                type="button"
                                className="btn btn-icon btn-success"
                                data-toggle="tooltip"
                                data-placement="top"
                                data-original-title="Edit"
                            >
                                <i className="fa fa-pencil" />
                            </a>
                            <a
                                href="/delete/2"
                                type="button"
                                className="btn btn-icon btn-danger btn-delete"
                                data-toggle="tooltip"
                                data-placement="top"
                                data-original-title="Delete"
                            >
                                <i className="fa fa-trash" />
                            </a>
                            </div>
                        </td>
                        </tr>
                    </tbody>
                    </table>
                </div>
                </div>
            </div>
        </>
    )
}

export default Page