function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
          <div className="brand-icon">
              <svg
                  viewBox="0 0 48 48"
                  width="32"
                  height="32"
                  fill="none"
              >
                  <path
                      d="M24 4 42 14v20L24 44 6 34V14L24 4Z"
                      stroke="#38D6E8"
                      strokeWidth="2.5"
                  />
                  <path
                      d="m13 17 11-6 11 6-11 6-11-6Zm0 7 11 6 11-6M24 23v12"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                  />
              </svg>
          </div>
        <h2>Product Manager</h2>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="sidebar-nav">

        <a href="#dashboard" className="active">
          <span>▦</span>
          Dashboard
        </a>

        <a href="#products">
          <span>▤</span>
          Products
        </a>

        <a href="#orders">
          <span>▣</span>
          Orders
        </a>

        <a href="#settings">
          <span>⚙</span>
          Settings
        </a>

      </nav>

      <div className="sidebar-footer">
        <p>Product Management</p>
        <small>Version 1.0</small>
      </div>

    </aside>
  )
}

export default Sidebar
