import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import path from 'path';
import multer from 'multer';
import * as pdfParseModule from 'pdf-parse';
import mongoose from 'mongoose';
import fs from 'fs';

const pdfParse = (pdfParseModule as any).default || pdfParseModule;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const upload = multer({ storage: multer.memoryStorage() });

const MONGO_URI = 'mongodb+srv://aryan_sabasana_cg:aryan_0612@aryanpatel.m0yqr3f.mongodb.net/SkillForge';

const analysisSchema = new mongoose.Schema({
  jobDescription: { type: String, required: true },
  resumeText: { type: String, required: true },
  skills: { type: Array, required: true },
  roadmap: { type: Array, required: true },
  modules: { type: Array, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Analysis = mongoose.model('Analysis', analysisSchema);

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Successfully connected to MongoDB!');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }

  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.get('/api/demo-candidates', (req, res) => {
    try {
      const data = fs.readFileSync(path.join(process.cwd(), 'data', 'demo_candidates.json'), 'utf-8');
      res.json(JSON.parse(data));
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Failed to load demo candidates' });
    }
  });

  app.post('/api/analyze', upload.single('resume'), async (req, res) => {
    try {
      const job_description = req.body.job_description;

      if (!job_description) {
        return res.status(400).json({ error: 'Missing job_description' });
      }

      let resume_text = '';
      if (req.file) {
        if (req.file.mimetype === 'application/pdf') {
          const pdfData = await pdfParse(req.file.buffer);
          resume_text = pdfData.text;
        } else if (req.file.mimetype === 'text/plain') {
          resume_text = req.file.buffer.toString('utf-8');
        } else {
          return res.status(400).json({ error: 'Unsupported file type. Please upload a PDF or TXT file.' });
        }
      } else {
        return res.status(400).json({ error: 'Missing resume file' });
      }

      const prompt = `You are an AI backend service for an adaptive learning platform called "SkillForge AI".

Your job is to:
1. Analyze a candidate's specific resume and a specific target job description.
2. Extract and classify the candidate's skills from their resume, assigning a score out of 100.
3. Generate a personalized, structured 10-week learning roadmap based strictly on the gap between the candidate's resume and the job description.
4. Provide a list of learning modules with hypothetical completion status based on the roadmap.

INPUT:
job_description: ${job_description}
resume_content:
${resume_text}

PROCESS:
STEP 1: SKILLS ARRAY
- Extract all relevant skills.
- Classify (cat) strictly as: "Technical", "Soft", or "Tools".
- Assign a level out of 100 based on proficiency.

STEP 2: ROADMAP ARRAY
- Create a structured roadmap of exactly 5 stages, each lasting 2 weeks.
- stage: A number from 1 to 5.
- week: A string like "Weeks 1–2", "Weeks 3–4", up to "Weeks 9–10".
- title: A short title for the stage.
- pct: A progress percentage from 0 to 100 (e.g., earlier stages 100, current stage 50, future stages 0).
- skills: Array of focus skills (strings).
- topics: Array of focus topics (strings).
- resource: A single string describing the primary resource.
- project: A single string describing the primary project.

STEP 3: MODULES ARRAY
- Create a list of 5-8 learning modules related to the roadmap.
- done: Boolean indicating if it's completed.
- active: Boolean indicating if it's currently active (only 1 can be active).
- score: Integer (0-100) if done=true, else null.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              skills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    cat: { type: Type.STRING },
                    level: { type: Type.INTEGER }
                  },
                  required: ["name", "cat", "level"]
                }
              },
              roadmap: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stage: { type: Type.INTEGER },
                    week: { type: Type.STRING },
                    title: { type: Type.STRING },
                    pct: { type: Type.INTEGER },
                    skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                    topics: { type: Type.ARRAY, items: { type: Type.STRING } },
                    resource: { type: Type.STRING },
                    project: { type: Type.STRING }
                  },
                  required: ["stage", "week", "title", "pct", "skills", "topics", "resource", "project"]
                }
              },
              modules: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    done: { type: Type.BOOLEAN },
                    active: { type: Type.BOOLEAN },
                    score: { type: Type.INTEGER, nullable: true }
                  },
                  required: ["name", "done", "active"]
                }
              }
            },
            required: ["skills", "roadmap", "modules"]
          }
        }
      });

      const jsonStr = response.text?.trim();
      if (!jsonStr) {
        throw new Error('Empty response from AI');
      }
      
      const result = JSON.parse(jsonStr);

      // Save to MongoDB
      try {
        const newAnalysis = new Analysis({
          jobDescription: job_description,
          resumeText: resume_text,
          skills: result.skills,
          roadmap: result.roadmap,
          modules: result.modules
        });
        await newAnalysis.save();
        console.log('Analysis saved to MongoDB successfully!');
      } catch (dbError) {
        console.error('Failed to save analysis to MongoDB:', dbError);
      }

      res.json(result);
    } catch (error: any) {
      console.error('Error analyzing candidate:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
