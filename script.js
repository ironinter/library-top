
function Books(title, author, pages, read) {
  if (!new.target) throw Error("You must use the 'new' operator to call the constructor");
  
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.UUID = crypto.randomUUID();
}

// Extending the library project

// Adding manual entires to the library
const book1 = new Books("a", "b", "5", true);
const book2 = new Books("e", "f", "6", false);
let myLibrary = [book1, book2];

// Displaying the books on the webpage
const main = document.querySelector("main");

function displayBook(book) {
  let bookContainer = document.createElement("div");
  bookContainer.dataset.deleting = `${book.UUID}`;

  let description = document.createElement("div");
  let delBtn = document.createElement("button"); // To be used with removeBook() function
  delBtn.classList.add("delete-book");
  delBtn.textContent = "Delete";
  
  description.style.whiteSpace = "pre-line"; // Makes the browser css respect line breaks in the template literal
  description.textContent = `
  Title: ${book.title} 
  Author: ${book.author} 
  Pages: ${book.pages} 
  Read: ${book.read}; 
  `;

  bookContainer.appendChild(description);
  bookContainer.appendChild(document.createElement("hr"));
  bookContainer.appendChild(delBtn);
  main.appendChild(bookContainer);
}

function listBooks(arr) {
  myLibrary.forEach(book => {
    displayBook(book);
  });
}


// Add functionality to the DOM button for adding new books
const headerBtn = document.querySelector(".add-book");
const dialog = document.querySelector("#quizDialog");
const form = document.querySelector("#quiz");

headerBtn.addEventListener("click", event => {
  dialog.showModal();
});

form.addEventListener("click", e => {
  if (e.target.className === "form-submit") {
    const data = Object.fromEntries(new  FormData(form));
    if (data in myLibrary) return;
    
    // Adding the new form's data to the list of books (myLibrary)
    myLibrary.push(new Books(data.title, data.author, data.pages, (!form.elements.read.checked)?false:true));
    console.table(myLibrary);

    // Display the new book
    displayBook(data);
    
  } else if (e.target.id === "cancelBtn") {
    dialog.close();
  }
});


// Deleting a book using its button


listBooks(myLibrary);