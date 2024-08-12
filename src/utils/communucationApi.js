// axios.js dosyası
import axios from "axios";
const dev = "https://communication.d7ksuper.com/dev-sgnl";
const stage = "https://communication.d7ksuper.com/stage-sgnl";
const prod = "https://communication.d7ksuper.com/sgnl";
let defaultUrl = prod;

// comAxios.interceptors.request.use(
//   (config) => {
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     config.headers["Content-Type"] = "application/json";
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

function comAxiosWithToken(token = localStorage.getItem("UserToken")) {
  const comAxios = axios.create({
    // baseURL: "https://communication.d7ksuper.com/sgnl", // API'nin temel URL'si
    // baseURL: "https://communication.d7ksuper.com/stage-sgnl", // API'nin temel URL'si
    baseURL: defaultUrl, // API'nin temel URL'si

    timeout: 10000, // İstek zaman aşımı (ms cinsinden)
  });
  comAxios.interceptors.request.use(
    (config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      config.headers["Content-Type"] = "application/json";
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
  return comAxios;
}

export { comAxiosWithToken };
