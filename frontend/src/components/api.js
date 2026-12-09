import axios from "axios"

const API = axios.create({
    baseURL: "https://tripmate-c8q1.vercel.app"
})

export default API