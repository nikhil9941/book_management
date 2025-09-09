import React, { useState, useEffect } from "react";
import API from "../api";

function BookEdit({ book, onCancel, onUpdated }) {
    const [title, setTitle] = useState(book.title || "");
    const [author, setAuthor] = useState(book.author || "");

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await API.put(`/books/${book.id}/`, { title, author });
            onUpdated();
        } catch (err) {
            console.error("Error updating book:", err);
        }
    };

    return (
        <div>
            <h2>Edit Book</h2>
            <form onSubmit={handleUpdate}>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
                <button type="submit">Update</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </form>
        </div>
    );
}

export default BookEdit;
