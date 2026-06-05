import { http } from "@/api/http.js";

// Obtener todas las reservas
export const getReservations = async () => {
  return await http.get("/bookings");
};

// Crear una nueva reserva
export const createReservation = async (data) => {
  return await http.post("/bookings", data);
};

// ELIMINAR una reserva por ID
export const deleteReservation = async (id) => {
  return await http.delete(`/bookings/${id}`);
};

// ACTUALIZAR una reserva (para aprobar o rechazar)
export const updateReservation = async (id, data) => {
  return await http.patch(`/bookings/${id}`, data);
};