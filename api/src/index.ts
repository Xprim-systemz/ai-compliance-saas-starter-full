import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { scoreGdprBaseline, classifyAiAct } from './rules/engine';




const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/questionnaires/:id/submit', async (req, res) => {
  try {
    const q = await prisma.questionnaire.update({ 
      where: { id: req.params.id }, 
      data: { answers: req.body, status: 'SUBMITTED' } 
    });
    res.json(q);
  } catch (e:any) {
    res.status(400).json({ error: e.message });
  }
});

app.post('/questionnaires/:id/score', async (req, res) => {
  try {
    const q = await prisma.questionnaire.findUnique({ where: { id: req.params.id } });
    if (!q) return res.status(404).send('Not found');
    let result: any = {};
    if (q.kind === 'GDPR_BASELINE') result = scoreGdprBaseline(q.answers as any);
    if (q.kind === 'AI_ACT_BASELINE') result = classifyAiAct(q.answers as any);
    const updated = await prisma.questionnaire.update({ 
      where: { id: q.id }, 
      data: { score: (result as any).score ?? null, aiActRisk: (result as any).risk ?? null, status: 'SCORED' } 
    });
    res.json({ questionnaire: updated, result });
  } catch (e:any) {
    res.status(400).json({ error: e.message });
  }
});

// helper to create a questionnaire quickly
app.post('/questionnaires', async (req, res) => {
  const { orgId, kind } = req.body || {};
  if (!orgId || !kind) return res.status(400).json({ error: 'orgId and kind required' });
  const q = await prisma.questionnaire.create({ data: { orgId, kind } });
  res.status(201).json(q);
});

// helper to create an org quickly
app.post('/orgs', async (req, res) => {
  const name = req.body?.name || 'Demo Org';
  const org = await prisma.org.create({ data: { name } });
  res.status(201).json(org);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API up on :${PORT}`));
