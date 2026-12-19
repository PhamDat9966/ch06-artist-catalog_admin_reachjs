import Dashboard from "../pages/Dashboard";

import Allpage from "../pages/Allpage";

import NotfoundPage from "../pages/NotfoundPage";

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
        path:       '*',
        element:    <NotfoundPage />
    },
];

export default routes;