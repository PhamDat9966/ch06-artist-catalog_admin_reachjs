import { create } from 'zustand';
import * as configs from './../constands/Config';
import axios from 'axios';
import { BASE_URL_API } from './../constands/Config';
import { Controller } from 'react-hook-form';

const defaultState = {
    controllerName : null,

    /* Các trạng thái kết nối - lấy csdl từ backend */
    dataStore:          null,
    loading:            false,
    error:              null,
    loadingComplete:    false,
    artistsTotal:   0,
    artistsPage:    1,
    artistsLimit:   10,

    /* Chi tiết một ca sĩ */

    artist:         null,
    artistLoading:  false,
    artistError:    null,
    genresArtist:   [],
    /* artist Status */
    artistID:           null,
    artistStatus:       null,
    artistStatusLink:   null,

    /* End Chi tiết một ca sĩ */

    /* Danh sách album của 1 nghệ sĩ */
    albumsArtist:  [],
    albumsLoading: false,
    albumsError:   null,
    albumsTotal:   0,
    albumsPage:    1,
    albumsLimit:   4,

    /* Chi tiết một album */
    album:              null,
    tracks:             null,
    albumLoading:       false,
    albumError:         null,
    
    /* Các state phục vụ tìm kiếm - sắp xếp */
    strSearch: "",
    searchField: "name",   // thêm mới: để store tự chủ, không cần truyền qua tham số hàm

    /* Phân trang tại trang Home */
    page: 1,
    limit: 8,

    /* Breadcrumb */
    breadcrumb: [{ label: 'Home', to: '/' }],

    /* zvn_notily*/
    zvn_notily: null,
};

