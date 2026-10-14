import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-amber-200/70 shadow-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex min-h-[64px] sm:min-h-[70px] items-center justify-between flex-wrap py-2 sm:py-0">
                    <Link to="/blogs" className="flex items-center space-x-3 group">
                        <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 w-10 h-10 rounded-xl flex items-center justify-center shadow-xs group-hover:shadow transition-all duration-200">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                            </svg>
                        </div>
                        <span className="text-2xl font-extrabold bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent tracking-tight">
                            BlogHub
                        </span>
                    </Link>

                    <div className="flex items-center justify-between gap-1.5 w-full sm:w-auto sm:gap-3 flex-wrap sm:flex-nowrap">
                        <Link to="/blogs" className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-amber-950/80 hover:text-orange-600 hover:bg-amber-100/60 transition-colors duration-150">
                            Blogs
                        </Link>

                        {token && (
                            <>
                                <Link to="/dashboard" className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-amber-950/80 hover:text-orange-600 hover:bg-amber-100/60 transition-colors duration-150">
                                    Dashboard
                                </Link>

                                <Link to="/create" className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-amber-950/80 hover:text-orange-600 hover:bg-amber-100/60 transition-colors duration-150">
                                    Write
                                </Link>

                                <button onClick={handleLogout}
                                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 transition-colors duration-150 shadow-2xs cursor-pointer">
                                    Logout
                                </button>
                            </>
                        )}

                        {!token && (
                            <Link to="/" className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white shadow-xs hover:shadow transition-all duration-150 cursor-pointer">
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}