// const books = [
//     {
//         title: "To Kill a Mockingbird",
//         author: "Harper Lee",
//         year: 1960,
//         description: "A novel that explores the serious issues of racial inequality, class, gender, and family, set in the Deep South during the 1930s."
//     },
//     {
//         title: "1984",
//         author: "George Orwell",
//         year: 1949,
//         description: "A dystopian novel that delves into the dangers of totalitarianism, surveillance, and censorship in a fictional society under constant surveillance."
//     },
//     {
//         title: "Moby Dick",
//         author: "Herman Melville",
//         year: 1851,
//         description: "The story of Captain Ahab’s obsessive quest to seek revenge on the great white whale, Moby Dick, that bit off his leg."
//     },
//     {
//         title: "Pride and Prejudice",
//         author: "Jane Austen",
//         year: 1813,
//         description: "A romantic novel that critiques the British landed gentry at the end of the 18th century, focusing on issues of marriage, morality, and misunderstandings."
//     },
//     {
//         title: "The Great Gatsby",
//         author: "F. Scott Fitzgerald",
//         year: 1925,
//         description: "A tragic story of Jay Gatsby, a self-made millionaire, and his pursuit of wealth and romance in 1920s America, exploring themes of love, wealth, and social change."
//     }
// ];
// // Get references to the DOM elements
// const loadBooksButton = document.getElementById('load-books');
// const bookContainer = document.getElementById('book-container');

// // Function to create and display the list of books
// function displayBooks(bookList) {
//     bookContainer.innerHTML = ''; // Clear any existing content

//     bookList.forEach((book, index) => {
//         // Create a container div for each book
//         const bookDiv = document.createElement('div');
//         bookDiv.classList.add('book');

//         // Create and append the title
//         const title = document.createElement('h3');
//         title.textContent = book.title;
//         bookDiv.appendChild(title);

//         // Create and append the author
//         const author = document.createElement('p');
//         author.textContent = `Author: ${book.author}`;
//         bookDiv.appendChild(author);

//         // Create and append the "View Details" button
//         const detailsButton = document.createElement('button');
//         detailsButton.textContent = 'View Details';
//         detailsButton.addEventListener('click', () => {
//             showDetails(bookDiv, book);
//         });
//         bookDiv.appendChild(detailsButton);

//         // Append the bookDiv to the bookContainer
//         bookContainer.appendChild(bookDiv);
//     });
// }

// // Function to show the details of a selected book
// function showDetails(bookDiv, book) {
     
//     let detailsDiv = bookDiv.querySelector('.details');
//     if (detailsDiv) {
//         // If already displayed, remove the details
//         detailsDiv.remove();
//     } else {
//         // Otherwise, create and append the details
//         detailsDiv = document.createElement('div');
//         detailsDiv.classList.add('details');

//         const year = document.createElement('p');
//         year.textContent = `Year: ${book.year}`;
//         detailsDiv.appendChild(year);

//         const description = document.createElement('p');
//         description.textContent = book.description;
//         detailsDiv.appendChild(description);

//         bookDiv.appendChild(detailsDiv);
//     }
// }

// // Event listener for the "Load Books" button
// document.addEventListener('DOMContentLoaded', () => {
//     const loadBooksButton = document.getElementById('load-books');
//     const bookContainer = document.getElementById('book-container');

//     loadBooksButton.addEventListener('click', () => {
//         loadBooks().then(displayBooks).catch(showError);
//     });

     
// });


// // Function to simulate loading books with a Promise
// function loadBooks() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(books);

             
//         }, 2000);  
//     });
// }

 
// function showError(error) {
//     bookContainer.innerHTML = `<p style="color: red;">${error}</p>`;
// }






// Example array of books
const books = [
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        year: 1960,
        description: "A novel about the serious issues of race, class, gender, and family in the Deep South."
    },
    {
        title: "1984",
        author: "George Orwell",
        year: 1949,
        description: "A dystopian novel set in a totalitarian society ruled by Big Brother."
    },
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        year: 1813,
        description: "A romantic novel that also critiques the British landed gentry of the early 19th century."
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        year: 1925,
        description: "A novel about the American dream and the disillusionment of the Jazz Age."
    },
    {
        title: "Moby-Dick",
        author: "Herman Melville",
        year: 1851,
        description: "A seafaring adventure and a complex exploration of human nature."
    }
];

