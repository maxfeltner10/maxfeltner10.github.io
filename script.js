/* No fetch or build process: project listings also work when index.html is opened directly. */
(function () {
  "use strict";
  function renderProjects(items, target) {
    items.forEach(function (project, index) {
      const article = document.createElement("article");
      article.className = "project-row";
      const number = document.createElement("span");
      number.className = "project-number";
      number.setAttribute("aria-hidden", "true");
      number.textContent = String(index + 1).padStart(2, "0");
      const body = document.createElement("div");
      const category = document.createElement("p");
      category.className = "project-category";
      category.textContent = project.category;
      if (project.status) {
        const status = document.createElement("span");
        status.className = "project-status";
        status.textContent = project.status;
        category.append(status);
      }
      const title = document.createElement("h3");
      title.textContent = project.title;
      const description = document.createElement("p");
      description.className = "description";
      description.textContent = project.description;
      const bottom = document.createElement("div");
      bottom.className = "project-bottom";
      const technologies = document.createElement("p");
      technologies.className = "technologies";
      technologies.textContent = project.technologies.join(" · ");
      const link = document.createElement("a");
      link.href = project.pagePath;
      link.textContent = "View Project →";
      link.setAttribute("aria-label", "View Project: " + project.title);
      bottom.append(technologies, link);
      body.append(category, title, description, bottom);
      article.append(number, body);
      target.append(article);
    });
  }
  renderProjects(projects.filter(function (p) { return p.featured; }), document.getElementById("featured-projects"));
  const additional = projects.filter(function (p) { return !p.featured; });
  if (additional.length) {
    document.getElementById("additional-projects-section").hidden = false;
    renderProjects(additional, document.getElementById("additional-projects"));
  }
}());

