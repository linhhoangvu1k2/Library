// src/pages/BooksPage.js
import React, { useState, useEffect } from 'react';
import { Container, Button, Row, Col, Modal } from 'react-bootstrap';
import BookList from '../components/books/BookList';
import BookForm from '../components/books/BookForm';
import { getBooks, deleteBook, createBook, updateBook } from '../services/api';

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Hàm lấy danh sách sách từ API
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const booksData = await getBooks();
      setBooks(booksData);
    } catch (error) {
      // Xử lý lỗi
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Hàm xử lý khi nhấn nút Thêm/Sửa
  const handleShowModal = (book = null) => {
    setSelectedBook(book);
    setShowModal(true);
  };

  // Hàm xử lý khi đóng modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedBook(null);
  };

  // Hàm xử lý thêm/cập nhật sách
  const handleSubmitForm = async (bookData) => {
    if (selectedBook) {
      // Cập nhật sách
      await updateBook(selectedBook.id, bookData);
    } else {
      // Thêm sách mới
      await createBook(bookData);
    }
    fetchBooks(); // Cập nhật lại danh sách sau khi thay đổi
    handleCloseModal();
  };

  // Hàm xử lý xóa sách
  const handleDeleteBook = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa cuốn sách này không?')) {
      await deleteBook(id);
      fetchBooks(); // Cập nhật lại danh sách
    }
  };

  return (
    <Container className="my-5">
      <Row className="mb-3 align-items-center">
        <Col>
          <h2 className="text-center">Quản Lý Sách</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => handleShowModal()}>
            Thêm Sách
          </Button>
        </Col>
      </Row>
      
      {loading ? (
        <p>Đang tải danh sách sách...</p>
      ) : (
        <BookList 
          books={books} 
          onEdit={handleShowModal} 
          onDelete={handleDeleteBook} 
        />
      )}

      {/* Modal cho form thêm/sửa sách */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedBook ? 'Cập nhật Sách' : 'Thêm Sách Mới'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <BookForm book={selectedBook} onSubmit={handleSubmitForm} />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default BooksPage;