import { BASE_BACKEND_ARTIST_THUMB_URL } from '../../constands/Config';

function ArtistInfo(props){
    // console.log("props:",props)

    let order       = props.order;   
    let name        = props.artist.name;
    let genres      = '';
    let GenresArray = props.artist.genres;

    genres = GenresArray.map((genre, index) => (
        <span className="label label-warning" style={{ marginRight: 5 }} key={genre.id}>
            {genre.name}
        </span>
    ));

    let thumbArtist = BASE_BACKEND_ARTIST_THUMB_URL + props.artist.thumb;
    let thumbAlt    = props.artist.name;    

    return (
        <>
            <tr className="even pointer">
                <td className="">{order}</td>
                <td width="30%">
                    <p><strong>Name:</strong> {name}</p>
                    <p><strong>Thể loại âm nhạc - Genres:</strong></p>
                    <p>{genres}</p>
                </td>
                <td width="20%">
                    <p>
                        {/* <img
                            id="thumb-preview"
                            src="http://artist-catalog.test/images/artist/gSvgvh5Az9.jpg"
                            alt="Minh Vương"
                            className="zvn-thumb"
                        /> */}
                        <img
                            src={thumbArtist}
                            alt={thumbAlt}
                            className="zvn-thumb"
                        />
                    </p>
                </td>
                <td>
                    <button
                        id="status-15"
                        data-url="http://artist-catalog.test/admin96/artist/change-status-active/15"
                        data-class="btn-success"
                        className="btn btn-round btn-success status-ajax"
                    >
                        Kích hoạt
                    </button>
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
        </>
    )
}

export default ArtistInfo