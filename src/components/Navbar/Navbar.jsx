import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Search, Menu, X, User, LogOut } from "lucide-react";
import { useAuthStore } from "../../store/useAuthStore";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-base-300 bg-base-100/95 backdrop-blur supports-[backdrop-filter]:bg-base-100/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold tracking-tight text-base-content">
                Re<span className="text-primary">Read</span>
              </span>
            </Link>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden flex-1 items-center justify-center px-8 md:flex">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-base-content/50" />
              <input
                type="search"
                placeholder="Search books, authors, or tags..."
                className="input input-sm input-bordered w-full rounded-full bg-base-100 pl-9 focus:ring-1 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-4 md:flex">
            {isAuthenticated ? (
              <>
                <Link
                  to="/my-books"
                  className="text-sm font-medium text-base-content/70 hover:text-primary transition-colors"
                >
                  My Books
                </Link>
                <Link
                  to="/requests"
                  className="text-sm font-medium text-base-content/70 hover:text-primary transition-colors"
                >
                  Requests
                </Link>
                <Link to="/add-book" className="btn btn-primary rounded-full btn-sm h-9">
                  Add a Book
                </Link>
                <button title={user?.name} className="btn btn-ghost btn-circle btn-sm h-9 w-9 flex items-center justify-center">
                  <User className="h-5 w-5 text-base-content" />
                </button>
                <button onClick={handleLogout} className="btn btn-ghost btn-circle btn-sm h-9 w-9 flex items-center justify-center">
                  <LogOut className="h-5 w-5 text-error" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm rounded-full">Sign Up</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button className="btn btn-ghost btn-circle btn-sm" onClick={toggleMenu}>
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-base-content" />
              ) : (
                <Menu className="h-6 w-6 text-base-content" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-base-300 bg-base-100 px-4 py-4 space-y-4 shadow-lg">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-3 h-4 w-4 text-base-content/50" />
            <input
              type="search"
              placeholder="Search..."
              className="input input-sm input-bordered w-full rounded-full bg-base-100 pl-9"
            />
          </div>
          <div className="flex flex-col space-y-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/my-books"
                  className="text-sm font-medium text-base-content hover:text-primary"
                  onClick={toggleMenu}
                >
                  My Books
                </Link>
                <Link
                  to="/requests"
                  className="text-sm font-medium text-base-content hover:text-primary"
                  onClick={toggleMenu}
                >
                  Requests
                </Link>
                <Link to="/add-book" className="btn btn-primary w-full rounded-full btn-sm" onClick={toggleMenu}>
                  Add a Book
                </Link>
                <button onClick={() => { handleLogout(); toggleMenu(); }} className="btn btn-outline btn-error w-full rounded-full btn-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline w-full rounded-full btn-sm" onClick={toggleMenu}>Login</Link>
                <Link to="/register" className="btn btn-primary w-full rounded-full btn-sm" onClick={toggleMenu}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
