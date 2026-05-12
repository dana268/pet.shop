import api from "./api";

export const getPets = async () => {
  const response = await api.get("/pets");
  return response.data;
};

export const getPetById = async (id) => {
  const response = await api.get(`/pets/${id}`);
  return response.data;
};

export const createPet = async (petData) => {
  const response = await api.post("/pets", petData);
  return response.data;
};

export const updatePet = async (id, petData) => {
  const response = await api.put(`/pets/${id}`, petData);
  return response.data;
};

export const deletePet = async (id) => {
  const response = await api.delete(`/pets/${id}`);
  return response.data;
};