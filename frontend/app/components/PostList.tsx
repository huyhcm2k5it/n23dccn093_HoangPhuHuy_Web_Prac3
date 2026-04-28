'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import type { Post } from '@/lib/types';
import PostCard from './PostCard';

export default function PostList() {
  const {
    data: posts,
    isLoading,
    isError,
    refetch,
  } = useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn: () => api.get('/api/posts').then((r) => r.data),
  });

  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="glass-card"
            style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div className="skeleton" style={{ height: '20px', width: '60%' }} />
            <div className="skeleton" style={{ height: '14px', width: '30%' }} />
            <div className="skeleton" style={{ height: '60px', width: '100%' }} />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className="glass-card"
        style={{
          padding: '32px', textAlign: 'center',
          border: '1px solid rgba(248,113,113,0.3)',
        }}
      >
        <p style={{ fontSize: '2rem', marginBottom: '8px' }}>⚠️</p>
        <p style={{ color: 'var(--accent-red)', fontWeight: 600, marginBottom: '8px' }}>
          Không thể kết nối backend!
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '16px' }}>
          Hãy đảm bảo backend đang chạy tại{' '}
          <code style={{ color: 'var(--accent-cyan)' }}>localhost:5000</code>
        </p>
        <button
          onClick={() => refetch()}
          id="btn-retry"
          style={{
            padding: '8px 20px', borderRadius: '8px',
            background: 'var(--bg-primary)', border: '1px solid var(--border)',
            color: 'var(--text-primary)', cursor: 'pointer', fontSize: '13px',
          }}
        >
          🔄 Thử lại
        </button>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ fontSize: '3rem', marginBottom: '12px' }}>📭</p>
        <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          Chưa có bài viết nào. Hãy đăng bài đầu tiên!
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          📋 {posts.length} bài viết
        </h2>
        <button
          onClick={() => refetch()}
          id="btn-refresh"
          style={{
            padding: '6px 14px', borderRadius: '8px',
            background: 'transparent', border: '1px solid var(--border)',
            color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer',
            transition: 'color 0.2s, border-color 0.2s',
          }}
        >
          🔄 Làm mới
        </button>
      </div>

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
