# RootTheBox: Hackerpraktikum Edition 🎓

![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=flat&logo=docker&logoColor=white)
![Python](https://img.shields.io/badge/python-3.6+-blue.svg)
![Tornado](https://img.shields.io/badge/Tornado-Web_Server-green)
![Academic Project](https://img.shields.io/badge/FAU-IT_Security_Chair_I1-darkblue)

An architectural adaptation of the [RootTheBox](https://github.com/moloch--/RootTheBox) Capture The Flag (CTF) engine, engineered specifically for formal academic assessments and semester-long cybersecurity curricula.

This fork was developed to host the **Hackerpraktikum** course at the Friedrich-Alexander University (FAU) IT Security Chair (I1). It transforms the native open-world, highly competitive CTF environment into a structured, privacy-focused, and time-gated academic syllabus.

## ✨ Core Academic Features

Unlike the standard point-based CTF deployment, this edition includes several backend and frontend overhauls designed for university environments:

* **⏰ Temporal Access Control:** Replaces point-based level unlocking with strict time-gated progression. Assignments (Exercise Sheets) automatically cycle through *Future* (hidden), *Active* (interactive), and *Expired* (locked) states based on precise `datetime-local` administrator configurations.
* **📝 Centralized Solution Submission:** The native "Team File Share" has been repurposed into a context-aware, individual file upload portal. Students must select the currently active Exercise Sheet from a dynamically populated dropdown to submit their multi-page markdown or PDF solutions.
* **✅ Non-Technical Task Verification:** Introduces a seamless "Mark as Done" form-hijacking mechanism for administrative or theoretical tasks (e.g., syllabus acknowledgment), bypassing the need for students to submit dummy cryptographic flags.
* **🔒 Academic Integrity & Privacy:** Open registration is strictly locked behind pre-distributed University Registration Tokens. To prevent toxic competition and protect student privacy, the global public scoreboard and native collaborative (team-based) features have been structurally disabled.
* **📖 "Story Mode" & De-gamified UI:** The UI has been stripped of visually noisy CTF tropes and rebuilt to support long-form Markdown syllabi. A custom narrative system guides students through the semester using an academic handler persona ("Prof. Felix").
* **⭐ Merit-Based Bonus Module:** The native CTF "Black Market" economy was purged and repurposed. Students earn points by completing standard weekly sheets; achieving an 80% completion threshold allows them to "purchase" access to a hidden, advanced bonus module to improve their final grade.

## 🛠️ Technical Architecture

This project maintains the lightweight footprint of the original engine while expanding its capabilities:
* **Backend:** Asynchronous Python via the [Tornado Web Framework](https://www.tornadoweb.org/).
* **Database:** Refactored from heavy MySQL dependencies to a streamlined **SQLite** integration using **SQLAlchemy** ORM, expanded to support extensive Markdown descriptions up to 8,192 characters.
* **Infrastructure:** Fully containerized using **Docker** and **Docker Compose**, utilizing explicit host-mapped volumes to ensure that the database, custom configurations, and student file uploads permanently survive server reboots.

## 🚀 Quick Start (Docker)

The platform is designed to be deployed quickly using Docker. 

1. **Clone the repository:**
   ```bash
   git clone git@github.com:AbderrahmaneBennani/CS1RootTheBox.git
   cd CS1RootTheBox
   ```

2. **Configure the Environment:**
   Edit the `rootthebox.cfg` file to customize your university branding, narrative text (Story Mode), and specific course requirements.

3. **Deploy the Containers:**
   ```bash
   docker-compose up -d
   ```
   The platform will map the necessary volumes for data persistence and initialize the SQLite database automatically.

4. **Access the Platform:**
   Navigate to `http://localhost:8888` (or your configured port).
   - Admin Account: Username `admin` Password `rootthebox`

## 🖼️ Interface Previews

*(Note to author: Add your actual screenshot files to an `images/` folder in your repo and update these links)*

| Public Homepage | Student Dashboard |
| :---: | :---: |
| ![Homepage](Thesis/images/VisualComparison/PostHome.png)<br> *Custom university branding and hidden scoreboards.* | ![Dashboard](Thesis/images/VisualComparison/PostDashboard.png)<br> *Rules of Engagement and streamlined progress tracking.* |

| Exercise Sheets | Challenge View |
| :---: | :---: |
| ![Sheets](Thesis/images/VisualComparison/PostMissions.png)<br> *Chronological syllabus with real-time deadline countdowns.* | ![Challenge](Thesis/images/VisualComparison/PostBox.png)<br> *Clean Markdown rendering and "Mark as Done" integration.* |

## ⚖️ Acknowledgments & License

* **Original Framework:** This project is a heavy adaptation of [RootTheBox](https://github.com/moloch--/RootTheBox) created by Moloch and contributors. All credit for the core CTF scoring engine and base architecture goes to the original developers.
* **Academic Implementation:** Adapted by Abderrahmane Bennani for the IT Security Infrastructures Lab (I1) at Friedrich-Alexander University Erlangen-Nürnberg.

*Please refer to the original RootTheBox repository for base licensing information.*