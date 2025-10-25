import React from 'react';

function BooksTable({ books }) {
  if (!books || books.length === 0) {
    return <div style={{ textAlign: 'center', color: '#888', margin: '24px 0' }}>No books found for this year.</div>;
  }

  return (
    <table className="userhome-table">
      <thead>
        <tr>
          <th>Book ID</th>
          <th>Title</th>
          <th>Author</th>
          <th>Category</th>
          <th>Total Copies</th>
          <th>Available Copies</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.id}</td>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>{book.category}</td>
            <td>{book.totalCopies}</td>
            <td>{book.availableCopies}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BooksTable;