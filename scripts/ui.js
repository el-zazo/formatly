// UI rendering functions

// DOM element references
let dropZoneFull, addFilesSection, addFilesBtn, fileInput;

// Initialize DOM references
function initDOMReferences() {
  dropZoneFull = document.getElementById("dropZoneFull");
  addFilesSection = document.getElementById("addFilesSection");
  addFilesBtn = document.getElementById("addFilesBtn");
  fileInput = document.getElementById("fileInput");
}

// Render the file list UI
function renderFiles() {
  const fileList = document.getElementById("fileList");
  const actionButtons = document.getElementById("actionButtons");
  const emptyState = document.getElementById("emptyState");
  const downloadSelectedSection = document.getElementById(
    "downloadSelectedSection"
  );
  const files = getFiles();

  if (files.length === 0) {
    fileList.innerHTML = "";
    actionButtons.classList.add("hidden");
    emptyState.classList.remove("hidden");
    downloadSelectedSection.classList.add("hidden");
    dropZoneFull.classList.remove("hidden");
    addFilesSection.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  actionButtons.classList.remove("hidden");
  dropZoneFull.classList.add("hidden");
  addFilesSection.classList.remove("hidden");

  document.getElementById("fileCount").textContent = files.length;

  // Count total conversions
  const totalConversions = files.reduce(
    (sum, f) => sum + f.conversions.length,
    0
  );
  document.getElementById("conversionCount").textContent = totalConversions;

  // Count selected converted conversions
  let selectedConvertedCount = 0;
  files.forEach((f) => {
    f.conversions.forEach((c) => {
      if (c.selected && c.converted) selectedConvertedCount++;
    });
  });

  if (selectedConvertedCount > 0) {
    downloadSelectedSection.classList.remove("hidden");
    document.getElementById("selectedConvertedCount").textContent =
      selectedConvertedCount;
  } else {
    downloadSelectedSection.classList.add("hidden");
  }

  fileList.innerHTML = files.map((file) => renderFileCard(file)).join("");
}

// Render a single file card
function renderFileCard(file) {
  return `
        <div class="file-card bg-white rounded-2xl shadow-lg p-5 border border-gray-100" data-id="${
          file.id
        }">
            <div class="flex items-start gap-4">
                <div class="flex items-center pt-1">
                    <input type="checkbox" ${
                      file.selected ? "checked" : ""
                    } onchange="toggleFileSelect('${
    file.id
  }')" class="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" title="Select file">
                </div>
                <div class="w-14 h-14 ${
                  formatColors[file.ext]
                } rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    ${formatIcons[file.ext]}
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between mb-1">
                        <div class="flex items-center gap-2">
                            <h3 class="font-semibold text-gray-800 truncate">${
                              file.name
                            }</h3>
                            <span class="px-2 py-0.5 ${
                              formatColors[file.ext]
                            } rounded-full text-xs font-medium uppercase">${
    file.ext
  }</span>
                            <span class="text-sm text-gray-500">${formatFileSize(
                              file.file.size
                            )}</span>
                        </div>
                        <button onclick="deleteFile('${
                          file.id
                        }')" class="inline-flex items-center px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm font-medium transition-colors">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                            Delete
                        </button>
                    </div>
                    
                    <!-- Conversions List -->
                    <div class="mt-3 space-y-2">
                        ${file.conversions
                          .map((conv, index) =>
                            renderConversionRow(file, conv, index)
                          )
                          .join("")}
                        
                        <!-- Add Conversion Button -->
                        <button onclick="addConversion('${
                          file.id
                        }')" class="w-full flex items-center justify-center gap-2 p-2 border-2 border-dashed border-gray-300 hover:border-indigo-400 hover:bg-indigo-50 rounded-xl text-gray-500 hover:text-indigo-600 transition-all">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                            </svg>
                            <span class="text-sm font-medium">Add another format</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Render a single conversion row
function renderConversionRow(file, conv, index) {
  return `
        <div class="conversion-row flex flex-wrap items-center gap-3 p-3 bg-gray-50 rounded-xl ${
          conv.selected ? "ring-2 ring-indigo-300 bg-indigo-50" : ""
        }">
            <input type="checkbox" ${
              conv.selected ? "checked" : ""
            } onchange="toggleConversionSelect('${file.id}', '${
    conv.id
  }')" class="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" title="Select conversion">
            
            <span class="text-sm text-gray-600 font-medium">#${index + 1}</span>
            
            <div class="flex items-center gap-2">
                <span class="text-sm text-gray-600">Convert to:</span>
                <select onchange="updateTargetFormat('${file.id}', '${
    conv.id
  }', this.value)" class="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white">
                    ${formatOptions[file.ext]
                      .map(
                        (fmt) => `
                        <option value="${fmt}" ${
                          conv.targetFormat === fmt ? "selected" : ""
                        }>${fmt.toUpperCase()}</option>
                    `
                      )
                      .join("")}
                </select>
            </div>
            
            <button onclick="convertSingle('${file.id}', '${
    conv.id
  }')" class="inline-flex items-center px-3 py-1.5 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-lg text-sm font-medium transition-colors">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                ${conv.converted ? "Re-convert" : "Convert"}
            </button>
            
            ${
              conv.converted
                ? `
                <button onclick="downloadConversion('${file.id}', '${
                    conv.id
                  }')" class="inline-flex items-center px-3 py-1.5 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg text-sm font-medium transition-colors">
                    <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                    </svg>
                    Download
                </button>
                <span class="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                    ${conv.targetFormat.toUpperCase()}
                </span>
            `
                : ""
            }
            
            ${
              file.conversions.length > 1
                ? `
                <button onclick="removeConversion('${file.id}', '${conv.id}')" class="inline-flex items-center p-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors ml-auto" title="Remove this conversion">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            `
                : ""
            }
            
            ${
              conv.progress > 0 && conv.progress < 100
                ? `
                <div class="w-full mt-2">
                    <div class="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div class="progress-bar h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full" style="width: ${conv.progress}%"></div>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">Converting... ${conv.progress}%</p>
                </div>
            `
                : ""
            }
        </div>
    `;
}
