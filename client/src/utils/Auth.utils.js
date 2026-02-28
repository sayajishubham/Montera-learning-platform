import axios from "axios"
import { toast } from "react-toastify"
export const AuthUtils = {
    SignIn: async (data) => {
        try {
            const res = await axios.post("http://localhost:8080/api/user/signin", data, {
                withCredentials: true
            })

            return (res)
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    },
    SignUp: async (data) => {
        try {
            const res = await axios.post("http://localhost:8080/api/user/signup", data, {
                withCredentials: true
            })
            console.log(res)
            toast.success(res?.data?.message)
            return (res)
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    },
    verify: async (data) => {
        try {
            const res = await axios.post("http://localhost:8080/api/user/verify", data, {
                withCredentials: true
            })
            toast.success(res?.data?.message)
            return (res)
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    },
    logout: async () => {
        try {
            const res = await axios.post("http://localhost:8080/api/user/logout", {
                withCredentials: true
            })
            toast.success(res?.data?.message)
            return (res)
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }
}
