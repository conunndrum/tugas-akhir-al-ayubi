// src/context/AppContext.jsx
// Global state management using React Context + useReducer for the Pinterest-like app

import { createContext, useContext, useReducer, useEffect, useCallback, useMemo } from 'react';
import { generatePosts, generateAvatar } from '../data/posts';

// ─── Context ────────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

// ─── Action Types ───────────────────────────────────────────────────────────────
const ACTIONS = {
  SET_USERS: 'SET_USERS',
  SET_POSTS: 'SET_POSTS',
  TOGGLE_LIKE: 'TOGGLE_LIKE',
  ADD_COMMENT: 'ADD_COMMENT',
  TOGGLE_REPOST: 'TOGGLE_REPOST',
  TOGGLE_FOLLOW: 'TOGGLE_FOLLOW',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  SET_CURRENT_USER: 'SET_CURRENT_USER',
  SET_THEME: 'SET_THEME',
};

// ─── Initial State ──────────────────────────────────────────────────────────────
const initialState = {
  users: [],
  posts: [],
  searchQuery: '',
  currentUser: {
    id: 99,
    name: 'Yubi Mae',
    username: 'yubimae',
    avatar: generateAvatar('yubimae'),
  },
  theme: 'light',
  followedUsers: [],
  isLoading: true,
};

// ─── Reducer ────────────────────────────────────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_USERS:
      return {
        ...state,
        users: action.payload,
      };

    case ACTIONS.SET_POSTS:
      return {
        ...state,
        posts: action.payload,
        isLoading: false,
      };

    case ACTIONS.TOGGLE_LIKE:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload
            ? {
                ...post,
                isLiked: !post.isLiked,
                likes: post.isLiked ? post.likes - 1 : post.likes + 1,
              }
            : post
        ),
      };

    case ACTIONS.ADD_COMMENT:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload.postId
            ? {
                ...post,
                comments: [
                  ...post.comments,
                  {
                    id: `comment-${post.id}-${post.comments.length}`,
                    username: state.currentUser.username,
                    text: action.payload.text,
                    avatar: state.currentUser.avatar,
                    timestamp: Date.now(),
                  },
                ],
              }
            : post
        ),
      };

    case ACTIONS.TOGGLE_REPOST:
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload
            ? {
                ...post,
                isReposted: !post.isReposted,
                repostCount: post.isReposted
                  ? post.repostCount - 1
                  : post.repostCount + 1,
              }
            : post
        ),
      };

    case ACTIONS.TOGGLE_FOLLOW:
      return {
        ...state,
        followedUsers: state.followedUsers.includes(action.payload)
          ? state.followedUsers.filter((id) => id !== action.payload)
          : [...state.followedUsers, action.payload],
      };

    case ACTIONS.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };

    case ACTIONS.SET_CURRENT_USER:
      return {
        ...state,
        currentUser: action.payload,
      };

    case ACTIONS.SET_THEME:
      return {
        ...state,
        theme: action.payload,
      };

    default:
      return state;
  }
}

// ─── Provider Component ─────────────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Fetch users from JSONPlaceholder & generate posts
  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Failed to fetch users');
        const users = await res.json();

        if (cancelled) return;

        // Enrich users with avatars
        const enrichedUsers = users.map((u) => ({
          ...u,
          avatar: generateAvatar(u.username),
        }));

        dispatch({ type: ACTIONS.SET_USERS, payload: enrichedUsers });

        // Generate posts using fetched users
        const posts = generatePosts(enrichedUsers);
        dispatch({ type: ACTIONS.SET_POSTS, payload: posts });
      } catch (err) {
        console.error('AppContext init error:', err);
        // Fallback: generate posts without real users
        if (!cancelled) {
          const fallbackPosts = generatePosts([]);
          dispatch({ type: ACTIONS.SET_POSTS, payload: fallbackPosts });
        }
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  // ─── Action Creators (memoized) ────────────────────────────────────────────
  const toggleLike = useCallback((postId) => {
    dispatch({ type: ACTIONS.TOGGLE_LIKE, payload: postId });
  }, []);

  const addComment = useCallback((postId, text) => {
    if (!text?.trim()) return;
    dispatch({
      type: ACTIONS.ADD_COMMENT,
      payload: { postId, text: text.trim() },
    });
  }, []);

  const toggleRepost = useCallback((postId) => {
    dispatch({ type: ACTIONS.TOGGLE_REPOST, payload: postId });
  }, []);

  const toggleFollow = useCallback((userId) => {
    dispatch({ type: ACTIONS.TOGGLE_FOLLOW, payload: userId });
  }, []);

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: ACTIONS.SET_SEARCH_QUERY, payload: query });
  }, []);

  const setCurrentUser = useCallback((user) => {
    dispatch({ type: ACTIONS.SET_CURRENT_USER, payload: user });
  }, []);

  const toggleTheme = useCallback(() => {
    dispatch({
      type: ACTIONS.SET_THEME,
      payload: state.theme === 'light' ? 'dark' : 'light',
    });
  }, [state.theme]);

  // ─── Filtered posts based on search ────────────────────────────────────────
  const filteredPosts = useMemo(() => {
    if (!state.searchQuery.trim()) return state.posts;
    const q = state.searchQuery.toLowerCase();
    return state.posts.filter(
      (post) =>
        post.caption?.toLowerCase().includes(q) ||
        post.username?.toLowerCase().includes(q) ||
        post.category?.toLowerCase().includes(q) ||
        post.tags?.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [state.posts, state.searchQuery]);

  // ─── Context Value (memoized) ──────────────────────────────────────────────
  const contextValue = useMemo(
    () => ({
      // State
      users: state.users,
      posts: state.posts,
      filteredPosts,
      searchQuery: state.searchQuery,
      currentUser: state.currentUser,
      theme: state.theme,
      followedUsers: state.followedUsers,
      isLoading: state.isLoading,

      // Actions
      toggleLike,
      addComment,
      toggleRepost,
      toggleFollow,
      setSearchQuery,
      setCurrentUser,
      toggleTheme,
    }),
    [
      state.users,
      state.posts,
      filteredPosts,
      state.searchQuery,
      state.currentUser,
      state.theme,
      state.followedUsers,
      state.isLoading,
      toggleLike,
      addComment,
      toggleRepost,
      toggleFollow,
      setSearchQuery,
      setCurrentUser,
      toggleTheme,
    ]
  );

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Custom Hook ────────────────────────────────────────────────────────────────
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an <AppProvider>');
  }
  return context;
}

export default AppContext;
