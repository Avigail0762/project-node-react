import { useEffect, useState } from "react"
import { useRegisterMutation } from "./authApiSlice"
import { setToken } from "./authSlice"
import { useNavigate } from "react-router-dom"
import React from 'react';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { InputMask } from "primereact/inputmask";

const Register = () => {
    const navigate = useNavigate()
 
    const [register, { isError, isSuccess, isLoading, error }] = useRegisterMutation()

    const [userData, setUserData] = useState(
        { fullName: "", userName: "", email: "", phone: "", password: "" })

    useEffect(() => {
        if (isSuccess)
            navigate("/login")
        

    }, [isSuccess])

    const handleChanges = (e) => {
        const { name, value } = e.target
        setUserData({ ...userData, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        register(userData)
    }

    if (isLoading)
        return <h1>loading</h1>
    return (
        <div >
            <h1>Register</h1>
            {isError && JSON.stringify(error.data)}
            <form onSubmit={(e) => handleSubmit(e)}
                style={{ display: "flex", flexDirection: "column", gap: "25px", alignItems: "center" }}>
                <FloatLabel>
                    <InputText style={{ width: "20vw" }} id="fullrname" name="fullName" onChange={(e) => handleChanges(e)} />
                    <label htmlFor="fullname">Fullname</label>
                </FloatLabel>
                <FloatLabel>
                    <InputText style={{ width: "20vw" }} id="username" name="userName" onChange={(e) => handleChanges(e)} />
                    <label htmlFor="username">Username</label>
                </FloatLabel>

                <div className="card flex justify-content-center" style={{ width: "20vw" }}>
                    <Password name="password" onChange={(e) => handleChanges(e)} toggleMask />
                </div>

                <div className="flex-auto">
                    <InputMask style={{ width: "20vw" }} id="phone" mask="(999) 999-9999" placeholder="(999) 999-9999"></InputMask>
                </div>
                <FloatLabel>
                    <InputText style={{ width: "20vw" }} name="email" onChange={(e) => handleChanges(e)} keyfilter="email" />
                    <label htmlFor="email">Email</label>
                </FloatLabel>

                <div style={{ width: "20vw" }} className="card flex flex-wrap justify-content-center gap-3">
                    <Button label="הירשם" icon="pi pi-check" type="submit" />
                </div>

            </form>
        </div>
    )
}

export default Register