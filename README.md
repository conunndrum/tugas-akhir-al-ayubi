# 🎸 YubiMaengitar - Galeri Foto Gig Underground ala Pinterest

Halo! Ini project galeri foto ala Pinterest yang isinya foto-foto gig punk rock / underground lokal yang super estetik. Dibangun pake **React + Vite** dengan styling Vanilla CSS.

---

## ⚡ Workflow Aplikasi (Gimana Cara Kerjanya?)

Secara singkat, alur aplikasi ini berjalan kayak gini:

1. **Inisialisasi Data (`AppContext`)**  
   Pas aplikasi pertama kali jalan, context bakal nge-fetch data user dummy dari API JSONPlaceholder. Terus, data user itu digabungin sama foto-foto gig lokal keren yang ada di `src/assets` pake fungsi `generatePosts`.
   
2. **Tampilan Grid Responsif (`MasonryGrid` & `PhotoCard`)**  
   Postingan yang udah digenerate ditampilin dalam bentuk grid ala Pinterest. Jumlah kolomnya bakal otomatis menyesuaikan lebar layar hp/laptop kamu.

3. **Interaksi User**  
   - **Filter & Search:** Bisa filter foto berdasarkan kategori atau nyari pake *search bar* di Navbar.
   - **Like & Double Click:** Bisa nge-like lewat tombol overlay atau langsung *double-click* di fotonya (bakal muncul animasi jantung pecah!).
   - **Detail Modal (`PhotoModal`):** Klik fotonya buat buka modal detail, follow user, atau nambahin komentar baru.

---

## 🎣 Highlight React Hooks yang Dipakai (Plus Bocoran Kodenya!)

Biar makin mantap, ini penjelasan detail beserta potongan kode asli dari aplikasi kita biar keliatan gimana hook-hook ini bekerja di balik layar:

### 1. `useAppContext()` (Custom Hook)
Biar gak kena penyakit *prop drilling* (ngirim data lewat props berkali-kali), kita buat custom hook ini di `AppContext.jsx`. Jadi, komponen tinggal panggil hook ini buat ambil data/action global.
```jsx
// src/context/AppContext.jsx
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an <AppProvider>');
  }
  return context;
}
```
*Cara pakainya di komponen lain:*
```jsx
const { posts, toggleLike } = useAppContext();
```

---

### 2. `useReducer`
State di aplikasi kita cukup kompleks karena ada aksi like, tambah komen, follow, hingga toggle tema dark mode. Makanya kita serahin urusannya ke `useReducer` biar logic *update* state-nya terpusat.
```jsx
// src/context/AppContext.jsx
const [state, dispatch] = useReducer(appReducer, initialState);

// Contoh dispatch action saat user nge-like foto
case ACTIONS.TOGGLE_LIKE:
  return {
    ...state,
    posts: state.posts.map((post) =>
      post.id === action.payload
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ),
  };
```

---

### 3. `useMemo`
Pas ngetik pencarian di search bar, kita gak mau React nge-filter postingan berulang-ulang secara mubazir yang bikin aplikasi ngadat. Dengan `useMemo`, filter data cuma bakal jalan kalau postingan asli atau teks pencarian (`searchQuery`) berubah.
```jsx
// src/context/AppContext.jsx
const filteredPosts = useMemo(() => {
  if (!state.searchQuery.trim()) return state.posts;
  const q = state.searchQuery.toLowerCase();
  return state.posts.filter(
    (post) =>
      post.caption?.toLowerCase().includes(q) ||
      post.username?.toLowerCase().includes(q) ||
      post.category?.toLowerCase().includes(q)
  );
}, [state.posts, state.searchQuery]);
```

---

### 4. `useCallback`
Fungsi action global dibungkus pake `useCallback` supaya referensi memorinya stabil dan gak bikin komponen anak re-render sia-sia setiap kali parent komponen nge-render ulang.
```jsx
// src/context/AppContext.jsx
const toggleLike = useCallback((postId) => {
  dispatch({ type: ACTIONS.TOGGLE_LIKE, payload: postId });
}, []);
```

---

### 5. `useRef`
`useRef` kita pakai buat megang referensi DOM langsung atau nilai mutable yang gak memicu re-render saat nilainya berubah:
* **Auto-focus** kolom komentar pas modal kebuka:
  ```jsx
  // src/components/PhotoModal.jsx
  const commentInputRef = useRef(null);
  useEffect(() => {
    setTimeout(() => commentInputRef.current?.focus(), 350);
  }, []);
  ```
* **Deteksi Double Tap/Click** buat like foto di mobile/desktop:
  ```jsx
  // src/components/PhotoCard.jsx
  const lastTapRef = useRef(0);
  const handleCardClick = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      handleDoubleClick(); // Like foto!
    } else {
      lastTapRef.current = now;
      // ... handle single click biasa
    }
  };
  ```

---

### 6. `useEffect`
Hook wajib buat nge-handle *side-effects* di luar kendali render React:
* **Keyboard Shortcut `Ctrl + K`** buat langsung fokus ke kolom pencarian:
  ```jsx
  // src/components/Navbar.jsx
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  ```
* **Body Scroll Lock** biar halaman web di belakang gak ikutan geser pas modal detail lagi kebuka:
  ```jsx
  // src/components/PhotoModal.jsx
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);
  ```
