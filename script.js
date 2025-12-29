// Load ideas from localStorage or start empty
let ideas = JSON.parse(localStorage.getItem("ideas")) || [];

// Elements
let ideaInput = document.getElementById("ideaInput");
let ideaList = document.getElementById("ideaList");
let searchInput = document.getElementById("searchInput");

// Track edit mode
let editIndex = null;

// Initial render
displayIdeas(ideas);

// Save or update idea
function saveIdea() {
    let text = ideaInput.value.trim();
    if (text === "") return;

    let now = new Date();
    let time = now.toLocaleString();

    if (editIndex === null) {
        ideas.push({ text, time });
    } else {
        ideas[editIndex].text = text;
        ideas[editIndex].time = "Edited: " + time;
        editIndex = null;
    }

    localStorage.setItem("ideas", JSON.stringify(ideas));
    ideaInput.value = "";
    displayIdeas(ideas);
}

// Display ideas (accepts filtered list)
function displayIdeas(list) {
    ideaList.innerHTML = "";

    list.forEach((idea, index) => {
        let li = document.createElement("li");

        let content = document.createElement("div");

        let text = document.createElement("span");
        text.innerText = idea.text;

        let time = document.createElement("small");
        time.innerText = idea.time;
        time.style.display = "block";
        time.style.color = "#777";
        time.style.fontSize = "0.75rem";

        content.appendChild(text);
        content.appendChild(time);

        let buttons = document.createElement("div");

        let editBtn = document.createElement("button");
        editBtn.innerText = "✏️";
        editBtn.onclick = () => editIdea(index);

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "❌";
        deleteBtn.onclick = () => deleteIdea(index);

        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        li.appendChild(content);
        li.appendChild(buttons);
        ideaList.appendChild(li);
    });
}

// Filter ideas
function filterIdeas() {
    let query = searchInput.value.toLowerCase();

    let filtered = ideas.filter(idea =>
        idea.text.toLowerCase().includes(query)
    );

    displayIdeas(filtered);
}

// Edit idea
function editIdea(index) {
    ideaInput.value = ideas[index].text;
    editIndex = index;
    ideaInput.focus();
}

// Delete idea
function deleteIdea(index) {
    ideas.splice(index, 1);
    localStorage.setItem("ideas", JSON.stringify(ideas));
    displayIdeas(ideas);
}
// Apply saved theme on load
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.getElementById("themeToggle").innerText = "☀️ Light Mode";
}

// Toggle theme
function toggleTheme() {
    document.body.classList.toggle("dark");

    let isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    document.getElementById("themeToggle").innerText =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}
