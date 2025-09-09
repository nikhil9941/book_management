import React, { useEffect, useState } from "react";
import API from "../api";

function BookList({ onEdit }) {
    const [books, setBooks] = useState([]);

    const fetchBooks = async () => {
        try {
            const res = await API.get("/books/");
            setBooks(res.data);
        } catch (err) {
            console.error("Error fetching books:", err);
        }
    };

    const deleteBook = async (id) => {
        try {
            await API.delete(`/books/${id}/`);
            fetchBooks();
        } catch (err) {
            console.error("Error deleting book:", err);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    return (
        <div>
            <h2>Book List</h2>
            <ul>
                {books.map((book) => (
                    <li key={book.id}>
                        {book.title} — {book.author}
                        <button onClick={() => onEdit(book)}>Edit</button>
                        <button onClick={() => deleteBook(book.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BookList;
