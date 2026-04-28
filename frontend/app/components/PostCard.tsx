'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '@/lib/api';
import type { Post, PostFormData } from '@/lib/types';

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<PostFormData>({
    title: post.title,
    content: post.content,
    author: post.author,
  });

  // ── Xoá bài viết ────────────────────────────────────────────
  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/api/posts/${id}`).then((r) => r.data),
    onSuccess: () => {
      // Optimistic update: xoá khỏi cache ngay, không cần F5
      queryClient.setQueryData<Post[]>(['posts'], (old) =>
        old ? old.filter((p) => p.id !== post.id) : []
      );
      toast.success('Đã xoá bài viết', { icon: '🗑️' });
    },
    onError: () => {
      toast.error('Xoá thất bại, thử lại!');
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  // ── Cập nhật bài viết ────────────────────────────────────────
  const updateMutation = useMutation({
    mutationFn: (data: PostFormData) =>
      api.put(`/api/posts/${post.id}`, data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      setIsEditing(false);
      toast.success('Cập nhật thành công!');
    },
    onError: () => toast.error('Cập nhật thất bại!'),
  });

  const handleDelete = () => {
    // 1. Xác nhận người dùng
    if (!confirm('Bạn chắc chắn muốn xoá bài viết này?')) return;
    // 2. Gọi API xoá
    deleteMutation.mutate(post.id);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(editData);
  };

  const formattedDate = new Date(post.createdAt).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const inputStyle: React.CSSProperties = {
    background: '#0f172a',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '10px 14px',
    color: 'var(--text-primary)',
    fontSize: '14px',
    outline: 'none',
    width: '100%',
  };

  return (
    <article
      className="glass-card"
      style={{
        padding: '24px',
        transition: 'transform 0.2s, border-color 0.2s',
        animation: 'fadeInUp 0.4s ease forwards',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hover)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
      }}
    >
      {isEditing ? (
        /* ─── Inline Edit Form ─── */
        <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            id={`edit-title-${post.id}`}
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            required
            placeholder="Tiêu đề"
            style={inputStyle}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
          />
          <textarea
            id={`edit-content-${post.id}`}
            value={editData.content}
            onChange={(e) => setEditData({ ...editData, content: e.target.value })}
            required
            rows={3}
            placeholder="Nội dung"
            style={{ ...inputStyle, resize: 'vertical' }}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-cyan)')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="submit"
              id={`btn-save-${post.id}`}
              disabled={updateMutation.isPending}
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
                color: '#0f172a',
                fontWeight: 600,
                fontSize: '13px',
                border: 'none',
                cursor: 'pointer',
                opacity: updateMutation.isPending ? 0.6 : 1,
              }}
            >
              {updateMutation.isPending ? 'Đang lưu...' : '✅ Lưu'}
            </button>
            <button
              type="button"
              id={`btn-cancel-${post.id}`}
              onClick={() => {
                setIsEditing(false);
                setEditData({ title: post.title, content: post.content, author: post.author });
              }}
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                background: 'var(--bg-primary)',
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '13px',
                border: '1px solid var(--border)',
                cursor: 'pointer',
              }}
            >
              Huỷ
            </button>
          </div>
        </form>
      ) : (
        /* ─── Display Mode ─── */
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <h2
              style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                marginBottom: '6px',
                color: 'var(--text-primary)',
                lineHeight: 1.3,
              }}
            >
              {post.title}
            </h2>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '10px', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--accent-cyan)', fontSize: '13px', fontWeight: 500 }}>
                ✍️ {post.author}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>📅 {formattedDate}</span>
              {post.commentCount !== undefined && (
                <span style={{ color: 'var(--accent-purple)', fontSize: '12px', fontWeight: 500 }}>
                  💬 {post.commentCount} bình luận
                </span>
              )}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6 }}>
              {post.content}
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <a
              href={`/posts/${post.id}`}
              id={`btn-detail-${post.id}`}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--accent-cyan)',
                fontSize: '12px',
                fontWeight: 500,
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              💬 Chi tiết
            </a>
            <button
              onClick={() => setIsEditing(true)}
              id={`btn-edit-${post.id}`}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--accent-purple)',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              ✏️ Sửa
            </button>
            <button
              onClick={handleDelete}
              id={`btn-delete-${post.id}`}
              disabled={deleteMutation.isPending}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                background: 'transparent',
                border: '1px solid rgba(248,113,113,0.3)',
                color: 'var(--accent-red)',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
                opacity: deleteMutation.isPending ? 0.5 : 1,
              }}
            >
              🗑️ Xoá
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
