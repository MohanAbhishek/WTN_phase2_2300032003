import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

export async function getAllStudents() {
  const response = await apiClient.get('/students');
  return response.data;
}

export async function getStudentById(id) {
  const response = await apiClient.get(`/students/${id}`);
  return response.data;
}

export async function createStudent(student) {
  const response = await apiClient.post('/students', student);
  return response.data;
}

export async function updateStudent(id, student) {
  const response = await apiClient.put(`/students/${id}`, student);
  return response.data;
}

export async function deleteStudent(id) {
  const response = await apiClient.delete(`/students/${id}`);
  return response.data;
}

export function extractErrorMessage(err) {
  if (err.response?.data?.validationErrors) {
    return Object.values(err.response.data.validationErrors).join(' | ');
  }
  if (err.response?.data?.message) {
    return err.response.data.message;
  }
  if (err.code === 'ECONNABORTED') {
    return 'Request timed out. Please check if the Spring Boot backend is running on http://localhost:8080.';
  }
  if (!err.response) {
    return 'Cannot connect to Spring Boot backend at http://localhost:8080. Start your Day 01/02/04/06 backend and click Retry.';
  }
  return `Request failed with status ${err.response.status}.`;
}
