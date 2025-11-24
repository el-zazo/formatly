// Configuration and constants
const MAX_ROWS_PER_SHEET = 100000;

const formatOptions = {
  csv: ["json", "xlsx", "xml", "txt"],
  json: ["csv", "xlsx", "xml", "txt"],
  xlsx: ["csv", "json", "xml", "txt"],
  xls: ["csv", "json", "xlsx", "xml", "txt"],
  xml: ["csv", "json", "xlsx", "txt"],
  txt: ["csv", "json", "xlsx", "xml"],
};

const formatIcons = {
  csv: "📊",
  json: "📋",
  xlsx: "📗",
  xls: "📗",
  xml: "📄",
  txt: "📝",
};

const formatColors = {
  csv: "bg-green-100 text-green-700",
  json: "bg-yellow-100 text-yellow-700",
  xlsx: "bg-emerald-100 text-emerald-700",
  xls: "bg-emerald-100 text-emerald-700",
  xml: "bg-blue-100 text-blue-700",
  txt: "bg-gray-100 text-gray-700",
};
