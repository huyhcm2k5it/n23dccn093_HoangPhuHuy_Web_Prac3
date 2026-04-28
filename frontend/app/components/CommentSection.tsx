'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/api';
import type { Comment, CommentFormData } from '@/lib/types';

interface Props {
  postId: number;
}

export default function CommentSection({ postId }: Props) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<CommentFormData>({ author: '', content: '' });

  const queryKey = ['comments', postId];

  // ─── Fetch comments ────────────────────────────────────────
  const { data: comments, isLoading } = useQuery<Comment[]>({
    queryKey,
    queryFn: () => api.get(`/api/posts/${postId}/comments`).then((r) => r.data),
  });

  // ─── Thêm comment ─────────────────────────────────────────
  const addMutation = useMutation({
    mutationFn: (data: CommentFormData) =>
      api.post(`/api/posts/${postId}/comments`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      setForm({ author: '', content: '' });
      toast.success('Đã thêm bình luận! 💬');
    },
    onError: (err: any) => toast.error(err.response?.data?.error || 'Thêm bình luận thất bại!'),
  });

  // ─── Xoá comment ──────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: (commentId: number) =>
      api.delete(`/api/comments/${commentId}`).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Đã xoá bình luận', { icon: '🗑️' });
    },
    onError: () => toast.error('Xoá bình luận thất bại!'),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMutation.mutate(form);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: '#0f172a',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '10px 14px',
    color: 'var(--text-primary)',
    fontSize: '13px',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <section>
      <h2
        style={{
          fontSize: '1rem',
          fontWeight: 700,
          marginBottom: '16px',
          color: 'var(--text-secondary)',
          borderBottom: '1px solid var(--border)',
          paddingBottom: '12px',
        }}
      >
        💬 Bình luận {comments && `(${comments.length})`}
      </h2>

      {/* ── Form thêm comment ── */}
      <form
        onSubmit={handleSubmit}
        className="glass-card"
        style={{
          padding: '20px',
          marginBottom: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <input
          id={`comment-author-${postId}`}
          placeholder="Tên của bạn *"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          required
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
          onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
        />
        <textarea
          id={`comment-content-${postId}`}
          placeholder="Nội dung bình luận *"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
          rows={2}
          style={{ ...inputStyle, resize: 'vertical' }}
          onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
          onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
        />
        <button
          id={`btn-add-comment-${postId}`}
          type="submit"
          disabled={addMutation.isPending}
          style={{
            alignSelf: 'flex-start',
            padding: '8px 20px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
            color: '#0f172a',
            fontWeight: 600,
            fontSize: '13px',
            border: 'none',
            cursor: addMutation.isPending ? 'not-allowed' : 'pointer',
            opacity: addMutation.isPending ? 0.7 : 1,
          }}
        >
          {addMutation.isPending ? '⏳ Đang gửi...' : '💬 Gửi bình luận'}
        </button>
      </form>

      {/* ── Danh sách comment ── */}
      {isLoading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[1, 2].map((i) => (
            <div key={i} className="glass-card" style={{ padding: '16px' }}>
              <div className="skeleton" style={{ height: '12px', width: '25%', marginBottom: '8px' }} />
              <div className="skeleton" style={{ height: '40px', width: '100%' }} />
            </div>
          ))}
        </div>
      ) : comments && comments.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {comments.map((c) => (
            <div
              key={c.id}
              className="glass-card"
              style={{
                padding: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                animation: 'fadeInUp 0.3s ease forwards',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '6px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '13px' }}>
                    👤 {c.author}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
                    {new Date(c.createdAt).toLocaleString('vi-VN')}
                  </span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>
                  {c.content}
                </p>
              </div>
              <button
                id={`btn-delete-comment-${c.id}`}
                onClick={() => deleteMutation.mutate(c.id)}
                disabled={deleteMutation.isPending}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  background: 'transparent',
                  border: '1px solid rgba(248,113,113,0.2)',
                  color: 'var(--accent-red)',
                  fontSize: '11px',
                  cursor: 'pointer',
                  marginLeft: '12px',
                  flexShrink: 0,
                  opacity: deleteMutation.isPending ? 0.5 : 1,
                }}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: 'center',
            padding: '24px',
            color: 'var(--text-muted)',
            fontSize: '14px',
          }}
        >
          Chưa có bình luận nào. Hãy là người đầu tiên! 😊
        </div>
      )}
    </section>
  );
}
