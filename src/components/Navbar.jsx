import { FaUsers } from "react-icons/fa";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm"
      style={{ background: "#2563EB" }}
    >
      <div className="container">

        <a
          className="navbar-brand text-white fw-bold fs-3"
          href="#"
        >
          <FaUsers className="me-2" />
          Mini CRM
        </a>


      </div>
    </nav>
  );
}

export default Navbar;