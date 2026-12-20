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

const myLibrary = [book1, book2];
function Book() {
  // the constructor...
}
function listBooks(arr) {
  for (book in arr) {
    document.createElement('div')
  }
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
    
    // Adding the new form's data to the list of books (myLibrary)
    myLibrary.push(new Books(data.title, data.author, data.pages, form.elements.read.checked));
    console.log(myLibrary);

  } else if (e.target.id === "cancelBtn") {
    dialog.close();
  }
});

