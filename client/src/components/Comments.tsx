import React, { useState } from 'react';
import { commentsAPI } from '../api';
import { toast } from 'react-toastify';

interface Comment {
  _id: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    email: string;
  };
  likes: string[];
  createdAt: string;
}

interface CommentsProps {
  postId: string;
  comments: Comment[];
  onCommentAdded: (comment: Comment) => void;
  currentUserId?: string;
}

const Comments: React.FC<CommentsProps> = ({ postId, comments, onCommentAdded, currentUserId }) => {
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsLoading(true);
    try {
      const response = await commentsAPI.create(postId, { content: newComment });
      onCommentAdded(response.data);
      setNewComment('');
      toast.success('Comment posted!');
    } catch (error) {
      toast.error('Failed to post comment');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-8 border-t pt-8">
      <h3 className="text-2xl font-bold mb-6">Responses ({comments.length})</h3>

      {currentUserId && (
        <form onSubmit={handleSubmit} className="mb-8 pb-8 border-b">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="What are your thoughts?"
            className="w-full p-3 border rounded-lg resize-none focus:outline-none focus:border-green-600"
            rows={3}
          />
          <button
            type="submit"
            disabled={isLoading || !newComment.trim()}
            className="mt-3 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400 transition-colors"
          >
            {isLoading ? 'Posting...' : 'Publish'}
          </button>
        </form>
      )}

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment._id} className="pb-6 border-b">
            <div className="flex gap-4">
              <img src={comment.author.avatar} alt={comment.author.name} className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <div className="font-semibold">{comment.author.name}</div>
                <p className="text-gray-700 mt-2">{comment.content}</p>
                <div className="flex gap-4 mt-3 text-sm text-gray-600">
                  <button className="hover:text-green-600">Like ({comment.likes.length})</button>
                  <button className="hover:text-green-600">Reply</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {comments.length === 0 && (
        <p className="text-center text-gray-500 py-8">No comments yet. Be the first to comment!</p>
      )}
    </div>
  );
};

export default Comments;
