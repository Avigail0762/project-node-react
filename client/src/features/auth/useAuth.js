import { useSelector } from "react-redux"
import { jwtDecode } from "jwt-decode"

const useAuth = () => {

    const token  = useSelector((state)=>state.auth.token)
    if (token) {
        const obj = jwtDecode(token)
        const { role, userName, _id } = obj
        return { userLoggedIn: true, userName, _id, role }
    }
    else return { userLoggedIn: false, role: "", userName: "", _id: "" }
}

export default useAuth