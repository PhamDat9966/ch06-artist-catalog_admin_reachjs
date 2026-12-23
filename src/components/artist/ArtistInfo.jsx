import { useState } from 'react';
import { BASE_BACKEND_ARTIST_THUMB_URL } from '../../constands/Config';
import zvn from '../../config/zvn';
import {BASE_URL} from '../../constands/Config';

import Store from '../../store/Store';

function ArtistInfo(props){

    const [button, setButton] = useState({
        status:    props.artist.status,
        textName:  zvn.template.status[props.artist.status].name,
        className: `btn btn-round status-ajax ${zvn.template.status[props.artist.status].class}`,
    });

    // console.log("button:",button);

    const artistID         = Store((state) => state.artistID);
    const artistStatus     = Store((state) => state.artistStatus);
    const artistStatusLink = Store((state) => state.artistStatusLink);

    // console.log("artistID,artistStatus:",artistID,'-',artistStatus);
    // console.log("artistStatusLink:",artistStatusLink);

    const setArtistID           = Store((state) => state.setArtistID);
    const setArtistStatus       = Store((state) => state.setArtistStatus);
    const setArtistStatusLink   = Store((state) => state.setArtistStatusLink);
    
    const AxiosStore        = Store((state) => state.AxiosStore);        //Gọi lại danh sách
    const AxiosArtistStatus = Store((state) => state.AxiosArtistStatus);
    const AxiosArtistDelete = Store((state) => state.AxiosArtistDelete);

    // console.log("props:",props)
    let order       = props.order;   
    let id          = props.artist.id;
    let name        = props.artist.name;
    let genres      = '';
    let status      = props.artist.status;    
    let GenresArray = props.artist.genres;

    let controllerName = 'artist'; 

    genres = GenresArray.map((genre, index) => (
        <span className="label label-warning" style={{ marginRight: 5 }} key={genre.id}>
            {genre.name}
        </span>
    ));

    let thumbArtist = BASE_BACKEND_ARTIST_THUMB_URL + props.artist.thumb;
    let thumbAlt    = props.artist.name;    

    const showItemStatus = (controllerName,id,status) => {

        let currentStatus   = button.status;
        let className       = button.className;   // 'btn-success'
        let textName        = button.textName;    // 'Kích hoạt'


        return (
            <>
                <button
                    id={`status-${id}`}
                    // data-url={link}
                    // data-class={`${className}`}
                    className={`${className}`}
                    onClick={handleChangeStatus}
                >
                    {textName}
                </button>
            </>
        );
    };

    const handleChangeStatus = async () => {

        setArtistID(props.artist.id);
        setArtistStatus(button.status);

        const ok = await AxiosArtistStatus();
        if (ok) {
            console.log("OK:",ok)
            let statusOk      = ok.status;
            let textNameOK    = ok.statusInfo.name;
            let classNameOK   = ok.statusInfo.class;

            setButton({
                status:    statusOk,
                textName:  textNameOK ,
                className: classNameOK,
            });
            
        }
    };

    const showItemDelete = (id) => {

        return (
            <>
                <a
                    type="button"
                    className="btn btn-icon btn-danger btn-delete"
                    data-toggle="tooltip"
                    data-placement="top"
                    data-original-title="Delete"
                    onClick={() => handleDelete(id)}
                >
                    <i className="fa fa-trash" />
                </a>
            </>
        );
    };

    const handleDelete = async (id) => {
        const auth = window.confirm(`Bạn có chắc muốn xóa ca sĩ "${name}" không?`);
        if (!auth) return;   // bấm Cancel thì dừng
        const ok = await AxiosArtistDelete(id);
        if(ok){
            console.log(ok);
            await AxiosStore();   // tải lại danh sách, view tự cập nhật
        }
    };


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
                    {showItemStatus(controllerName,id,status)}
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
                    {showItemDelete(id)}          
                    </div>
                </td>
            </tr>
        </>
    )
}

export default ArtistInfo