"use client"

import SidebarPortfolioTemplate from "@/components/ui/sidebar-portfolio-template"

export default function ArunachalamPortfolio() {
  return (
    <SidebarPortfolioTemplate
      name="Arunachalam S"
      role="AI & ML Engineer"
      bio="Final-year B.E. CSE (AI & ML) student developing Python applications in computer vision, healthcare prediction, and Explainable AI."
      avatar={{ skin: "#c89674", hair: "#1f1916", shirt: "#1e293b", backdrop: "#d8cfc2" }}
      details={[
        { icon: "pin", label: "Chennai, Tamil Nadu, India" },
        { icon: "cap", label: "B.E. CSE (AI & ML) · CGPA 7.5/10" },
        { icon: "mail", label: "+91 9342800289" },
        { icon: "globe", label: "Open to AI/ML & SWE internships" },
      ]}
      socials={[
        { label: "GitHub", href: "https://github.com/ArunachalamSubramanian", icon: "github" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/arunachalam-s007/", icon: "linkedin" },
        { label: "Email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=arunachalam5315@gmail.com", icon: "mail" },
      ]}
      email="arunachalam5315@gmail.com"
      cvUrl="/resume.pdf"
      headline="AI & ML Engineer"
      tagline="Building Python-based intelligent systems in computer vision, healthcare prediction, and Explainable AI (SHAP & Grad-CAM)."
      heroQuips={[
        "90.16% RF accuracy ✓",
        "SIH 2026: SUZHAL KANNIPU",
        "Grad-CAM & SHAP XAI",
        "OpenCV gaze tracking",
        "IEI AI & ML President",
        "FastAPI + Streamlit",
      ]}
      about={[
        "Final-year B.E. Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Jerusalem College of Engineering, Chennai (CGPA: 7.5/10, Expected May 2027), with hands-on experience developing Python-based applications in computer vision, healthcare prediction, and Explainable AI.",
        "Proficient in machine learning, CNN-based image analysis, data preprocessing, model development, performance evaluation, and interactive dashboard development. Demonstrates strong problem-solving, teamwork, and leadership abilities through technical project development, event coordination, and collaborative hackathon participation.",
      ]}
      keySkills={[
        "Python",
        "Explainable AI (XAI)",
        "Computer Vision",
        "TensorFlow / Keras",
        "XGBoost & SHAP",
        "Streamlit",
        "FastAPI",
        "HTML5 & CSS3",
        "MySQL",
        "Leadership",
      ]}
      experience={[
        {
          company: "8Queens Software Technologies Pvt. Ltd.",
          logo: { color: "#0f8a6a", glyph: "cube" },
          roles: [
            {
              title: "Full Stack Development Intern",
              type: "Internship",
              start: "Jun 2025",
              end: "Jul 2025",
              summary:
                "Built responsive web interfaces and gained practical exposure to front-end development workflows and responsive web application delivery.",
              highlights: [
                "Developed responsive webpage layouts using HTML5 and CSS3, applying structured styling and modern web design principles",
                "Implemented responsive design techniques to ensure consistent webpage presentation across different screen sizes",
                "Gained practical exposure to front-end development workflows and responsive web application development",
              ],
              skills: ["HTML5 & CSS3"],
            },
          ],
        },
        {
          company: "Institution of Engineers (India) (IEI) — JCE",
          logo: { color: "#3450f0", glyph: "spark" },
          roles: [
            {
              title: "President — IEI AI & ML Student Chapter",
              type: "Leadership",
              start: "2025",
              end: "2026",
              summary:
                "Led student chapter initiatives and coordinated technical events, workshops, and academic activities at Jerusalem College of Engineering.",
              highlights: [
                "Led student chapter initiatives and coordinated technical events, workshops, and academic activities in collaboration with faculty members",
                "Encouraged student participation, technical knowledge sharing, and collaborative learning through chapter activities",
              ],
              skills: ["Leadership"],
            },
            {
              title: "Workshop Coordinator — Generative AI Workshop",
              type: "Activity",
              start: "Mar 2025",
              end: "Mar 2025",
              summary:
                "Coordinated the two-day technical workshop 'Unleashing Creativity with Generative AI: Tools & Techniques for Innovation' (March 13–14, 2025).",
              highlights: [
                "Coordinated a two-day technical workshop focused on Generative AI tools, practical applications, and emerging technologies",
                "Assisted participants in understanding AI chatbot development and fundamental Artificial Intelligence concepts through hands-on learning activities",
              ],
              skills: ["Leadership", "Python"],
            },
          ],
        },
        {
          company: "Smart India Hackathon (SIH) 2026",
          logo: { color: "#e5553b", glyph: "orbit" },
          roles: [
            {
              title: "SUZHAL KANNIPU — AI-Powered Tropical Cyclone Pattern Analysis",
              type: "SIH26070",
              start: "Jan 2026",
              end: "Present",
              summary:
                "Prototype dashboard for tropical cyclone detection, classification, and evolution analysis using multi-source satellite imagery.",
              repoUrl: "https://github.com/ArunachalamSubramanian/Suzhal-Kannipu",
              highlights: [
                "Developed a prototype dashboard for tropical cyclone detection, classification, and evolution analysis using multi-source satellite imagery",
                "Implemented CNN-based image classification and temporal analysis, integrating Grad-CAM explainability to visualize regions influencing model predictions",
                "Built interactive geospatial visualizations with Streamlit, Plotly, and Folium",
              ],
              skills: [
                "Python",
                "TensorFlow / Keras",
                "Computer Vision",
                "Explainable AI (XAI)",
                "Streamlit",
              ],
            },
          ],
        },
        {
          company: "Applied AI, Computer Vision & Systems Projects",
          logo: { color: "#7b2fe0", glyph: "bolt" },
          roles: [
            {
              title: "Explainable AI-Based Heart Disease Prediction Using XGBoost and SHAP",
              type: "Project",
              start: "Jan 2026",
              end: "Mar 2026",
              summary:
                "Machine learning heart disease prediction system using the UCI Cleveland dataset (303 records) with an interactive Streamlit XAI app.",
              repoUrl: "https://github.com/ArunachalamSubramanian/heart-disease-xai",
              highlights: [
                "Evaluated Logistic Regression, Decision Tree, Random Forest, and XGBoost, achieving 90.16% test accuracy with Random Forest",
                "Integrated SHAP to explain global feature importance and individual XGBoost predictions through an interactive Streamlit application",
              ],
              skills: ["Python", "XGBoost & SHAP", "Explainable AI (XAI)", "Streamlit"],
            },
            {
              title: "RX-Block — Blockchain-Based Pharmaceutical Authentication",
              type: "24-Hr Hackathon",
              start: "Mar 2026",
              end: "Mar 2026",
              summary:
                "Pharmaceutical authentication and supply-chain traceability solution using QR-code verification and blockchain tracking.",
              repoUrl: "https://github.com/Harshan07-web/Rx-Block",
              highlights: [
                "Contributed to a pharmaceutical authentication and traceability solution using QR-code verification and blockchain-based supply-chain tracking",
                "Explored smart contracts, FastAPI, MySQL, and decentralized IPFS storage to support medicine verification and product traceability",
              ],
              skills: ["Python", "FastAPI", "MySQL"],
            },
            {
              title: "Eye Mouse Tracking System",
              type: "Project",
              start: "Mar 2025",
              end: "Mar 2025",
              summary:
                "Real-time eye-tracking application using Python and OpenCV for hands-free computer cursor control.",
              repoUrl: "https://github.com/ArunachalamSubramanian/eyemousetracking",
              highlights: [
                "Developed a real-time eye-tracking application using Python and OpenCV to enable hands-free computer cursor control through eye movements",
                "Applied computer vision techniques for eye detection and movement tracking",
              ],
              skills: ["Python", "Computer Vision"],
            },
            {
              title: "Student Database Management System",
              type: "Project",
              start: "Jan 2025",
              end: "Jan 2025",
              summary:
                "Desktop-based student management application built using Python, Tkinter, and MySQL.",
              highlights: [
                "Implemented student record management, search, update, attendance tracking, grade management, and CRUD operations",
              ],
              skills: ["Python", "MySQL"],
            },
          ],
        },
      ]}
      education={[
        {
          school: "Jerusalem College of Engineering, Chennai",
          degree: "Bachelor of Engineering – Computer Science and Engineering (AI & ML)",
          start: "Aug 2023",
          end: "May 2027",
          summary: "CGPA: 7.5/10 · Specializing in Artificial Intelligence, Machine Learning, and Computer Vision.",
          notes: [
            "President – Institution of Engineers (India) (IEI), AI & ML Student Chapter (2025–2026)",
            "Workshop Coordinator – Two-day Generative AI Workshop (March 13–14, 2025)",
            "Smart India Hackathon (SIH) 2026 prototype developer (Problem Statement: SIH26070)",
          ],
          logo: { color: "#1f7a5a", glyph: "cap" },
        },
        {
          school: "IBM SkillsBuild",
          degree: "AI Fundamentals & Customer Engagement Certifications",
          start: "2025",
          end: "2025",
          summary: "Industry-recognized credentials in Artificial Intelligence fundamentals and professional communication.",
          notes: [
            "Artificial Intelligence Fundamentals – IBM SkillsBuild",
            "Customer Engagement: Communication and Personality Dynamics – IBM SkillsBuild",
            "Customer Engagement: Problem Solving and Process Controls – IBM SkillsBuild",
          ],
          logo: { color: "#3450f0", glyph: "book" },
        },
        {
          school: "Cisco Networking Academy & Techforce Academy",
          degree: "Networking Basics & Game Development Training Program",
          start: "Feb 2024",
          end: "2025",
          summary: "Foundational networking concepts and structured software/game development training.",
          notes: [
            "Networking Basics – Cisco Networking Academy",
            "Game Development Training Program – Techforce Academy (February – May 2024)",
          ],
          logo: { color: "#d99a1e", glyph: "hash" },
        },
      ]}
      skills={[
        {
          name: "AI & ML",
          items: [
            { name: "Machine Learning", level: 90 },
            { name: "Deep Learning & CNN", level: 88 },
            { name: "Explainable AI (SHAP & Grad-CAM)", level: 88 },
            { name: "TensorFlow / Keras", level: 86 },
            { name: "Scikit-learn & XGBoost", level: 90 },
            { name: "Model Evaluation & Preprocessing", level: 88 },
          ],
        },
        {
          name: "Vision & Data",
          items: [
            { name: "OpenCV & Image Processing", level: 88 },
            { name: "Eye Tracking", level: 85 },
            { name: "Pandas & NumPy", level: 88 },
            { name: "Matplotlib, Plotly & Folium", level: 84 },
          ],
        },
        {
          name: "Apps & Tools",
          items: [
            { name: "Python", level: 92 },
            { name: "SQL & MySQL", level: 82 },
            { name: "Streamlit & Tkinter", level: 86 },
            { name: "FastAPI", level: 80 },
            { name: "HTML5 & CSS3", level: 78 },
            { name: "Git, GitHub & VS Code", level: 84 },
          ],
        },
      ]}
      contactTitle="Open to Software Development & AI/ML Internships"
      contactText="Eager to leverage technical knowledge, strengthen practical skills, and contribute to innovative solutions through internship opportunities in software development, AI/ML, and CSE-related domains."
      available={true}
      timeZone="Asia/Kolkata"
      city="Chennai"
      accent="#e5553b"
    />
  )
}
