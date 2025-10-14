import axios from "axios";


const Api = axios.create({
    baseURL: "http://192.168.100.40:8000"
})

export default Api