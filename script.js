
// ==================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ==================================================

const MY_NAME = "K Vikas";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Ensure the ability and Explore uniqueness.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const SKILLS = ["communication", "thinking broader"];

const HOBBIES = ["🏏 Cricket", "drawing", "exploring", "🎵 Music"];

const GITHUB_URL = "https://github.com/";

const LINKEDIN_URL = "https://www.linkedin.com/";

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ==================================================
// DO NOT EDIT BELOW THIS LINE
// ==================================================

// Apply website colors

document.documentElement.style.setProperty("--accent", THEME_COLOR);

document.documentElement.style.setProperty("--background", BACKGROUND_COLOR);

document.documentElement.style.setProperty("--card", CARD_COLOR);


// Display personal details

document.getElementById("heroName").textContent = MY_NAME;

document.getElementById("branchBadge").textContent = MY_BRANCH;

document.getElementById("heroBio").textContent = MY_BIO;

document.getElementById("footerName").textContent = MY_NAME;

document.getElementById("currentYear").textContent = new Date().getFullYear();


// Social links

document.getElementById("githubLink").href = GITHUB_URL;

document.getElementById("linkedinLink").href = LINKEDIN_URL;


// Display skills

const skillsList = document.getElementById("skillsList");

SKILLS.forEach(function(skill) {
  const card = document.createElement("div");

  card.className = "skill-card";

  card.textContent = skill;

  skillsList.appendChild(card);
});


// Display projects

const projectsList = document.getElementById("projectsList");

PROJECTS.forEach(function(project, index) {

  const parts = project.split("|");

  const title = parts[0].trim();

  const description = parts[1] ? parts[1].trim() : "";

  const card = document.createElement("article");

  card.className = "project-card";

  const number = document.createElement("span");

  number.className = "project-number";

  number.textContent = String(index + 1).padStart(2, "0");

  const heading = document.createElement("h3");

  heading.textContent = title;

  const paragraph = document.createElement("p");

  paragraph.textContent = description;

  card.append(number, heading, paragraph);

  projectsList.appendChild(card);
});


// Add hobby cards

const hobbiesList = document.getElementById("hobbiesList");

function addHobbyCard(hobby) {

  const card = document.createElement("div");

  card.className = "hobby-card";

  const icon = document.createElement("span");

  icon.className = "hobby-icon";

  const label = document.createElement("span");

  label.textContent = hobby;

  const firstCharacter = Array.from(hobby)[0];

  const hasEmoji = firstCharacter &&
    /\p{Extended_Pictographic}/u.test(firstCharacter);

  icon.textContent = hasEmoji ? firstCharacter : "✦";

  card.append(icon, label);

  hobbiesList.appendChild(card);
}


// Display default hobbies

HOBBIES.forEach(function(hobby) {
  addHobbyCard(hobby);
});


// Add new hobby using the form

const addHobbyForm = document.getElementById("addHobbyForm");

const hobbyInput = document.getElementById("hobbyInput");

const hobbyMessage = document.getElementById("hobbyMessage");

addHobbyForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const newHobby = hobbyInput.value.trim();

  if (newHobby === "") {
    hobbyMessage.textContent = "Please enter a hobby first.";
    hobbyInput.focus();
    return;
  }

  addHobbyCard(newHobby);

  hobbyInput.value = "";

  hobbyMessage.textContent = "Hobby added successfully!";

});


// Mobile navigation

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navLinks.querySelectorAll("a").forEach(function(link) {

  link.addEventListener("click", function() {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});
