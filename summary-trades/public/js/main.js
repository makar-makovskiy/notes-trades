const form = document.getElementById("uploadForm");
const notesList = document.getElementById("notesList");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const formData = new FormData(form);

    await fetch("/upload", {
        method: "POST",
        body: formData
    });

    loadNotes();
});


async function loadNotes() {

    const response = await fetch("/notes");

    const notes = await response.json();

    notesList.innerHTML = "";

    notes.forEach((note) => {

        const item = document.createElement("div");

        item.className = "notes__item";

        item.innerHTML = `
            <span class="notes__name">${note.name}</span>
            <a class="notes__link" href="${note.url}" download>
                скачать
            </a>
        `;

        notesList.appendChild(item);

    });

}

loadNotes();
