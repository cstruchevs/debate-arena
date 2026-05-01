# 🧠 Debate Survival Arena — Project Blueprint

## 📌 Overview

Debate Arena is a real-time debate platform where users can:
- we should have only one page on front-end, in the middle of the page we should have two text editors for each player, messages history, survival score for each player, two modals for sign-up and login.  
- 1v1 debate with other users, one player should invite other player using nickname, second player should receive modal for joining to the room.
- send messages in real-time
- vote and determine winners
- receive AI-generated judgment
- all questions should exist in separate file, each of them should be funny, it should be about some situation where u ended up and players will give answers "what they going to do to survive" and AI should judge it.

System is built as a full-stack event-driven application with realtime communication, async processing, and AI evaluation.

---

# 🧱 Tech Stack
- It should be monorepo, one folder for front-end, another one for back-end.

## Frontend
- React + TypeScript
- Vite
- TailwindCSS
- Zustand (state management)
- TanStack Query
- Socket.io client
- Framer Motion
- Can be added something else if it's needed for some special case

---

## Backend
- NestJS (TypeScript)
- Prisma
- PostgreSQL (Dbeaver for now)
- Redis
- Socket.io Gateway (WebSockets)
- BullMQ (job queue)
- RxJS (event pipelines)
- Swagger

---

## Infrastructure
- Docker / Docker Compose
- Optional: Nginx reverse proxy
- Optional: VPS deployment

---

# 🏗 System Architecture

- Don't write short variables, DON'T do tabs.map((t) => t.text), DO INSTEAD tabs.map((tab) => tab.text)