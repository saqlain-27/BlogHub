import { useEffect, useState } from "react";
import { fetchBlogs, toggleLike, addComment } from "../services/blogService";
import toast from "react-hot-toast";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [expandedComments, setExpandedComments] = useState({});

  const loadBlogs = async (pageNumber = 1) => {
    try {
      setLoading(true);
      const res = await fetchBlogs({ page: pageNumber, limit: 6 });
      setBlogs(res.data.blogs);
      setPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error(error);
      setError("Failed to load blogs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (blogId) => {
    try {
      const response = await toggleLike(blogId);
      // Update the blog with the new like count
      setBlogs(prevBlogs =>
        prevBlogs.map(blog =>
          blog._id === blogId
            ? { ...blog, likes: response.data.likes }
            : blog
        )
      );
    } catch (error) {
      const msg = error.response?.data?.message || "Something went wrong";
      toast.error(msg);
    }
  };

  const toggleComments = (blogId) => {
    setExpandedComments(prev => ({
      ...prev,
      [blogId]: !prev[blogId]
    }));
  };

  const handlePostComment = async (blogId, commentText) => {
    if (!commentText.trim()) return;

    try {
      const response = await addComment(blogId, commentText);
      // Add the new comment to the blog
      setBlogs(prevBlogs =>
        prevBlogs.map(blog =>
          blog._id === blogId
            ? {
              ...blog,
              comments: [...(blog.comments || []), response.data]
            }
            : blog
        )
      );
    } catch (error) {
      const msg = error.response?.data?.message || "Something went wrong";
      toast.error(msg);
    }
  };

  useEffect(() => {
    loadBlogs(1);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 flex items-center justify-center pt-24 px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-amber-900/80 font-medium">Loading blogs...</p>
        </div>
      </div>
    );
  }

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
          <button onClick={() => loadBlogs(1)}
            className="px-5 py-2.5 bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl font-medium shadow-sm transition-colors cursor-pointer">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!blogs.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 flex items-center justify-center pt-24 px-4">
        <div className="text-center bg-[#fffbf7] rounded-3xl p-8 sm:p-14 shadow-sm max-w-md w-full border border-amber-200/80">
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 border border-amber-200 shadow-xs">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-orange-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-amber-950 mb-3 tracking-tight">No Blogs Found</h3>
          <p className="text-amber-800/80 text-sm sm:text-base">Be the first to share your thoughts with the world!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/50 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pt-24 sm:pt-28">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center sm:text-left mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-950 mb-1.5 leading-tight tracking-tight">
            Latest <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">Blogs</span>
          </h1>
          <p className="text-amber-800/80 text-sm sm:text-base font-medium">Discover amazing stories and insights from our community</p>
        </div>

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

                <div className="text-amber-950/80 text-sm sm:text-base leading-relaxed whitespace-pre-line break-words font-normal mb-5 max-h-72 sm:max-h-80 overflow-y-auto pr-2 [scrollbar-width:thin] [scrollbar-color:#fcd34d_transparent]">
                  {blog.content}
                </div>

                {/* Card Footer: Author + Like/Comment actions + Date */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-amber-100/80">
                  {/* Author */}
                  <div className="flex items-center space-x-2.5">
                    <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-xs shadow-xs">
                      {blog.author?.username ? blog.author.username.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <span className="text-xs sm:text-sm text-amber-900 font-semibold truncate">
                      {blog.author?.username || 'Anonymous'}
                    </span>
                  </div>

                  {/* Actions & Date */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Like Button */}
                    <button onClick={() => handleLike(blog._id)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors duration-150 border border-rose-200/80 cursor-pointer font-medium shadow-2xs">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                      <span>{typeof blog.likes === 'number' ? blog.likes : (blog.likes?.length || 0)}</span>
                    </button>

                    {/* Comment Button */}
                    <button onClick={() => toggleComments(blog._id)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm bg-amber-50 hover:bg-amber-100 text-amber-900 transition-colors duration-150 border border-amber-200/80 cursor-pointer font-medium shadow-2xs">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" />
                      </svg>
                      <span>{blog.comments?.length || 0}</span>
                    </button>

                    {/* Date */}
                    <span className="text-xs text-amber-800/70 font-medium px-3 py-1.5 bg-amber-100/60 rounded-full border border-amber-200/50">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Comments Section */}
                {expandedComments[blog._id] && (
                  <div className="mt-4 pt-4 border-t border-amber-100/80">
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1 mb-3">
                      {blog.comments && blog.comments.length > 0 ? (
                        blog.comments.map((comment, index) => (
                          <div key={index} className="text-sm bg-amber-50/70 p-3 rounded-xl border border-amber-200/60">
                            <span className="font-semibold text-orange-700 text-xs sm:text-sm">
                              @{comment.author?.username || 'Anonymous'}
                            </span>
                            <p className="text-amber-950/85 mt-1 text-xs sm:text-sm leading-relaxed">
                              {comment.text}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 italic text-center py-2">
                          No comments yet. Be the first to share your thoughts!
                        </p>
                      )}
                    </div>

                    {/* Add Comment Form */}
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const input = e.target.comment;
                      handlePostComment(blog._id, input.value);
                      input.value = '';
                    }}
                      className="flex gap-2">
                      <input name="comment" type="text" placeholder="Share your thoughts..."
                        className="flex-1 px-3.5 py-2 text-sm bg-white border border-amber-300/80 rounded-xl text-amber-950 placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all" />
                      <button type="submit"
                        className="px-4 sm:px-5 py-2 bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm cursor-pointer shrink-0">
                        Post
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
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
    </div>
  );
}