// axios
import axios from "axios";

//const baseURL = "https://api.d7ksuper.com/api/v1/";
const baseURL = 'https://dev-api.d7ksuper.com/api/v1/'
//const baseURL = 'http://localhost:5000/v1/'

export default axios.create({
  baseURL
});
