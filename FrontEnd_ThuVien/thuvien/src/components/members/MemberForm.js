// src/components/members/MemberForm.js
import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';

const MemberForm = ({ member, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
  });

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name || '',
        email: member.email || '',
        age: member.age || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        age: '',
      });
    }
  }, [member]);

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
        <Form.Label>Tên Thành Viên</Form.Label>
        <Form.Control
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Tuổi</Form.Label>
        <Form.Control
          type="tel"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
      </Form.Group>

      <Button variant="primary" type="submit">
        {member ? 'Cập nhật' : 'Thêm'}
      </Button>
    </Form>
  );
};

export default MemberForm;