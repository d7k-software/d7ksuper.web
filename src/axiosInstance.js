// axios
import axios from "axios";
import { fileURL } from "./productionStatus";

const fileAx = axios.create({
  baseURL: fileURL,
});

export { fileAx };
