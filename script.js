
let books = [
    {
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        genre: "Autobiography",
        availability: "Available"
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        genre: "Fiction",
        availability: "Borrowed"
    }
];

function displayBooks() {
    let bookList = document.getElementById("bookList");
    let search = document.getElementById("search").value.toLowerCase();

    bookList.innerHTML = "";

    let filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search) ||
        book.genre.toLowerCase().includes(search)
    );

    document.getElementById("bookCount").innerText =
        "Total Books: " + books.length;

    filteredBooks.forEach((book, index) => {
        let card = document.createElement("div");
        card.className = "book-card";

        let title = document.createElement("h3");
        title.textContent = book.title;

        let author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        let genre = document.createElement("p");
        genre.textContent = "Genre: " + book.genre;

        let status = document.createElement("p");
        status.textContent = "Status: " + book.availability;

        let toggle = document.createElement("button");
        toggle.textContent = book.availability === "Available"
            ? "Mark Borrowed" : "Mark Available";

        toggle.onclick = function() {
            books[index].availability =
                books[index].availability === "Available"
                ? "Borrowed" : "Available";
            displayBooks();
        };

        let remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";

        remove.onclick = function() {
            books.splice(index, 1);
            displayBooks();
        };

        card.append(title, author, genre, status, toggle, remove);
        bookList.appendChild(card);
    });

    if (filteredBooks.length === 0) {
        bookList.innerHTML = "<p>No books found.</p>";
    }
}

function addBook() {
    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let genre = document.getElementById("genre").value.trim();
    let availability = document.getElementById("availability").value;

    if (!title || !author || !genre) {
        alert("Please fill all the fields!");
        return;
    }

    books.push({
        title: title,
        author: author,
        genre: genre,
        availability: availability
    });

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("genre").value = "";

    displayBooks();
}

displayBooks();
