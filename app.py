from flask import Flask, render_template, request, send_file, jsonify
from fpdf import FPDF
from io import BytesIO
import re

app = Flask(__name__)


# =========================================================
# TEXT SAFETY
# =========================================================

def clean_text(value):
    if value is None:
        return ""

    value = str(value)

    replacements = {
        "–": "-",
        "—": "-",
        "−": "-",
        "“": '"',
        "”": '"',
        "‘": "'",
        "’": "'",
        "•": "-",
        "…": "...",
        "→": "->",
        "←": "<-",
        "\u00a0": " ",
        "\t": "    ",
    }

    for old, new in replacements.items():
        value = value.replace(old, new)

    return (
        value
        .encode("latin-1", "replace")
        .decode("latin-1")
    )


def clean_lines(value):
    text = clean_text(value)

    if not text.strip():
        return []

    return [
        line.strip()
        for line in text.splitlines()
        if line.strip()
    ]


# =========================================================
# HOME
# =========================================================

@app.route("/")
def home():
    return render_template("index.html")


# =========================================================
# PDF CLASS
# =========================================================

class ResumePDF(FPDF):

    def __init__(self, template="corporate"):
        super().__init__()

        self.template = template

        self.set_auto_page_break(
            auto=True,
            margin=18
        )

        self.set_margins(
            18,
            18,
            18
        )

    # -----------------------------------------------------
    # Footer
    # -----------------------------------------------------

    def footer(self):
        self.set_y(-12)

        if self.template == "classic":
            self.set_font("Times", "", 8)
        else:
            self.set_font("Arial", "", 8)

        self.set_text_color(145, 145, 145)

        self.cell(
            0,
            6,
            f"Page {self.page_no()}",
            0,
            0,
            "C"
        )

    # -----------------------------------------------------
    # Section title
    # -----------------------------------------------------

    def section_title(self, title):

        self.ln(4)

        if self.template == "classic":

            self.set_font(
                "Times",
                "B",
                11.5
            )

            self.set_text_color(
                35,
                35,
                35
            )

            self.cell(
                0,
                7,
                title.upper(),
                0,
                1,
                "L"
            )

            self.set_draw_color(
                80,
                80,
                80
            )

            self.set_line_width(0.35)

        elif self.template == "modern":

            self.set_font(
                "Arial",
                "B",
                10.5
            )

            self.set_text_color(
                55,
                65,
                81
            )

            self.cell(
                0,
                7,
                title.upper(),
                0,
                1,
                "L"
            )

            self.set_draw_color(
                148,
                163,
                184
            )

            self.set_line_width(0.35)

        else:

            self.set_font(
                "Arial",
                "B",
                10.5
            )

            self.set_text_color(
                30,
                41,
                59
            )

            self.cell(
                0,
                7,
                title.upper(),
                0,
                1,
                "L"
            )

            self.set_draw_color(
                203,
                213,
                225
            )

            self.set_line_width(0.3)

        self.line(
            18,
            self.get_y(),
            192,
            self.get_y()
        )

        self.set_line_width(0.2)

        self.ln(3)

    # -----------------------------------------------------
    # Content
    # -----------------------------------------------------

    def section_content(self, content):

        lines = clean_text(content).splitlines()

        if self.template == "classic":
            self.set_font(
                "Times",
                "",
                10
            )
        else:
            self.set_font(
                "Arial",
                "",
                9.2
            )

        self.set_text_color(
            55,
            65,
            81
        )

        for raw_line in lines:

            line = raw_line.strip()

            if not line:
                self.ln(2)
                continue

            # Bullet
            if (
                line.startswith("- ")
                or line.startswith("* ")
            ):
                bullet_text = line[2:].strip()

                self.set_x(22)

                self.cell(
                    4,
                    5.3,
                    "-"
                )

                self.multi_cell(
                    166,
                    5.3,
                    bullet_text
                )

                continue

            # Preserve normal text
            self.multi_cell(
                174,
                5.3,
                line
            )

        self.ln(1)


# =========================================================
# ADD SECTION
# =========================================================

def add_section(pdf, title, content):

    if not clean_text(content).strip():
        return

    pdf.section_title(title)
    pdf.section_content(content)


# =========================================================
# HEADER
# =========================================================

