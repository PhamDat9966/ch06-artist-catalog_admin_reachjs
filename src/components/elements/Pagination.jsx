
function Pagination(){
    return (
            <>
                <div className="x_panel">
                    <div className="x_title">
                    <h2>Phân trang</h2>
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
                        <p className="m-b-0">
                            Số phần tử trên trang: <b>2</b> trên{" "}
                            <span className="label label-success label-pagination">
                            3 trang
                            </span>
                        </p>
                        <p className="m-b-0">
                            Hiển thị<b> 1 </b> đến<b> 2</b> trên<b> 6</b> Phần tử
                        </p>
                        </div>
                        <div className="col-md-6">
                        <nav aria-label="Page navigation example">
                            <ul className="pagination zvn-pagination">
                            <li className="page-item disabled">
                                <a className="page-link" href="#" tabIndex={-1}>
                                «
                                </a>
                            </li>
                            <li className="page-item">
                                <a className="page-link" href="#">
                                1
                                </a>
                            </li>
                            <li className="page-item active">
                                <a className="page-link" href="#">
                                2
                                </a>
                            </li>
                            <li className="page-item">
                                <a className="page-link" href="#">
                                3
                                </a>
                            </li>
                            <li className="page-item">
                                <a className="page-link" href="#">
                                »
                                </a>
                            </li>
                            </ul>
                        </nav>
                        </div>
                    </div>
                    </div>
                </div>
            </>
    )
}

export default Pagination