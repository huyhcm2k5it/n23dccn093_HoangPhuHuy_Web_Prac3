# Lab 3 — Fullstack Blog: NextJS + Express

> **MSSV:** N23DCCN093 | **Họ tên:** Hoàng Phú Huy

Ứng dụng blog fullstack kết nối **NextJS 15** (frontend) với **Express** (backend) thực hiện đầy đủ CRUD bài viết và bình luận.

---

## 📁 Cấu trúc dự án

```
fullstack-blog/
├── backend/
│   ├── server.js        # Express server (CORS, routes, file I/O)
│   ├── data.json        # Persistent storage (thay thế DB)
│   ├── .env             # PORT=5000
│   └── package.json
└── frontend/
    ├── app/
    │   ├── layout.tsx           # Root layout (Toaster, QueryProvider)
    │   ├── page.tsx             # Hero homepage
    │   ├── globals.css          # Design system, dark theme, animations
    │   ├── components/
    │   │   ├── PostCard.tsx     # Card bài viết (inline edit, delete)
    │   │   ├── PostForm.tsx     # Form đăng bài (toast.promise)
    │   │   ├── PostList.tsx     # Danh sách (skeleton, error, empty state)
    │   │   └── CommentSection.tsx # Bình luận (add/delete)
    │   └── posts/
    │       ├── page.tsx         # /posts — Trang danh sách bài viết
    │       └── [id]/page.tsx    # /posts/:id — Chi tiết + bình luận
    ├── lib/
    │   ├── api.ts               # Axios instance (interceptors)
    │   ├── types.ts             # TypeScript interfaces
    │   └── QueryProvider.tsx    # TanStack Query client
    └── next.config.ts           # Proxy rewrites → localhost:5000
```

---

## 🚀 Chạy dự án

**Terminal 1 — Backend:**
```bash
cd backend
npm install
node server.js
# → http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

---

## ✅ Checklist Lab 3

| Yêu cầu | Trạng thái |
|---|---|
| Backend chạy port 5000, có GET / POST / DELETE `/api/posts` | ✅ |
| Frontend gọi API thành công, không lỗi CORS | ✅ |
| Form đăng bài hoạt động, danh sách tự cập nhật | ✅ |
| Nút Xoá hoạt động, danh sách tự cập nhật (không cần F5) | ✅ |
| Toast khi đăng bài, xoá, lỗi | ✅ |
| Không lỗi đỏ Console | ✅ |

## 🌟 Nâng cao

| Tính năng | Trạng thái |
|---|---|
| PUT `/api/posts/:id` — Sửa bài viết (inline edit) | ✅ |
| TanStack React Query (cache, invalidate, staleTime) | ✅ |
| Lưu dữ liệu vào `data.json` (persist sau restart) | ✅ |
| Hệ thống bình luận: thêm / xoá comment | ✅ |
| Trang `/posts/:id` với chi tiết bài viết + bình luận | ✅ |

---

## 🛠️ Công nghệ

- **Frontend:** NextJS 15, TypeScript, TailwindCSS, TanStack Query v5, Axios, react-hot-toast
- **Backend:** Node.js, Express, CORS, dotenv, fs.promises
- **Storage:** JSON file (data.json)
