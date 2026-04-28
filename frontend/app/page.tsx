import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fullstack Blog — Trang chủ',
  description: 'Blog fullstack được xây dựng với NextJS và Express, hỗ trợ đăng bài, bình luận và quản lý nội dung.',
};

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: 'var(--gradient-hero)' }}>
      {/* Hero Glow */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '600px',
            height: '600px',
            background:
              'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      </div>

      <div className="relative text-center max-w-3xl mx-auto animate-fade-in-up">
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

        <p
          style={{
            fontSize: '1.125rem',
            color: 'var(--text-secondary)',
            marginBottom: '40px',
            maxWidth: '560px',
            margin: '0 auto 40px',
          }}
        >
          Kết nối{' '}
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>NextJS</span>{' '}
          với{' '}
          <span style={{ color: 'var(--accent-purple)', fontWeight: 600 }}>Express</span>
          . Đăng bài, bình luận, xoá bài — đầy đủ CRUD với React Query & Toast.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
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
              transition: 'transform 0.2s, box-shadow 0.2s',
              boxShadow: '0 0 20px rgba(34,211,238,0.3)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLElement).style.boxShadow =
                '0 8px 30px rgba(34,211,238,0.4)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow =
                '0 0 20px rgba(34,211,238,0.3)';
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
              transition: 'border-color 0.2s, color 0.2s',
            }}
          >
            🔌 API Backend
          </a>
        </div>

        {/* Tech Stack */}
        <div
          className="flex gap-3 justify-center flex-wrap mt-12"
          style={{ flexWrap: 'wrap' }}
        >
          {[
            { label: 'NextJS 15', color: '#f8fafc' },
            { label: 'Express', color: '#4ade80' },
            { label: 'TanStack Query', color: '#f472b6' },
            { label: 'Axios', color: '#22d3ee' },
            { label: 'react-hot-toast', color: '#fbbf24' },
            { label: 'TypeScript', color: '#a78bfa' },
          ].map((t) => (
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
