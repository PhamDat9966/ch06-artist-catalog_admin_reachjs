import Store from "../../store/Store";
import ArtistInfo from "./ArtistInfo";
import Page_header from "../templates/Page_header";
import Box_filter from "../Box_filter";

function ArtistIndex(){

    const dataStore         = Store((state) => state.dataStore);
    const loading           = Store((state) => state.loading);
    const loadingComplete   = Store((state) => state.loadingComplete);
    const error             = Store((state) => state.error);

    // console.log('dataStore',dataStore);

    let xhtml = null

    let artistList = [];
    if (dataStore === null || dataStore === undefined) {
        artistList = [];
    } else {
        artistList = dataStore.artists;
    }

    if (artistList.length > 0) {
        xhtml = artistList.map((artist, index) => (
            <ArtistInfo key={artist.id} artist={artist} order={index + 1} />
        ));
    } else {
        if(loadingComplete == false){
            xhtml = ( 
                <tr>
                    <td colSpan={5} className="text-center">
                        <img
                            src="/images/loading.gif"
                            alt="Loading..."
                        />
                    </td>
                </tr>
            );
        }else{
            xhtml = (
                <tr>
                    <td colSpan={5} className="text-center">
                        Không có Nghệ sĩ nào.
                    </td>
                </tr>
            );
        }
    }

    return (
        <>
            <Page_header pageIndex={true} />
            <Box_filter />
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
                            <th className="column-title">Article Info</th>
                            <th className="column-title">Thumb</th>
                            <th className="column-title">Trạng thái</th>
                            <th className="column-title">Hành động</th>    
                        </tr>
                    </thead>
                    <tbody>
                        {/* <ArtistInfo /> */}
                        {xhtml}
                    </tbody>
                    </table>
                </div>
                </div>
            </div>
        </>
    )
}

export default ArtistIndex