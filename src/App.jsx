import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ParentRoute from "./routes";
import ErrorBoundary from "./components/errorComponents/ErrorBoundary";
import GlobalLoadingOverlay from "./core/loading/GlobalLoadingOverlay";
import MuiAppThemeProvider from "./app/providers/MuiThemeProvider";
import ReactQueryProvider from "./app/providers/ReactQueryProvider";

function App() {
  return (
    <MuiAppThemeProvider>
      <ReactQueryProvider>
        {/* {Global Toast container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />

        {/* Global loading overlay for API calls */}
        <GlobalLoadingOverlay />

        {/* Main App Router */}
        <ErrorBoundary>
          <ParentRoute />
        </ErrorBoundary>
      </ReactQueryProvider>
    </MuiAppThemeProvider>
  );
}

export default App;
