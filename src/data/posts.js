// src/data/posts.js
// Generates post data using local images from src/assets

import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';
import img4 from '../assets/img4.jpeg';
import img5 from '../assets/img5.jpeg';
import img6 from '../assets/img6.jpeg';
import img7 from '../assets/img7.jpeg';
import img8 from '../assets/img8.jpeg';
import img9 from '../assets/img9.jpeg';
import img10 from '../assets/img10.jpeg';
import img11 from '../assets/img11.jpeg';

// All local images with metadata
const LOCAL_IMAGES = [
  {
    src: img1,
    caption: 'Shredding the night away 🎸🔥',
    category: 'portrait',
    tags: ['guitar', 'rock', 'shredding', 'vibes', 'punk'],
  },
  {
    src: img2,
    caption: 'Crowd surfing energy is unmatched 🤘',
    category: 'street',
    tags: ['crowdsurf', 'gig', 'punk', 'moshpit', 'energy'],
  },
  {
    src: img3,
    caption: 'Stage dive into the void ⚡',
    category: 'art',
    tags: ['stagedive', 'blackandwhite', 'concert', 'punk', 'underground'],
  },
  {
    src: img4,
    caption: 'Singalong sampai suara abis 🎤',
    category: 'street',
    tags: ['singalong', 'mic', 'punk', 'community', 'raw'],
  },
  {
    src: img5,
    caption: 'Arms wide open, feeling alive 🖤',
    category: 'street',
    tags: ['blackamplifier', 'punk', 'attitude', 'freedom', 'night'],
  },
  {
    src: img6,
    caption: 'Underground vibes, real connections 🎶',
    category: 'art',
    tags: ['underground', 'gig', 'guitar', 'vocalist', 'intimate'],
  },
  {
    src: img7,
    caption: 'BAGIGS scene goes wild 🔥🤟',
    category: 'travel',
    tags: ['bagigs', 'crowdsurf', 'livegig', 'punk', 'stage'],
  },
  {
    src: img8,
    caption: 'Supersonic x 88 Siements crew 🤘❤️',
    category: 'portrait',
    tags: ['supersonic', 'siements', 'crew', 'groupphoto', 'punk'],
  },
  {
    src: img9,
    caption: 'Squad goals setelah gig 📸',
    category: 'portrait',
    tags: ['squad', 'aftergig', 'groupphoto', 'punk', 'friends'],
  },
  {
    src: img10,
    caption: 'Nongkrong malam, cerita panjang ☕🌿',
    category: 'food',
    tags: ['hangout', 'nightlife', 'coffee', 'friends', 'chill'],
  },
  {
    src: img11,
    caption: 'Panggung kecil, semangat besar 🎸🎵',
    category: 'art',
    tags: ['kosmik', 'band', 'livegig', 'guitar', 'stage'],
  },
];

/**
 * Generate a DiceBear avatar URL for a given username.
 */
export function generateAvatar(username) {
  return `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(username)}`;
}

/**
 * Generate posts data using local images and (optionally) fetched users.
 * Distributes the 11 images across posts, cycling through them if more posts are needed.
 */
export function generatePosts(users = []) {
  // We'll create one post per image, plus a few extra by cycling
  const totalPosts = Math.max(LOCAL_IMAGES.length, 20);
  const posts = [];

  const captions = [
    // Extra captions for cycled images
    'Malam ini kita bikin kenangan 🌙',
    'Louder than words 📢🎸',
    'No rules, just rock 🤘',
    'The pit never sleeps 🔥',
    'One mic, one voice, one scene 🎤',
    'Keringat, musik, persaudaraan 💪',
    'Born to be loud 🔊',
    'Dari basement ke panggung besar 🚀',
    'Hidup itu panggung, main terus 🎭',
  ];

  for (let i = 0; i < totalPosts; i++) {
    const imgData = LOCAL_IMAGES[i % LOCAL_IMAGES.length];
    const user = users.length > 0
      ? users[i % users.length]
      : {
          id: i + 1,
          username: `rocker_${i + 1}`,
          name: `Rocker ${i + 1}`,
          avatar: generateAvatar(`rocker_${i + 1}`),
        };

    const isOriginal = i < LOCAL_IMAGES.length;
    const caption = isOriginal
      ? imgData.caption
      : captions[i % captions.length];

    posts.push({
      id: i + 1,
      userId: user.id,
      username: user.username,
      userFullName: user.name,
      avatar: user.avatar,
      imageUrl: imgData.src,
      caption,
      category: imgData.category,
      tags: imgData.tags,
      likes: Math.floor(Math.random() * 500) + 10,
      isLiked: false,
      comments: [],
      repostCount: Math.floor(Math.random() * 50),
      isReposted: false,
      createdAt: Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000),
    });
  }

  return posts;
}
