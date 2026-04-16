import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const DashboardLayout = ({ children }) => {

  return (

    <div>

      <Header />

      <div className="d-flex">

        <div style={{ width: "250px" }}>
          <Sidebar />
        </div>

        <div className="flex-grow-1 p-4">
          {children}
        </div>

      </div>

      <Footer />

    </div>

  );

};

export default DashboardLayout;