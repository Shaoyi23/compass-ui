import ReactDOM from "react-dom/client";
import CssBaseline from "@mui/material/CssBaseline";
import { CompassUIProvider } from "../theme";
import { SiteApp } from "./SiteApp";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <CompassUIProvider>
    <CssBaseline />
    <SiteApp />
  </CompassUIProvider>
);

