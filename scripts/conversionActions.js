// Conversion action functions

// Convert a single file conversion
async function convertSingle(fileId, conversionId) {
  const file = findFile(fileId);
  if (!file) return;

  const conversion = file.conversions.find((c) => c.id === conversionId);
  if (!conversion) return;

  conversion.progress = 10;
  renderFiles();

  try {
    const data = await readFileData(file);
    conversion.progress = 50;
    renderFiles();

    const converted = await convertData(
      data,
      conversion.targetFormat,
      file.name
    );
    conversion.progress = 90;
    renderFiles();

    conversion.convertedData = converted;
    conversion.converted = true;
    conversion.progress = 100;

    showNotification(
      `Converted ${file.name} to ${conversion.targetFormat.toUpperCase()}`,
      "success"
    );
    renderFiles();
  } catch (error) {
    console.error("Conversion error:", error);
    showNotification(
      `Error converting ${file.name}: ${error.message}`,
      "error"
    );
    conversion.progress = 0;
    renderFiles();
  }
}

// Convert all selected conversions
async function convertSelected() {
  let hasSelected = false;

  for (const file of getFiles()) {
    for (const conv of file.conversions) {
      if (conv.selected) {
        hasSelected = true;
        await convertSingle(file.id, conv.id);
      }
    }
  }

  if (!hasSelected) {
    showNotification(
      "Please select at least one conversion to convert",
      "warning"
    );
  }
}

// Download a single conversion
function downloadConversion(fileId, conversionId) {
  const file = findFile(fileId);
  if (!file) return;

  const conversion = file.conversions.find((c) => c.id === conversionId);
  if (!conversion || !conversion.convertedData) return;

  saveAs(conversion.convertedData.blob, conversion.convertedData.filename);
}

// Download all selected conversions as ZIP
async function downloadSelectedAsZip() {
  const zip = new JSZip();
  let count = 0;

  for (const file of getFiles()) {
    for (const conv of file.conversions) {
      if (conv.selected && conv.converted && conv.convertedData) {
        zip.file(conv.convertedData.filename, conv.convertedData.blob);
        count++;
      }
    }
  }

  if (count === 0) {
    showNotification(
      "Please select at least one converted file to download",
      "warning"
    );
    return;
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  saveAs(zipBlob, "converted_files.zip");
  showNotification(`Downloaded ${count} file(s) as ZIP`, "success");
}
