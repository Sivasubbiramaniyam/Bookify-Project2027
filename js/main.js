// Bookify – homepage interactions: category filter and live search.

/* ----- Category filter ----- */
let currentFilter = ""; // Track current active filter

function filterCategory(category) {
  const allEvents = document.querySelectorAll(
    ".Action, .Comedy, .Drama, .Fantasy, .Horror, .Dolphin, .StandupComedy, .Concert, .Circus"
  );

  // If same category clicked again → Reset to show all
  if (currentFilter === category) {
    allEvents.forEach((event) => (event.style.display = "inline-block"));
    currentFilter = ""; // Reset filter
    return;
  }

  // Otherwise apply filter
  allEvents.forEach((event) => (event.style.display = "none"));

  if (category === "Movies") {
    document
      .querySelectorAll(".Action, .Comedy, .Drama, .Fantasy, .Horror")
      .forEach((event) => (event.style.display = "inline-block"));
  } else if (category === "Comedy") {
    document
      .querySelectorAll(".StandupComedy")
      .forEach((event) => (event.style.display = "inline-block"));
  } else if (category === "Circus") {
    document
      .querySelectorAll(".Circus, .Dolphin")
      .forEach((event) => (event.style.display = "inline-block"));
  } else if (category === "Concert") {
    document
      .querySelectorAll(".Concert")
      .forEach((event) => (event.style.display = "inline-block"));
  }

  currentFilter = category; // Save current active filter
}

// Attach events
document.querySelector(".booking button:nth-child(1)").onclick = () =>
  filterCategory("Movies");
document.querySelector(".booking button:nth-child(2)").onclick = () =>
  filterCategory("Comedy");
document.querySelector(".booking button:nth-child(3)").onclick = () =>
  filterCategory("Circus");
document.querySelector(".booking button:nth-child(4)").onclick = () =>
  filterCategory("Concert");

/* ----- Live search ----- */
document
  .querySelector(".searchbar")
  .addEventListener("input", function () {
    let searchValue = this.value.toLowerCase();
    let items = document.querySelectorAll(
      ".Action, .Comedy, .Drama, .Fantasy, .Horror, .Dolphin, .StandupComedy, .Concert, .Circus"
    );

    items.forEach(function (item) {
      let text = item.querySelector(".p1").innerText.toLowerCase();

      if (text.includes(searchValue) || searchValue === "") {
        item.style.display = "inline-block";
      } else {
        item.style.display = "none";
      }
    });
  });

/* ----- Animated category filter ----- */
const categories = {
  Movies: [".Action", ".Drama", ".Fantasy", ".Horror"],
  Comedy: [".Comedy", ".StandupComedy"],
  Concert: [".Concert"],
  Circus: [".Circus", ".Dolphin"],
};

document.querySelectorAll(".booking button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.innerText;
    const allItems = document.querySelectorAll(
      ".Action, .Comedy, .Drama, .Fantasy, .Horror, .Dolphin, .StandupComedy, .Concert, .Circus"
    );

    // If already filtered, reset
    if (btn.classList.contains("active")) {
      allItems.forEach((item) => {
        item.style.display = "inline-block";
        item.style.opacity = "1";
        item.style.transform = "scale(1)";
      });
      document
        .querySelectorAll(".booking button")
        .forEach((b) => b.classList.remove("active"));
      return;
    }

    document
      .querySelectorAll(".booking button")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    allItems.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "scale(0.8)";
      setTimeout(() => {
        item.style.display = "none";
      }, 300);
    });

    categories[category].forEach((sel) => {
      const items = document.querySelectorAll(sel);
      items.forEach((item) => {
        setTimeout(() => {
          item.style.display = "inline-block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 50);
        }, 300);
      });
    });
  });
});
