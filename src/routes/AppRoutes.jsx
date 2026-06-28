import Dashboard from "../pages/Dashboard/Dashboard";
import { Routes, Route } from "react-router-dom";

import { DashboardPage } from "../features/dashboard";

export default function AppRoutes() {

    return (

        <Routes>

            <Route

                path="/"

                element={<DashboardPage />}

            />

        </Routes>

    )

}