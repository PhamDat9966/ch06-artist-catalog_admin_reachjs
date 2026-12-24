

function FormArtist(){
    return (
        <>
        <div className="row">
            <div className="col-md-12 col-sm-12 col-xs-12">
                <div className="x_panel">
                <div className="x_title">
                    <h2>Form</h2>
                    <ul className="nav navbar-right panel_toolbox">
                    <li className="pull-right">
                        <a className="collapse-link">
                        <i className="fa fa-chevron-up" />
                        </a>
                    </li>
                    </ul>
                    <div className="clearfix" />
                </div>
                {/* x Content */}
                <div className="x_content" style={{ display: "block" }}>
                    <form
                        className="form-horizontal form-label-left"
                        method="POST"
                        action="http://artist-catalog.test/admin96/artist/save"
                        acceptCharset="UTF-8"
                        encType="multipart/form-data"
                        id="main-form"
                    >
                    <input
                        type="hidden"
                        name="_token"
                        defaultValue="3zg8TLyfW8aEetR25Uoe1NKzeAn8MzcauNizrDaX"
                    />
                    <div className="form-group">
                        <label
                        className="control-label col-md-3 col-sm-3 col-xs-12"
                        htmlFor="Name"
                        >
                        name
                        </label>
                        <div className="col-md-6 col-sm-6 col-xs-12">
                        <input
                            className="form-control col-md-6 col-xs-12"
                            type="text"
                            name="name"
                            id="name"
                            defaultValue=""
                        />
                        </div>
                    </div>
                    <div className="form-group">
                        <label
                        className="control-label col-md-3 col-sm-3 col-xs-12"
                        htmlFor="genre_ids"
                        >
                        Thể loại
                        </label>
                        <div className="col-md-6 col-sm-6 col-xs-12">
                        <div style={{ padding: 20 }}>
                            <label
                            style={{
                                marginRight: 20,
                                fontWeight: "normal",
                                cursor: "pointer"
                            }}
                            >
                            <input type="checkbox" name="genre_ids[]" defaultValue={1} />{" "}
                            Nhạc vàng
                            </label>
                            <label
                            style={{
                                marginRight: 20,
                                fontWeight: "normal",
                                cursor: "pointer"
                            }}
                            >
                            <input type="checkbox" name="genre_ids[]" defaultValue={2} />{" "}
                            Nhạc trữ tình
                            </label>
                            <label
                            style={{
                                marginRight: 20,
                                fontWeight: "normal",
                                cursor: "pointer"
                            }}
                            >
                            <input type="checkbox" name="genre_ids[]" defaultValue={3} />{" "}
                            Pop
                            </label>
                            <label
                            style={{
                                marginRight: 20,
                                fontWeight: "normal",
                                cursor: "pointer"
                            }}
                            >
                            <input type="checkbox" name="genre_ids[]" defaultValue={4} />{" "}
                            Rap/Hip-hop
                            </label>
                            <label
                            style={{
                                marginRight: 20,
                                fontWeight: "normal",
                                cursor: "pointer"
                            }}
                            >
                            <input type="checkbox" name="genre_ids[]" defaultValue={5} />{" "}
                            Nhạc lính
                            </label>
                            <label
                            style={{
                                marginRight: 20,
                                fontWeight: "normal",
                                cursor: "pointer"
                            }}
                            >
                            <input type="checkbox" name="genre_ids[]" defaultValue={6} />{" "}
                            Nhạc cổ điển
                            </label>
                            <label
                            style={{
                                marginRight: 20,
                                fontWeight: "normal",
                                cursor: "pointer"
                            }}
                            >
                            <input type="checkbox" name="genre_ids[]" defaultValue={7} />{" "}
                            Cải Lương - Vọng Cổ
                            </label>
                        </div>
                        </div>
                    </div>
                    <div className="form-group">
                        <label
                        className="control-label col-md-3 col-sm-3 col-xs-12"
                        htmlFor="Status"
                        >
                        status
                        </label>
                        <div className="col-md-6 col-sm-6 col-xs-12">
                        <select
                            className="form-control col-md-6 col-xs-12"
                            name="status"
                            id="status"
                        >
                            <option value="default">Tất cả</option>
                            <option value="active">Kích hoạt</option>
                            <option value="inactive">Chưa kích hoạt</option>
                        </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label
                        className="control-label col-md-3 col-sm-3 col-xs-12"
                        htmlFor="Hình ảnh"
                        >
                        thumb
                        </label>
                        <div className="col-md-6 col-sm-6 col-xs-12">
                        <input
                            className="form-control col-md-6 col-xs-12"
                            type="file"
                            name="thumb"
                            id="thumb"
                        />
                        <p style={{ marginTop: 50 }}></p>
                        <p>
                            <img id="thumb-preview" src="" alt="" className="zvn-thumb" />
                        </p>
                        <p />
                        </div>
                    </div>{" "}
                    <div className="ln_solid" />
                    <div className="form-group">
                        <div className="col-md-6 col-sm-6 col-xs-12 col-md-offset-3">
                        <input type="hidden" name="id" id="id" defaultValue="" />
                        <button className="btn btn-success" type="submit">
                            Save
                        </button>
                        <input
                            type="hidden"
                            name="thumb_current"
                            id="thumb_current"
                            defaultValue=""
                        />
                        </div>
                    </div>
                    </form>
                </div>
                {/* end x Content */}
                </div>
            </div>
        </div>

        </>
    )
}

export default FormArtist