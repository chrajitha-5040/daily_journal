let entries = JSON.parse(localStorage.getItem("journalEntries")) || [];

let editIndex = -1;

displayEntries();

// Save or Update Journal
function saveJournal() {

    let title = document.getElementById("title").value.trim();
    let text = document.getElementById("journal").value.trim();
    let category = document.getElementById("category").value;
    let mood = document.getElementById("mood").value;
    let date = document.getElementById("date").value;

    if (title === "" || text === "") {
        alert("Please fill all fields.");
        return;
    }

    let journal = {
        title: title,
        text: text,
        category: category,
        mood: mood,
        date: date || new Date().toLocaleDateString(),
        favorite: false
    };

    if (editIndex === -1) {
        entries.unshift(journal);
    } else {
        journal.favorite = entries[editIndex].favorite;
        entries[editIndex] = journal;
        editIndex = -1;
    }

    localStorage.setItem("journalEntries", JSON.stringify(entries));

    clearForm();

    displayEntries();
}

// Display Entries
function displayEntries() {

    let container = document.getElementById("entries");

    container.innerHTML = "";

    document.getElementById("count").innerHTML = entries.length;

    entries.forEach((entry, index) => {

        container.innerHTML += `
        <div class="entry">

            <h3>${entry.title}</h3>

            <p><b>Category:</b> ${entry.category}</p>

            <p><b>Mood:</b> ${entry.mood}</p>

            <small>${entry.date}</small>

            <p>${entry.text}</p>

            <span
                class="favorite"
                onclick="favoriteEntry(${index})"
                style="cursor:pointer;font-size:25px;">
                ${entry.favorite ? "❤️" : "🤍"}
            </span>

            <br><br>

            <button onclick="editEntry(${index})">
                Edit
            </button>

            <button class="delete"
            onclick="deleteEntry(${index})">
                Delete
            </button>

        </div>
        `;

    });

}

// Delete Entry
function deleteEntry(index) {

    if (confirm("Delete this entry?")) {

        entries.splice(index, 1);

        localStorage.setItem(
            "journalEntries",
            JSON.stringify(entries)
        );

        displayEntries();

    }

}

// Edit Entry
function editEntry(index) {

    document.getElementById("title").value = entries[index].title;

    document.getElementById("journal").value = entries[index].text;

    document.getElementById("category").value = entries[index].category;

    document.getElementById("mood").value = entries[index].mood;

    document.getElementById("date").value = entries[index].date;

    editIndex = index;

}

// Favorite Entry
function favoriteEntry(index) {

    entries[index].favorite = !entries[index].favorite;

    localStorage.setItem(
        "journalEntries",
        JSON.stringify(entries)
    );

    displayEntries();

}

// Delete All
function deleteAll() {

    if (confirm("Delete all journal entries?")) {

        entries = [];

        localStorage.removeItem("journalEntries");

        displayEntries();

    }

}

// Search
function searchEntries() {

    let keyword = document
        .getElementById("search")
        .value
        .toLowerCase();

    let cards = document.querySelectorAll(".entry");

    cards.forEach(card => {

        let text = card.innerText.toLowerCase();

        if (text.includes(keyword))
            card.style.display = "block";
        else
            card.style.display = "none";

    });

}

// Dark Mode
function toggleTheme() {

    document.body.classList.toggle("dark");

}

// Export Journal
function downloadJournal() {

    let text = "";

    entries.forEach(entry => {

        text +=
`Title: ${entry.title}

Category: ${entry.category}

Mood: ${entry.mood}

Date: ${entry.date}

${entry.text}

------------------------------------

`;

    });

    let blob = new Blob([text], { type: "text/plain" });

    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "DailyJournal.txt";

    link.click();

}

// Clear Form
function clearForm() {

    document.getElementById("title").value = "";

    document.getElementById("journal").value = "";

    document.getElementById("date").value = "";

    document.getElementById("category").selectedIndex = 0;

    document.getElementById("mood").selectedIndex = 0;

}