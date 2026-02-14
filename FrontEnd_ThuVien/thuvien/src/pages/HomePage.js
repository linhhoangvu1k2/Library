// src/pages/HomePage.js
import React from 'react';
import { Container, Card } from 'react-bootstrap';

const HomePage = () => {
  return (
    <Container className="my-5">
      <Card>
        <Card.Body>
          <Card.Title className="text-center display-4">
            Chào mừng đến với hệ thống Quản lý Thư viện
          </Card.Title>
          <Card.Text className="text-center">
            Sử dụng thanh điều hướng để quản lý sách, thành viên và các giao dịch mượn/trả.
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default HomePage;