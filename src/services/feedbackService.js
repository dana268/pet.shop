import api from "./api";

export const createFeedback = async (feedbackData) => {
  const response = await api.post("/feedbacks", feedbackData);
  return response.data;
};

export const getApprovedFeedbacks = async () => {
  const response = await api.get("/feedbacks/approved");
  return response.data;
};

export const getAllFeedbacks = async () => {
  const response = await api.get("/feedbacks");
  return response.data;
};

export const updateFeedbackStatus = async (id, status) => {
  const response = await api.put(`/feedbacks/${id}/status`, { status });
  return response.data;
};

export const deleteFeedback = async (id) => {
  const response = await api.delete(`/feedbacks/${id}`);
  return response.data;
};