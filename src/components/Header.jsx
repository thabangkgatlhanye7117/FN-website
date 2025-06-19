const Header = ()=>{
  return (
    <nav className="nav-section">
        <div className="logo-container">
            <img src="/fn-logo.png" alt="fn-logo" className="fn-logo" />
        </div>
        <div className="nav-menu">

              <span className="menu-heading">Football Nostalgia</span>
              <ul className="nav-list">
                   <li className="list-item"><a>Home</a></li>
                   <li className="list-item"><a>T-shirts</a></li>
                   <li className="list-item"><a>Who we are</a></li>
                   <li className="list-item"><a>Events</a></li>
              </ul>
      

        </div>
        <div className="toggle-button">
             <i className="ri-menu-line"></i>
        </div>
        
    </nav>

  )
}
export default Header