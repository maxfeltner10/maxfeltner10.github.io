/* Classic scripts keep project listings usable when index.html is opened directly. */
(function () {
  "use strict";

  function renderProjects(items, target) {
    items.forEach(function (project) {
      const article = document.createElement("article");
      article.className = "project-row";

      const category = document.createElement("p");
      category.className = "project-category";
      category.textContent = project.category;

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
      link.textContent = "View project →";
      link.setAttribute("aria-label", "View project: " + project.title);

      bottom.append(technologies, link);
      article.append(category, title, description, bottom);
      target.append(article);
    });
  }

  renderProjects(projects.filter(function (project) {
    return project.featured;
  }), document.getElementById("featured-projects"));

  renderProjects(projects.filter(function (project) {
    return !project.featured;
  }), document.getElementById("additional-projects"));
}());
