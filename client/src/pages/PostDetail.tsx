import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postsAPI } from '../api';
import Comments from '../components/Comments';
import { useAuthStore } from '../store';
import { toast } from 'react-toastify';

interface Post {
  _id: string;
  title: string;
  content: string;
  author: {
    _id: string;
    name: string;
    avatar: string;
    email: string;
    bio: string;
  };
  likes: string[];
  comments: any[];
  views: number;
  featured_image?: string;
  createdAt: string;
  tags: string[];
}

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const response = await postsAPI.getOne(id);
      setPost(response.data);
      setIsLiked(response.data.likes.includes(user?.id));
    } catch (error) {
      toast.error('Failed to fetch post');
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) {
      toast.error('Please sign in to like posts');
      return;
    }

    try {
      await postsAPI.like(id!);
      setIsLiked(!isLiked);
      if (post) {
        const newPost = { ...post };
        if (isLiked) {
          newPost.likes = newPost.likes.filter((l) => l !== user.id);
        } else {
          newPost.likes.push(user.id);
        }
        setPost(newPost);
      }
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (!post) {
    return <div className="flex justify-center items-center min-h-screen">Post not found</div>;
  }

  return (
    <article className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {post.featured_image && (
          <img src={post.featured_image} alt={post.title} className="w-full h-96 object-cover rounded-lg mb-8" />
        )}

        <h1 className="text-5xl font-bold mb-6">{post.title}</h1>

        <div className="flex items-center gap-4 mb-8 pb-8 border-b">
          <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full" />
          <div className="flex-1">
            <div className="font-semibold">{post.author.name}</div>
            <div className="text-gray-600 text-sm">{formatDate(post.createdAt)}</div>
          </div>
          {user?.id !== post.author._id ? (
            <button className="px-4 py-2 rounded-full border border-green-600 text-green-600 hover:bg-green-50 transition-colors">
              Follow
            </button>
          ) : (
            <button
              onClick={() => navigate(`/edit/${post._id}`)}
              className="px-4 py-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Edit
            </button>
          )}
        </div>

        <div className="prose prose-lg max-w-none mb-8">{post.content}</div>

        <div className="py-4 border-t border-b flex gap-4 mb-8">
          <button
            onClick={handleLike}
            className={`flex-1 py-2 rounded-full transition-colors ${
              isLiked ? 'bg-green-100 text-green-600' : 'border border-gray-300 hover:bg-gray-50'
            }`}
          >
            ❤️ {post.likes.length} {isLiked ? 'Liked' : 'Like'}
          </button>
          <button className="flex-1 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
            💬 {post.comments.length} Comment
          </button>
          <button className="flex-1 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
            📤 Share
          </button>
        </div>

        {post.tags.length > 0 && (
          <div className="mb-8">
            <div className="flex gap-2 flex-wrap">
              {post.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <Comments
          postId={post._id}
          comments={post.comments}
          onCommentAdded={(comment) => {
            setPost({ ...post, comments: [...post.comments, comment] });
          }}
          currentUserId={user?.id}
        />

        <div className="mt-12 pt-8 border-t">
          <div className="flex gap-4">
            <img src={post.author.avatar} alt={post.author.name} className="w-16 h-16 rounded-full" />
            <div>
              <div className="font-bold text-lg">{post.author.name}</div>
              <div className="text-gray-600 mt-2">{post.author.bio}</div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostDetail;
