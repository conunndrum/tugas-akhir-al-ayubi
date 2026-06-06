import React, { useState } from 'react';
import { useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import MasonryGrid from './components/MasonryGrid';
import PhotoModal from './components/PhotoModal';
import UserSidebar from './components/UserSidebar';
import FloatingActions from './components/FloatingActions';
import './App.css';

export default function App() {
  const { posts } = useAppContext();
  const [selectedPostId, setSelectedPostId] = useState(null);

  // Always get latest post data from context
  const selectedPost = selectedPostId
    ? posts.find((p) => p.id === selectedPostId) || null
    : null;

  const handleOpenModal = (post) => {
    setSelectedPostId(post.id);
  };

  const handleCloseModal = () => {
    setSelectedPostId(null);
  };

  return (
    <div className="app">
      <Navbar />

      <div className="app-content">
        <main className="main-content">
          <MasonryGrid onOpenModal={handleOpenModal} />
        </main>

        <UserSidebar />
      </div>

      {selectedPost && (
        <PhotoModal
          post={selectedPost}
          onClose={handleCloseModal}
        />
      )}

      <FloatingActions />
    </div>
  );
}
