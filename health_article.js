// Fetch JSON data and display articles dynamically
fetch('./health_article.json')
  .then(response => response.json())
  .then(data => {
      const articlesDiv = document.getElementById("articles");
      data.articles.forEach(article => {
          const articleElement = document.createElement("div");
          articleElement.innerHTML = `
              <h2>${article.title}</h2>
              <p><strong>Description:</strong> ${article.description}</p>
              <p><strong>Ways to Achieve:</strong></p>
              <ul>
                  ${article.ways_to_achieve.map(item => `<li>${item}</li>`).join("")}
              </ul>
              <p><strong>Benefits:</strong></p>
              <ul>
                  ${article.benefits.map(item => `<li>${item}</li>`).join("")}
              </ul>
              <hr>
          `;
          articlesDiv.appendChild(articleElement);
      });
  })
  .catch(error => console.error("Error loading JSON data:", error));
