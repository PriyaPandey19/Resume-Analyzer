import { useState } from "react";
import axios from "axios";

function ResumeUpload(){
    const [file, setFile] = useState(null);
    const[result, setResult] = useState(null);
    const[jobDescription, setJobDescription] = useState("");
    const[analysis, setAnalysis] = useState(null);
    const[generatedResume, setGeneratedResume] = useState(null);


    const handleUpload = async() => {
        if(!file){
            alert("Please select a resume");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try{
            const response = await axios.post(
               "https://resume-analyzer-2yep.onrender.com/upload-resume",
               formData 
            );
            setResult(response.data);
        }catch(error){
            console.log(error);
            alert("Upload failed");
        }
    };


    const handleAnalyze = async() => {
      try{
        const response = await axios.post(
            "https://resume-analyzer-2yep.onrender.com/analyze-resume",
            {
                job_description: jobDescription
            }
        );

        setAnalysis(response.data);
      }catch(error){
        console.log(error);
        alert("Analysis Failed");
      }
    }


    const handleGenerateResume = async() => {
      try{
        const response = await axios.post(
             "https://resume-analyzer-2yep.onrender.com/generate-resume",
             {
                job_description : jobDescription
             }
        );

        setGeneratedResume(response.data);

      }catch(error){
        console.log(error);
        alert("Resume generation failed");

      }
    }


    const handleDownloadResume = async() => {
      try{
      const response = await axios.post(
        "https://resume-analyzer-2yep.onrender.com/download-resume",
        {
          job_description: jobDescription
        },
        {
          responseType: "blob"
        }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;
      link.download = "ATS_Resume.pdf";

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);


      }catch(error){
        console.log(error);
        alert("PDF Download failed");

      }
    };

    // --- UI-only helpers (presentation only, no state/logic changes) ---

    const renderFeedback = (text) => {
      if (!text) return null;
      const lines = text.split("\n")
        .map((l) => l.trim())
        .filter((l) => l.length > 0 && !/^`{3,}/.test(l));
      const renderInline = (line) => {
        const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
        return parts.map((part, i) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={i} style={{ fontWeight: 700, color: "#FFFFFF" }}>{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith("*") && part.endsWith("*") && part.length > 1) {
            return <em key={i}>{part.slice(1, -1)}</em>;
          }
          return <span key={i}>{part}</span>;
        });
      };
      return lines.map((line, i) => {
        const heading = line.match(/^#{1,6}\s*(.*)$/);
        const quote = line.match(/^>\s*(.*)$/);
        const bullet = line.match(/^[-*]\s+(.*)$/);
        if (quote) {
          return <p key={i} style={{ fontSize: 13, lineHeight: 1.7, margin: "4px 0", color: "#9195A3", fontStyle: "italic", textAlign: "left" }}>{renderInline(quote[1])}</p>;
        }
        if (heading) {
          return <p key={i} style={{ fontWeight: 700, fontSize: 13.5, margin: "14px 0 6px", color: "#B084FF", textAlign: "left", textTransform: "uppercase", letterSpacing: "0.04em" }}>{renderInline(heading[1])}</p>;
        }
        if (bullet) {
          return (
            <div key={i} style={{ display: "flex", gap: 9, fontSize: 13, lineHeight: 1.7, margin: "5px 0", textAlign: "left", color: "#C6C8D3" }}>
              <span style={{ color: "#B084FF", fontWeight: 700 }}>&#9656;</span>
              <span>{renderInline(bullet[1])}</span>
            </div>
          );
        }
        return <p key={i} style={{ fontSize: 13, lineHeight: 1.7, margin: "5px 0", textAlign: "left", color: "#C6C8D3" }}>{renderInline(line)}</p>;
      });
    };

    const stages = [
      { key: "upload", label: "Upload", done: !!result },
      { key: "jd", label: "Job description", done: jobDescription.trim().length > 0 },
      { key: "analysis", label: "Analysis", done: !!analysis },
      { key: "resume", label: "Resume", done: !!generatedResume },
    ];

    const dot = (isDone) => ({
      width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 11, fontWeight: 800,
      background: isDone ? "#39E991" : "transparent",
      color: isDone ? "#06110B" : "#5A5D68",
      border: `2px solid ${isDone ? "#39E991" : "#33353D"}`,
      boxShadow: isDone ? "0 0 12px rgba(57,233,145,0.45)" : "none",
    });

    const panel = (accent) => ({
      background: "#17181D", border: "1px solid #2A2C33", borderTop: `3px solid ${accent}`,
      borderRadius: 16, padding: "22px 24px", boxSizing: "border-box", width: "100%", minWidth: 0,
      textAlign: "left", color: "#E9E9EE",
    });

    const panelBody = { maxHeight: 480, overflowY: "auto", paddingRight: 6 };

    const heading = (accent) => ({
      margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#FFFFFF", textAlign: "left",
      fontFamily: "'Space Grotesk', 'Inter', sans-serif", display: "flex", alignItems: "center", gap: 8,
    });

    const dotBefore = (accent) => (
      <span style={{ width: 8, height: 8, borderRadius: "50%", background: accent, display: "inline-block", boxShadow: `0 0 8px ${accent}` }} />
    );

    // signature element: bold radial gauge instead of a thin bar
    const Gauge = ({ label: gLabel, value }) => {
      const v = Math.max(0, Math.min(100, Number(value) || 0));
      const tone = v >= 75 ? "#39E991" : v >= 50 ? "#FFC24B" : "#FF5F6D";
      const r = 34, circ = 2 * Math.PI * r;
      const offset = circ - (v / 100) * circ;
      return (
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <svg width="80" height="80" viewBox="0 0 80 80" style={{ flexShrink: 0 }}>
            <circle cx="40" cy="40" r={r} fill="none" stroke="#26282F" strokeWidth="8" />
            <circle
              cx="40" cy="40" r={r} fill="none" stroke={tone} strokeWidth="8"
              strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
              transform="rotate(-90 40 40)" style={{ transition: "stroke-dashoffset 0.5s ease" }}
            />
            <text x="40" y="45" textAnchor="middle" fontSize="17" fontWeight="800" fill="#FFFFFF" fontFamily="'Space Grotesk', sans-serif">
              {Math.round(v)}
            </text>
          </svg>
          <div>
            <div style={{ fontSize: 12.5, color: "#9195A3", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>{gLabel}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: tone }}>
              {v >= 75 ? "Strong match" : v >= 50 ? "Needs work" : "Weak match"}
            </div>
          </div>
        </div>
      );
    };

    const Tag = ({ children, tone }) => {
      const styles = {
        matched: { bg: "#173A2A", fg: "#4BE9A1", border: "#1F5A3F" },
        danger: { bg: "#3D1B1F", fg: "#FF8B8B", border: "#5C262C" },
        neutral: { bg: "#1F2029", fg: "#C9CBE0", border: "#33354A" },
        skill: { bg: "#241B3D", fg: "#C6ACFF", border: "#3B2C63" },
        yellow: { bg: "#3A2E0E", fg: "#FFC24B", border: "#5C4A1A" },
      };
      const s = styles[tone] || styles.skill;
      return (
        <span style={{
          display: "inline-block", fontSize: 12, padding: "5px 11px", borderRadius: 8,
          background: s.bg, color: s.fg, border: `1px solid ${s.border}`,
          margin: "0 6px 6px 0", fontWeight: 600,
        }}>
          {children}
        </span>
      );
    };

    const label = { fontSize: 11.5, fontWeight: 700, color: "#787C8C", textTransform: "uppercase", letterSpacing: "0.06em", margin: "16px 0 8px", textAlign: "left" };

    const primaryBtn = {
      fontSize: 13.5, fontWeight: 700, padding: "11px 18px", borderRadius: 10,
      background: "linear-gradient(135deg, #8B5CF6, #6D3CE8)", color: "#FFFFFF", border: "none", cursor: "pointer",
      boxShadow: "0 4px 14px rgba(139,92,246,0.35)",
    };
    const secondaryBtn = {
      fontSize: 13.5, fontWeight: 700, padding: "11px 18px", borderRadius: 10,
      background: "transparent", color: "#E9E9EE", border: "1.5px solid #33354A", cursor: "pointer", opacity: 0.85,
    };
    const analyzeDoneBtn = {
      fontSize: 13.5, fontWeight: 700, padding: "11px 18px", borderRadius: 10,
      background: "linear-gradient(135deg, #39E991, #1FB874)", color: "#06110B", border: "none", cursor: "pointer",
      boxShadow: "0 4px 14px rgba(57,233,145,0.35)", opacity: 0.85,
    };
    const generateDoneBtn = {
      fontSize: 13.5, fontWeight: 700, padding: "11px 18px", borderRadius: 10,
      background: "linear-gradient(135deg, #FFC24B, #E8A429)", color: "#1A1200", border: "none", cursor: "pointer",
      boxShadow: "0 4px 14px rgba(255,194,75,0.35)", opacity: 0.85,
    };

    const emptyNote = (text) => (
      <p style={{ fontSize: 12.5, color: "#5A5D68", margin: 0 }}>{text}</p>
    );

    const ACCENT_UPLOAD = "#8B5CF6";
    const ACCENT_JD = "#FF9F5A";
    const ACCENT_SKILLS = "#B084FF";
    const ACCENT_ANALYSIS = "#39E991";
    const ACCENT_RESUME = "#FFC24B";

    return(
        <div style={{
          minHeight: "100vh", width: "100vw", position: "relative", left: "50%", right: "50%",
          marginLeft: "-50vw", marginRight: "-50vw",
          background: "#0D0E11", color: "#E9E9EE",
          fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          boxSizing: "border-box", padding: "28px 32px 60px",
        }}>
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600;700&display=swap');
              * { box-sizing: border-box; }
              button:hover { filter: brightness(1.12); }
              button:active { filter: brightness(0.92); }
              textarea::placeholder { color: #5A5D68; }
              .panel-body::-webkit-scrollbar { width: 6px; }
              .panel-body::-webkit-scrollbar-thumb { background: #33354A; border-radius: 6px; }
              .panel-body::-webkit-scrollbar-track { background: transparent; }
              .ats-shell { display: grid; grid-template-columns: minmax(0,320px) minmax(0,1fr); gap: 22px; align-items: start; width: 100%; }
              .ats-results { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 18px; width: 100%; }
              @media (max-width: 1100px) { .ats-results { grid-template-columns: 1fr 1fr; } }
              @media (max-width: 860px) { .ats-shell { grid-template-columns: 1fr !important; } .ats-results { grid-template-columns: 1fr; } }
            `}</style>

            <div style={{ width: "100%" }}>

              

              <div style={{
                display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 20px",
                marginBottom: 24, padding: "14px 18px", background: "#17181D",
                border: "1px solid #2A2C33", borderRadius: 12,
              }}>
                {stages.map((s) => (
                  <div key={s.key} style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 0 }}>
                    <span style={dot(s.done)}>{s.done ? "\u2713" : ""}</span>
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: s.done ? "#E9E9EE" : "#5A5D68", whiteSpace: "nowrap" }}>{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="ats-shell">

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={panel(ACCENT_UPLOAD)}>
                    <h3 style={heading()}>{dotBefore(ACCENT_UPLOAD)}Resume</h3>
                    <label
                      htmlFor="resume-file"
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
                        border: "1.5px dashed #3A3C4A", borderRadius: 10, padding: "12px 14px",
                        cursor: "pointer", fontSize: 13, marginBottom: 12, width: "100%",
                        background: "#0D0E11", color: "#C6C8D3",
                      }}
                    >
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {file ? file.name : "Choose a resume file..."}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#B084FF", flexShrink: 0 }}>Browse</span>
                    </label>
                    <input id="resume-file" type="file" style={{ display: "none" }} onChange={(e) => setFile(e.target.files[0])}/>
                    <button style={{ ...primaryBtn, width: "100%" }} onClick={handleUpload}>Upload resume</button>
                  </div>

                  <div style={panel(ACCENT_JD)}>
                    <h3 style={heading()}>{dotBefore(ACCENT_JD)}Job description</h3>
                    <textarea
                      rows="9"
                      placeholder="Paste job description here..."
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      style={{
                        width: "100%", resize: "vertical", border: "1px solid #2A2C33", borderRadius: 10,
                        padding: 12, fontFamily: "inherit", fontSize: 13.5, color: "#E9E9EE",
                        background: "#0D0E11", marginBottom: 12, display: "block", textAlign: "left",
                      }}
                    />
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      <button style={analysis ? analyzeDoneBtn : primaryBtn} onClick={handleAnalyze}>
                        {analysis ? "\u2713 Analyzed" : "Analyze"}
                      </button>
                      <button style={generatedResume ? generateDoneBtn : secondaryBtn} onClick={handleGenerateResume}>
                        {generatedResume ? "\u2713 Generated" : "Generate resume"}
                      </button>
                      <button style={secondaryBtn} onClick={handleDownloadResume}>Download PDF</button>
                    </div>
                  </div>
                </div>

                <div className="ats-results">

                  <div style={panel(ACCENT_SKILLS)}>
                    <h3 style={heading()}>{dotBefore(ACCENT_SKILLS)}Extracted skills</h3>
                    {result ? (
                      <div className="panel-body" style={panelBody}>
                        <div style={{ marginBottom: 6 }}>
                          {result.skills.map((skill, index) => (
                            <Tag key={index} tone="skill">{skill}</Tag>
                          ))}
                        </div>
                        <div style={label}>Suggestions</div>
                        {result.suggestions.map((item, index) => (
                          <div key={index} style={{ display: "flex", gap: 9, fontSize: 13, lineHeight: 1.7, margin: "5px 0", color: "#C6C8D3" }}>
                            <span style={{ color: "#B084FF", fontWeight: 700 }}>&#9656;</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    ) : emptyNote("Upload a resume to see extracted skills.")}
                  </div>

                  <div style={panel(ACCENT_ANALYSIS)}>
                    <h3 style={heading()}>{dotBefore(ACCENT_ANALYSIS)}ATS analysis</h3>
                    {analysis ? (
                      <div className="panel-body" style={panelBody}>
                        <Gauge label="ATS score" value={analysis.ats_score} />
                        <Gauge label="Semantic score" value={analysis.semantic_score} />

                        <div style={label}>Matched skills</div>
                        <div style={{ marginBottom: 6 }}>
                          {analysis.matched_skills.map((skill, index) => (
                            <Tag key={index} tone="matched">{skill}</Tag>
                          ))}
                        </div>

                        <div style={label}>Missing skills</div>
                        <div style={{ marginBottom: 6 }}>
                          {analysis.missing_skills.map((skill, index) => (
                            <Tag key={index} tone="danger">{skill}</Tag>
                          ))}
                        </div>

                        <div style={label}>AI suggestions</div>
                        {analysis.ai_feedback ? renderFeedback(analysis.ai_feedback) : (
                          <p style={{ fontSize: 13, color: "#787C8C" }}>No AI feedback available</p>
                        )}
                      </div>
                    ) : emptyNote("Paste a job description and click Analyze.")}
                  </div>

                  <div style={panel(ACCENT_RESUME)}>
                    <h3 style={heading()}>{dotBefore(ACCENT_RESUME)}Optimized resume</h3>
                    {generatedResume ? (
                      <div className="panel-body" style={panelBody}>
                        <h4 style={{ margin: "0 0 2px", fontSize: 16, fontWeight: 700, color: "#FFFFFF", fontFamily: "'Space Grotesk', sans-serif" }}>{generatedResume.name}</h4>
                        <p style={{ margin: 0, fontSize: 12, color: "#9195A3" }}>{generatedResume.title}</p>
                        <p style={{ fontSize: 13, lineHeight: 1.7, marginTop: 10, color: "#C6C8D3" }}>{generatedResume.summary}</p>

                        <div style={label}>Frontend skills</div>
                        <div style={{ marginBottom: 6 }}>
                          {generatedResume.skills.Frontend.map((skill, index) => (
                            <Tag key={index} tone="yellow">{skill}</Tag>
                          ))}
                        </div>

                        <div style={label}>Backend skills</div>
                        <div style={{ marginBottom: 6 }}>
                          {generatedResume.skills.Backend.map((skill, index) => (
                            <Tag key={index} tone="yellow">{skill}</Tag>
                          ))}
                        </div>

                        <div style={label}>Projects</div>
                        {generatedResume.projects.map((project, index) => (
                          <div key={index} style={{ borderTop: "1px solid #2A2C33", paddingTop: 10, marginTop: 10 }}>
                            <h5 style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 700, color: "#FFFFFF" }}>{project.title}</h5>
                            {project.bullets.map((bullet, i) => (
                              <div key={i} style={{ display: "flex", gap: 9, fontSize: 12.5, lineHeight: 1.7, margin: "5px 0", color: "#C6C8D3" }}>
                                <span style={{ color: "#FFC24B", fontWeight: 700 }}>&#9656;</span>
                                <span>{bullet}</span>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : emptyNote("Click Generate resume to build an ATS-optimized version.")}
                  </div>

                </div>
              </div>
            </div>
        </div>
    );
}

export default ResumeUpload;