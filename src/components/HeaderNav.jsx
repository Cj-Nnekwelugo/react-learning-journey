import { Link } from "react-router";

function HeaderNav() {
    return (
       <header className="h-18 border-b border-gray-600 flex items-center justify-center gap-4 bg-gray-800">
        <nav className="flex gap-4 ">
                    <Link to="/" className="text-white font hover:text-gray-300">
                        Home
                    </Link>
                
                    <Link to="/products" className="text-white hover:text-gray-300">
                        Products
                    </Link>
              
                    <Link to="/quotes" className="text-white hover:text-gray-300">
                        Quotes
                    </Link>
                
                    <Link to="/contact" className="text-white hover:text-gray-300">
                        Contact
                    </Link>

                    <Link to="/dashboard" className="text-white hover:text-gray-300">
                        Dashboard
                    </Link>
        </nav>
        </header>
    );
}

export default HeaderNav;