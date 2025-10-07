import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react';


function Navbar() {

  let [ isScrolled, setisScrolled ] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setisScrolled(window.scrollY>1);
    }

    if (isScrolled) {
      document.body.classList.add('scrolled');
    } else {
      document.body.classList.remove('scrolled');
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  return (
    <nav className={`navbar navbar-expand-lg navbar-custom  ${isScrolled? 'handle-scroll':''} `} >
      <div className={`container-fluid mx-5 ${isScrolled? 'cont-Scrolled': ''}`}>
        <a className="navbar-brand me-5" href="/listings">
          <img src='high.png' alt='Brand Image' style={{width: '130px'}} />
        </a>
        
        {/* Add toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Search form - centered */}
          <form className="d-flex justify-content-center w-100" role="search">
            <div className={`search-container ${isScrolled? 'search-container-scrolled':'' } `}>
              <input
                className='search-input'
                type="search"
                placeholder="Search destinations"
                aria-label="Search"
              />
              <button className="search-button" type="submit">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>
          </form>

          {/* Create listing - pushed to right */}
          <ul className="navbar-nav px-3 " style={{width: '20%'}}>
            <li className="nav-item ">
              <Link className="nav-link new-listing" to="/listings/add_new_listing">
                Create new listing
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;