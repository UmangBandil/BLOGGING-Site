import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { postsAPI } from '../api';
import { useAuthStore } from '../store';
import { toast } from 'react-toastify';

interface WriteFormData {
  title: string;
  content: string;
  excerpt: string;
  tags: string;
  featured_image: string;
  published: boolean;
}

const WritePost: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<WriteFormData>({
    title: '',
    content: '',
    excerpt: '',
    tags: '',
    featured_image: '',
    published: false,
  });

  useEffect(() => {
    if (!user) {
      navigate('/signin');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (id) {
      fetchPost();
    }
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await postsAPI.getOne(id!);
      setFormData({
        title: response.data.title,
        content: response.data.content,
        excerpt: response.data.excerpt,
        tags: response.data.tags.join(', '),
        featured_image: response.data.featured_image || '',
        published: response.data.published,
      });
    } catch (error) {
      toast.error('Failed to load post');
      navigate('/');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent, publish: boolean) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error('Title and content are required');
      return;
    }

    setIsLoading(true);
    try {
      const submitData = {
        ...formData,
        tags: formData.tags.split(',').map((tag) => tag.trim()),
        published: publish,
      };

      if (id) {
        await postsAPI.update(id, submitData);
        toast.success('Post updated successfully!');
      } else {
        const response = await postsAPI.create(submitData);
        toast.success(publish ? 'Post published!' : 'Post saved as draft!');
        navigate(`/post/${response.data._id}`);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save post');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-900 transition-colors"
          >
            ← Back
          </button>
        </div>

        <form className="space-y-6">
          <div>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Post Title"
              className="w-full text-4xl font-bold border-0 outline-none placeholder-gray-400 focus:ring-0"
            />
          </div>

          <div>
            <input
              type="url"
              name="featured_image"
              value={formData.featured_image}
              onChange={handleChange}
              placeholder="Featured Image URL (optional)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {formData.featured_image && (
            <img src={formData.featured_image} alt="Preview" className="w-full h-96 object-cover rounded-lg" />
          )}

          <div>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Tell your story..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-green-600"
              rows={15}
            />
          </div>

          <div>
            <input
              type="text"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Excerpt (optional)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          <div>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Tags (comma separated, e.g: react, javascript, web)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={(e) => handleSubmit(e, false)}
              disabled={isLoading}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:bg-gray-100 transition-colors"
            >
              Save Draft
            </button>
            <button
              onClick={(e) => handleSubmit(e, true)}
              disabled={isLoading}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
            >
              {isLoading ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WritePost;
