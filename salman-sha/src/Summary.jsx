import Book from './Book';

export default function Books ({books}){
console.log(books)
    return (
        <div>
            <h2>Our National Books Library</h2>
            <p>Length: {books.length}</p>
            <p>Books</p>

            <ul>
                {
                    books.map(book => <Book key={book.id} book={book} ></Book>)
                }
            </ul>
        </div>

        
    )

   
}