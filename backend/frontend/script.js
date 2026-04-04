const API = "http://localhost:5000";

// 🔼 Upload File
async function uploadFile() {
  const fileInput = document.getElementById("fileInput");
  const folderInput = document.getElementById("folderInput");

  if (!fileInput.files[0]) {
    alert("Please select a file!");
    return;
  }

  let formData = new FormData();
  formData.append("file", fileInput.files[0]);
  formData.append("folder", folderInput.value);

  try {
    await fetch(`${API}/files/upload`, {
      method: "POST",
      body: formData
    });

    fileInput.value = "";
    folderInput.value = "";

    loadFiles();
  } catch (err) {
    console.log(err);
    alert("Upload failed ❌");
  }
}

// 📂 Load Files
async function loadFiles() {
  try {
    const res = await fetch(`${API}/files`);
    const data = await res.json();

    let html = "";

    data.forEach(file => {
      const name = file.name || "No Name";
      const size = file.size ? (file.size / 1024).toFixed(2) : 0;

      html += `
        <div class="file-card">
          <b>${name}</b> (${size} KB)
          <br><br>
          <button onclick="preview('${file.path}')">👁 Preview</button>
          <button onclick="download('${file.path}')">⬇ Download</button>
          <button onclick="deleteFile('${file._id}')">🗑 Delete</button>
        </div>
      `;
    });

    document.getElementById("fileList").innerHTML = html;

  } catch (err) {
    console.log(err);
  }
}

// 👁 Preview File (Image + PDF)
function preview(path) {
  const modal = document.getElementById("previewModal");
  const content = document.getElementById("previewContent");

  if (!path) {
    alert("File not found ❌");
    return;
  }

  if (path.endsWith(".pdf")) {
    content.innerHTML = `
      <iframe src="${API}/${path}" width="100%" height="500px"></iframe>
    `;
  } else {
    content.innerHTML = `
      <img src="${API}/${path}" width="100%" style="border-radius:10px;">
    `;
  }

  modal.style.display = "block";
}

// ❌ Close Preview
function closeModal() {
  document.getElementById("previewModal").style.display = "none";
}

// ⬇ Download
function download(path) {
  if (!path) {
    alert("File not found ❌");
    return;
  }
  window.open(`${API}/${path}`);
}

// 🗑 Delete File
async function deleteFile(id) {
  if (!confirm("Delete this file?")) return;

  try {
    await fetch(`${API}/files/${id}`, {
      method: "DELETE"
    });

    loadFiles();
  } catch (err) {
    console.log(err);
  }
}

// 🔍 Search
function searchFile() {
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.querySelectorAll(".file-card");

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(input) ? "block" : "none";
  });
}

// 🚀 Auto Load on Page Start
loadFiles();