# Music Academy – Next.js Project

## Problem Statement  
Finding high-quality, structured music learning resources online can be challenging. Learners often struggle with scattered content, lack of personalized learning paths, and poor UI/UX in existing platforms.  
The goal of this project is to create a modern, responsive Music Academy platform that helps students explore courses, read testimonials, and engage with an intuitive and interactive interface.  

---

## Tech Stack  
- **Frontend Framework:** Next.js 15 (App Router, Server Components)  
- **Language:** TypeScript  
- **Styling:** Tailwind CSS  
- **UI Components:** shadcn/ui, custom animations  
- **Animations:** Framer Motion & custom Tailwind keyframes (Spotlight, Card Hover Effects, Infinite Moving Cards)  
- **Other Tools:** Git & GitHub for version control  

---

## Project Logic & Flow  
1. **Hero Section** – A spotlight animation with a CTA button leading to courses.  
2. **Featured Courses** – Cards highlighting different music programs.  
3. **Why Choose Us** – Section describing the platform’s unique value proposition.  
4. **Testimonials** – Animated infinite moving cards showcasing student success stories.  
5. **Interactive UI Components** – Hover effects, spotlight animations, and moving cards to keep the interface engaging.  

The app structure uses reusable components (`HeroSection`, `FeaturedCourses`, `WhyChooseUs`, `Testimonials`, `UI Components`) to ensure modularity and scalability.  

---

## Challenging Aspects  
- Handling file naming & imports in Next.js (case sensitivity issues like `WhyChooseUs` vs `whyChooseUs`).  
- Debugging animation logic (`items.map is not a function` error in InfiniteMovingCards).  
- Setting up spotlight animation with Tailwind custom keyframes.  
- Managing fast refresh & reload issues while running the dev server with Turbopack.  

---

## Future Improvements  
- Add authentication & user dashboard for students.  
- Integrate payment gateway (Stripe) for course enrollment.  
- Implement backend APIs (Node.js + MongoDB/PostgreSQL) for real course data.  
- Add admin panel to manage courses and track student progress.  
- Enhance SEO & performance with Next.js optimizations.  

---

## What I Learned  
- Deepened understanding of Next.js App Router and modular component structure.  
- How to create and debug custom animations with Tailwind + Framer Motion.  
- Importance of consistent file naming and imports in large projects.  
- Hands-on experience with UI/UX design patterns like card hover effects, spotlight, and infinite scroll.  
- Improved my Git & GitHub workflow (branching, pushing, renaming files).  
