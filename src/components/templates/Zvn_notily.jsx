import Store from "../../store/Store"

function Zvn_notily(){
    const message    = Store((state) => state.zvn_notily);
    const setMessage = Store((state) => state.setZvn_notily);

    if (!message) return null;   // chưa có thông báo thì không hiện khung

    return (
        <div className="alert alert-info alert-dismissible" role="alert">
            <button type="button" className="close" aria-label="Close" onClick={() => setMessage(null)}>
                <span aria-hidden="true">×</span>
            </button>
            <strong>{message}</strong>
        </div>
    )
}

export default Zvn_notily