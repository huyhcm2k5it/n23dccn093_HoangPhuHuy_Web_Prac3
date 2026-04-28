import type { Metadata } from 'next';
import PostForm from '../components/PostForm';
import PostList from '../components/PostList';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Danh sách bài viết — Fullstack Blog',
  description: 'Quản lý bài viết: đăng mới, chỉnh sửa, xoá và đọc chi tiết bài viết.',
};

export default function PostsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Navbar */}
      <nav
        style={{
          position: 'sticky', top: 0, zIndex: 50,
          background: 'rgba(15,23,42,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          padding: '0 24px',
        }}
      >
        <div
          style={{
            maxWidth: '860px', margin: '0 auto',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            height: '60px',
          }}
        >
          <Link
            href="/"
            style={{
              fontWeight: 700, fontSize: '15px', textDecoration: 'none',
              background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}
          >
            ← Fullstack Blog
          </Link>
          <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
            NextJS + Express
          </span>
        </div>
      </nav>

      {/* Main Content */}
      <main
        style={{
          maxWidth: '860px', margin: '0 auto',
          padding: '40px 24px',
        }}
      >
        <div style={{ marginBottom: '32px' }}>
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 800, marginBottom: '8px',
              background: 'linear-gradient(135deg, #f8fafc, #22d3ee)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}
          >
            📝 Bài viết
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            Đăng bài, chỉnh sửa, xoá và xem bình luận — dữ liệu được lưu vào file JSON.
          </p>
        </div>

        <PostForm />
        <PostList />
      </main>
    </div>
  );
}
