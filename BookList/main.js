// 1. Book Class
class Book {
  constructor(title, author, isbn) {
    this.title = title
    this.author = author
    this.isbn = isbn
  }
}

// 2. UI Class
class UI {
  static displayBooks() {
    // const books = [
    //   {
    //     title: 'Book one',
    //     author: 'John Doe',
    //     isbn: '7766252',
    //   },
    //   {
    //     title: 'Book two',
    //     author: 'Jane Doe',
    //     isbn: '8763332',
    //   },
    //   {
    //     title: 'Book three',
    //     author: 'John Smith',
    //     isbn: '5444223',
    //   },
    // ]

    books.forEach((book) => UI.addBookToList(book))
  }

  // 2-2. Add book to UI
  static addBookToList(book) {
    const list = document.getElementById('book-list')
    const row = document.createElement('tr')
    row.innerHTML = `
    <td> ${book.title}</td>
    <td> ${book.author}</td>
    <td> ${book.isbn}</td>
    <td> <a href='#' class='btn btn-danger btn-sm delete'>x</a></td>
    `
    list.appendChild(row)
  }

  // 2-3. Delete a book from UI
  static deleteBook(target) {
    target.parentElement.parentElement.remove()
  }

  // 2-4. Alert
  static showAlert(message, className) {
    const div = document.createElement('div')
    div.className = `alert alert-${className} fade show`
    div.appendChild(document.createTextNode(message))

    const container = document.querySelector('.container')
    const form = document.querySelector('#book-form')

    container.insertBefore(div, form)

    setTimeout(() => {
      div.classList.remove('show')
    }, 2000)

    setTimeout(() => {
      div.remove()
    }, 3000)
  }

  static clearFields() {
    document.querySelector('#title').value = ''
    document.querySelector('#author').value = ''
    document.querySelector('#isbn').value = ''
  }
}

// 3. 사용자 이벤트 처리
// 3-1. Event: Initial  load of page
document.addEventListener('DOMContentLoaded', UI.displayBooks)
// 3-2. Event: Add a book
document.querySelector('#book-form').addEventListener('submit', (e) => {
  e.preventDefault()

  const title = document.querySelector('#title').value
  const author = document.querySelector('#author').value
  const isbn = document.querySelector('#isbn').value

  // validation. 입력값 검증
  if (title === '' || author === '' || isbn === '') {
    // alert('모든 필드를 입력해 주세요')
    UI.showAlert('모든 필드를 입력 해주세요.', 'danger')
  } else {
    const book = new Book(title, author, isbn)

    UI.addBookToList(book)
    UI.showAlert('책을 삭제했습니다.', 'danger')

    UI.clearFields()
  }
})

// 3-3. Remove a book
document.querySelector('#book-list').addEventListener('click', (e) => {
  if (e.target.classList.contains('delete')) {
    UI.deleteBook(e.target)
  }

  UI.showAlert('책을 삭제했습니다.', 'info')
})
