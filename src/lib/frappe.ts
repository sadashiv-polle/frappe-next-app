import axios from "axios";

const frappe = axios.create({
  baseURL: process.env.NEXT_PUBLIC_FRAPPE_URL,
  withCredentials: true,
});

export default frappe;