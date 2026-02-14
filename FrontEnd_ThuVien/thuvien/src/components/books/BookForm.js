// src/components/books/BookForm.js
import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';

const BookForm = ({ book, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publication_year: '',
    genre: '',
  });

  // Cập nhật form data khi prop 'book' thay đổi (khi sửa)
  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        publication_year: book.publication_year || '',
        genre: book.genre || '',
      });
    } else {
      // Reset form khi thêm mới
      setFormData({
        title: '',
        author: '',
        publication_year: '',
        genre: '',
      });
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Tiêu Đề</Form.Label>
        <Form.Control
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Tác Giả</Form.Label>
        <Form.Control
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Năm Xuất Bản</Form.Label>
        <Form.Control
          type="number"
          name="publication_year"
          value={formData.publication_year}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Thể Loại</Form.Label>
        <Form.Control
          type="text"
          name="genre"
          value={formData.genre}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Button variant="primary" type="submit">
        {book ? 'Cập nhật' : 'Thêm'}
      </Button>
    </Form>
  );
};

export default BookForm;