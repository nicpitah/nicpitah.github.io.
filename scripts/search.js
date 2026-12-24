const pages = [
{
    name: "Eternal Frenemies: Return to Eternity",
    category: "Game",
    file: "eternalfrenemies/game.html",
    keywords: [
      "browser",
      "eternal",
      "frenemies",
      "visual",
      "noval",
      "e11ed0rad0"
    ]
  },
{
    name: "Make It Over",
    category: "Game",
    file: "makeitover/game.html",
    keywords: [
      "make",
      "over",
      "nature",
      "adventure",
      "ai",
      "daily"
    ]
  },
{
    name: "Ball Rampage",
    category: "Game",
    file: "ballrampage/game.html",
    keywords: [
      "ball",
      "rampage",
      "balls",
      "ball games",
      "arcade",
      "nicpitah"
    ]
  },

  {
    name: "Rocket Blaze",
    category: "Game",
    file: "rocketblaze/game.html",
    keywords: [
      "rocket",
      "space",
      "adventure",
      "mobile games",
      "nicpitah"
    ]
  }
];

const searchBar = document.getElementById("search-bar");
const searchResults = document.getElementById("search-results");

searchBar.addEventListener("input", function () {

  const query = searchBar.value.toLowerCase().trim();

  searchResults.innerHTML = "";

  if (query === "") {
    return;
  }

  const results = pages.filter(function (page) {

    const searchableText =
      page.name + " " +
      page.category + " " +
      page.keywords.join(" ");

    return searchableText.toLowerCase().includes(query);

  });

  results.forEach(function (page) {

    const result = document.createElement("p");

    const link = document.createElement("a");

    link.href = page.file;
    link.textContent = page.name;

    result.appendChild(link);

    result.style.padding = "10px";
    result.style.margin = "0";
    result.style.borderBottom = "5px solid #ccc"

    searchResults.appendChild(result);

  });

  if (results.length === 0) {
    searchResults.textContent = "Sorry, search unavailable";
  }

});


