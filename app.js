const SUBJECT_STATS = {
  "History": { ico: "🏛️", qs: "1500 Qs", active: 28 },
  "Geography": { ico: "🌍", qs: "2200 Qs", active: 20 },
  "Political Science": { ico: "⚖️", qs: "90 Qs", active: 40 },
  "Hindi": { ico: "📖", qs: "145 Qs", active: 60 },
  "English": { ico: "📝", qs: "270 Qs", active: 16 },
  "Home Science": { ico: "🏠", qs: "1600 Qs", active: 0 }
};

function openPanel(name) {
  subjectsView.classList.add("hidden");
  chaptersView.classList.add("hidden");
  panelView.classList.remove("hidden");

  if (name === "Study") {
    const cards = Object.keys(SUBJECT_CHAPTERS).map((sub) => {
      const chCount = SUBJECT_CHAPTERS[sub].length;
      const st = SUBJECT_STATS[sub] || { ico: "📘", qs: "0 Qs", active: 0 };
      const label = st.active > 0 ? `${st.active}% Active` : "Start Now";

      return `
        <button type="button" class="study-card" onclick="openSubject('${sub}')">
          <div class="study-top">
            <span class="study-ico">${st.ico}</span>
            <span class="study-badge">${chCount} Ch</span>
          </div>
          <div class="study-title">${sub}</div>
          <div class="study-sub">${st.qs} • ${label}</div>
          <div class="study-bar">
            <div class="study-fill" style="width:${st.active}%;"></div>
          </div>
        </button>
      `;
    }).join("");

    panelView.innerHTML = `
      <div class="ch-head">
        <div style="font-size:17px;font-weight:900;color:#facc15;">Study Tracker</div>
        <button type="button" class="back-btn" onclick="showSubjects()">← Home</button>
      </div>
      <div class="study-grid">${cards}</div>
    `;
    return;
  }

  const xpEl = document.getElementById("xpVal");
  const xp = xpEl ? xpEl.textContent : "0";

  panelView.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong>${name}</strong>
      <button type="button" class="back-btn" onclick="showSubjects()">Band</button>
    </div>
    <div>${name === "XP Rank" ? "#1 Suman Roy — " + xp + " XP" : name + " section active hai."}</div>
  `;
}
