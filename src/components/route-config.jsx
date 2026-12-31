import Dashboard from "../pages/Dashboard";

import Allpage from "../pages/Allpage";
import NotfoundPage from "../pages/NotfoundPage";

import ArtistPage from "../pages/ArtistPage";
import FormArtist from "./artist/FormArtist";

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
        path:       '/artist/form',
        element:    <FormArtist />
    },
    {
        path:       '/artist/form/:id',
        element:    <FormArtist />
    },
    {
        path:       '*',
        element:    <NotfoundPage />
    },
];

export default routes;