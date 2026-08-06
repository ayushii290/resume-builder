from flask import Flask, render_template, request, send_file
from fpdf import FPDF
from io import BytesIO

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")



class ResumePDF(FPDF):

    def footer(self):
        self.set_y(-15)
        self.set_font("Arial", "", 8)
        self.set_text_color(120,120,120)
        self.cell(
            0,
            10,
            f"Resume | Page {self.page_no()}",
            align="C"
        )



def add_section(pdf, title, content):

    if not content or not content.strip():
        return


    pdf.ln(5)

    pdf.set_font(
        "Arial",
        "B",
        12
    )

    pdf.set_text_color(20,20,20)

    pdf.cell(
        0,
        8,
        title.upper(),
        ln=True
    )


    pdf.set_draw_color(180,180,180)

    pdf.line(
        20,
        pdf.get_y(),
        190,
        pdf.get_y()
    )


    pdf.ln(4)


    pdf.set_font(
        "Arial",
        "",
        10
    )

    pdf.set_text_color(50,50,50)



    # Convert lines into bullets

    lines = content.split("\n")


    for line in lines:

        line=line.strip()


        if not line:
            continue


        if line.startswith("-"):

            pdf.cell(
                5
            )

            pdf.cell(
                5,
                6,
                "•"
            )

            pdf.multi_cell(
                0,
                6,
                line[1:].strip()
            )

        else:

            pdf.multi_cell(
                0,
                6,
                line
            )


    pdf.ln(3)





@app.route("/generate-pdf", methods=["POST"])
def generate_pdf():


    data=request.get_json()


    pdf=ResumePDF()


    pdf.set_auto_page_break(
        auto=True,
        margin=18
    )


    pdf.add_page()


    pdf.set_left_margin(20)
    pdf.set_right_margin(20)



    # Header

    pdf.set_font(
        "Arial",
        "B",
        24
    )


    pdf.set_text_color(
        15,15,15
    )


    pdf.cell(
        0,
        12,
        data.get("name") or "Your Name",
        ln=True,
        align="C"
    )



    pdf.set_font(
        "Arial",
        "",
        10
    )


    contact=" | ".join(
        filter(None,[
            data.get("email"),
            data.get("phone"),
            data.get("linkedin"),
            data.get("github")
        ])
    )


    if contact:

        pdf.cell(
            0,
            8,
            contact,
            ln=True,
            align="C"
        )


    pdf.ln(5)


    pdf.line(
        20,
        pdf.get_y(),
        190,
        pdf.get_y()
    )



    add_section(
        pdf,
        "Professional Summary",
        data.get("summary","")
    )


    add_section(
        pdf,
        "Education",
        data.get("education","")
    )


    add_section(
        pdf,
        "Experience",
        data.get("experience","")
    )


    add_section(
        pdf,
        "Projects",
        data.get("projects","")
    )


    add_section(
        pdf,
        "Skills",
        data.get("skills","")
    )


    add_section(
        pdf,
        "Certifications",
        data.get("certifications","")
    )



    pdf_output = pdf.output(
        dest="S"
    ).encode("latin-1")



    return send_file(
        BytesIO(pdf_output),
        download_name="resume.pdf",
        as_attachment=True,
        mimetype="application/pdf"
    )



if __name__=="__main__":
    app.run(
        debug=True,
        port=5000
    )