import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMyBlogs, deleteBlog } from "../services/blogService";
import toast from "react-hot-toast";

export default function Dashboard() {

  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  }

  const loadBlogs = async (pageNumber = 1) => {
    try {
      setLoading(true);
      const res = await fetchMyBlogs({ page: pageNumber, limit: 6 });
      setBlogs(res.data.blogs);
      setPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error(error);
      setError(error.response?.data?.message || "Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const confirmDelete = (id) => {
    setSelectedBlogId(id);
    setShowConfirm(true);
  };

  const handleDelete = async () => {
    try {
      await deleteBlog(selectedBlogId);
      toast.success("Blog deleted");
      setShowConfirm(false);
      setSelectedBlogId(null);
      loadBlogs();
    } catch (error) {
      toast.error("Failed to delete blog");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 flex items-center justify-center pt-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-amber-900/80 font-medium">Loading your blogs...</p>
        </div>
      </div>
    );

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 flex items-center justify-center pt-24 px-4">
        <div className="text-center bg-[#fffbf7] rounded-2xl p-8 shadow-lg max-w-md w-full border border-amber-200/80">
          <div className="bg-rose-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 border border-rose-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-amber-950 mb-2">Oops!</h3>
          <p className="text-amber-900/80 mb-6">{error}</p>
          <button onClick={() => {
            setError(null);
            setLoading(true);
            loadBlogs();
          }}
            className="px-5 py-2.5 bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl font-medium shadow-sm transition-colors">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pt-24 sm:pt-28">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-10 gap-4 sm:gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-950 mb-1.5 leading-tight tracking-tight">
              Your <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">Blogs</span>
            </h1>
            <p className="text-amber-800/80 text-sm sm:text-base font-medium">Manage, polish, and publish your latest stories</p>
          </div>

          <button onClick={() => navigate("/create")}
            className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl transition-all duration-200 shadow-md shadow-orange-500/20 hover:shadow-orange-500/30 font-semibold cursor-pointer shrink-0 flex items-center justify-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            <span>Create Blog</span>
          </button>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center bg-[#fffbf7] rounded-3xl p-8 sm:p-14 shadow-sm max-w-2xl mx-auto border border-amber-200/80">
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 border border-amber-200 shadow-xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-orange-600" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-amber-950 mb-3 tracking-tight">No Blogs Yet</h3>
            <p className="text-amber-800/80 mb-6 max-w-md mx-auto text-sm sm:text-base">Start sharing your thoughts, stories, and expertise with the world!</p>
            <button onClick={() => navigate("/create")}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl transition-all duration-200 font-semibold shadow-md shadow-orange-500/20">
              Create Your First Blog
            </button>
          </div>
        ) : (
          /* Blog Cards List - 1 in a Row with Full Content */
          <div className="flex flex-col gap-5 sm:gap-6 w-full">
            {blogs.map((blog) => (
              <article key={blog._id}
                className="group relative bg-[#fffbf7] rounded-2xl shadow-sm hover:shadow-md transition-[box-shadow,border-color] duration-200 p-5 sm:p-7 md:p-8 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6 border border-amber-200/80 hover:border-orange-400 overflow-hidden">

                {/* Left accent bar */}
                <div className="hidden sm:block w-1.5 self-stretch rounded-full bg-gradient-to-b from-orange-500 via-amber-400 to-rose-500 opacity-60 group-hover:opacity-100 transition-opacity duration-200 shrink-0"></div>

                <div className="flex-1 min-w-0">
                  <h2 className="text-xl sm:text-2xl font-bold text-amber-950 group-hover:text-orange-600 transition-colors duration-150 mb-2.5 sm:mb-3 tracking-tight break-words">
                    {blog.title}
                  </h2>

                  <div className="text-amber-950/80 text-sm sm:text-base leading-relaxed whitespace-pre-line break-words font-normal max-h-72 sm:max-h-80 overflow-y-auto pr-2 [scrollbar-width:thin] [scrollbar-color:#fcd34d_transparent]">
                    {blog.content}
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2.5 shrink-0 sm:self-center border-t sm:border-t-0 pt-4 sm:pt-0 border-amber-100/80 w-full sm:w-auto">
                  <button onClick={() => navigate(`/edit/${blog._id}`)}
                    className="flex-1 sm:flex-none px-4 sm:px-5 py-2 sm:py-2.5 bg-amber-100/90 hover:bg-amber-200 text-amber-900 rounded-xl transition-colors duration-150 text-xs sm:text-sm font-semibold border border-amber-300/80 hover:border-amber-400 cursor-pointer shadow-xs flex items-center justify-center space-x-1.5 sm:space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    <span>Edit</span>
                  </button>

                  <button onClick={() => confirmDelete(blog._id)}
                    className="flex-1 sm:flex-none px-4 sm:px-5 py-2 sm:py-2.5 bg-rose-100/90 hover:bg-rose-200 text-rose-700 rounded-xl transition-colors duration-150 text-xs sm:text-sm font-semibold border border-rose-300/80 hover:border-rose-400 cursor-pointer shadow-xs flex items-center justify-center space-x-1.5 sm:space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 sm:gap-4 mt-10 sm:mt-14">
            <button disabled={page === 1} onClick={() => loadBlogs(page - 1)}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-orange-500/20 hover:shadow-orange-500/30 disabled:opacity-40 transition-all cursor-pointer">
              ← Prev
            </button>

            <span className="text-amber-950 font-semibold bg-[#fffbf7] px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm border border-amber-200/80 shadow-xs whitespace-nowrap">
              Page <span className="text-orange-600 font-bold">{page}</span> of{" "}
              <span className="text-orange-600 font-bold">{totalPages}</span>
            </span>

            <button disabled={page === totalPages} onClick={() => loadBlogs(page + 1)}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-orange-500/20 hover:shadow-orange-500/30 disabled:opacity-40 transition-all cursor-pointer">
              Next →
            </button>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-amber-950/40 flex items-center justify-center px-4 z-50">
          <div className="bg-[#fffbf7] rounded-3xl p-8 max-w-md w-full shadow-2xl border border-amber-200/90 ring-1 ring-amber-900/10">
            <div className="text-center">
              <div className="bg-rose-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 border border-rose-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-amber-950 mb-3 tracking-tight">
                Delete Blog?
              </h2>
              <p className="text-amber-800/80 mb-8">
                This action cannot be undone. Are you sure you want to permanently delete this blog post?
              </p>

              <div className="flex justify-center gap-4">
                <button onClick={() => {
                  setShowConfirm(false);
                  setSelectedBlogId(null);
                }}
                  className="px-6 py-3 bg-amber-100/90 hover:bg-amber-200 text-amber-900 rounded-xl transition-colors font-semibold border border-amber-300/80 cursor-pointer">
                  Cancel
                </button>

                <button onClick={handleDelete}
                  className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-colors duration-200 shadow-md shadow-rose-600/20 font-semibold cursor-pointer">
                  Delete Permanently
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
