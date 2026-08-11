# ResumeCraft — Professional Resume Builder

ResumeCraft is a web-based resume builder that allows users to create professional resumes, preview them in real time, choose from multiple resume templates, and download the final resume as a PDF.

## ✨ Features

* 📝 Easy-to-use resume editor
* ⚡ Real-time resume preview
* 🎨 Multiple resume templates

  * Corporate
  * Modern Tech
  * Classic
* 📄 PDF resume generation
* 💾 Automatic data saving using Local Storage
* 🔄 Reset resume functionality
* 📱 Responsive interface
* 🖥️ Clean and professional UI
* 🔐 Safe text handling for PDF generation

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* Tailwind CSS
* Lucide Icons

### Backend

* Python
* Flask
* FPDF

## 📂 Project Structure

```text
ResumeCraft/
│
├── app.py
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── README.md
```

## 🚀 How to Run Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd ResumeCraft
```

### 3. Install dependencies

```bash
pip install flask fpdf
```

### 4. Run the Flask application

```bash
python app.py
```

### 5. Open in your browser

```text
http://127.0.0.1:5000
```

## 📄 PDF Generation

ResumeCraft sends the entered resume information from the frontend to the Flask backend through the `/generate-pdf` endpoint.

The backend uses **FPDF** to generate a professional A4 PDF based on the selected resume template.

## 🎨 Resume Templates

### Corporate

Clean and professional design suitable for traditional corporate applications.

### Modern Tech

Minimal design with a modern layout suitable for software development and technology roles.

### Classic

Traditional typography and layout designed for a formal professional appearance.

## 💡 What I Learned

Through this project, I worked with:

* Flask backend development
* REST-style API communication
* JavaScript DOM manipulation
* Client-side state management
* Local Storage
* PDF generation with Python
* Responsive web design
* Frontend and backend integration

## 👩‍💻 Author

**Ayushi Singh**

B.Tech Computer Science & Engineering

---

⭐ If you found this project useful, consider giving the repository a star!
