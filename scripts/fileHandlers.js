// File handling functions

// Handle uploaded files
async function handleFiles(fileList) {
  let duplicateCount = 0;
  let addedCount = 0;

  const filesArray = Array.from(fileList);

  for (let i = 0; i < filesArray.length; i++) {
    const file = filesArray[i];
    const ext = file.name.split(".").pop().toLowerCase();

    if (formatOptions[ext]) {
      try {
        const hash = await generateFileHash(file);

        if (hasFileHash(hash)) {
          duplicateCount++;
          continue;
        }

        addFileHash(hash);

        const uniqueId = generateUniqueId("file") + "_" + i;
        const conversionId = generateUniqueId("conv");

        addFile({
          id: uniqueId,
          file: file,
          name: file.name,
          ext: ext,
          hash: hash,
          selected: false,
          conversions: [
            {
              id: conversionId,
              targetFormat: formatOptions[ext][0],
              converted: false,
              convertedData: null,
              progress: 0,
              selected: false,
            },
          ],
        });
        addedCount++;
      } catch (error) {
        console.error("Error processing file:", file.name, error);
      }
    }
  }

  if (duplicateCount > 0) {
    showNotification(`${duplicateCount} duplicate file(s) skipped`, "warning");
  }

  if (addedCount > 0) {
    showNotification(`${addedCount} file(s) added successfully`, "info");
  }

  renderFiles();
}

// Add a new conversion to a file
function addConversion(fileId) {
  const file = findFile(fileId);
  if (!file) return;

  // Get formats that are not already in the conversion list
  const existingFormats = file.conversions.map((c) => c.targetFormat);
  const availableFormats = formatOptions[file.ext].filter(
    (f) => !existingFormats.includes(f)
  );

  if (availableFormats.length === 0) {
    showNotification("All available formats already added", "warning");
    return;
  }

  const conversionId = generateUniqueId("conv");
  file.conversions.push({
    id: conversionId,
    targetFormat: availableFormats[0],
    converted: false,
    convertedData: null,
    progress: 0,
    selected: false,
  });

  renderFiles();
}

// Remove a conversion from a file
function removeConversion(fileId, conversionId) {
  const file = findFile(fileId);
  if (!file) return;

  if (file.conversions.length <= 1) {
    showNotification("At least one conversion must remain", "warning");
    return;
  }

  file.conversions = file.conversions.filter((c) => c.id !== conversionId);
  renderFiles();
}

// Update target format for a conversion
function updateTargetFormat(fileId, conversionId, format) {
  const file = findFile(fileId);
  if (!file) return;

  const conversion = file.conversions.find((c) => c.id === conversionId);
  if (conversion) {
    // Check if this format is already used in another conversion
    const formatExists = file.conversions.some(
      (c) => c.id !== conversionId && c.targetFormat === format
    );
    if (formatExists) {
      showNotification("This format is already added for this file", "warning");
      renderFiles();
      return;
    }
    conversion.targetFormat = format;
    conversion.converted = false;
    conversion.convertedData = null;
  }
  renderFiles();
}

// Toggle conversion selection
function toggleConversionSelect(fileId, conversionId) {
  const file = findFile(fileId);
  if (!file) return;

  const conversion = file.conversions.find((c) => c.id === conversionId);
  if (conversion) {
    conversion.selected = !conversion.selected;
  }
  renderFiles();
}

// Toggle file selection
function toggleFileSelect(id) {
  const file = findFile(id);
  if (file) {
    file.selected = !file.selected;
    // Also select/deselect all conversions
    file.conversions.forEach((c) => (c.selected = file.selected));
  }
  renderFiles();
}

// Select all files and conversions
function selectAll() {
  getFiles().forEach((f) => {
    f.selected = true;
    f.conversions.forEach((c) => (c.selected = true));
  });
  renderFiles();
}

// Deselect all files and conversions
function deselectAll() {
  getFiles().forEach((f) => {
    f.selected = false;
    f.conversions.forEach((c) => (c.selected = false));
  });
  renderFiles();
}

// Delete a single file
function deleteFile(id) {
  removeFile(id);
  renderFiles();
}

// Delete selected files
function deleteSelected() {
  getFiles()
    .filter((f) => f.selected)
    .forEach((f) => {
      removeFile(f.id);
    });
  renderFiles();
}

// Clear all files
function clearAll() {
  setFiles([]);
  clearFileHashes();
  renderFiles();
}
