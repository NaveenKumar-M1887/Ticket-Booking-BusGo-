import axios from "axios";

const API = axios.create({
    baseURL: "http://ticket-booking-bus-go-bghg.vercel.app"
});

export default API;