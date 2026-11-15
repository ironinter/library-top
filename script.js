function Books(title, author, pages, read) {
    if (!new.target) throw Error("You must use the 'new' operator to call the constructor");

    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;

    function info() {
        return `${this.title} by ${this.author}, ${this.pages}, ${this.read}.`
    }
}

