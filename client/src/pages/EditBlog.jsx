import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchBlogById, updateBlog } from "../services/blogService";
import toast from "react-hot-toast";

export default function EditBlog() {
    const { id } = useParams(); // useParams returns an object
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadBlogs = async () => {
            try {
                const res = await fetchBlogById(id);
                setTitle(res.data.title);
                setContent(res.data.content);
            } catch (error) {
                console.error(error);
                toast.error("Unable to load blog");
                setTimeout(() => {
                    navigate("/dashboard");
                }, 1500);
            } finally {
                setLoading(false);
            }
        };

        loadBlogs();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateBlog(id, { title, content });
            toast.success("Blog updated");
            navigate("/dashboard");
        } catch (error) {
            toast.error("Failed to update blog");
        }
    };

    if (loading)
        return (
            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 flex items-center justify-center px-4 pt-24 sm:pt-28 pb-12">
                <div className="text-center bg-[#fffbf7] rounded-2xl p-8 shadow-sm max-w-sm w-full border border-amber-200/80">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-amber-200 border-t-orange-500 mx-auto mb-4"></div>
                    <p className="text-amber-900 font-medium">
                        Loading blog...
                    </p>
                </div>
            </div>
        );

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 px-4 sm:px-6 lg:px-8 flex items-center justify-center pt-24 sm:pt-28 pb-12">

            <form
                onSubmit={handleSubmit}
                className="relative bg-[#fffbf7] max-w-2xl w-full rounded-3xl shadow-sm hover:shadow-md transition-[box-shadow,border-color] duration-200 p-6 sm:p-10 border border-amber-200/80 overflow-hidden">
                {/* Top decorative accent gradient */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500"></div>

                <div className="text-center mb-8 pt-2">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-950 mb-2 tracking-tight">
                        Edit{" "}
                        <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">
                            Blog
                        </span>
                    </h1>

                    <p className="text-amber-800/80 text-sm sm:text-base font-medium">
                        Update your blog post with new content
                    </p>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-semibold text-amber-950 mb-2 flex items-center space-x-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-orange-500"
                            viewBox="0 0 20 20"
                            fill="currentColor">
                            <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"/>
                        </svg>
                        <span>Title</span>
                    </label>

                    <input
                        type="text"
                        className="w-full bg-white border border-amber-300/80 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition duration-150 text-base sm:text-lg text-amber-950 placeholder-gray-500 shadow-2xs"
                        placeholder="Enter an engaging title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required/>
                </div>

                <div className="mb-8">
                    <label className="block text-sm font-semibold text-amber-950 mb-2 flex items-center space-x-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-orange-500"
                            viewBox="0 0 20 20"
                            fill="currentColor">
                            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                            <path
                                fillRule="evenodd"
                                d="M4 5a2 2 0 012-2v1a1 1 0 001 1h6a1 1 0 001-1V3a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3z"
                                clipRule="evenodd"/>
                        </svg>
                        <span>Content</span>
                    </label>

                    <textarea
                        rows="8"
                        className="w-full bg-white border border-amber-300/80 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition duration-150 text-sm sm:text-base resize-y min-h-[220px] text-amber-950 placeholder-gray-500 shadow-2xs [scrollbar-width:thin] [scrollbar-color:#fcd34d_transparent]"
                        placeholder="Update your blog content here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required/>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button
                        type="button"
                        onClick={() => navigate("/dashboard")}
                        className="px-6 py-3 bg-amber-100/90 hover:bg-amber-200 text-amber-900 rounded-xl font-semibold transition-colors duration-150 flex-1 border border-amber-300/80 cursor-pointer shadow-xs text-center order-2 sm:order-1">
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="px-6 py-3 bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-md shadow-orange-500/20 hover:shadow-orange-500/30 flex-1 flex items-center justify-center space-x-2 cursor-pointer order-1 sm:order-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor">
                            <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"/>
                        </svg>
                        <span>Save Changes</span>
                    </button>
                </div>
            </form>
        </div>
    );
}
