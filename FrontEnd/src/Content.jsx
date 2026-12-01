import "./content.css";
import RecordPanel from "./recordUpload";
import {useRef,useState} from "react";
import Transcript from "./Transcript";
// const notes = [
//   { title: "DBMS Lecture Notes", date: "Yesterday, 3:15 PM", tag: "Study" },
// ];

// const activity = [
//   { title: "Generated document", detail: "AI Discussion Notes.docx", time: "Today, 12:30 PM", color: "purple" },
//   { title: "Uploaded audio file", detail: "lecture_audio.mp3", time: "Yesterday, 3:12 PM", color: "blue" },
// ];
export default function Content() {
  
const transcriptRef=useRef(null);
const [html,setHTML]=useState("");
const [wordCount,setWordCount]=useState(0);
const countWords = (t) => {
  const s = t.replace(/\u00A0/g, " ").trim();
  return s ? s.split(/\s+/).length : 0;
};

const [file,setFile] =useState(null);
const [loading,setLoading] = useState(false);
const [error,setError] = useState("");
const [transcript, setTranscript] = useState("");


const interpret = async () => {
    if (!file) {
        setError("Please upload an audio file first.");
        return;
    }

    const formData = new FormData();
    formData.append("audio", file);

    try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/api/transcribe", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Transcription failed");
        }

        // 1. Update React state
        setTranscript(data.transcription);

        // 2. Display transcription in Transcript component
        transcriptRef.current?.clear();
        transcriptRef.current?.appendText(data.transcription);

        // 3. Decode Base64 DOCX
        // const binaryString = window.atob(data.document);
        // const bytes = new Uint8Array(binaryString.length);

        // for (let i = 0; i < binaryString.length; i++) {
        //     bytes[i] = binaryString.charCodeAt(i);
        // }

        // 4. Create Word document Blob
        // const blob = new Blob([bytes], {
        //     type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        // });

        // 5. Download Word document
        // const url = window.URL.createObjectURL(blob);

        // const link = document.createElement("a");
        // link.href = url;
        // link.download = data.filename || "transcription.docx";

        // document.body.appendChild(link);
        // link.click();
        // link.remove();

        // setTimeout(() => {
        //     window.URL.revokeObjectURL(url);
        // }, 1000);

    } catch (error) {
        setError(error.message);
        console.error("Transcription error:", error);
    } finally {
        setLoading(false);
    }
};
const handleRecordingComplete =async (audioFile)=>{
  const formData=new FormData();
  formData.append("audio",audioFile);
  const response = await fetch("/api/transcribe",{
    method:"POST",
    body:formData
  });
  const data = await response.json();
  setTranscript(data.transcript);
};

  return (
    <main className="content" id="home">
      <section className="welcome-banner">
        <div className="welcome-banner__copy">
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Welcome back, Guest User! <span aria-hidden="true">👋</span></h1>
          <p>Record your voice or upload an audio file, convert it to text, and organize everything in one place.</p>
        </div>
        <div className="welcome-banner__art" aria-hidden="true">
          <span className="welcome-banner__mic"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M224 160C224 107 267 64 320 64C370.3 64 411.6 102.7 415.7 152L360 152C346.7 152 336 162.7 336 176C336 189.3 346.7 200 360 200L416 200L416 248L360 248C346.7 248 336 258.7 336 272C336 285.3 346.7 296 360 296L415.7 296C411.6 345.3 370.4 384 320 384C267 384 224 341 224 288L224 160zM152 224C165.3 224 176 234.7 176 248L176 288C176 367.5 240.5 432 320 432C399.5 432 464 367.5 464 288L464 248C464 234.7 474.7 224 488 224C501.3 224 512 234.7 512 248L512 288C512 385.9 438.7 466.7 344 478.5L344 528L392 528C405.3 528 416 538.7 416 552C416 565.3 405.3 576 392 576L248 576C234.7 576 224 565.3 224 552C224 538.7 234.7 528 248 528L296 528L296 478.5C201.3 466.7 128 385.9 128 288L128 248C128 234.7 138.7 224 152 224z"/></svg></span>
          <span className="sound-wave"><svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-soundwave" viewBox="0 0 16 16">
  <path d="M8.5 2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-1 0v-11a.5.5 0 0 1 .5-.5m-2 2a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5m4 0a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5m-6 1.5A.5.5 0 0 1 5 6v4a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m8 0a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m-10 1A.5.5 0 0 1 3 7v2a.5.5 0 0 1-1 0V7a.5.5 0 0 1 .5-.5m12 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0V7a.5.5 0 0 1 .5-.5"/>
</svg></span>
          <span className="welcome-banner__document"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M32 176C32 134.5 63.6 100.4 104 96.4L104 96L384 96C437 96 480 139 480 192L480 368L304 368C264.2 368 232 400.2 232 440L232 500C232 524.3 212.3 544 188 544C163.7 544 144 524.3 144 500L144 272L80 272C53.5 272 32 250.5 32 224L32 176zM268.8 544C275.9 530.9 280 515.9 280 500L280 440C280 426.7 290.7 416 304 416L552 416C565.3 416 576 426.7 576 440L576 464C576 508.2 540.2 544 496 544L268.8 544zM112 144C94.3 144 80 158.3 80 176L80 224L144 224L144 176C144 158.3 129.7 144 112 144z"/></svg></span>
        </div>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-column dashboard-column--left">
          <RecordPanel onAudioReady={()=>{setFile;handleRecordingComplete}}/>
          <section className="panel format-panel">
            <div className="panel-heading panel-heading--compact">
              <span className="panel-heading__icon">📃</span>
              <div><h2>Available Audio Formats</h2><p>MP3, WAV, M4A, AAC, OGG, WEBM</p><p>Maximum file size: 50 MB</p></div>
            </div>
          </section>
        </div>

        <div className="dashboard-column dashboard-column--middle">
            <Transcript ref={transcriptRef}
            transcript={transcript}
            onChange={(newHtml,text)=>{
              setHTML(newHtml);
              setWordCount(countWords(text));
              }}
            />
        </div>

        <div className="dashboard-column dashboard-column--right">

          <section className="panel document-options">
            <div className="panel-heading panel-heading--compact">
              <span className="panel-heading__icon">📃</span><h2>Document Options</h2>
            </div>
            <label className="field-label" htmlFor="document-title">Document title</label>
            <input className="field-input" id="document-title" type="text" defaultValue="My Notes" />
            <label className="field-label" htmlFor="file-format">File format</label>
            <select className="field-input" id="file-format" defaultValue="docx">
              <option value="docx">.docx (Word Document)</option>
              <option value="txt">.txt (Plain Text)</option>
              <option value="pdf">.pdf (PDF Document)</option>
            </select>
            <button className="button button--primary button--full" type="button" onClick={interpret} disabled={!file ||loading}>📃 &nbsp; {loading?"Generating your document...":"Generate Document"}</button>
            {error && <p>{error}</p>}

          </section>
          {/* <section className="panel tip-panel">
            <span className="tip-panel__icon">✧</span>
            <div><h3>Need a different format?</h3><p>You can choose from multiple file formats before generating your document.</p></div>
          </section> */}
{/*            
          <section className="panel notes-panel" id="notes">
            <div className="section-heading"><div><span className="panel-heading__icon">📃</span><h2>My Notes</h2></div><a href="#all-notes">View all</a></div>
            <div className="note-list">
              {notes.map((note) => (
                <article className="note-item" key={note.title}>
                  <span className="note-item__icon">📃</span>
                  <div className="note-item__body"><h3>{note.title}</h3><p>{note.date}</p></div>
                  <button className="note-item__menu" type="button" aria-label={`More options for ${note.title}`}>•••</button>
                </article>
              ))}
            </div>
          </section> */}

          {/* <section className="panel activity-panel">
            <div className="section-heading"><div><span className="panel-heading__icon">◷</span><h2>Recent Activity</h2></div></div>
            <div className="activity-list">
              {activity.map((item) => (
                <article className="activity-item" key={item.title}>
                  <span className={`activity-item__dot activity-item__dot--${item.color}`} />
                  <div><h3>{item.title}</h3><p>{item.detail}</p><time>{item.time}</time></div>
                </article>
              ))}
            </div>
          </section>  */}
        </div>
      </div>
    </main>
  );
}
