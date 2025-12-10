import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../api';
import PostCard from '../components/PostCard';
import { toast } from 'react-toastify';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchPosts();
  }, [page]);

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const response = await postsAPI.getAll(page, 10);
      setPosts(response.data.posts);
      setTotalPages(response.data.pages);
    } catch (error) {
      toast.error('Failed to fetch posts');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-6xl font-bold mb-4">Welcome to Blog</h1>
          <p className="text-xl text-gray-600">Discover stories, thinking, and expertise from writers on any topic.</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p>Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No posts yet. Be the first to write!</p>
          </div>
        ) : (
          <>
            <div className="mb-12">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} onClick={(id) => navigate(`/post/${id}`)} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border rounded disabled:opacity-50 cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border rounded disabled:opacity-50 cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
