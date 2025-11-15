import { useEffect, useState } from "react"
import { useLoginMutation } from "./authApiSlice"
import { setToken } from "./authSlice"
import { useDispatch } from "react-redux"
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { useNavigate } from "react-router-dom"


const Login = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [login, { isError, isSuccess, isLoading, error, data: accessToken }] = useLoginMutation()

    useEffect(() => {
        if (isSuccess) {
            dispatch(setToken(accessToken))
            alert("baruch hashem")
            navigate("../products")
        }
    }, [isSuccess])

    const [userData, setUserData] = useState({ userName: "", password: "" })

    const handleChanges = (e) => {
        const { name, value } = e.target
        setUserData({ ...userData, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        login(userData)
    }

    if (isLoading)
        return <h1>loading</h1>

    return (
        <div>

            <h1>Login</h1>
            {isError && JSON.stringify(error.data)}
            <form onSubmit={(e) => handleSubmit(e)}
                style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>
                <FloatLabel >
                    <InputText style={{ width: "20vw" }} id="username" name="userName" onChange={(e) => handleChanges(e)} />
                    <label htmlFor="username">Username</label>
                </FloatLabel>

                <div className="card flex justify-content-center" style={{ width: "20vw" }} >
                    <Password name="password" onChange={(e) => handleChanges(e)} toggleMask />
                </div>
                <div className="card flex flex-wrap justify-content-center gap-3">
                    <Button label="התחבר" icon="pi pi-check" type="submit" />
                </div>
            </form>
        </div>
    )
}

export default Login