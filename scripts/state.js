// Application state management
let files = [];
let fileHashes = new Set();

// State getter functions
function getFiles() {
  return files;
}

function getFileHashes() {
  return fileHashes;
}

// State setter functions
function setFiles(newFiles) {
  files = newFiles;
}

function addFile(file) {
  files.push(file);
}

function removeFile(id) {
  const file = files.find((f) => f.id === id);
  if (file && file.hash) {
    fileHashes.delete(file.hash);
  }
  files = files.filter((f) => f.id !== id);
}

function addFileHash(hash) {
  fileHashes.add(hash);
}

function hasFileHash(hash) {
  return fileHashes.has(hash);
}

function clearFileHashes() {
  fileHashes.clear();
}

function findFile(id) {
  return files.find((f) => f.id === id);
}

function findConversion(fileId, conversionId) {
  const file = findFile(fileId);
  if (!file) return null;
  return file.conversions.find((c) => c.id === conversionId);
}
