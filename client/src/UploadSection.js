import "./UploadSection.css";

function UploadSection() {
  return (
    <div className="upload-wrapper">

      <div className="info-box">
        <p>
          Upload 1–3 files to see individual progress bars.
          Upload 4 or more files to trigger bulk notifications.
        </p>
      </div>

      <div className="upload-box">

        <div className="upload-icon">
          📄
        </div>

        <h2>Drop files here or click to browse</h2>

        <p>Upload PDF files only</p>

        <input
          type="file"
          multiple
          accept=".pdf"
        />

      </div>

    </div>
  );
}

export default UploadSection;