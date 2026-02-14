// src/components/members/MemberList.js
import React from 'react';
import { Table, Button } from 'react-bootstrap';

const MemberList = ({ members, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên Thành Viên</th>
          <th>Email</th>
          <th>Số Điện Thoại</th>
          <th>Ngày Đăng Ký</th>
          <th>Hành Động</th>
        </tr>
      </thead>
      <tbody>
        {members.map((member) => (
          <tr key={member.id}>
            <td>{member.id}</td>
            <td>{member.name}</td>
            <td>{member.email}</td>
            <td>{member.age}</td>
            <td>{new Date(member.registration_date).toLocaleDateString()}</td>
            <td>
              <Button
                variant="warning"
                size="sm"
                className="me-2"
                onClick={() => onEdit(member)}
              >
                Sửa
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => onDelete(member.id)}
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

export default MemberList;