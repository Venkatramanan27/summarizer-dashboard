import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getPreview } from './metadata.js';
import { summarizeFromUrl } from './summarizer.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// GET /api/ingest?url=https://...
app.get('/api/ingest', async (req, res) => {
  try {
    const url = (req.query.url || '').toString().trim();
    if (!url || !/^https?:\/\//i.test(url)) {
      return res.status(400).json({ error: 'Valid ?url=https://... is required' });
    }

    const preview = await getPreview(url);
    const summary = await summarizeFromUrl(url, preview.plainText);

    res.json({ ok: true, url, preview, summary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err?.message || 'Server error' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