def add_resume_header(
    pdf,
    template,
    name,
    email,
    phone,
    linkedin,
    github
):

    contact_items = [
        item.strip()
        for item in [
            email,
            phone,
            linkedin,
            github
        ]
        if item.strip()
    ]

    contact_text = "  |  ".join(contact_items)

    # -----------------------------------------------------
    # CORPORATE
    # -----------------------------------------------------

    if template == "corporate":

        pdf.set_font(
            "Arial",
            "B",
            25
        )

        pdf.set_text_color(
            17,
            24,
            39
        )

        pdf.cell(
            0,
            12,
            name,
            0,
            1,
            "C"
        )

        if contact_text:

            pdf.set_font(
                "Arial",
                "",
                8.8
            )

            pdf.set_text_color(
                100,
                116,
                139
            )

            pdf.cell(
                0,
                6,
                contact_text,
                0,
                1,
                "C"
            )

        pdf.ln(4)

        pdf.set_draw_color(
            51,
            65,
            85
        )

        pdf.set_line_width(
            0.55
        )

        pdf.line(
            18,
            pdf.get_y(),
            192,
            pdf.get_y()
        )

        pdf.set_line_width(0.2)

    # -----------------------------------------------------
    # MODERN
    # -----------------------------------------------------

    elif template == "modern":

        pdf.set_fill_color(
            71,
            85,
            105
        )

        pdf.rect(
            0,
            0,
            210,
            5,
            "F"
        )

        pdf.ln(9)

        pdf.set_font(
            "Arial",
            "B",
            26
        )

        pdf.set_text_color(
            30,
            41,
            59
        )

        pdf.cell(
            0,
            12,
            name,
            0,
            1,
            "L"
        )

        if contact_text:

            pdf.set_font(
                "Arial",
                "",
                8.8
            )

            pdf.set_text_color(
                100,
                116,
                139
            )

            pdf.cell(
                0,
                6,
                contact_text,
                0,
                1,
                "L"
            )

        pdf.ln(5)

        pdf.set_draw_color(
            148,
            163,
            184
        )

        pdf.set_line_width(
            0.45
        )

        pdf.line(
            18,
            pdf.get_y(),
            192,
            pdf.get_y()
        )

        pdf.set_line_width(0.2)

    # -----------------------------------------------------
    # CLASSIC
    # -----------------------------------------------------

    else:

        pdf.set_font(
            "Times",
            "B",
            25
        )

        pdf.set_text_color(
            25,
            25,
            25
        )

        pdf.cell(
            0,
            12,
            name.upper(),
            0,
            1,
            "C"
        )

        if contact_text:

            pdf.set_font(
                "Times",
                "",
                9.5
            )

            pdf.set_text_color(
                90,
                90,
                90
            )

            pdf.cell(
                0,
                6,
                contact_text,
                0,
                1,
                "C"
            )

        pdf.ln(4)

        pdf.set_draw_color(
            60,
            60,
            60
        )

        pdf.set_line_width(
            0.45
        )

        pdf.line(
            18,
            pdf.get_y(),
            192,
            pdf.get_y()
        )

        pdf.set_line_width(0.2)


# =========================================================
# GENERATE PDF
# =========================================================

@app.route(
    "/generate-pdf",
    methods=["POST"]
)
def generate_pdf():

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "error": "No resume data received."
            }), 400

        template = data.get(
            "template",
            "corporate"
        )

        allowed_templates = {
            "corporate",
            "modern",
            "classic"
        }

        if template not in allowed_templates:
            template = "corporate"

        name = clean_text(
            data.get("name")
            or "Your Name"
        )

        email = clean_text(
            data.get("email", "")
        )

        phone = clean_text(
            data.get("phone", "")
        )

        linkedin = clean_text(
            data.get("linkedin", "")
        )

        github = clean_text(
            data.get("github", "")
        )

        pdf = ResumePDF(
            template
        )

        pdf.add_page()

        add_resume_header(
            pdf,
            template,
            name,
            email,
            phone,
            linkedin,
            github
        )

        add_section(
            pdf,
            "Professional Summary",
            data.get("summary", "")
        )

        add_section(
            pdf,
            "Experience",
            data.get("experience", "")
        )

        add_section(
            pdf,
            "Education",
            data.get("education", "")
        )

        add_section(
            pdf,
            "Projects",
            data.get("projects", "")
        )

        add_section(
            pdf,
            "Skills",
            data.get("skills", "")
        )

        add_section(
            pdf,
            "Certifications",
            data.get("certifications", "")
        )

        pdf_bytes = pdf.output(
            dest="S"
        )

        if isinstance(
            pdf_bytes,
            str
        ):
            pdf_bytes = pdf_bytes.encode(
                "latin-1"
            )

        pdf_file = BytesIO(
            pdf_bytes
        )

        pdf_file.seek(0)

        return send_file(
            pdf_file,
            mimetype="application/pdf",
            as_attachment=True,
            download_name="ResumeCraft-Resume.pdf"
        )

    except Exception as error:

        print(
            "PDF GENERATION ERROR:",
            repr(error)
        )

        return jsonify({
            "error": str(error)
        }), 500


# =========================================================
# RUN
# =========================================================

if __name__ == "__main__":
    app.run(
        debug=True,
        port=5000
    )