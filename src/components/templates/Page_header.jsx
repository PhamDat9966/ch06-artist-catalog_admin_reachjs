import { BASE_URL } from "../../constands/Config";
import Store from "../../store/Store";

function Page_header({ pageIndex }) {

    const controllerName    = Store((state) => state.controllerName);
    const route             = BASE_URL + controllerName;
    const routeForm         = route + '/form';

    const pageTitle         = 'Quản lý ' + ucfirst(controllerName);

    // Mặc định: nút Quay về
    let pageButton = (
        <a href={route} className="btn btn-info">
            <i className="fa fa-arrow-left" /> Quay về
        </a>
    );

    if (pageIndex === true) {
        pageButton = (
            <a href={routeForm} className="btn btn-success">
                <i className="fa fa-plus-circle" /> Thêm mới
            </a>
        );
    } else if (pageIndex === false) {
        pageButton = null;
    } else if (pageIndex === "tags") {
        pageButton = (
            <a href={routeForm} className="btn btn-success">
                <i className="fa fa-tags" /> Tags Action
            </a>
        );
    }

    return (
        <div className="page-header zvn-page-header-no-top clearfix">
            <div className="zvn-page-header-title">
                <h3>{pageTitle}</h3>
            </div>
            <div className="zvn-add-new pull-right">
                {pageButton}
            </div>
        </div>
    );
}

function ucfirst(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export default Page_header;