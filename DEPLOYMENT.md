# Deployment Guide - NextRole-Navigator

This guide explains how to deploy your **Next.js Frontend** and **FastAPI Python Backend (AI/RAG Service)** to **Vercel** using your existing codebase configuration.

---

## 🏗️ Architecture Overview

The app is set up to run as a **monolith on Vercel**:
*   **Frontend**: Next.js App Router (`src/app`).
*   **Backend API (Python)**: fastapi in `backend/` accessed via `/api/py/*` routes (mapped in `vercel.json` to `api/index.py`).
*   **Databases / Services**: Cloud-hosted MongoDB Atlas, Supabase, and Gemini API.

> [!NOTE]
> Per your request, the **Chat Server** (`chat-server/`) is left as-is and is not included in this cloud deployment scope. If needed later, it requires a persistent server (e.g., Render, Railway) as Vercel does not support persistent WebSockets/Socket.io.

---

## 🛠️ Prerequisites

Before deploying, ensure you have your cloud services set up and keys ready:

1.  **MongoDB Atlas**: A running cluster with a connection string (Already found in `.env`).
2.  **Supabase**: Project URL and Anon Key (Already found in `.env`).
3.  **Google Gemini API Key**: For Agentic AI operations.
4.  **YouTube API Key**: For fetching course content/links.

---

## 🚀 Step 1: Push Code to GitHub

Vercel connects best through GitHub for automated CI/CD.
1.  Initialize git if not done: `git init`
2.  Add files: `git add .` (Ensure `.env` is IN `.gitignore`, only commit template).
3.  Commit: `git commit -m "feat: config for vercel deployment"`
4.  Push to a GitHub repository.

---

## 🚀 Step 2: Deploy to Vercel

1.  Log in to [Vercel](https://vercel.com).
2.  Click **"Add New"** -> **"Project"**.
3.  Import your GitHub repository.
4.  **Configure Project**:
    *   **Project Name**: Keep default or set name.
    *   **Framework Preset**: Select **Next.js** (Automatically detected).
    *   **Root Directory**: Leave empty or set to `./` (The default).
5.  **Environment Variables**:
    *   Open the "Environment Variables" section.
    *   Copy the keys from your `.env` (excluding standard local defaults like `localhost`).

    **Required Environment Variables in Vercel Dashboard**:
    
    | Variable | Description |
    | :--- | :--- |
    | `MONGODB_URI` | Your MongoDB Atlas connection string |
    | `GEMINI_API_KEY` | Google Gemini API Key |
    | `GOOG_API_KEY` | Usually same as Gemini or specialized key |
    | `YOUTUBE_API_KEY` | YouTube API Key for links/content |
    | `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
    | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anon Key |
    | `JWT_SECRET` | A secure random string for JWT signatures |

    > [!IMPORTANT]
    > DO NOT set `NEXT_PUBLIC_BASE_URL` to `localhost:3000` in production. Vercel automatically creates a production domain. You can let the app find it or set it to your production domain if explicitly needed.

6.  Click **🚀 Deploy**.

---

## ⚠️ Important Caveats for RAG & Python on Vercel

Since you are running FastAPI inside Vercel Serverless Functions:

1.  **Function Duration Timeout**:
    *   **Vercel Hobby (Free)**: Up to 60-second limit per request (We have set `maxDuration: 60` in `vercel.json` to leverage this).
    *   **Vercel Pro (Paid)**: Up to 5 minutes (default 60s).
    *   *RAG/AI Impact*: If a retrieval & generation task takes longer than 60 seconds, Vercel will return a `504 GATEWAY TIMEOUT`. If this happens often on heavy questions, you may need a Pro account or separate backend hosting.

2.  **No Persistent Memory/Files**:
    *   FastAPI is fully stateless on Vercel. You cannot save files or local DB indices (like local FAISS indices) to disk in memory across requests reliably.
    *   *RAG Impact*: Ensure your vector storage or content is fetched from cloud services (MongoDB or API calls) instead of local files.

---

### 🔍 Verifying the Backend

Once deployed, you can access your FastAPI backend root at:
`https://<your-vercel-domain>.vercel.app/api/py/`

It should return:
`{"message": "NextRole Navigator Backend is running"}`
