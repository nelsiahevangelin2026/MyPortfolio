async function loadPortfolio() {
  try {
    const response = await fetch("/api/portfolio");
    const data = await response.json();

    // 1. Populate Profile & Hero
    document.getElementById("nav-name").textContent = data.profile.name;
    document.getElementById("profile-name").textContent = data.profile.name;
    document.getElementById("profile-role").textContent = data.profile.role;
    document.getElementById("profile-bio").textContent = data.profile.bio;

    const emailLink = document.getElementById("profile-email");
    emailLink.href = `mailto:${data.profile.email}`;
    emailLink.textContent = `${data.profile.email} ↗`;

    document.getElementById("profile-github").href = data.profile.github;
    document.getElementById("profile-linkedin").href = data.profile.linkedin;

    // 2. Render Skills as Compact Editorial Pills
    const skillsList = document.getElementById("skills-list");
    skillsList.innerHTML = data.skills
      .map(
        (skill) => `
        <div class="skill-pill">
          <strong>${skill.name}</strong>
          <span class="skill-level">${skill.level}</span>
        </div>`,
      )
      .join("");

    // 3. Render Numbered Project Works
    const count = String(data.projects.length).padStart(2, "0");
    document.getElementById("project-count").textContent = `(${count}+)`;

    const projectsList = document.getElementById("projects-list");
    projectsList.innerHTML = data.projects
      .map((project, index) => {
        const num = String(index + 1).padStart(2, "0");
        const tags = (project.techStack || "")
          .split(",")
          .filter((t) => t.trim())
          .map((tag) => `<span class="tech-tag">${tag.trim()}</span>`)
          .join("");

        return `
        <article class="project-row">
          <div>
            <div class="project-meta">PROJECT ${num}</div>
            <h3>${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="tech-tags">${tags}</div>
          </div>
          ${
            project.link
              ? `<a href="${project.link}" target="_blank" class="project-btn">View Work ↗</a>`
              : ""
          }
        </article>`;
      })
      .join("");

    // 4. Render Honors / Achievements Rows
    const achievementsList = document.getElementById("achievements-list");
    achievementsList.innerHTML = data.achievements
      .map(
        (item) => `
        <div class="honor-row">
          <div>
            <span class="honor-year">${item.year}</span>
            <span class="honor-title">${item.title}</span>
          </div>
          <p class="honor-desc">${item.description}</p>
        </div>`,
      )
      .join("");
  } catch (error) {
    console.error("Error loading portfolio:", error);
  }
}

loadPortfolio();
