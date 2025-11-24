// File parsing functions

// Read file data based on extension
async function readFileData(fileObj) {
  const file = fileObj.file;
  const ext = fileObj.ext;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        let data;
        if (ext === "json") {
          data = JSON.parse(e.target.result);
          if (!Array.isArray(data)) data = [data];
        } else if (ext === "csv" || ext === "txt") {
          data = parseCSV(e.target.result);
        } else if (ext === "xlsx" || ext === "xls") {
          const workbook = XLSX.read(e.target.result, { type: "binary" });
          data = [];
          workbook.SheetNames.forEach((sheetName) => {
            const sheet = workbook.Sheets[sheetName];
            const sheetData = XLSX.utils.sheet_to_json(sheet);
            data = data.concat(sheetData);
          });
        } else if (ext === "xml") {
          data = parseXML(e.target.result);
        }
        resolve(data);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error("Failed to read file"));

    if (ext === "xlsx" || ext === "xls") {
      reader.readAsBinaryString(file);
    } else {
      reader.readAsText(file);
    }
  });
}

// Parse CSV text to array of objects
function parseCSV(text) {
  const lines = text.trim().split("\n");
  if (lines.length === 0) return [];

  const headers = parseCSVLine(lines[0]);
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index] || "";
    });
    data.push(row);
  }

  return data;
}

// Parse a single CSV line handling quotes
function parseCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

// Parse XML text to array of objects
function parseXML(text) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, "text/xml");
  const items = doc.querySelectorAll("item, record, row");

  if (items.length === 0) {
    const root = doc.documentElement;
    const children = root.children;
    if (children.length > 0) {
      return Array.from(children).map((child) => {
        const obj = {};
        Array.from(child.children).forEach((el) => {
          obj[el.tagName] = el.textContent;
        });
        return obj;
      });
    }
  }

  return Array.from(items).map((item) => {
    const obj = {};
    Array.from(item.children).forEach((child) => {
      obj[child.tagName] = child.textContent;
    });
    return obj;
  });
}