const Store = create((set, get) => ({
    ...defaultState,

    // Action giao tiếp với fetch để lấy data
    setDataStore: (data) => set({ dataStore: data }), 
    setLoading: (value) => set({ loading: value }),
    setError: (value) => set({ error: value }),

    // Actions cho search / sort / form
    //Thêm action, đồng thời đưa page về 1 khi tìm kiếm mới:
    setStrSearch: (value) => set({ strSearch: value, page: 1 }),
    setSearchField: (value) => set({ searchField: value, page: 1 }),
    setPage: (value) => set({ page: value }),

    setAlbumsPage: (value) => set({ albumsPage: value }),
    
    setBreadcrumb: (items) => set({ breadcrumb: items }),

    // Artist status:
    setArtistID: (id) => set({ artistID: id }),
    setArtistStatus: (status) => set({ artistStatus: status }),
    setArtistStatusLink: (link) => set({ artistStatusLink: link }),

    /*zvn_notily*/
    setZvn_notily: (value) => set({ zvn_notily: value }),

    // Action AxiosStore: chuyển toàn bộ logic gọi API từ useTasks.jsx vào đây
    AxiosStore: async () => {
        set({ controllerName: null , loading: true, error: null });

        // loading:            false,
        // error:              null,
        // loadingComplete:    false,

        // get() luôn trả về state MỚI NHẤT tại thời điểm gọi, kể cả sau await
        const {error, loadingComplete, strSearch, searchField, page, limit, artistsPage, artistsLimit } = get();

        /* chuyển artistsLimit,artistsPage cho giá trị mặc định của pagination là limit và page  */
        // set({limit:artistsLimit});
        // set({page:artistsPage})

        let params = {
            limit:        artistsLimit,
            offset:       (page - 1) * limit
        }

        // console.log("params:",params,"page:",page);

        // chỉ thêm tham số tìm kiếm khi có từ khóa
        if (strSearch !== "" && strSearch !== null) {
            params.search_value = strSearch;
            params.search_field = searchField;
        }

        //Chuyển params thành chuỗi yêu cầu queryString để đặt phía sau url:
        const queryString = new URLSearchParams(params).toString();

        const url = configs.BASE_URL_API + `artists` + `?`+ `${queryString}`;

        try {
            const res = await axios.get(url);
            const data = await res.data;
            // console.log("axiosStore:",data);
            set({controllerName: data.controllerName});
            set({ dataStore: data });
            set({ loadingComplete:true});
        } catch (err) {
            set({ error: err.message });
        } finally {
            set({ loading: false });
        }
    },

    /* Lấy MỘT ca sĩ theo id (id truyền từ component) */
    fetchArtist: async (id) => {

        set({ artist: null, artistLoading: true, artistError: null, loadingComplete: false });
        const url = configs.BASE_URL_API + `artists/${id}`;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`Lỗi ${res.status}`);
            const json = await res.json();
            // console.log(json);
            set({ artist: json.data ?? json });
            set({ albumsArtis: json.data.albums ?? json });
            set({ loadingComplete:true});
            set({ genresArtist:json.data.genres});
        } catch (err) {
            set({ artistError: err.message });
        } finally {
            set({ artistLoading: false });
        }
    },

    /* Lấy MỘT ca sĩ theo id với Axios (id truyền từ component) */
    AxiosArtist: async (id) => {
        set({ artist: null, artistLoading: true, artistError: null, loadingComplete: false });
        const url = configs.BASE_URL_API + `artists/${id}`;

        try {
            const res = await axios.get(url);
            const json = res.data; // tương đương json trong bản fetch

            set({ artist: json.data ?? json });
            // set({ albumsArtis: json.data.albums ?? json });
            set({ loadingComplete: true });
            set({ genresArtist: json.data.genres });

        } catch (err) {
            const message = err.response
                ? `${err.response.status}`   // server trả 4xx/5xx
                : err.message;     
                set({artistError: message});              // lỗi mạng, timeout...
                console.log("err Massage:",message);
            set({ artistError: message });
        } finally {
            set({ artistLoading: false });
        }
    },

    
    /* Lấy status cho artist */
    AxiosArtistStatus: async () => {

        const {artistID,artistStatus} = get();

        const url = BASE_URL_API + 'artists/change-status-' + artistStatus + '/' + artistID;

        try {
            const res = await axios.get(url);
            const json = res.data; // tương đương json trong bản fetch

            console.log("artistStatusJson:",json);
            return json;

        } catch (err) {
            const message = err.response
                ? `${err.response.status}`   // server trả 4xx/5xx
                : err.message;     
                set({artistError: message});              // lỗi mạng, timeout...
                console.log("err Massage:",message);
            set({ artistError: message });
        } finally {
            set({ artistLoading: false });
        }
    },

    AxiosArtistDelete: async (id) => {

        console.log("AxiosArtistDelete:",id);

        const url = BASE_URL_API + 'artists/delete' + '/' + id;

        try {
            const res = await axios.get(url);
            const json = res.data; // tương đương json trong bản fetch

            // console.log("artistDeleteJson:",json);
            set({ zvn_notily: json.zvn_notily }); 
            return json;

        } catch (err) {
            const message = err.response
                ? `${err.response.status}`   // server trả 4xx/5xx
                : err.message;     
                set({artistError: message});              // lỗi mạng, timeout...
                console.log("err Massage:",message);
            set({ artistError: message });
        } finally {
            set({ artistLoading: false });
        }
    },


    AxiosArtistSave: async (formData, id) => {
        const url = BASE_URL_API + (id ? `save/${id}` : 'save');

        try {
            const res = await axios.post(url, formData); // axios tự đặt Content-Type
            set({ zvn_notily: res.data.zvn_notily });
            return res.data;
        } catch (err) {
            // 422: lỗi validate, Laravel trả về { message, errors }
            console.log("Save lỗi:", err.response?.status, err.response?.data ?? err.message);
            throw err;
        }
    },

    AxiosArtistAlbums: async (id) => {
        const { albumsPage, albumsLimit, limit, page } = get();
        set({ albumsLoading: true, albumsError: null });

        // set({limit:albumsLimit});
        // set({page:albumsPage})

        try {
            const res = await axios.get(configs.BASE_URL_API + `artists/${id}/albums`, {
                params: {
                    limit:  albumsLimit,
                    offset: (albumsPage - 1) * albumsLimit,
                },
            });
            const json = res.data;
            // console.log("albums data abc:",json);
            // console.log("status_count abc:",json.status_count[0]['count']);
            set({
                albumsArtist: json.albums ?? [],
                albumsTotal:  json.status_count[0]['count'] ?? 0,
                // albumsTotal:  json.status_count[0]['count'] ?? 0,
            });
        } catch (err) {
            set({ albumsError: err.response ? `${err.response.status}` : err.message });
        } finally {
            set({ albumsLoading: false });
        }
    },

    // Lấy MỘT album theo id (id truyền từ component)
    fetchAlbum: async (id) => {
        set({ artist: null, artistLoading: true, artistError: null, loadingComplete: false});

        const url = configs.BASE_URL_API + `album/${id}`;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(`Lỗi ${res.status}`);

            const json = await res.json();
            set({ album: json.data ?? json });
            set({ tracks: json.data.tracks ?? json });
            set({ loadingComplete:true});

        } catch (err) {
            set({ albumError: err.message });
            
        } finally {
            set({ albumLoading: false });
        }
    },



    reset: () => set(defaultState),     // Reset về trạng thái mặc định
}));

export default Store;