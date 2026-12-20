
function Books(title, author, pages, read) {
  if (!new.target) throw Error("You must use the 'new' operator to call the constructor");
  
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.UUID = crypto.randomUUID();  
}
// To toggle read status
Books.prototype.toggleRead = function() {
  this.read = (this.read) ? false : true;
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
  
  let description = document.createElement("div");
  let delBtn = document.createElement("button"); // To be used with removeBook() function
  delBtn.classList.add("delete-book");
  delBtn.textContent = "Delete";
  delBtn.dataset.deleting = `${book.UUID}`; // Attribute to be used for deleting and toggling read
  
  description.style.whiteSpace = "pre-line"; // Makes the browser css respect line breaks in the template literal
  description.textContent = `
  Title: ${book.title} 
  Author: ${book.author} 
  Pages: ${book.pages} 
  Read: ${book.read}
  `;

  // Adding read toggle button
  const readBtn = document.createElement("button");
  readBtn.textContent = (book.read) ? "Read" : "Not Read";
  
  bookContainer.appendChild(description);
  bookContainer.appendChild(document.createElement("hr"));
  bookContainer.appendChild(readBtn);
  bookContainer.appendChild(delBtn);
  main.appendChild(bookContainer);
  
  // Deleting a book using its button
  delBtn.addEventListener("click", e => {
    const deletingID = e.target.dataset.deleting;
    myLibrary = myLibrary.filter(book => book.UUID !== deletingID);
    console.table(myLibrary);
    bookContainer.remove();

  });
  
  // Toggle read button
  readBtn.addEventListener("click", e => {
    readBtn.textContent = (book.read) ? "Not Read" : "Read";
    book.read = !(book.read);
  });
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
    const book = new Books(
      data.title,
      data.author,
      data.pages,
      form.elements.read.checked
    );
    myLibrary.push(book);
    console.table(myLibrary);

    // Display the new book
    displayBook(book);
    
  } else if (e.target.id === "cancelBtn") {
    dialog.close();
  }
});




listBooks(myLibrary);