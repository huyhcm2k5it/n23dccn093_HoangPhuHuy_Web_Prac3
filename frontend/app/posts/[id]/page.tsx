'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import type { Post } from '@/lib/types';
import CommentSection from '@/app/components/CommentSection';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const postId = Number(params.id);

  const {
    data: post,
    isLoading,
    isError,
  } = useQuery<Post>({
    queryKey: ['post', postId],
    queryFn: () => api.get(`/api/posts/${postId}`).then((r) => r.data),
    enabled: !!postId,
  });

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
            href="/posts"
            style={{
              fontWeight: 600, fontSize: '14px', textDecoration: 'none',
              color: 'var(--text-secondary)',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}
          >
            ← Danh sách bài viết
          </Link>
          <Link
            href="/"
            style={{
              fontWeight: 700, fontSize: '15px', textDecoration: 'none',
              background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}
          >
            Fullstack Blog
          </Link>
        </div>
      </nav>

      <main style={{ maxWidth: '860px', margin: '0 auto', padding: '40px 24px' }}>
        {isLoading && (
          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="skeleton" style={{ height: '32px', width: '70%' }} />
            <div className="skeleton" style={{ height: '16px', width: '30%' }} />
            <div className="skeleton" style={{ height: '120px', width: '100%' }} />
          </div>
        )}

        {isError && (
          <div
            className="glass-card"
            style={{ padding: '40px', textAlign: 'center', border: '1px solid rgba(248,113,113,0.3)' }}
          >
            <p style={{ fontSize: '2rem', marginBottom: '8px' }}>😕</p>
            <p style={{ color: 'var(--accent-red)', fontWeight: 600, marginBottom: '12px' }}>
              Không tìm thấy bài viết
            </p>
            <button
              onClick={() => router.push('/posts')}
              style={{
                padding: '8px 20px', borderRadius: '8px',
                background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                color: 'var(--text-primary)', cursor: 'pointer', fontSize: '13px',
              }}
            >
              ← Quay lại danh sách
            </button>
          </div>
        )}

        {post && (
          <div className="animate-fade-in-up">
            {/* Post Header */}
            <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
              <h1
                style={{
                  fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                  fontWeight: 800, lineHeight: 1.2, marginBottom: '16px',
                  color: 'var(--text-primary)',
                }}
              >
                {post.title}
              </h1>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    padding: '4px 12px', borderRadius: '999px',
                    background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.2)',
                    color: 'var(--accent-cyan)', fontSize: '13px', fontWeight: 500,
                  }}
                >
                  ✍️ {post.author}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '13px', alignSelf: 'center' }}>
                  📅 {new Date(post.createdAt).toLocaleDateString('vi-VN', {
                    weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric',
                  })}
                </span>
              </div>

              <div
                style={{
                  background: 'rgba(15,23,42,0.5)',
                  borderRadius: '12px', padding: '20px',
                  borderLeft: '3px solid var(--accent-cyan)',
                }}
              >
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '15px' }}>
                  {post.content}
                </p>
              </div>
            </div>

            {/* Comments */}
            <div className="glass-card" style={{ padding: '28px' }}>
              <CommentSection postId={postId} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
