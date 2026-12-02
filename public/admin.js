let portfolioData = null;

// Show a temporary confirmation or error banner at the top
function showStatus(message, isError = false) {
  const box = document.getElementById("status-msg");
  box.textContent = message;
  box.style.display = "block";
  box.style.background = isError ? "#fee2e2" : "#dbeafe";
  box.style.color = isError ? "#991b1b" : "#1e40af";
  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}

// Load all data from the API and populate forms & lists
async function loadAdminData() {
  const res = await fetch("/api/portfolio");
  portfolioData = await res.json();

  // Fill Profile Form
  document.getElementById("prof-name").value = portfolioData.profile.name || "";
  document.getElementById("prof-role").value = portfolioData.profile.role || "";
  document.getElementById("prof-bio").value = portfolioData.profile.bio || "";
  document.getElementById("prof-email").value =
    portfolioData.profile.email || "";
  document.getElementById("prof-github").value =
    portfolioData.profile.github || "";
  document.getElementById("prof-linkedin").value =
    portfolioData.profile.linkedin || "";

  // Render Existing Skills
  document.getElementById("admin-skills-list").innerHTML = portfolioData.skills
    .map(
      (s) => `
      <div class="honor-row">
        <div><strong>${s.name}</strong> <span class="skill-level">${s.level}</span></div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="secondary" onclick="editSkill(${s.id})">Edit</button>
          <button type="button" class="danger" onclick="deleteItem('skills', ${s.id})">Delete</button>
        </div>
      </div>`,
    )
    .join("");

  // Render Existing Projects
  document.getElementById("admin-projects-list").innerHTML =
    portfolioData.projects
      .map(
        (p) => `
      <div class="honor-row">
        <div>
          <strong>${p.title}</strong>
          <p class="honor-desc">${p.techStack || ""}</p>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="secondary" onclick="editProject(${p.id})">Edit</button>
          <button type="button" class="danger" onclick="deleteItem('projects', ${p.id})">Delete</button>
        </div>
      </div>`,
      )
      .join("");

  // Render Existing Achievements
  document.getElementById("admin-achievements-list").innerHTML =
    portfolioData.achievements
      .map(
        (a) => `
      <div class="honor-row">
        <div>
          <span class="honor-year">${a.year}</span>
          <strong>${a.title}</strong>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="secondary" onclick="editAch(${a.id})">Edit</button>
          <button type="button" class="danger" onclick="deleteItem('achievements', ${a.id})">Delete</button>
        </div>
      </div>`,
      )
      .join("");
}

// --- 1. UPDATE PROFILE (PUT) ---
document
  .getElementById("profile-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      name: document.getElementById("prof-name").value.trim(),
      role: document.getElementById("prof-role").value.trim(),
      bio: document.getElementById("prof-bio").value.trim(),
      email: document.getElementById("prof-email").value.trim(),
      github: document.getElementById("prof-github").value.trim(),
      linkedin: document.getElementById("prof-linkedin").value.trim(),
    };

    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      showStatus("Profile updated successfully!");
      loadAdminData();
    } else {
      showStatus("Failed to update profile.", true);
    }
  });

// --- 2. ADD OR EDIT SKILL (POST / PUT) ---
document.getElementById("skill-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("skill-id").value;
  const payload = {
    name: document.getElementById("skill-name").value.trim(),
    level: document.getElementById("skill-level").value,
  };

  const url = id ? `/api/skills/${id}` : "/api/skills";
  const method = id ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    showStatus(id ? "Skill updated!" : "Skill added!");
    resetSkillForm();
    loadAdminData();
  }
});

function editSkill(id) {
  const skill = portfolioData.skills.find((s) => s.id === id);
  document.getElementById("skill-id").value = skill.id;
  document.getElementById("skill-name").value = skill.name;
  document.getElementById("skill-level").value = skill.level;
  document.getElementById("skill-submit-btn").textContent = "Update Skill";
  document.getElementById("skill-cancel-btn").style.display = "inline-block";
}

function resetSkillForm() {
  document.getElementById("skill-form").reset();
  document.getElementById("skill-id").value = "";
  document.getElementById("skill-submit-btn").textContent = "Add Skill";
  document.getElementById("skill-cancel-btn").style.display = "none";
}

// --- 3. ADD OR EDIT PROJECT (POST / PUT) ---
document
  .getElementById("project-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("project-id").value;
    const payload = {
      title: document.getElementById("project-title").value.trim(),
      description: document.getElementById("project-desc").value.trim(),
      techStack: document.getElementById("project-tech").value.trim(),
      link: document.getElementById("project-link").value.trim(),
    };

    const url = id ? `/api/projects/${id}` : "/api/projects";
    const method = id ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      showStatus(id ? "Project updated!" : "Project added!");
      resetProjectForm();
      loadAdminData();
    }
  });

function editProject(id) {
  const p = portfolioData.projects.find((item) => item.id === id);
  document.getElementById("project-id").value = p.id;
  document.getElementById("project-title").value = p.title;
  document.getElementById("project-desc").value = p.description;
  document.getElementById("project-tech").value = p.techStack || "";
  document.getElementById("project-link").value = p.link || "";
  document.getElementById("project-submit-btn").textContent = "Update Project";
  document.getElementById("project-cancel-btn").style.display = "inline-block";
}

function resetProjectForm() {
  document.getElementById("project-form").reset();
  document.getElementById("project-id").value = "";
  document.getElementById("project-submit-btn").textContent = "Add Project";
  document.getElementById("project-cancel-btn").style.display = "none";
}

// --- 4. ADD OR EDIT ACHIEVEMENT (POST / PUT) ---
document
  .getElementById("achievement-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("ach-id").value;
    const payload = {
      title: document.getElementById("ach-title").value.trim(),
      year: document.getElementById("ach-year").value.trim(),
      description: document.getElementById("ach-desc").value.trim(),
    };

    const url = id ? `/api/achievements/${id}` : "/api/achievements";
    const method = id ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      showStatus(id ? "Achievement updated!" : "Achievement added!");
      resetAchForm();
      loadAdminData();
    }
  });

function editAch(id) {
  const a = portfolioData.achievements.find((item) => item.id === id);
  document.getElementById("ach-id").value = a.id;
  document.getElementById("ach-title").value = a.title;
  document.getElementById("ach-year").value = a.year;
  document.getElementById("ach-desc").value = a.description || "";
  document.getElementById("ach-submit-btn").textContent = "Update Achievement";
  document.getElementById("ach-cancel-btn").style.display = "inline-block";
}

function resetAchForm() {
  document.getElementById("achievement-form").reset();
  document.getElementById("ach-id").value = "";
  document.getElementById("ach-submit-btn").textContent = "Add Achievement";
  document.getElementById("ach-cancel-btn").style.display = "none";
}

// --- 5. DELETE ANY ITEM (DELETE) ---
async function deleteItem(section, id) {
  if (!confirm("Are you sure you want to delete this item?")) return;

  const res = await fetch(`/api/${section}/${id}`, { method: "DELETE" });
  if (res.ok) {
    showStatus("Item deleted!");
    loadAdminData();
  }
}

loadAdminData();
