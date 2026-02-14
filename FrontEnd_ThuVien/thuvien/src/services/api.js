// src/services/api.js
import axios from 'axios';

// Định nghĩa URL API gốc. Không thêm dấu '/' ở cuối
// để tránh lỗi URL trùng lặp (ví dụ: '.../api//books').
const API_URL = 'http://localhost:3000/api';

// --- Hàm quản lý sách ---

// Hàm lấy tất cả sách
export const getBooks = async () => {
  try {
    const response = await axios.get(`${API_URL}/books`);
    return response.data;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};

// Hàm lấy thông tin một cuốn sách
export const getBookById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/books/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching book with id ${id}:`, error);
    throw error;
  }
};

// Hàm tạo mới sách
export const createBook = async (bookData) => {
  try {
    const response = await axios.post(`${API_URL}/books`, bookData);
    return response.data;
  } catch (error) {
    console.error("Error creating book:", error);
    throw error;
  }
};

// Hàm cập nhật sách
export const updateBook = async (id, bookData) => {
  try {
    const response = await axios.put(`${API_URL}/books/${id}`, bookData);
    return response.data;
  } catch (error) {
    console.error(`Error updating book with id ${id}:`, error);
    throw error;
  }
};

// Hàm xóa sách
export const deleteBook = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/books/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting book with id ${id}:`, error);
    throw error;
  }
};

// --- Hàm quản lý thành viên ---

// Tất cả các hàm thành viên đều được sửa để sử dụng endpoint "/users"
// nhằm đảm bảo tính nhất quán.

// Hàm lấy tất cả thành viên
export const getMembers = async () => {
  try {
    const response = await axios.get(`${API_URL}/users`);
    return response.data;
  } catch (error) {
    console.error("Error fetching members:", error);
    throw error;
  }
};

// Hàm lấy thông tin một thành viên
export const getMemberById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/users/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching member with id ${id}:`, error);
    throw error;
  }
};

// Hàm tạo mới thành viên
export const createMember = async (memberData) => {
  try {
    const response = await axios.post(`${API_URL}/users`, memberData);
    return response.data;
  } catch (error) {
    console.error("Error creating member:", error);
    throw error;
  }
};

// Hàm cập nhật thành viên
export const updateMember = async (id, memberData) => {
  try {
    const response = await axios.put(`${API_URL}/users/${id}`, memberData);
    return response.data;
  } catch (error) {
    console.error(`Error updating member with id ${id}:`, error);
    throw error;
  }
};

// Hàm xóa thành viên
export const deleteMember = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/users/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting member with id ${id}:`, error);
    throw error;
  }
};