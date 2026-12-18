import { useState } from 'react'
import Sidebar_menu from './components/elements/sidebar_menu'
import Top_nav from './components/elements/top_nav'
import Footer from './components/elements/Footer'
import Pagination from './components/elements/Pagination'

import X_title from './components/templates/X_title'

// import Box_filter from './components/Box_filter'
import Box_filter from './components/Box_filter'
import Page from './components/Page'

function App() {

  return (
    <>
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

                        <X_title />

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
                    {/* /page content */}
                    {/* footer */}
                        <Footer />
                    {/* /footer */}
            </div>
        </div>

    </>
  )
}

export default App
