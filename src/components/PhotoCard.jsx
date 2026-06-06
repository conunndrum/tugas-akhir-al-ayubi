import React, { useState, useRef, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';

export default function PhotoCard({ post, onOpenModal }) {
  const { toggleLike, toggleRepost } = useAppContext();
  const [isHovered, setIsHovered] = useState(false);
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  const imgRef = useRef(null);
  const lastTapRef = useRef(0);

  const handleDoubleClick = useCallback(() => {
    if (!post.isLiked) {
      toggleLike(post.id);
    }
    setShowHeartAnim(true);
    setTimeout(() => setShowHeartAnim(false), 900);
  }, [post.isLiked, post.id, toggleLike]);

  const handleLikeToggle = useCallback(
    (e) => {
      e.stopPropagation();
      toggleLike(post.id);
    },
    [post.id, toggleLike]
  );

  const handleRepostToggle = useCallback(
    (e) => {
      e.stopPropagation();
      toggleRepost(post.id);
    },
    [post.id, toggleRepost]
  );

  const handleCardClick = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      handleDoubleClick();
    } else {
      lastTapRef.current = now;
      setTimeout(() => {
        if (Date.now() - lastTapRef.current >= 280) {
          onOpenModal?.(post);
        }
      }, 310);
    }
  };

  return (
    <article
      className="photo-card"
      id={`photo-card-${post.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-label={`Photo by ${post.username}`}
    >
      <div className="photo-card-image-wrapper">
        <img
          ref={imgRef}
          className="photo-card-image"
          src={post.imageUrl}
          alt={post.caption || 'Photo'}
          loading="lazy"
        />

        {showHeartAnim && (
          <div className="heart-burst" aria-hidden="true">
            ♥
          </div>
        )}

        <div className="photo-card-overlay" style={{ opacity: isHovered ? 1 : 0 }}>
          <div className="photo-card-overlay-top">
            <button
              className={`photo-card-overlay-btn ${post.isLiked ? 'liked' : ''}`}
              id={`photo-card-like-${post.id}`}
              onClick={handleLikeToggle}
              aria-label={post.isLiked ? 'Unlike' : 'Like'}
            >
              {post.isLiked ? '♥' : '♡'}
            </button>
            <button
              className="photo-card-overlay-btn"
              id={`photo-card-comment-${post.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal?.(post);
              }}
              aria-label="Comment"
            >
              💬
            </button>
            <button
              className={`photo-card-overlay-btn ${post.isReposted ? 'reposted' : ''}`}
              id={`photo-card-repost-${post.id}`}
              onClick={handleRepostToggle}
              aria-label="Repost"
            >
              🔄
            </button>
            <button
              className="photo-card-overlay-btn"
              id={`photo-card-save-${post.id}`}
              onClick={(e) => e.stopPropagation()}
              aria-label="Save"
            >
              🔖
            </button>
          </div>

          <div className="photo-card-overlay-bottom">
            <span className="photo-card-category">{post.category}</span>
          </div>
        </div>
      </div>

      <div className="photo-card-info">
        <div className="photo-card-user">
          <img
            className="photo-card-avatar"
            src={post.avatar}
            alt={post.username}
          />
          <span className="photo-card-username">{post.username}</span>
        </div>
        <div className="photo-card-stats">
          <span className={`photo-card-stat ${post.isLiked ? 'liked-stat' : ''}`}>
            {post.isLiked ? '♥' : '♡'} {post.likes}
          </span>
          <span className="photo-card-stat">💬 {post.comments?.length ?? 0}</span>
        </div>
      </div>
    </article>
  );
}
