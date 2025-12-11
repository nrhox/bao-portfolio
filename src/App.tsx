import { Outlet } from "react-router";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Layout>
      <Outlet />
      <ScrollToTop />
    </Layout>
  );
}

export default App;
