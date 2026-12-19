import Dashboard from "../pages/Dashboard";

import Allpage from "../pages/Allpage";

import NotfoundPage from "../pages/NotfoundPage";
import ArtistPage from "../pages/ArtistPage";

const routes = [
    {
        path:       '/',
        element:    <Dashboard />
    },
    {
        path:       '/allpage',
        element:    <Allpage />
    },
    {
        path:       '/artist',
        element:    <ArtistPage />
    },
    {
        path:       '*',
        element:    <NotfoundPage />
    },
];

export default routes;