// Function to simulate loading books with a Promise
function loadBooks() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate successful loading
            resolve(books);

            // Uncomment the following line to simulate an error
            // reject('Failed to load books.');
        }, 2000); // Simulate a 2-second loading time
    });
}

// Function to display the books
function displayBooks(bookList) {
    const bookContainer = document.getElementById('book-container');
    bookContainer.innerHTML = ''; // Clear any existing content

    bookList.forEach((book) => {
        const bookDiv = document.createElement('div');
        bookDiv.classList.add('book');

        const title = document.createElement('h3');
        title.textContent = book.title;
        bookDiv.appendChild(title);

        const author = document.createElement('p');
        author.textContent = `Author: ${book.author}`;
        bookDiv.appendChild(author);

        const detailsButton = document.createElement('button');
        detailsButton.textContent = 'View Details';
        detailsButton.addEventListener('click', () => showDetails(bookDiv, book));
        bookDiv.appendChild(detailsButton);

        bookContainer.appendChild(bookDiv);
    });
}

// Function to show book details
function showDetails(bookDiv, book) {
    let detailsDiv = bookDiv.querySelector('.details');
    if (detailsDiv) {
        detailsDiv.remove();
    } else {
        detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        const year = document.createElement('p');
        year.textContent = `Year: ${book.year}`;
        detailsDiv.appendChild(year);

        const description = document.createElement('p');
        description.textContent = book.description;
        detailsDiv.appendChild(description);

        bookDiv.appendChild(detailsDiv);
    }
}

// Function to show an error message
function showError(error) {
    const bookContainer = document.getElementById('book-container');
    bookContainer.innerHTML = `<p style="color: red;">${error}</p>`;
}

// Event listener for the "Load Books" button
document.getElementById('load-books').addEventListener('click', () => {
    loadBooks()
        .then(displayBooks) // Handle the resolved promise and display books
        .catch(showError);  // Handle errors if the promise is rejected
});



// Function to simulate loading books with a Promise
function loadBooks() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate a random success or failure
            const success = Math.random() > 0.5; // 50% chance of success

            if (success) {
                resolve(books); // Resolve with book data
            } else {
                reject('Failed to load books. Please try again.'); // Reject with an error message
            }
        }, 2000); // Simulate a 2-second loading time
    });
}

// Function to display the books (same as before)
function displayBooks(bookList) {
    const bookContainer = document.getElementById('book-container');
    bookContainer.innerHTML = ''; // Clear any existing content

    bookList.forEach((book) => {
        const bookDiv = document.createElement('div');
        bookDiv.classList.add('book');

        const title = document.createElement('h3');
        title.textContent = book.title;
        bookDiv.appendChild(title);

        const author = document.createElement('p');
        author.textContent = `Author: ${book.author}`;
        bookDiv.appendChild(author);

        const detailsButton = document.createElement('button');
        detailsButton.textContent = 'View Details';
        detailsButton.addEventListener('click', () => showDetails(bookDiv, book));
        bookDiv.appendChild(detailsButton);

        bookContainer.appendChild(bookDiv);
    });
}

// Function to show book details (same as before)
function showDetails(bookDiv, book) {
    let detailsDiv = bookDiv.querySelector('.details');
    if (detailsDiv) {
        detailsDiv.remove();
    } else {
        detailsDiv = document.createElement('div');
        detailsDiv.classList.add('details');

        const year = document.createElement('p');
        year.textContent = `Year: ${book.year}`;
        detailsDiv.appendChild(year);

        const description = document.createElement('p');
        description.textContent = book.description;
        detailsDiv.appendChild(description);

        bookDiv.appendChild(detailsDiv);
    }
}

// Function to show an error message
function showError(error) {
    const bookContainer = document.getElementById('book-container');
    bookContainer.innerHTML = `<p style="color: red;">${error}</p>`;
}

// Event listener for the "Load Books" button (same as before)
document.getElementById('load-books').addEventListener('click', () => {
    loadBooks()
        .then(displayBooks) // Handle the resolved promise and display books
        .catch(showError);  // Handle errors if the promise is rejected
});
