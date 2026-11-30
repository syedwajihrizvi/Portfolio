import { createBrowserRouter } from "react-router-dom";
import Main from "../components/Main";

// The site is a single page. Any path (/, /work, /projects, …) renders it, and Main
// scrolls to the matching section, so old links keep working.
const router = createBrowserRouter([{ path: "*", element: <Main /> }]);

export default router;
