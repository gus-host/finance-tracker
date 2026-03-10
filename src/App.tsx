import "./App.css";
import "react-responsive-modal/styles.css";
import {
  BrowserRouter,
  Routes,
  Route,

  // Navigate,
  // useNavigate,
  // useLocation,
  // Outlet,
} from "react-router-dom";
import { Provider as ReduxProvider } from "react-redux";
import { Toaster } from "react-hot-toast";

import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Transactions from "./pages/Transactions";
import AppLayout from "./components/layouts/AppLayout";
import "react-modern-drawer/dist/index.css";
import Budget from "./pages/Budget";
import { store } from "./redux/store";

// import { Helmet } from "react-helmet-async";

function App() {
  // const { pathname } = useLocation();
  // console.log(pathname);

  return (
    <ReduxProvider store={store()}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="budget" element={<Budget />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        <Toaster
          containerStyle={{
            fontSize: "16px",
          }}
        />
      </BrowserRouter>
    </ReduxProvider>
  );
}

export default App;
