import { NavLink, useNavigate }
from "react-router-dom";

import "../styles/Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem(
      "user_id"
    );

    navigate("/login");
  };

  return (

    <>

      {/* SIDEBAR */}

      <div className="sidebar">

        {/* LOGO */}

        <div>

          <div className="sidebar-logo">

            <img
              src="https://i.ibb.co/W4kVdQS2/Logo-fotor-2025042221411.jpg"
              alt="logo"
            />

            <h2>
              Track My Budget
            </h2>

          </div>

          {/* NAVIGATION */}

          <div className="sidebar-links">
            <NavLink
  to="/"
  className={({ isActive }) =>
    isActive ? "active" : ""
  }
>
  Home
</NavLink>

            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? "active"
                  : ""
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/upload"
              className={({ isActive }) =>
                isActive
                  ? "active"
                  : ""
              }
            >
              Upload
            </NavLink>

            <NavLink
              to="/transactions"
              className={({ isActive }) =>
                isActive
                  ? "active"
                  : ""
              }
            >
              Transactions
            </NavLink>

          </div>

        </div>

        {/* FOOTER */}

        <div className="sidebar-footer">

          <button
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

    </>

  );
}

export default Sidebar;