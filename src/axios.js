// axios
import axios from "axios";
import { baseURL } from "./productionStatus";

const ADMIN_API_HOST_PATTERN = /adminapi\.d7ksuper\.com|admin\.api\.d7ksuper\.com/i;

function getRequestUrl(config) {
  const url = config && config.url ? String(config.url) : "";
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  return `${(config && config.baseURL) || ""}${url}`;
}

function blockAdminApiRequest(config) {
  if (config && config.headers) {
    delete config.headers.ApiKey;
    delete config.headers.apikey;
    delete config.headers["Api-Key"];
  }

  if (ADMIN_API_HOST_PATTERN.test(getRequestUrl(config))) {
    return Promise.reject({
      message: "Admin API is disabled in this project.",
      config,
      response: undefined,
      isAdminApiDisabled: true,
    });
  }

  return config;
}

axios.interceptors.request.use(blockAdminApiRequest);

const http = axios.create({
  baseURL,
});

http.interceptors.request.use(blockAdminApiRequest);

export default http;
