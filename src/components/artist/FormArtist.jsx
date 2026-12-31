import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams,useNavigate } from 'react-router-dom';

import Store from "../../store/Store";
import Page_header from "../templates/Page_header";

// Dữ liệu của form (sau này lấy từ API)
const GENRES = [
    { id: 1, name: "Nhạc vàng" },
    { id: 2, name: "Nhạc trữ tình" },
    { id: 3, name: "Pop" },
    { id: 4, name: "Rap/Hip-hop" },
    { id: 5, name: "Nhạc lính" },
    { id: 6, name: "Nhạc cổ điển" },
    { id: 7, name: "Cải Lương - Vọng Cổ" },
];

const STATUSES = [
    { value: "default", label: "Tất cả" },
    { value: "active", label: "Kích hoạt" },
    { value: "inactive", label: "Chưa kích hoạt" },
];

const INPUT_CLASS = "form-control col-md-6 col-xs-12";
const CHECKBOX_STYLE = { marginRight: 20, fontWeight: "normal", cursor: "pointer" };

// Khung chung cho mỗi dòng: nhãn bên trái, ô nhập bên phải
function FormGroup({ label, htmlFor, children }) {
    return (
        <div className="form-group">
            <label className="control-label col-md-3 col-sm-3 col-xs-12" htmlFor={htmlFor}>
                {label}
            </label>
            <div className="col-md-6 col-sm-6 col-xs-12">{children}</div>
        </div>
    );
}

function FormArtist() {

    const artist = Store((state) => state.artist); /* Thông tin ca sĩ trong store */

    const AxiosArtistSave   = Store((state) => state.AxiosArtistSave);
    const AxiosArtist       = Store((state) => state.AxiosArtist);    /* Hàm gọi đến Laravel để lấy thông tin ca sĩ */

    const navigate = useNavigate(); // Di truyển ra ngoài danh sách
    
    const { register, handleSubmit, watch, reset  } = useForm({
        defaultValues: {
            id: "",
            name: "",
            genre_ids: [],
            status: "default",
            thumb_current: "",
        },
    });

    const { id } = useParams();      // "25" (chuỗi), hoặc undefined khi thêm mới
    const isEdit = Boolean(id);

    let Artist = [];

    // Gọi API khi id thay đổi
    useEffect(() => {
        if (id) AxiosArtist(id);
        else reset(defaultValues);
    }, [id, AxiosArtist, reset]);

    // console.log('AxiosArtist:',AxiosArtist);

    // Có dữ liệu thì đổ vào form
    useEffect(() => {
        if (!id || String(artist?.id) !== id) return;

        reset({
            id:            artist.id,
            name:          artist.name,
            genre_ids:     (artist.genres ?? []).map((g) => String(g.id)),
            status:        artist.status ?? "default",
            thumb_current: artist.thumb ?? "",
        });
    }, [artist, id, reset]);

    /* show ảnh ra giao diện */
    const thumbFile = watch("thumb")?.[0];
    const [preview, setPreview] = useState(""); 

    useEffect(() => {
        if (!thumbFile) {
            setPreview("");
            return;
        }

        const url = URL.createObjectURL(thumbFile);
        setPreview(url);

        return () => URL.revokeObjectURL(url); // giải phóng bộ nhớ khi đổi ảnh
    }, [thumbFile]);
    /* END show ảnh ra giao diện */

    const onSubmit = async(data) => {
        console.log("onSubmit:", data);

        const formData = new FormData();

        formData.append("id", data.id);
        formData.append("name", data.name);
        formData.append("status", data.status);
        formData.append("thumb_current", data.thumb_current);
        if (data.id) formData.append("id", data.id);

        data.genre_ids.forEach((id) => formData.append("genre_ids[]", id));

        if (data.thumb?.[0]) formData.append("thumb", data.thumb[0]); //React đóng gói file với tên trường là thumb: toàn bộ nội dung ảnh, không phải đường dẫn

        try {
            const result = await AxiosArtistSave(formData, data.id);
            console.log("Kết quả:", result);
            alert("Lưu thành công!");
            navigate('/artist');   // chuyển về danh sách, không tải lại trang
        } catch (err) {
            alert(err.response?.data?.message ?? err.message);
        }
    };

    return (
        <>
        <div className="row">
            <div className="col-md-12 col-sm-12 col-xs-12">
                <Page_header pageIndex={false} />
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

                    <div className="x_content">
                        <form
                            id="main-form"
                            className="form-horizontal form-label-left"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <FormGroup label="Name" htmlFor="name">
                                <input id="name" type="text" className={INPUT_CLASS} {...register("name")} />
                            </FormGroup>

                            <FormGroup label="Thể loại">
                                <div style={{ padding: 20 }}>
                                    {GENRES.map((genre) => (
                                        <label key={genre.id} style={CHECKBOX_STYLE}>
                                            <input type="checkbox" value={genre.id} {...register("genre_ids")} />{" "}
                                            {genre.name}
                                        </label>
                                    ))}
                                </div>
                            </FormGroup>

                            <FormGroup label="Status" htmlFor="status">
                                <select id="status" className={INPUT_CLASS} {...register("status")}>
                                    {STATUSES.map((status) => (
                                        <option key={status.value} value={status.value}>
                                            {status.label}
                                        </option>
                                    ))}
                                </select>
                            </FormGroup>

                            {/* <FormGroup label="Hình ảnh" htmlFor="thumb">
                                <input id="thumb" type="file" accept="image/*" className={INPUT_CLASS} {...register("thumb")} />
                            </FormGroup> */}

                            <FormGroup label="Hình ảnh" htmlFor="thumb">
                                <input id="thumb" type="file" accept="image/*" className={INPUT_CLASS} {...register("thumb")} />

                                {(preview || (isEdit && String(artist?.id) === id && artist.thumb)) && (
                                    <img
                                        src={preview || artist.thumb}
                                        alt="Ảnh ca sĩ"
                                        className="zvn-thumb"
                                        style={{ display: "block", marginTop: 50, maxWidth: 200 }}
                                    />
                                )}
                            </FormGroup>

                            <div className="ln_solid" />

                            <div className="form-group">
                                <div className="col-md-6 col-sm-6 col-xs-12 col-md-offset-3">
                                    <button type="submit" className="btn btn-success">
                                        Save
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </>
    );
}

export default FormArtist;