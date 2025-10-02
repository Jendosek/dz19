class BookModel {
    constructor() {
        this.books = []
    }

    addBook(title, author) {
        const dublicate = this.books.some(book =>
            book.title.toLowerCase() === title.toLowerCase().trim() &&
            book.author.toLowerCase() === author.toLowerCase().trim()
        )

        if (dublicate) {
            throw new Error('Book with the same name!')
        }

        const book = {
            id: Date.now(),
            title,
            author
        }
        this.books.push(book)
    }

    deleteBook(id) {
        this.books = this.books.filter(book => book.id !== id)
    }

    getBooks() {
        return this.books
    }

    getBooksCount() {
        return this.books.length
    }

    clearAllBooks() {
        this.books = []
    }

    sortBooks() {
        this.books.sort((a, b) => a.title.localeCompare(b.title))
    }
}