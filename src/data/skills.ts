import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    id: "agentic-ai",
    label: "AGENTIC AI",
    color: "lilac",
    description:
      "AI agents, agent workflows, loop engineering, tool execution, AI skills, connectors, human-in-the-loop workflows, Model Context Protocol (MCP), OpenAI Agents SDK",
  },
  {
    id: "ai-llm",
    label: "AI / LLM",
    color: "yellow",
    description:
      "OpenAI API, Claude / Anthropic API, LLM integrations, prompt engineering, RAG with Cohere and Qdrant, AI-powered applications",
  },
  {
    id: "automation",
    label: "AUTOMATION",
    color: "pink",
    description:
      "n8n, GoHighLevel (GHL), CRM automation, lead capture & follow-up automation, API integrations",
  },
  {
    id: "frontend",
    label: "FRONTEND",
    color: "sky",
    description:
      "JavaScript, TypeScript, React, Next.js, HTML5, CSS3, Tailwind CSS",
  },
  {
    id: "backend-databases",
    label: "BACKEND & DATABASES",
    color: "mint",
    description:
      "Python, FastAPI, Node.js, REST APIs, Kafka · PostgreSQL, Supabase, Neon, Cloudflare D1",
  },
  {
    id: "cloud-devops",
    label: "CLOUD & DEVOPS",
    color: "peach",
    description:
      "Git, GitHub, Docker, Kubernetes, Helm, Minikube, Vercel, Cloudflare Workers",
  },
];
