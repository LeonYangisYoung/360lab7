// Lab 7 & 8: ChatGPT helped me draft and review this JavaScript.
// I checked the code and adjusted the menu items for the Campus Cafe.

// PART B: CHANGE THE PAGE
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Welcome to the Campus Cafe";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", function () {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function () {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  html.setAttribute("data-bs-theme", isDark ? "light" : "dark");
  themeBtn.textContent = isDark ? "Dark mode" : "Light mode";
  themeBtn.setAttribute("aria-pressed", String(!isDark));
});

// PART C: CARDS FROM THE ARRAY
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }
  if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

// Create the HTML for one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <div class="card-body">
          <h2 class="card-title">${item.title}</h2>
          <p class="card-text">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary save-btn"
            data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </article>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");

// Draw cards from the array. The HTML file stays empty.
tourList.innerHTML = items.map(cardHTML).join("");

// One listener handles every Save button.
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }

  const isSaved = button.classList.toggle("is-saved");
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));

  const numberSaved = tourList.querySelectorAll('.save-btn[aria-pressed="true"]').length;
  savedCount.textContent = numberSaved;
});
