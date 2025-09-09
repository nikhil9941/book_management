import React, { useState } from "react";
import API from "../api";

function BookForm({ onBookAdded }) {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [publishedDate, setPublishedDate] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await API.post("/books/", {
                title,
                author,
                publish_date: publishedDate // match backend field name
            });

            // Clear form after successful submission
            setTitle("");
            setAuthor("");
            setPublishedDate("");
            onBookAdded();
        } catch (err) {
            console.error("Error adding book:", err.response?.data || err.message);
            setError(
                err.response?.data
                    ? JSON.stringify(err.response.data)
                    : "An error occurred while adding the book."
            );
        }
    };

    return (
        <div>
            <h2>Add Book</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                />
                <input
                    type="date"
                    value={publishedDate}
                    onChange={(e) => setPublishedDate(e.target.value)}
                    required
                />
                <button type="submit" disabled={!title || !author || !publishedDate}>
                    Add
                </button>
            </form>
        </div>
    );
}

export default BookForm;
