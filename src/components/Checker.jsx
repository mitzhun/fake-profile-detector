// src/components/Checker.jsx
import React, { useState } from "react";

const Checker = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Handle upload
  const handleUpload = async () => {
    if (!selectedFile) {
      setStatusMessage("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      setLoading(true);
      setStatusMessage("");

      const response = await fetch("http://localhost:8080/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setStatusMessage(`✅ Upload successful: ${data.message || "Done"}`);
    } catch (error) {
      setStatusMessage(`❌ Upload failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checker-container">
      <h2>Upload an Image for Verification</h2>

      {/* File input */}
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {/* Preview */}
      {previewUrl && (
        <div className="image-preview">
          <img src={previewUrl} alt="Preview" style={{ maxWidth: "200px" }} />
        </div>
      )}

      {/* Upload button */}
      <button className="btn primary" onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload Image"}
      </button>

      {/* Status */}
      {statusMessage && <p className="status">{statusMessage}</p>}
    </div>
  );
};

export default Checker;
