class BookController {
    constructor(model, view) {
        this.model = model,
        this.view = view,

        this.view.bindAddBook(this.handleAddBook);
        this.view.bindDeleteBook(this.handleDeleteBook);
        this.view.bindClearList(this.handleClearList);
        this.updateView();
    }

    updateView() {
        this.view.renderBooks(this.model.getBooks());
        this.view.updateBooksCount(this.model.getBooksCount());
    }

    handleAddBook = (title, author) => {
        try {
            this.model.addBook(title, author);
            this.view.clearInputs();
            this.updateView();
        }
        catch(error) {
            alert(error.message)
        }
    }

    handleDeleteBook = (id) => {
        this.model.deleteBook(id);
        this.updateView();
    }

    handleClearList = () => {
        this.model.clearAllBooks();
        this.updateView();
    }
}