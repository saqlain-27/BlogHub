import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import toast from "react-hot-toast";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault(); //prevents browser re-fresh which was normal behavious

        try {
            const res = await loginUser({ email, password });
            console.log(res.data.message);
            toast.success(res.data.message);
            if (res.status === 200)
                navigate("/dashboard");
        }
        catch (err) {
            const errorMessage = err.response?.data?.message || err.message || "Login failed";
            toast.error(errorMessage);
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
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-950 tracking-tight">
                        Welcome Back to <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">BlogHub</span>
                    </h2>
                    <p className="text-amber-800/80 text-sm sm:text-base font-medium mt-1.5">Sign in to your blogging account</p>
                </div>

                <div className="mb-5">
                    <label htmlFor="email" className="block text-sm font-semibold text-amber-950 mb-1.5">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-white border border-amber-300/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-amber-950 placeholder-gray-500 transition duration-150 shadow-2xs"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="password" className="block text-sm font-semibold text-amber-950 mb-1.5">Password</label>
                    <input
                        id="password"
                        type="password"
                        className="w-full px-4 py-3 bg-white border border-amber-300/80 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-amber-950 placeholder-gray-500 transition duration-150 shadow-2xs"
                        placeholder="••••••••"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white py-3 rounded-xl font-semibold shadow-md shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-200 cursor-pointer"
                >
                    Sign In
                </button>

                <div className="mt-6 text-center">
                    <button type="button" onClick={() => navigate("/register")}
                        className="text-orange-700 hover:text-orange-800 font-semibold text-sm cursor-pointer transition-colors">
                        New user? <span className="underline">Create an account</span>
                    </button>
                </div>

            </form>

        </div>
    );
}