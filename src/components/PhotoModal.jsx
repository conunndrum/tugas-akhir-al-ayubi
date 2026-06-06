import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

export default function PhotoModal({ post, onClose }) {
  const { toggleLike, toggleRepost, toggleFollow, addComment, followedUsers, currentUser } = useAppContext();
  const [newComment, setNewComment] = useState('');
  const commentInputRef = useRef(null);
  const backdropRef = useRef(null);
  const commentsEndRef = useRef(null);

  const isFollowing = followedUsers.includes(post.userId);

  // Auto-focus comment input on mount
  useEffect(() => {
    const timer = setTimeout(() => commentInputRef.current?.focus(), 350);
    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Scroll to bottom when new comment added
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [post.comments?.length]);

  const handleBackdropClick = (e) => {
    if (e.target === backdropRef.current) onClose?.();
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addComment(post.id, newComment.trim());
    setNewComment('');
    commentInputRef.current?.focus();
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'Baru aja';
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Baru aja';
    if (minutes < 60) return `${minutes}m lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}j lalu`;
    const days = Math.floor(hours / 24);
    return `${days}h lalu`;
  };

  if (!post) return null;

  return (
    <div
      className="modal-backdrop"
      id="photo-modal-backdrop"
      ref={backdropRef}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Photo detail"
    >
      <div className="modal-content" id="photo-modal">
        <button
          className="modal-close"
          id="photo-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Left: Image */}
        <div className="modal-image-section">
          <img
            className="modal-image"
            src={post.imageUrl}
            alt={post.caption || 'Photo'}
          />
        </div>

        {/* Right: Details */}
        <div className="modal-details">
          {/* User Info */}
          <header className="modal-user-header">
            <img
              className="modal-user-avatar"
              src={post.avatar}
              alt={post.username}
            />
            <div className="modal-user-info">
              <div className="modal-user-name">{post.userFullName || post.username}</div>
              <div className="modal-user-handle">@{post.username}</div>
            </div>
            <button
              className={`modal-follow-btn ${isFollowing ? 'following' : 'follow'}`}
              id="photo-modal-follow-btn"
              onClick={() => toggleFollow(post.userId)}
            >
              {isFollowing ? 'Following' : '➕ Follow'}
            </button>
          </header>

          {/* Caption */}
          {post.caption && <p className="modal-caption">{post.caption}</p>}

          {/* Action Buttons */}
          <div className="modal-actions">
            <button
              className={`modal-action-btn ${post.isLiked ? 'liked' : ''}`}
              id="photo-modal-like-btn"
              onClick={() => toggleLike(post.id)}
            >
              <span className="action-icon">{post.isLiked ? '♥' : '♡'}</span>
              Like
            </button>
            <button
              className={`modal-action-btn ${post.isReposted ? 'reposted' : ''}`}
              id="photo-modal-repost-btn"
              onClick={() => toggleRepost(post.id)}
            >
              <span className="action-icon">🔄</span>
              Repost
            </button>
            <button className="modal-action-btn" id="photo-modal-share-btn">
              <span className="action-icon">↗</span>
              Share
            </button>
            <button className="modal-action-btn" id="photo-modal-save-btn">
              <span className="action-icon">🔖</span>
              Save
            </button>
          </div>

          {/* Stats */}
          <div className="modal-stats">
            <span><strong>{post.likes}</strong> likes</span>
            <span><strong>{post.repostCount}</strong> reposts</span>
            <span><strong>{post.comments?.length || 0}</strong> comments</span>
          </div>

          {/* Comments */}
          <div className="modal-comments" id="photo-modal-comments">
            {post.comments?.length === 0 && (
              <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '20px', fontSize: '0.85rem' }}>
                Belum ada komentar. Jadi yang pertama! 💬
              </p>
            )}
            {post.comments?.map((comment) => (
              <div key={comment.id} className="comment-item">
                <img
                  className="comment-avatar"
                  src={comment.avatar}
                  alt={comment.username}
                />
                <div className="comment-body">
                  <span className="comment-username">{comment.username}</span>
                  <p className="comment-text">{comment.text}</p>
                  <span className="comment-time">{formatTime(comment.timestamp)}</span>
                </div>
              </div>
            ))}
            <div ref={commentsEndRef} />
          </div>

          {/* Add Comment */}
          <form className="modal-comment-input" id="photo-modal-comment-form" onSubmit={handleAddComment}>
            <input
              ref={commentInputRef}
              id="photo-modal-comment-input"
              type="text"
              placeholder="Tulis komentar..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              aria-label="Tulis komentar"
            />
            <button
              className="modal-comment-send"
              id="photo-modal-comment-submit"
              type="submit"
              disabled={!newComment.trim()}
            >
              Kirim
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
