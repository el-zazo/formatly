// File conversion functions

// Main conversion function
async function convertData(data, targetFormat, originalName) {
  const baseName = originalName.replace(/\.[^/.]+$/, "");

  switch (targetFormat) {
    case "json":
      return {
        blob: new Blob([JSON.stringify(data, null, 2)], {
          type: "application/json",
        }),
        filename: `${baseName}.json`,
      };

    case "csv":
      const csv = convertToCSV(data);
      return {
        blob: new Blob([csv], { type: "text/csv" }),
        filename: `${baseName}.csv`,
      };

    case "xlsx":
      return createExcelFile(data, baseName);

    case "xml":
      const xml = convertToXML(data);
      return {
        blob: new Blob([xml], { type: "application/xml" }),
        filename: `${baseName}.xml`,
      };

    case "txt":
      const txt = convertToCSV(data, "\t");
      return {
        blob: new Blob([txt], { type: "text/plain" }),
        filename: `${baseName}.txt`,
      };

    default:
      throw new Error(`Unsupported format: ${targetFormat}`);
  }
}

// Convert data to CSV format
function convertToCSV(data, delimiter = ",") {
  if (data.length === 0) return "";

  const headers = Object.keys(data[0]);
  const csvRows = [headers.join(delimiter)];

  for (const row of data) {
    const values = headers.map((header) => {
      const val = row[header] ?? "";
      const escaped = String(val).replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(delimiter));
  }

  return csvRows.join("\n");
}

// Create Excel file with multiple sheets if needed
function createExcelFile(data, baseName) {
  const workbook = XLSX.utils.book_new();
  const totalRows = data.length;
  const numSheets = Math.ceil(totalRows / MAX_ROWS_PER_SHEET);

  for (let i = 0; i < numSheets; i++) {
    const start = i * MAX_ROWS_PER_SHEET;
    const end = Math.min(start + MAX_ROWS_PER_SHEET, totalRows);
    const sheetData = data.slice(start, end);
    const worksheet = XLSX.utils.json_to_sheet(sheetData);
    const sheetName = numSheets > 1 ? `Sheet${i + 1}` : "Sheet1";
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  }

  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  return {
    blob: new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
    filename: `${baseName}.xlsx`,
    sheetsInfo:
      numSheets > 1
        ? `Created ${numSheets} sheets (${MAX_ROWS_PER_SHEET.toLocaleString()} rows per sheet)`
        : null,
  };
}

// Convert data to XML format
function convertToXML(data) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<root>\n';

  for (const item of data) {
    xml += "  <record>\n";
    for (const [key, value] of Object.entries(item)) {
      const safeKey = key.replace(/[^a-zA-Z0-9_]/g, "_");
      const safeValue = String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
      xml += `    <${safeKey}>${safeValue}</${safeKey}>\n`;
    }
    xml += "  </record>\n";
  }

  xml += "</root>";
  return xml;
}
