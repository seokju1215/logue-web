import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import ProfilePage from './pages/ProfilePage'
import BookPostPage from './pages/BookPostPage'
import MyPostsPage from './pages/MyPostsPage'
import PostDetailPage from './pages/PostDetailPage'
import BookDetailPage from './pages/BookDetailPage'
import HomePage from './pages/HomePage'

// 루트(회사 소개) 화면은 데스크톱에서도 400px 모바일 프레임 없이 전체 너비로 표시
function AppLayout({ children }) {
  const { pathname } = useLocation()
  const className = pathname === '/' ? 'app-container app-container--full' : 'app-container'
  return <div className={className}>{children}</div>
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/u/:username" element={<ProfilePage />} />
          <Route path="/:username" element={<ProfilePage />} />
          <Route path="/u/:username/book/:bookId" element={<BookPostPage />} />
          <Route path="/:username/book/:bookId" element={<BookPostPage />} />
          <Route path="/:username/posts" element={<MyPostsPage />} />
          <Route path="/post/:postId" element={<PostDetailPage />} />
          <Route path="/book/:bookId" element={<BookDetailPage />} />
        </Routes>
      </AppLayout>
    </Router>
  )
}

export default App
