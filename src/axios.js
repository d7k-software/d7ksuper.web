// axios
import axios from "axios";

//const baseURL = "https://api.d7ksuper.com/api/";
const baseURL = 'https://dev-api.d7ksuper.com/api/'
//const baseURL = 'https://localhost:5001/api/'

export default axios.create({
  baseURL
});
