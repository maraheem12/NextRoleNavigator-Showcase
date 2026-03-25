# 🚀 Next Role Navigator

> **An advanced, AI-driven employee upskilling platform designed to bridge the gap between current capabilities and future potential.**

Next Role Navigator is an enterprise-grade talent development and mobility platform. It empowers employees to transition seamlessly from their current state to a "Targeted Role" through highly personalized development maps. By automatically analyzing current skills against target requirements, the system generates custom roadmaps, tailored courses, interactive quizzes, and in-depth technical explanations. 

Coupled with a robust Admin/HR portal, Next Role Navigator ensures organizations can intelligently manage talent density, identify high-potential employees, and strategically close skill gaps across the entire workforce.

---

## 🏗️ Technical Architecture

Next Role Navigator is built on a modern, highly scalable full-stack architecture, leveraging the best of the Next.js and AI ecosystems:

- **Framework**: [Next.js](https://nextjs.org/) (Full-stack capabilities enabling seamless server-side rendering and API routes)
- **Languages**: TypeScript (Primary for type-safe code), JavaScript, Python (Driving our advanced AI logic)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (For beautiful, responsive, and consistent UI)
- **Backend & Auth**: [Supabase](https://supabase.com/) (Secure authentication and scalable PostgreSQL database)
- **Deployment**: [Vercel](https://vercel.com/) (Optimized edge delivery and serverless functions)
- **AI Engine**: Generative AI models handling complex skill gap analysis and dynamic roadmap generation

---

## ✨ Feature Breakdown

### 🧑‍💼 Employee Experience

The employee-facing portal is designed for intuitive discovery and continuous learning.

#### Home Page
The central landing hub for employee navigation. It provides a sleek, welcoming interface where users can begin their upskilling journey and view their high-level trajectory.


*Image:*
![Profile Page](public/home.JPG)

![Profile Page](public/home2.JPG)


#### Profile Page
A comprehensive dashboard displaying user details, currently acquired skills, and real-time progress tracking toward targeted roles.

*Image:*
![Profile Page](public/profile.JPG)

#### Skill Gap Page
An interactive interface mapping out the specific discrepancies between an employee's existing skill set and the strict requirements of their target roles. It highlights immediate focus areas for career progression.

*Image:*
![Skill Gap Page](public/skill-gap.JPG)

#### Learning Page
The core AI analysis engine. Here, the platform contrasts an employee's current skills against their target role's requirements, leveraging Generative AI to map out a clear, actionable career roadmap.

*Image:*
![Learning Page](public/learning.JPG)

#### Course Page
A dedicated, distraction-free space where employees consume personalized courses, take dynamically generated quizzes, and review deep-dive technical explanations crafted specifically for their skill gaps.

*Image:*
![Course Page](public/course.JPG)

---

### 🏢 Admin/HR Portal

A powerful suite of tools designed for management to oversee talent density and drive strategic upskilling initiatives.

#### Admin Dashboard (Talent Management)
The nerve center for HR professionals. 

- **9-Box Matrix**: A strategic HR framework used to evaluate an organization's talent pool. It plots employees on a grid based on two dimensions: *Past Performance* and *Future Potential*. This enables leadership to easily identify individuals ready for leadership (Box 1) versus those who may need immediate coaching or reassignment (Box 9).
- **Employee Registry**: A centralized, easily searchable directory of all registered users and their current training/role status.

*Images:*
![Profile Page](public/adminDashboard.JPG)

![Profile Page](public/adminDashboard2.JPG)


#### Employee History
A visual "Career Timeline" feature. HR can track an employee’s historical growth within the company (e.g., smoothly transitioning from *Intern* → *Software Engineer* → *Senior SE*).

*Image:*
![Employee History](public/employeeHistory.JPG)

#### Max Skill Gap Page
An advanced analytics view that aggregates and identifies skill gaps across the entire user base. This allows HR and management to spot widespread deficiencies and organize company-wide training or hiring initiatives proactively.

*Image:*
![Max Skill Gap](public/maxskillgaap.JPG)

#### Add Role Page
A streamlined interface where HR can input new job openings or define evolving roles required by the business. Once added, these roles immediately become targets for employees seeking internal mobility.

*Image:*
![Add Role](public/addrole.JPG)

---

## ⚙️ Setup & Environment

This application uses a Next.js frontend and a Python FastAPI backend. Follow these instructions to run both locally.

### 1. Repository Setup

Clone the repository to your local machine:

```bash
git clone <repository_url>
cd next-role-navigator
```

### 2. Environment Variables

Create a `.env` (or `.env.local`) file in the root directory and add the following keys. Make sure to replace the placeholder values with your actual credentials.

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# AI Engine Configuration
AI_AGENT_API_KEY=your_ai_agent_api_key

# Vercel Configuration
VERCEL_PROJECT_ID=your_vercel_project_id
```

> [!IMPORTANT]  
> Never commit your `.env` file to version control. Ensure it is included in your `.gitignore`.

### 3. Frontend Setup

The frontend interface is built with React and Next.js. You need Node.js installed.

```bash
# Install Node.js dependencies
npm install

# Start the frontend development server
npm run dev
```

The frontend will be available at `http://localhost:3000` in your browser.

### 4. Backend Setup

The backend AI logic is powered by Python. Ensure you have Python 3 installed.

```bash
# It's highly recommended to use a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

# Install Python dependencies from requirements.txt
pip install -r requirements.txt

# Start the FastAPI server (loads correctly via your api module structure)
uvicorn api.index:app --reload --port 8000
```

*Note:* During local development, the Next.js API requests may need to be pointed to `http://localhost:8000`. In production, Vercel routes `/api/py/*` to the Python backend automatically.

---

## 🤝 Contributing

We welcome contributions to Next Role Navigator! Whether you're fixing bugs, adding new features, or improving documentation, your help is appreciated. 

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built to empower the workforce of tomorrow.*
