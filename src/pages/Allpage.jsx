import Page_header from "../components/templates/Page_header"
import Box_filter from "../components/Box_filter"
import Page from "../components/Page"
import Pagination from "../components/elements/Pagination"

function Allpage(){

    return (
        <>
            <div className="right_col" role="main">

                <Page_header />

                <div className="row">
                    <div className="col-md-12 col-sm-12 col-xs-12">
                        <Box_filter />
                    </div>
                </div>
                {/*box-lists*/}
                <div className="row">
                    <div className="col-md-12 col-sm-12 col-xs-12"> 
                        <Page />
                    </div>
                </div>
                {/*end-box-lists*/}
                {/*box-pagination*/}
                <div className="row">
                    <div className="col-md-12 col-sm-12 col-xs-12">
                        <Pagination />
                    </div>
                </div>
                {/*end-box-pagination*/}
            </div>
        </>
    )

}

export default Allpage