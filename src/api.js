import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081"
});

export const loginUser = (username, password) => {
  return API.post("/authenticate", {
    userName: username,
    userPassword: password
  });
};