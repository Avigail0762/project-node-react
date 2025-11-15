import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from './features/auth/Login'
import Register from './features/auth/Register'
import Layout from './components/Layout'
import Products from './features/products/Products';
import Product from './features/products/Product';
import 'primeicons/primeicons.css';
import NewProduct from './features/products/NewProduct';
import 'primereact/resources/primereact.css';
import "primereact/resources/themes/saga-orange/theme.css";
import './index.css';
import './flags.css';
import 'primeflex/primeflex.css'
import UpdatePro from './features/products/UpdatePro';
import useAuth from './features/auth/useAuth';
import Basket from './features/basket/Basket';
import Home from './components/Home';

function App() {

  const { userLoggedIn, role, userName, _id } = useAuth()
  return (
    <div className="App">
      <Routes>
        <Route element={<Layout> </Layout>}>
          <Route path='/' element={<Home> </Home>}> </Route>
          <Route path='/login' element={<Login></Login>}>  </Route>
          <Route path='/register' element={<Register></Register>}> </Route>
          {userLoggedIn && <Route path='/products' element={<Products></Products>}> </Route>}
          <Route path='/products/update/:id' element={<UpdatePro></UpdatePro>}> </Route>
          <Route path='/products/:id' element={<Product> </Product>}> </Route>
          {role == "Admin" && <Route path='/products/newProduct' element={<NewProduct></NewProduct>}> </Route>}
          {userLoggedIn && <Route path='/basket' element={<Basket></Basket>}> </Route>}
        </Route>
      </Routes>
    </div>
  );
}

export default App;
