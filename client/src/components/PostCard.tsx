import React from 'react';

interface Post {
  _id: string;
  title: string;
  excerpt: string;
  author: {
    name: string;
    avatar: string;
    email: string;
  };
  featured_image?: string;
  views: number;
  likes: string[];
  comments: string[];
  createdAt: string;
}

interface PostCardProps {
  post: Post;
  onClick: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <article
      onClick={() => onClick(post._id)}
      className="cursor-pointer border-b pb-8 mb-8 hover:border-gray-400 transition-colors"
    >
      <div className="flex gap-4">
        {post.featured_image && (
          <img src={post.featured_image} alt={post.title} className="w-24 h-24 object-cover rounded" />
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full" />
            <span className="font-medium">{post.author.name}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500 text-sm">{formatDate(post.createdAt)}</span>
          </div>
          <h3 className="text-xl font-bold mb-2 line-clamp-2 hover:text-green-600">{post.title}</h3>
          <p className="text-gray-600 line-clamp-2 mb-3">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>{post.views} views</span>
            <span>{post.likes.length} likes</span>
            <span>{post.comments.length} comments</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
