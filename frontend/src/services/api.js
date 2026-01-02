import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const fetchSlots = () => API.get("/slots");
export const bookSlot = (id) => API.post("/book", { slotId: id });
