'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/api';
import type { PostFormData } from '@/lib/types';

export default function PostForm() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<PostFormData>({ title: '', content: '', author: '' });

  const createMutation = useMutation({
    mutationFn: (data: PostFormData) => api.post('/api/posts', data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      setForm({ title: '', content: '', author: '' });
      toast.success('Đăng bài thành công! 🎉');
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.error || 'Đăng bài thất bại!');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dùng toast.promise để hiển thị loading → success/error tự động
    toast.promise(
      api.post('/api/posts', form).then((r) => {
        queryClient.invalidateQueries({ queryKey: ['posts'] });
        setForm({ title: '', content: '', author: '' });
        return r.data;
      }),
      {
        loading: 'Đang lưu bài viết...',
        success: 'Đăng bài thành công! 🎉',
        error: (err) => err.response?.data?.error || 'Đăng bài thất bại!',
      }
    );
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: '#0f172a',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <div
      className="glass-card"
      style={{ padding: '28px', marginBottom: '32px' }}
    >
      <h2
        style={{
          fontSize: '1.125rem', fontWeight: 700, marginBottom: '20px',
          background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}
      >
        ✏️ Đăng bài viết mới
      </h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <input
          id="input-title"
          type="text"
          placeholder="Tiêu đề bài viết *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
          onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
        />

        <textarea
          id="input-content"
          placeholder="Nội dung bài viết *"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
          rows={4}
          style={{ ...inputStyle, resize: 'vertical' }}
          onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
          onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
        />

        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            id="input-author"
            type="text"
            placeholder="Tên tác giả *"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            required
            style={{ ...inputStyle, flex: 1 }}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
          />

          <button
            id="btn-submit-post"
            type="submit"
            disabled={createMutation.isPending}
            style={{
              padding: '12px 28px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '14px',
              border: 'none',
              cursor: createMutation.isPending ? 'not-allowed' : 'pointer',
              opacity: createMutation.isPending ? 0.7 : 1,
              transition: 'transform 0.2s, opacity 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            {createMutation.isPending ? '⏳ Đang đăng...' : '🚀 Đăng bài'}
          </button>
        </div>
      </form>
    </div>
  );
}
