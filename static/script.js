document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // RESUME DATA
    // =====================================================

    const resumeData = {
        name: "",
        email: "",
        phone: "",
        linkedin: "",
        github: "",
        summary: "",
        experience: "",
        education: "",
        projects: "",
        skills: "",
        certifications: "",
        template: "corporate"
    };


    // =====================================================
    // INPUTS
    // =====================================================

    const inputs = {
        name: document.getElementById("input-name"),
        email: document.getElementById("input-email"),
        phone: document.getElementById("input-phone"),
        linkedin: document.getElementById("input-linkedin"),
        github: document.getElementById("input-github"),
        summary: document.getElementById("input-summary"),
        experience: document.getElementById("input-experience"),
        education: document.getElementById("input-education"),
        projects: document.getElementById("input-projects"),
        skills: document.getElementById("input-skills"),
        certifications: document.getElementById("input-certifications")
    };


    // =====================================================
    // PREVIEW
    // =====================================================

    const previewPaper =
        document.getElementById("resume-preview");

    const preview = {
        name: document.getElementById("preview-name"),

        email: document.getElementById("preview-email"),
        phone: document.getElementById("preview-phone"),
        linkedin: document.getElementById("preview-linkedin"),
        github: document.getElementById("preview-github"),

        separator1:
            document.getElementById(
                "preview-contact-separator-1"
            ),

        separator2:
            document.getElementById(
                "preview-contact-separator-2"
            ),

        separator3:
            document.getElementById(
                "preview-contact-separator-3"
            ),

        summary:
            document.getElementById(
                "preview-summary"
            ),

        summarySection:
            document.getElementById(
                "preview-summary-section"
            ),

        experience:
            document.getElementById(
                "preview-experience"
            ),

        experienceSection:
            document.getElementById(
                "preview-experience-section"
            ),

        education:
            document.getElementById(
                "preview-education"
            ),

        educationSection:
            document.getElementById(
                "preview-education-section"
            ),

        projects:
            document.getElementById(
                "preview-projects"
            ),

        projectsSection:
            document.getElementById(
                "preview-projects-section"
            ),

        skills:
            document.getElementById(
                "preview-skills"
            ),

        skillsSection:
            document.getElementById(
                "preview-skills-section"
            ),

        certifications:
            document.getElementById(
                "preview-certifications"
            ),

        certificationsSection:
            document.getElementById(
                "preview-certifications-section"
            )
    };


    // =====================================================
    // TEMPLATE LABEL
    // =====================================================

    const templateLabel =
        document.getElementById(
            "template-label"
        );


    const templateNames = {
        corporate: "Corporate",
        modern: "Modern Tech",
        classic: "Classic"
    };


    // =====================================================
    // INPUT EVENTS
    // =====================================================

    Object.keys(inputs).forEach(key => {

        const input = inputs[key];

        if (!input) {
            return;
        }

        input.addEventListener(
            "input",
            () => {

                resumeData[key] =
                    input.value;

                updatePreview();
                saveData();

            }
        );

    });


    // =====================================================
    // TEMPLATE SELECTION
    // =====================================================

    const templateButtons =
        document.querySelectorAll(
            ".template-option"
        );


    templateButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                resumeData.template =
                    button.dataset.template;

                templateButtons.forEach(
                    item => {
                        item.classList.toggle(
                            "active",
                            item === button
                        );
                    }
                );

                applyTemplate();

                saveData();

            }
        );

    });


    // =====================================================
    // APPLY TEMPLATE
    // =====================================================

    function applyTemplate() {

        if (!previewPaper) {
            return;
        }

        previewPaper.classList.remove(
            "template-corporate",
            "template-modern",
            "template-classic"
        );

        previewPaper.classList.add(
            `template-${resumeData.template}`
        );

        if (templateLabel) {
            templateLabel.textContent =
                templateNames[
                    resumeData.template
                ] || "Corporate";
        }

    }


    // =====================================================
    // UPDATE PREVIEW
    // =====================================================

    function updatePreview() {

        if (!previewPaper) {
            return;
        }


        // -------------------------------------------------
        // NAME
        // -------------------------------------------------

        preview.name.textContent =
            resumeData.name.trim() ||
            "Your Name";


        // -------------------------------------------------
        // CONTACT
        // -------------------------------------------------

        updateContact(
            preview.email,
            resumeData.email
        );

        updateContact(
            preview.phone,
            resumeData.phone
        );

        updateContact(
            preview.linkedin,
            resumeData.linkedin
        );

        updateContact(
            preview.github,
            resumeData.github
        );


        const hasEmail =
            Boolean(resumeData.email.trim());

        const hasPhone =
            Boolean(resumeData.phone.trim());

        const hasLinkedin =
            Boolean(resumeData.linkedin.trim());

        const hasGithub =
            Boolean(resumeData.github.trim());


        preview.separator1.style.display =
            hasEmail && hasPhone
                ? "inline"
                : "none";


        preview.separator2.style.display =
            (hasEmail || hasPhone) &&
            hasLinkedin
                ? "inline"
                : "none";


        preview.separator3.style.display =
            (hasEmail || hasPhone || hasLinkedin) &&
            hasGithub
                ? "inline"
                : "none";


        // -------------------------------------------------
        // SECTIONS
        // -------------------------------------------------

        updateTextSection(
            preview.summary,
            preview.summarySection,
            resumeData.summary
        );


        updateRichSection(
            preview.experience,
            preview.experienceSection,
            resumeData.experience
        );


        updateRichSection(
            preview.education,
            preview.educationSection,
            resumeData.education
        );


        updateRichSection(
            preview.projects,
            preview.projectsSection,
            resumeData.projects
        );


        updateRichSection(
            preview.skills,
            preview.skillsSection,
            resumeData.skills
        );


        updateRichSection(
            preview.certifications,
            preview.certificationsSection,
            resumeData.certifications
        );


        applyTemplate();
    }


    // =====================================================
    // CONTACT
    // =====================================================

    function updateContact(
        element,
        value
    ) {

        if (!element) {
            return;
        }

        const cleanValue =
            String(value || "").trim();

        if (cleanValue) {

            element.textContent =
                cleanValue;

            element.style.display =
                "inline";

        } else {

            element.textContent = "";

            element.style.display =
                "none";
        }

    }


    // =====================================================
    // NORMAL TEXT SECTION
    // =====================================================

    function updateTextSection(
        content,
        section,
        value
    ) {

        if (!content || !section) {
            return;
        }

        const cleanValue =
            String(value || "").trim();

        if (!cleanValue) {

            content.textContent = "";
            section.style.display = "none";

            return;
        }

        content.textContent =
            cleanValue;

        section.style.display =
            "block";
    }


    // =====================================================
    // RICH TEXT SECTION
    // =====================================================

    function updateRichSection(
        content,
        section,
        value
    ) {

        if (!content || !section) {
            return;
        }

        const cleanValue =
            String(value || "").trim();

        content.innerHTML = "";

        if (!cleanValue) {

            section.style.display =
                "none";

            return;
        }


        const lines =
            cleanValue.split(/\r?\n/);


        lines.forEach(rawLine => {

            const line =
                rawLine.trim();

            if (!line) {

                const spacer =
                    document.createElement("div");

                spacer.className =
                    "resume-spacer";

                content.appendChild(
                    spacer
                );

                return;
            }


            // -------------------------------------------------
            // BULLET
            // -------------------------------------------------

            if (
                line.startsWith("- ") ||
                line.startsWith("* ") ||
                line.startsWith("• ")
            ) {

                const bullet =
                    document.createElement("div");

                bullet.className =
                    "resume-bullet";

                const marker =
                    document.createElement("span");

                marker.className =
                    "bullet-marker";

                marker.textContent =
                    "•";


                const text =
                    document.createElement("span");

                text.textContent =
                    line
                        .replace(/^[-*•]\s*/, "")
                        .trim();


                bullet.appendChild(
                    marker
                );

                bullet.appendChild(
                    text
                );

                content.appendChild(
                    bullet
                );

                return;
            }


            // -------------------------------------------------
            // FIRST LINE OF ENTRY
            // -------------------------------------------------

            const entry =
                document.createElement("div");

            entry.className =
                "resume-entry-line";

            entry.textContent =
                line;

            content.appendChild(
                entry
            );

        });


        section.style.display =
            "block";
    }


    // =====================================================
    // LOCAL STORAGE
    // =====================================================

    function saveData() {

        try {

            localStorage.setItem(
                "resumeCraftData",
                JSON.stringify(resumeData)
            );

        } catch (error) {

            console.error(
                "Could not save resume:",
                error
            );
        }
    }


    function loadData() {

        try {

            const saved =
                localStorage.getItem(
                    "resumeCraftData"
                );

            if (!saved) {
                return;
            }

            const data =
                JSON.parse(saved);

            Object.keys(resumeData)
                .forEach(key => {

                    if (
                        data[key] !== undefined &&
                        data[key] !== null
                    ) {
                        resumeData[key] =
                            data[key];
                    }

                });


            Object.keys(inputs)
                .forEach(key => {

                    if (inputs[key]) {

                        inputs[key].value =
                            resumeData[key] || "";
                    }

                });


            templateButtons.forEach(
                button => {

                    button.classList.toggle(
                        "active",
                        button.dataset.template ===
                        resumeData.template
                    );

                }
            );

        } catch (error) {

            console.error(
                "Could not load saved data:",
                error
            );

        }

    }


    // =====================================================
    // DEMO DATA
    // =====================================================

    const demoButton =
        document.getElementById(
            "btn-demo"
        );


    if (demoButton) {

        demoButton.addEventListener(
            "click",
            () => {

                const demoData = {

                    name: "Alex Morgan",

                    email:
                        "alex.morgan@example.com",

                    phone:
                        "+1 555 123 4567",

                    linkedin:
                        "linkedin.com/in/alexmorgan",

                    github:
                        "github.com/alexmorgan",

                    summary:
                        "Detail-oriented software engineer with experience building responsive web applications and backend services. Strong foundation in JavaScript, Python and database technologies with a focus on clean, scalable solutions.",

                    experience:
                        "Software Developer Intern | TechNova Solutions\nJune 2025 - August 2025\n\n- Developed responsive web interfaces using HTML, CSS and JavaScript\n- Integrated REST APIs and improved application usability\n- Collaborated with developers to test and deliver new features",

                    education:
                        "B.Tech in Computer Science and Engineering\nInstitute of Technology and Management\n2023 - 2027\n\n- CGPA: 8.2 / 10\n- Relevant coursework: DSA, DBMS, Operating Systems",

                    projects:
                        "Smart Lost & Found Portal\nNode.js, Express.js, MongoDB, HTML, CSS, JavaScript\n\n- Built a platform for reporting and matching lost and found items\n- Implemented authentication, claims and item management\n- Designed a responsive user interface for desktop and mobile",

                    skills:
                        "Languages: C, C++, Java, Python\nFrontend: HTML, CSS, JavaScript\nBackend: Node.js, Express.js, Flask\nDatabase: SQL, MongoDB\nTools: Git, GitHub, VS Code",

                    certifications:
                        "Full Stack Web Development Bootcamp — GeeksforGeeks\nSamsung Innovation Campus — AI Course"

                };


                Object.keys(demoData)
                    .forEach(key => {

                        if (inputs[key]) {

                            inputs[key].value =
                                demoData[key];

                            resumeData[key] =
                                demoData[key];

                        }

                    });


                updatePreview();
                saveData();

            }
        );

    }


    // =====================================================
    // RESET
    // =====================================================

    const resetButton =
        document.getElementById(
            "btn-reset"
        );


    if (resetButton) {

        resetButton.addEventListener(
            "click",
            () => {

                const confirmed =
                    confirm(
                        "Clear your entire resume and start again?"
                    );

                if (!confirmed) {
                    return;
                }


                Object.keys(inputs)
                    .forEach(key => {

                        if (inputs[key]) {
                            inputs[key].value = "";
                        }

                        resumeData[key] = "";

                    });


                resumeData.template =
                    "corporate";


                localStorage.removeItem(
                    "resumeCraftData"
                );


                templateButtons.forEach(
                    button => {

                        button.classList.toggle(
                            "active",
                            button.dataset.template ===
                            "corporate"
                        );

                    }
                );


                updatePreview();

            }
        );

    }


    // =====================================================
    // SHARE
    // =====================================================

    const shareButton =
        document.getElementById(
            "btn-share"
        );


    if (shareButton) {

        shareButton.addEventListener(
            "click",
            async () => {

                const shareText =
                    "My resume created with ResumeCraft.";

                try {

                    if (
                        navigator.share
                    ) {

                        await navigator.share({
                            title: "ResumeCraft",
                            text: shareText,
                            url: window.location.href
                        });

                        return;
                    }


                    await navigator.clipboard.writeText(
                        window.location.href
                    );


                    showToast(
                        "Resume link copied!"
                    );

                } catch (error) {

                    console.log(
                        "Share cancelled."
                    );

                }

            }
        );

    }


    // =====================================================
    // TOAST
    // =====================================================

    function showToast(message) {

        const existing =
            document.querySelector(
                ".app-toast"
            );

        if (existing) {
            existing.remove();
        }


        const toast =
            document.createElement("div");

        toast.className =
            "app-toast";

        toast.textContent =
            message;


        document.body.appendChild(
            toast
        );


        requestAnimationFrame(() => {
            toast.classList.add(
                "show"
            );
        });


        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

            setTimeout(
                () => toast.remove(),
                250
            );

        }, 2500);

    }


    // =====================================================
    // PDF DOWNLOAD
    // =====================================================

    const downloadButton =
        document.getElementById(
            "btn-print"
        );


    if (downloadButton) {

        downloadButton.addEventListener(
            "click",
            async () => {

                try {

                    downloadButton.disabled =
                        true;

                    downloadButton.innerHTML = `
                        <span class="loading-spinner"></span>
                        Generating...
                    `;


                    const response =
                        await fetch(
                            "/generate-pdf",
                            {
                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify(
                                        resumeData
                                    )
                            }
                        );


                    if (!response.ok) {

                        let errorMessage =
                            "Unable to generate PDF.";

                        try {

                            const error =
                                await response.json();

                            if (error.error) {
                                errorMessage =
                                    error.error;
                            }

                        } catch (_) {
                            // Ignore JSON parsing error.
                        }

                        throw new Error(
                            errorMessage
                        );

                    }


                    const blob =
                        await response.blob();


                    if (
                        !blob ||
                        blob.size === 0
                    ) {
                        throw new Error(
                            "The generated PDF is empty."
                        );
                    }


                    const url =
                        URL.createObjectURL(
                            blob
                        );


                    const link =
                        document.createElement(
                            "a"
                        );

                    link.href =
                        url;

                    link.download =
                        "ResumeCraft-Resume.pdf";


                    document.body.appendChild(
                        link
                    );

                    link.click();

                    link.remove();


                    setTimeout(
                        () => {
                            URL.revokeObjectURL(
                                url
                            );
                        },
                        1000
                    );


                    showToast(
                        "Resume PDF downloaded successfully."
                    );

                } catch (error) {

                    console.error(
                        "PDF Error:",
                        error
                    );

                    alert(
                        "Unable to generate PDF.\n\n" +
                        error.message
                    );

                } finally {

                    downloadButton.disabled =
                        false;

                    downloadButton.innerHTML = `
                        <i
                            data-lucide="download"
                            class="w-4 h-4"
                        ></i>
                        Download PDF
                    `;

                    lucide.createIcons();

                }

            }
        );

    }


    // =====================================================
    // INITIALIZE
    // =====================================================

    loadData();

    updatePreview();

    lucide.createIcons();

});