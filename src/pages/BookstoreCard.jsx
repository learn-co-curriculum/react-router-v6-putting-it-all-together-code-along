import { Outlet, Link, useOutletContext, useParams } from "react-router-dom"

function BookstoreCard() {
    const {bookstores} = useOutletContext()

    const { id } = useParams()

    const bookstore = bookstores.find(b => b.id === id)
  
    if (!bookstore) return <h2>Bookstore not found.</h2>
  
    return (
      <div>
        <h2>{bookstore.name}</h2>
        <p>{bookstore.location}</p>
        <h3>📚 Available Books:</h3>
        <ul>
          {bookstore.books.map(book => (
            <li key={book.id}>
              <a>{book.title}</a>
            </li>
          ))}
        </ul>
        <Link to="books/new">Add New Book</Link>
      </div>
    )
}

export default BookstoreCard
  