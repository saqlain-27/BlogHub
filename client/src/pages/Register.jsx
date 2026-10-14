import { useState } from "react"
import { registerUser } from "../services/authService"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

export default function Register() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await registerUser({ username, email, password });
            toast.success("Registered Successfully");
            navigate("/");
        }
        catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        }

    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 flex items-center justify-center p-4 pt-24 sm:pt-28 pb-10">

            <form onSubmit={handleSubmit} className="relative bg-[#fffbf7] p-8 sm:p-10 rounded-3xl shadow-sm hover:shadow-md transition-[box-shadow,border-color] duration-200 w-full max-w-md border border-amber-200/80 overflow-hidden">
                {/* Top decorative accent gradient */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500"></div>

                <div className="text-center mb-8 pt-2">
                    <div className="mx-auto bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM8 13.47c0-.6.2-1.16.54-1.63C9.8 10.1 11.7 9.5 13.73 9.5c1.95 0 3.76.55 5.02 1.74.34.3.54.86.54 1.63v2.93c0 .82-.67 1.5-1.5 1.5H6.5a1.5 1.5 0 01-1.5-1.5v-2.93zM10 15.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-950 tracking-tight">
                        Join <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">BlogHub</span>
                    </h2>
                    <p className="text-amber-800/80 text-sm sm:text-base font-medium mt-1.5">Start your blogging journey today</p>
                </div>

                <div className="mb-5">
                    <label htmlFor="username" className="block text-sm font-semibold text-amber-950 mb-1.5">
                        Username
                    </label>
                    <input id="username" type="text" placeholder="your_username"
                        className="w-full px-4 py-3 bg-white border border-amber-300/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-amber-950 placeholder-gray-500 transition duration-150 shadow-2xs"
                        onChange={(e) => setUsername(e.target.value)} required
                    />
                </div>

                <div className="mb-5">
                    <label htmlFor="email" className="block text-sm font-semibold text-amber-950 mb-1.5">Email</label>
                    <input id="email" type="email" placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-white border border-amber-300/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-amber-950 placeholder-gray-500 transition duration-150 shadow-2xs"
                        onChange={(e) => setEmail(e.target.value)} required />
                </div>

                <div className="mb-6">
                    <label htmlFor="password" className="block text-sm font-semibold text-amber-950 mb-1.5">Password</label>
                    <input id="password" type="password"
                        className="w-full px-4 py-3 bg-white border border-amber-300/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-amber-950 placeholder-gray-500 transition duration-150 shadow-2xs"
                        placeholder="••••••••"
                        onChange={(e) => setPassword(e.target.value)} required />
                </div>

                <button type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white py-3 rounded-xl font-semibold shadow-md shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-200 cursor-pointer">
                    Create Account
                </button>

                <div className="mt-6 text-center">
                    <button type="button" onClick={() => navigate("/")}
                        className="text-orange-700 hover:text-orange-800 font-semibold text-sm cursor-pointer transition-colors">
                        Already have an account? <span className="underline">Sign in</span>
                    </button>
                </div>

            </form>
        </div>
    );
}