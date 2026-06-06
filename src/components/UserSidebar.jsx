import React from 'react';
import { useAppContext } from '../context/AppContext';

const TRENDING_TAGS = ['punk', 'livegig', 'moshpit', 'guitar', 'underground', 'crowdsurf', 'rock', 'vibes'];

export default function UserSidebar() {
  const { users, followedUsers, toggleFollow, currentUser } = useAppContext();

  // Show first 8 users as suggestions (exclude current user)
  const suggestedUsers = users.filter(u => u.id !== currentUser?.id).slice(0, 8);

  return (
    <aside className="sidebar" id="user-sidebar">
      {/* Current User Profile */}
      <div className="sidebar-section">
        <div className="sidebar-user-card" style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
          <img
            className="sidebar-user-avatar"
            src={currentUser?.avatar}
            alt={currentUser?.name}
            style={{ width: '48px', height: '48px', border: '2px solid var(--accent-primary)' }}
          />
          <div className="sidebar-user-info">
            <div className="sidebar-user-name" style={{ fontSize: '0.95rem' }}>{currentUser?.name}</div>
            <div className="sidebar-user-handle">@{currentUser?.username}</div>
          </div>
        </div>
      </div>

      {/* Trending Tags */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">🔥 Trending</h3>
        <div>
          {TRENDING_TAGS.map((tag) => (
            <span key={tag} className="sidebar-tag">#{tag}</span>
          ))}
        </div>
      </div>

      {/* Suggested Users */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">👥 Suggested</h3>
        {suggestedUsers.map((user) => {
          const isFollowing = followedUsers.includes(user.id);
          return (
            <div key={user.id} className="sidebar-user-card" id={`sidebar-user-${user.id}`}>
              <img
                className="sidebar-user-avatar"
                src={user.avatar}
                alt={user.name}
              />
              <div className="sidebar-user-info">
                <div className="sidebar-user-name">{user.name}</div>
                <div className="sidebar-user-handle">@{user.username}</div>
              </div>
              <button
                className={`sidebar-follow-btn ${isFollowing ? 'following' : 'follow'}`}
                id={`sidebar-follow-${user.id}`}
                onClick={() => toggleFollow(user.id)}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
          );
        })}

        {suggestedUsers.length === 0 && (
          <p style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem', padding: '12px' }}>
            Loading users...
          </p>
        )}
      </div>
    </aside>
  );
}
