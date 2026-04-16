import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

const Sidebar = () => {

  return (

    <div className="bg-dark text-white p-3 vh-100">

      <h5 className="mb-4">
        Task Manager
      </h5>

      <Nav className="flex-column">

        <Nav.Link
          as={Link}
          to="/"
          className="text-white"
        >
          Dashboard
        </Nav.Link>

        <Nav.Link
          as={Link}
          to="/tasks"
          className="text-white"
        >
          Tasks
        </Nav.Link>

        <Nav.Link
          as={Link}
          to="/profile"
          className="text-white"
        >
          Profile
        </Nav.Link>

      </Nav>

    </div>

  );

};

export default Sidebar;