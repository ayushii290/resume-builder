document.addEventListener('DOMContentLoaded', () => {
    // Data structure to hold resume data
    const resumeData = {
        name: "",
        email: "",
        phone: "",
        summary: "",
        education: "",
        skills: "",
        experience: ""
    };

    // DOM Elements
    const inputs = {
        name: document.getElementById('input-name'),
        email: document.getElementById('input-email'),
        phone: document.getElementById('input-phone'),
        summary: document.getElementById('input-summary'),
        education: document.getElementById('input-education'),
        skills: document.getElementById('input-skills'),
        experience: document.getElementById('input-experience')
    };

    const preview = {
        name: document.getElementById('preview-name'),
        email: document.getElementById('preview-email'),
        phone: document.getElementById('preview-phone'),
        summary: document.getElementById('preview-summary'),
        summarySection: document.getElementById('preview-summary-section'),
        education: document.getElementById('preview-education'),
        educationSection: document.getElementById('preview-education-section'),
        skills: document.getElementById('preview-skills'),
        skillsSection: document.getElementById('preview-skills-section'),
        experience: document.getElementById('preview-experience'),
        experienceSection: document.getElementById('preview-experience-section'),
        contactSeparator: document.getElementById('preview-contact-separator')
    };

    // Event Listeners for Inputs
    Object.keys(inputs).forEach(key => {
        if (inputs[key]) {
            inputs[key].addEventListener('input', (e) => {
                resumeData[key] = e.target.value;
                updatePreview();
            });
        }
    });

    // Update Preview Function
    function updatePreview() {
        // Personal Info
        preview.name.textContent = resumeData.name || "Your Name";
        
        if (resumeData.email) {
            preview.email.textContent = resumeData.email;
            preview.email.style.display = 'inline';
        } else {
            preview.email.style.display = 'none';
        }

        if (resumeData.phone) {
            preview.phone.textContent = resumeData.phone;
            preview.phone.style.display = 'inline';
        } else {
            preview.phone.style.display = 'none';
        }

        // Separator logic
        if (resumeData.email && resumeData.phone) {
            preview.contactSeparator.style.display = 'inline';
        } else {
            preview.contactSeparator.style.display = 'none';
        }

        // Sections visibility and content
        updateSection('summary', resumeData.summary);
        updateSection('experience', resumeData.experience);
        updateSection('education', resumeData.education);
        updateSection('skills', resumeData.skills);
    }

    function updateSection(key, value) {
        const contentEl = preview[key];
        const sectionEl = preview[key + 'Section'];
        
        if (value && value.trim() !== "") {
            contentEl.textContent = value;
            sectionEl.style.display = 'block';
        } else {
            sectionEl.style.display = 'none';
        }
    }

    // Demo Data Button
    document.getElementById('btn-demo').addEventListener('click', () => {
        const demoData = {
            name: "Alex Morgan",
            email: "alex.morgan@example.com",
            phone: "(555) 123-4567",
            summary: "Detail-oriented software engineer with 5+ years of experience in full-stack development. Passionate about building scalable web applications and optimizing user experiences.",
            education: "Bachelor of Science in Computer Science\nUniversity of Technology, 2015 - 2019",
            skills: "JavaScript (React, Node.js), Python, SQL, AWS, Docker, Git, Agile Methodologies",
            experience: "Senior Frontend Developer | TechCorp Inc.\n2021 - Present\n- Led the redesign of the main product dashboard, improving user engagement by 20%.\n- Mentored junior developers and established code quality standards.\n\nSoftware Developer | StartupX\n2019 - 2021\n- Developed key features for a high-traffic e-commerce platform.\n- Collaborated with designers to implement responsive UI components."
        };

        // Update inputs and data
        Object.keys(demoData).forEach(key => {
            if (inputs[key]) {
                inputs[key].value = demoData[key];
                resumeData[key] = demoData[key];
            }
        });

        updatePreview();
    });

    // Reset Button
    document.getElementById('btn-reset').addEventListener('click', () => {
        Object.keys(inputs).forEach(key => {
            if (inputs[key]) {
                inputs[key].value = "";
                resumeData[key] = "";
            }
        });
        updatePreview();
    });

    // Print Button
    document.getElementById('btn-print').addEventListener('click', () => {
        window.print();
    });

    // Share Button (Mock)
    document.getElementById('btn-share').addEventListener('click', () => {
        alert("Link copied to clipboard! (Simulation)");
    });

    // Initialize
    updatePreview();
});