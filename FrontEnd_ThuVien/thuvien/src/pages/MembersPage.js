// src/pages/MembersPage.js
import React, { useState, useEffect } from 'react';
import { Container, Button, Row, Col, Modal } from 'react-bootstrap';
import MemberList from '../components/members/MemberList';
import MemberForm from '../components/members/MemberForm';
import { getMembers, deleteMember, createMember, updateMember } from '../services/api';

const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const membersData = await getMembers();
      setMembers(membersData);
    } catch (error) {
      // Xử lý lỗi
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleShowModal = (member = null) => {
    setSelectedMember(member);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedMember(null);
  };

  const handleSubmitForm = async (memberData) => {
    if (selectedMember) {
      await updateMember(selectedMember.id, memberData);
    } else {
      await createMember(memberData);
    }
    fetchMembers();
    handleCloseModal();
  };

  const handleDeleteMember = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa thành viên này không?')) {
      await deleteMember(id);
      fetchMembers();
    }
  };

  return (
    <Container className="my-5">
      <Row className="mb-3 align-items-center">
        <Col>
          <h2 className="text-center">Quản Lý Thành Viên</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => handleShowModal()}>
            Thêm Thành Viên
          </Button>
        </Col>
      </Row>

      {loading ? (
        <p>Đang tải danh sách thành viên...</p>
      ) : (
        <MemberList
          members={members}
          onEdit={handleShowModal}
          onDelete={handleDeleteMember}
        />
      )}

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedMember ? 'Cập nhật Thành Viên' : 'Thêm Thành Viên Mới'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <MemberForm member={selectedMember} onSubmit={handleSubmitForm} />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default MembersPage;