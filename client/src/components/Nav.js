import { Link, useNavigate } from "react-router-dom"
import useAuth from '../features/auth/useAuth';
import { Button } from 'primereact/button';
import { useDispatch } from "react-redux";
import { clearToken } from "../features/auth/authSlice"
import React from 'react';
import { Menubar } from 'primereact/menubar';
import { InputText } from 'primereact/inputtext';
import { Badge } from 'primereact/badge';
import { Avatar } from 'primereact/avatar';

const Nav = () => {
    const { userLoggedIn, userName, role } = useAuth()
    const dispath = useDispatch()
    const navigate = useNavigate()

    const itemRenderer = (item) => (
        <Link to={item.url} className="flex align-items-center p-menuitem-link" >
            <span className={item.icon} />
            <span className="mx-2">{item.label}</span>
            {item.badge && <Badge className="ml-auto" value={item.badge} />}
            {item.shortcut && <span className="ml-auto border-1 surface-border border-round surface-100 text-xs p-1">{item.shortcut}</span>}
        </Link>
    );
    const items = [
        {
            label: 'Home',
            icon: 'pi pi-home',
            url: "/"
        },
        {
            label: 'Register',
            icon: 'pi pi-user-edit',
            url: "/register"
        },
        {
            label: 'Login',
            icon: 'pi pi-user',
            url: "/login"
        },
        userLoggedIn && {
            label: 'Products',
            icon: 'pi pi-th-large',
            url: "/products"
        },
        role == "Admin" && {
            label: 'Add Product',
            icon: 'pi pi-paperclip',
            url: "/products/newProduct"
        },
        userLoggedIn && {
            label: 'MyBasket',
            icon: 'pi pi-shopping-cart',
            url: "/basket"
        }
    ];

    const start = <img alt="logo" src="http://localhost:1000/images/logo.jpg" height="40" className="mr-2"></img>;
    const end = (
        <div className="flex align-items-center gap-2">
            <p>{userName}</p>
            {userLoggedIn && <Button onClick={() => handleLoggeOut()}
                icon="pi pi-user-minus" rounded outlined aria-label="Filter"> LogOut </Button>}
            <Avatar image="http://localhost:1000/images/logo.jpg" shape="circle" />
        </div>
    );

    const handleLoggeOut = () => {
        dispath(clearToken())
        navigate("./")
    }
    return (
        <div className="card">
            <Menubar model={items} start={start} end={end} />
        </div>

        // <nav>
        //     <div>
        //         {userLoggedIn && <Link to="/products"> Products </Link>}
        //         {role == "Admin" && <Link to="/products/newProduct"> create new product </Link>}
        //         {userLoggedIn && <Link to="/basket"> myBasket </Link>}
        //     </div>
        // </nav>
    )
}

export default Nav