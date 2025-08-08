
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <>
    
    <nav className="navbar navbar-expand-lg fixed-top " style={{backgroundColor:"rgba(79, 79, 79, 1)"}}>
  <div className="container-fluid">
    <a className="navbar-brand " style={{color:"white"}} href="#">Store</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link "  to="/" style={{color:"white"}}>login</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link "  to="/profile" style={{color:"white"}}>profile</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" to="/products-view" style={{color:"white"}}>ProductsView</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link "  to="/products/new" style={{color:"white"}}>Add product</Link>
        </li>
       
       
      </ul>
    </div>
  </div>
</nav>
    
    </>
  )
}

export default Navbar