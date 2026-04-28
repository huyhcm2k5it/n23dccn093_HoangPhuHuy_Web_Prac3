require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_PATH = path.join(__dirname, 'data.json');

// ─── Middleware ────────────────────────────────────────────────────
app.use(
  cors({
    origin: 'http://localhost:3000', // chỉ cho phép NextJS
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
  })
);
app.use(express.json());

// Middleware log request
app.use((req, _, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ─── Helpers đọc / ghi file JSON ─────────────────────────────────
async function readData() {
  const raw = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

async function writeData(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
}

// ─── Routes: Posts ────────────────────────────────────────────────

// GET /api/posts — Lấy danh sách bài viết
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await readData();
    // Trả về posts không kèm comments để giảm tải
    const postsWithCount = posts.map(({ comments, ...rest }) => ({
      ...rest,
      commentCount: (comments || []).length,
    }));
    res.json(postsWithCount);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi đọc dữ liệu' });
  }
});

// GET /api/posts/:id — Lấy chi tiết một bài viết
app.get('/api/posts/:id', async (req, res) => {
  try {
    const posts = await readData();
    const post = posts.find((p) => p.id === Number(req.params.id));
    if (!post) return res.status(404).json({ error: 'Không tìm thấy bài viết' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi đọc dữ liệu' });
  }
});

// POST /api/posts — Tạo bài viết mới
app.post('/api/posts', async (req, res) => {
  try {
    console.log('Body nhận được:', req.body);
    const { title, content, author } = req.body;

    if (!title || !content || !author)
      return res.status(400).json({ error: 'Thiếu dữ liệu: title, content, author là bắt buộc' });

    const posts = await readData();
    const newPost = {
      id: Date.now(),
      title,
      content,
      author,
      createdAt: new Date().toISOString(),
      comments: [],
    };
    posts.push(newPost);
    await writeData(posts);
    res.status(201).json(newPost);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// PUT /api/posts/:id — Cập nhật bài viết
app.put('/api/posts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const posts = await readData();
    const index = posts.findIndex((p) => p.id === id);
    if (index === -1)
      return res.status(404).json({ error: 'Không tìm thấy bài viết' });

    posts[index] = { ...posts[index], ...req.body, id }; // bảo toàn id
    await writeData(posts);
    res.json(posts[index]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// DELETE /api/posts/:id — Xoá bài viết
app.delete('/api/posts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const posts = await readData();
    const index = posts.findIndex((p) => p.id === id);
    if (index === -1)
      return res.status(404).json({ error: 'Không tìm thấy bài viết' });

    posts.splice(index, 1);
    await writeData(posts);
    res.json({ message: 'Đã xoá thành công' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// ─── Routes: Comments ─────────────────────────────────────────────

// GET /api/posts/:id/comments — Lấy danh sách comment
app.get('/api/posts/:id/comments', async (req, res) => {
  try {
    const posts = await readData();
    const post = posts.find((p) => p.id === Number(req.params.id));
    if (!post) return res.status(404).json({ error: 'Không tìm thấy bài viết' });
    res.json(post.comments || []);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi đọc dữ liệu' });
  }
});

// POST /api/posts/:id/comments — Thêm comment
app.post('/api/posts/:id/comments', async (req, res) => {
  try {
    const { author, content } = req.body;
    if (!author || !content)
      return res.status(400).json({ error: 'Thiếu author hoặc content' });

    const posts = await readData();
    const index = posts.findIndex((p) => p.id === Number(req.params.id));
    if (index === -1)
      return res.status(404).json({ error: 'Không tìm thấy bài viết' });

    const newComment = {
      id: Date.now(),
      author,
      content,
      createdAt: new Date().toISOString(),
    };
    if (!posts[index].comments) posts[index].comments = [];
    posts[index].comments.push(newComment);
    await writeData(posts);
    res.status(201).json(newComment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// DELETE /api/comments/:commentId — Xoá comment
app.delete('/api/comments/:commentId', async (req, res) => {
  try {
    const commentId = Number(req.params.commentId);
    const posts = await readData();
    let found = false;

    for (const post of posts) {
      if (!post.comments) continue;
      const idx = post.comments.findIndex((c) => c.id === commentId);
      if (idx !== -1) {
        post.comments.splice(idx, 1);
        found = true;
        break;
      }
    }

    if (!found) return res.status(404).json({ error: 'Không tìm thấy bình luận' });
    await writeData(posts);
    res.json({ message: 'Đã xoá bình luận' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// ─── Start Server ─────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Backend chạy tại http://localhost:${PORT}`);
  console.log(`📁 Dữ liệu lưu tại: ${DATA_PATH}`);
});
