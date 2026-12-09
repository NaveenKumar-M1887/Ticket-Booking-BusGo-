import axios from "axios";

const API = axios.create({
    baseURL: "https://ticket-booking-bus-go-bghg.vercel.app"
});

export default API;