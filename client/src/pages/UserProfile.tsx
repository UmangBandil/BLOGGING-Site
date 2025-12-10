import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usersAPI, postsAPI } from '../api';
import { useAuthStore } from '../store';
import PostCard from '../components/PostCard';
import { toast } from 'react-toastify';

interface UserProfile {
  _id: string;
  name: string;
  email: string;
  bio: string;
  avatar: string;
  followers: any[];
  following: any[];
}

const UserProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useAuthStore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [userPosts, setUserPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProfile();
    }
  }, [id]);

  const fetchProfile = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const userResponse = await usersAPI.getOne(id);
      setProfile(userResponse.data);
      setIsFollowing(userResponse.data.followers.includes(currentUser?.id));

      // Fetch user's posts
      const postsResponse = await postsAPI.getAll(1, 100);
      const filteredPosts = postsResponse.data.posts.filter((post: any) => post.author._id === id);
      setUserPosts(filteredPosts);
    } catch (error) {
      toast.error('Failed to load profile');
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!currentUser) {
      toast.error('Please sign in to follow users');
      return;
    }

    try {
      await usersAPI.follow(id!);
      setIsFollowing(!isFollowing);
      if (profile) {
        const updatedProfile = { ...profile };
        if (isFollowing) {
          updatedProfile.followers = updatedProfile.followers.filter((f) => f._id !== currentUser.id);
        } else {
          updatedProfile.followers.push({ _id: currentUser.id });
        }
        setProfile(updatedProfile);
      }
      toast.success(isFollowing ? 'Unfollowed' : 'Followed');
    } catch (error) {
      toast.error('Failed to follow user');
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (!profile) {
    return <div className="flex justify-center items-center min-h-screen">Profile not found</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="mb-12 pb-8 border-b">
          <div className="flex gap-8 items-start">
            <img src={profile.avatar} alt={profile.name} className="w-24 h-24 rounded-full" />
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{profile.name}</h1>
              <p className="text-gray-600 mb-4">{profile.bio}</p>
              <div className="flex gap-6 mb-4">
                <div>
                  <div className="font-bold text-lg">{userPosts.length}</div>
                  <div className="text-gray-600 text-sm">Stories</div>
                </div>
                <div>
                  <div className="font-bold text-lg">{profile.followers.length}</div>
                  <div className="text-gray-600 text-sm">Followers</div>
                </div>
                <div>
                  <div className="font-bold text-lg">{profile.following.length}</div>
                  <div className="text-gray-600 text-sm">Following</div>
                </div>
              </div>
              <div className="flex gap-4">
                {currentUser?.id !== profile._id ? (
                  <button
                    onClick={handleFollow}
                    className={`px-6 py-2 rounded-full transition-colors ${
                      isFollowing
                        ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        : 'border border-green-600 text-green-600 hover:bg-green-50'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/settings')}
                    className="px-6 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* User's Posts */}
        <div>
          <h2 className="text-3xl font-bold mb-8">Stories by {profile.name}</h2>
          {userPosts.length === 0 ? (
            <p className="text-gray-600 text-center py-12">No stories published yet</p>
          ) : (
            <div>
              {userPosts.map((post) => (
                <PostCard key={post._id} post={post} onClick={(postId) => navigate(`/post/${postId}`)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
