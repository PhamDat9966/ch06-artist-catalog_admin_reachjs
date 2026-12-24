import X_title from "../components/templates/X_title"
import Box_filter from "../components/Box_filter"
import ArtistIndex from "../components/artist/ArtistIndex"
import Pagination from "../components/elements/Pagination"
import Zvn_notily from "../components/templates/Zvn_notily"

import Store from "../store/Store"
import { useState,useEffect } from 'react'

function ArtistPage(){

    const strSearchStore        =  Store((state) => state.strSearch); 
    const page                  =  Store((state) => state.page);

    useEffect(() => {
        Store.getState().AxiosStore();
        /* Khi gọi fetchTask() tại đây nó sẽ lấy data-error-loading từ Laravel backend và gán vào task-error-loading trong useTaskStore*/
    }, [strSearchStore,page]); 

    return (
        <>
            <div className="right_col" role="main">

                <X_title />
                <div className="row">
                    <div className="col-md-12 col-sm-12 col-xs-12">
                        <Zvn_notily />
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12 col-sm-12 col-xs-12">
                        <Box_filter />
                    </div>
                </div>
                {/*box-lists*/}
                <div className="row">
                    <div className="col-md-12 col-sm-12 col-xs-12"> 
                        <ArtistIndex />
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

export default ArtistPage