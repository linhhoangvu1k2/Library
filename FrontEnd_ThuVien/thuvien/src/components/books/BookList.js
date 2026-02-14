// src/components/books/BookList.js
import React from 'react';
import { Table, Button } from 'react-bootstrap';

const BookList = ({ books, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>ID</th>
          <th>Tiêu Đề</th>
          <th>Tác Giả</th>
          <th>Năm XB</th>
          <th>Thể Loại</th>
          <th>Hành Động</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.id}</td>
            <td>{book.title}</td>
            <td>{book.author}</td>
            <td>{book.publication_year}</td>
            <td>{book.genre}</td>
            <td>
              <Button 
                variant="warning" 
                size="sm" 
                className="me-2" 
                onClick={() => onEdit(book)}
              >
                Sửa
              </Button>
              <Button 
                variant="danger" 
                size="sm" 
                onClick={() => onDelete(book.id)}
              >
                Xóa
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default BookList;