
const errBox = document.getElementById("errBox");
window.addEventListener("error", (e) => {
  if (!errBox) return;
  errBox.style.display = "block";
  errBox.textContent = "JS Error: " + (e.message || "Error");
});

const SUBJECT_CHAPTERS = {
  "History": [
    "1. ईंटें, मनके तथा अस्थियाँ",
    "2. राजा, किसान और नगर",
    "3. बंधुत्व, जाति तथा वर्ग",
    "4. विचारक, विश्वास और इमारतें",
    "5. यात्रियों के नज़रिये",
    "6. भक्ति-सूफी परंपराएँ",
    "7. एक साम्राज्य की राजधानी: विजयनगर",
    "8. किसान, ज़मींदार और राज्य",
    "9. शासक और इतिवृत्त",
    "10. उपनिवेशवाद और देहात",
    "11. विद्रोही और राज्य",
    "12. औपनिवेशिक शहर",
    "13. महात्मा गांधी और राष्ट्रीय आंदोलन",
    "14. विभाजन को समझना",
    "15. संविधान का निर्माण"
  ],
  "Geography": [
    "1. मानव भूगोल – प्रकृति एवं विषय क्षेत्र",
    "2. विश्व जनसंख्या – वितरण, घनत्व और वृद्धि",
    "3. जनसंख्या संघटन",
    "4. मानव विकास",
    "5. प्राथमिक क्रियाएँ"
  ],
  "Political Science": [
    "1. शीतयुद्ध का दौर",
    "2. दो ध्रुवीयता का अंत",
    "3. समकालीन दक्षिण एशिया",
    "4. अंतर्राष्ट्रीय संगठन"
  ],
  "Hindi": [
    "1. बातचीत",
    "2. उसने कहा था",
    "3. संपूर्ण क्रांति",
    "4. अर्धनारीश्वर"
  ],
  "English": [
    "1. Indian Civilization and Culture",
    "2. Bharat is My Home",
    "3. A Pinch of Snuff"
  ],
  "Home Science": [
    "1. कार्य, आजीविका तथा जीविका",
    "2. नैदानिक पोषण और आहारिकी"
  ]
};

const subjectsView = document.getElementById("subjectsView");
const chaptersView = document.getElementById("chaptersView");
const panelView = document.getElementById("panelView");
const chaptersContainer = document.getElementById("chaptersContainer");

function showSubjects() {
  panelView.classList.add("hidden");
  chaptersView.classList.add("hidden");
  subjectsView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSubject(name) {
  const list = SUBJECT_CHAPTERS[name] || [];
  subjectsView.classList.add("hidden");
  panelView.classList.add("hidden");
  chaptersView.classList.remove("hidden");
  document.getElementById("activeSubTitle").textContent = name + " (" + list.length + ")";

  chaptersContainer.innerHTML = list.map((ch) => {
    const safeCh = ch.replace(/'/g, "\\'");
    return `
      <article class="ch-card">
        <div class="ch-title">${ch}</div>
        <div class="ch-actions">
          <button type="button" class="act-btn act-quiz" onclick="openChapterTool('${name}', '${safeCh}', 'Quiz')">Play Quiz</button>
          <button type="button" class="act-btn act-notes" onclick="openChapterTool('${name}', '${safeCh}', 'Notes')">Read Notes</button>
          <button type="button" class="act-btn act-dl" onclick="this.textContent='✓ Saved'">↓ Download</button>
          <button type="button" class="act-btn act-map" onclick="openChapterTool('${name}', '${safeCh}', 'Mind Map')">🧠 Mind Map</button>
        </div>
      </article>
    `;
  }).join("");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openChapterTool(sub, ch, mode) {
  panelView.classList.remove("hidden");
  panelView.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong>${mode} • ${sub}</strong>
      <button type="button" class="back-btn" onclick="panelView.classList.add('hidden')">Band</button>
    </div>
    <div>${ch} — yahan ${mode} open hoga.</div>
  `;
  panelView.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function openPanel(name) {
  subjectsView.classList.add("hidden");
  chaptersView.classList.add("hidden");
  panelView.classList.remove("hidden");

  const xpEl = document.getElementById("xpVal");
  const xp = xpEl ? xpEl.textContent : "0";

  if (name === "Study") {
    panelView.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>Study</strong>
        <button type="button" class="back-btn" onclick="showSubjects()">Home</button>
      </div>
      <div>Yahan aap apna naya Study section baad mein add karenge.</div>
    `;
    return;
  }

  panelView.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong>${name}</strong>
      <button type="button" class="back-btn" onclick="showSubjects()">Band</button>
    </div>
    <div>${name === "XP Rank" ? "#1 Suman Roy — " + xp + " XP" : name + " section active hai."}</div>
  `;
}

function setActiveTab(el, name) {
  document.querySelectorAll(".dock-btn").forEach((b) => b.classList.remove("active"));
  if (el) el.classList.add("active");

  if (name === "Home") return showSubjects();
  return openPanel(name);
}
