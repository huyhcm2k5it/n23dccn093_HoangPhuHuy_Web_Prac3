import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fullstack Blog — Trang chủ',
  description:
    'Blog fullstack được xây dựng với NextJS và Express, hỗ trợ đăng bài, bình luận và quản lý nội dung.',
};

const techStack = [
  { label: 'NextJS 15', color: '#f8fafc' },
  { label: 'Express', color: '#4ade80' },
  { label: 'TanStack Query', color: '#f472b6' },
  { label: 'Axios', color: '#22d3ee' },
  { label: 'react-hot-toast', color: '#fbbf24' },
  { label: 'TypeScript', color: '#a78bfa' },
];

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        background: 'var(--gradient-hero)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          maxWidth: '680px',
          width: '100%',
          animation: 'fadeInUp 0.6s ease forwards',
        }}
      >
        {/* Badge */}
        <span
          style={{
            display: 'inline-block',
            padding: '6px 16px',
            borderRadius: '999px',
            border: '1px solid rgba(34,211,238,0.3)',
            background: 'rgba(34,211,238,0.08)',
            color: 'var(--accent-cyan)',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            marginBottom: '24px',
          }}
        >
          Lab 3 — Fullstack Integration
        </span>

        {/* Title */}
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #f8fafc 0%, #22d3ee 50%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Fullstack Blog
        </h1>

        {/* Description */}
        <p
          style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: '520px',
            margin: '0 auto 40px',
            lineHeight: 1.7,
          }}
        >
          Kết nối{' '}
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>NextJS</span>{' '}
          với{' '}
          <span style={{ color: 'var(--accent-purple)', fontWeight: 600 }}>Express</span>.
          Đăng bài, bình luận, xoá bài — đầy đủ CRUD với React Query &amp; Toast.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px' }}>
          <Link
            href="/posts"
            id="btn-view-posts"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 32px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '15px',
              textDecoration: 'none',
              boxShadow: '0 0 20px rgba(34,211,238,0.3)',
            }}
          >
            📝 Xem bài viết
          </Link>

          <a
            href="http://localhost:5000/api/posts"
            target="_blank"
            rel="noreferrer"
            id="btn-view-api"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 32px',
              borderRadius: '12px',
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '15px',
              textDecoration: 'none',
            }}
          >
            🔌 API Backend
          </a>
        </div>

        {/* Tech Stack Pills */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {techStack.map((t) => (
            <span
              key={t.label}
              style={{
                padding: '5px 14px',
                borderRadius: '999px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                color: t.color,
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              {t.label}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
