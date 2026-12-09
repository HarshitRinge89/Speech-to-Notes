import os
import base64
from flask import Flask, jsonify, request,send_from_directory
import whisper
from docx import Document
import tempfile
from flask_cors import CORS
from io import BytesIO

app=Flask(__name__)
CORS(app)

BASE_DIR=os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.abspath(
    os.path.join(BASE_DIR,"../frontend/dist")
)
UPLOAD_FOLDER=os.path.join(BASE_DIR,"uploads")
os.makedirs(UPLOAD_FOLDER,exist_ok=True)

app.config["MAX_CONTENT_LENGTH"]=50*1024*1024

#install model 
print("Loading Whisper model...")
model=whisper.load_model("base.en") #large (for hindi or other languages)
print("Whisper Model installed succesfully")

#audio intake lega

@app.route("/api/transcribe", methods=["POST"])
def transcribe():
    if "audio" not in request.files:
        return jsonify({"error": "No audio file received"}), 400

    audio = request.files["audio"]
    
    if audio.filename == "":
        return jsonify({"error": "No file selected"}), 400
    
    temp_path = None

    fileName=request.form.get("filename","Transcript")
    extension=request.form.get("extension","txt").lower()

    allowed_extensions=["txt","docx","pdf"]

    if extension not in allowed_extensions:
        return jsonify({"error": "Unsupported file format"}),400

    if not fileName:
        fileName="Transcript"
    try:
        suffix = os.path.splitext(audio.filename)[1]

        with tempfile.NamedTemporaryFile(
            suffix=suffix, delete=False
        ) as temp:
            audio.save(temp)
            temp_path = temp.name

        # Whisper transcription
        result = model.transcribe(temp_path)
        transcription = result["text"]

        output = BytesIO()

        if extension =="txt":
            output.write(transcription.encode("utf-8"))

        elif extension=="docx":
            document =Document()
            document.add_heading("Speech to Notes",0)
            document.add_paragraph(transcription)
            document.save(output)

        elif extension == "pdf":
            from reportlab.platypus import(SimpleDocTemplate,Paragraph,Spacer)
            from reportlab.lib.styles import getSampleStyleSheet
            from reportlab.lib.units import inch

            pdf= SimpleDocTemplate(
                output,rightMargin=inch,leftMargin=inch
            )
            styles=getSampleStyleSheet()

            story = [
                Paragraph("Speech to Notes",styles["Title"]),
                Spacer(1,20),Paragraph(
                    transcription.replace("&","&amp;")
                    .replace("<","&lt;")
                    .replace(">", "&gt;")
                    .replace("\n","<br/>"),
                    styles["Normal"]
                )
            ]
            pdf.build(story)
        
        output.seek(0)
        document_base64 =base64.b64encode(
            output.getvalue()
        ).decode("utf-8")
        print("Audio transcription completed successfully!")

        return jsonify({
            "transcription": transcription,
            "document": document_base64,
            "fileName": fileName,
            "extension":extension
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)

#Server side code hai yeh
@app.route("/",defaults={"path":""})
@app.route("/<path:path>")
def home(path):
    file_path=os.path.join(FRONTEND_DIR,path)

    if file_path and os.path.isfile(file_path):
        return send_from_directory(FRONTEND_DIR,path)

    return send_from_directory(FRONTEND_DIR,"index.html")

if __name__=="__main__":
    app.run(debug=True,port=5000)