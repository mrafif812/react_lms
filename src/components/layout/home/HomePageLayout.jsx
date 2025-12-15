import { Outlet } from "react-router";
import Footer from "../Footer";
import { Topbar } from "../Topbar";

export function HomePageLayout() {
    return (
        <div>
            <Topbar />
            <Outlet />
            <Footer />
        </div>
    )
}