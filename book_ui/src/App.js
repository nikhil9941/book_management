import React, { useState } from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import BookEdit from "./components/BookEdit";

function App() {
  const [editingBook, setEditingBook] = useState(null);
  const [reloadFlag, setReloadFlag] = useState(false);

  const reloadBooks = () => setReloadFlag(!reloadFlag);

  return (
    <div className="App">
      <h1>📚 Book Management System</h1>
      {editingBook ? (
        <BookEdit
          book={editingBook}
          onCancel={() => setEditingBook(null)}
          onUpdated={() => {
            setEditingBook(null);
            reloadBooks();
          }}
        />
      ) : (
        <BookForm onBookAdded={reloadBooks} />
      )}
      <BookList key={reloadFlag} onEdit={(book) => setEditingBook(book)} />
    </div>
  );
}

export default App;
