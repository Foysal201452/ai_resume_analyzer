import {Link} from "react-router"

const Navbar = () => {
  return (
    <nav className ="navbar bg-gradient-to-r from-white via-gray-100 to-gray-200">

        <Link to ="/">
        <p className="text-2xl font-bold text-gradient">Hirable</p>
        </Link>
        <Link to="/upload" className="primary-button w-fit ">Upload Resume
        </Link>
    </nav>
  )
}

export default Navbar