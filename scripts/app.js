// Main application initialization

// Initialize event listeners
function initEventListeners() {
  // Drop zone click handler
  dropZoneFull.addEventListener("click", () => fileInput.click());
  addFilesBtn.addEventListener("click", () => fileInput.click());

  // Drop zone drag handlers
  dropZoneFull.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZoneFull.classList.add("dragover");
  });
  dropZoneFull.addEventListener("dragleave", (e) => {
    e.stopPropagation();
    dropZoneFull.classList.remove("dragover");
  });
  dropZoneFull.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropZoneFull.classList.remove("dragover");
    handleFiles(e.dataTransfer.files);
  });

  // Body drag handlers for global drop (only when files already exist)
  document.body.addEventListener("dragover", (e) => {
    e.preventDefault();
    if (getFiles().length > 0) {
      addFilesBtn.classList.add("border-indigo-400", "bg-indigo-50");
    }
  });
  document.body.addEventListener("dragleave", (e) => {
    if (
      e.target === document.body ||
      !document.body.contains(e.relatedTarget)
    ) {
      addFilesBtn.classList.remove("border-indigo-400", "bg-indigo-50");
    }
  });
  document.body.addEventListener("drop", (e) => {
    e.preventDefault();
    addFilesBtn.classList.remove("border-indigo-400", "bg-indigo-50");
    // Only handle if drop zone is hidden (files already exist)
    // This prevents double handling when dropping on the full drop zone
    if (getFiles().length > 0 && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  });

  // File input change handler
  fileInput.addEventListener("change", (e) => {
    handleFiles(e.target.files);
    fileInput.value = "";
  });
}

// Initialize the application
function initApp() {
  initDOMReferences();
  initEventListeners();
  renderFiles();
}

// Start the app when DOM is ready
document.addEventListener("DOMContentLoaded", initApp);
