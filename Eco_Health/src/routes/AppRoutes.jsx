import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import App from '../pages/App/index.jsx'
import Home from '../pages/Home/index.jsx'
import Calendario from '../pages/Calendario/index.jsx'
import Armazenamento from '../pages/Armazenamento/index.jsx'
import Triagem from '../pages/Triagem/index.jsx';
import Rastreabilidade from '../pages/Rastreabilidade/index.jsx';
import Inicio from '../pages/Inicio/index.jsx';
import Treinamento from '../pages/Treinamento/index.jsx';
import Login from '../pages/Login/index.jsx';
import Configuraçao from '../pages/Configuraçao/index.jsx';
import Qrcode from '../pages/Qrcode/index.jsx';
import Parcerias from '../pages/Parcerias/index.jsx';
import Coletores from '../pages/Coletores/index.jsx';
import Cadastro from '../pages/Cadastro/index.jsx';


export default function AppRoutes(){
    return(
        <>
        <Router>
            <Routes>
                <Route path='/' element={<App />}/>
                <Route path='/home' element={<Home />}/>
                <Route path='/calendario' element={<Calendario />}/>
                <Route path='/armazenamento' element={<Armazenamento />}/>
                <Route path='/triagem' element={<Triagem />}/>
                <Route path='/rastreabilidade' element={<Rastreabilidade />}/>
                <Route path='/inicio' element={<Inicio />}/>
                <Route path='/treinamento' element={<Treinamento />}/>
                <Route path='/login' element={<Login/>}/>
                <Route path='/Configuraçao' element={<Configuraçao/>}/>
                <Route path='/Qrcode' element={<Qrcode/>}/>
                <Route path='/Parcerias' element={<Parcerias/>}/>
                <Route path='/Coletores' element={<Coletores/>}/>
                <Route path='/cadastro' element={<Cadastro/>}/>

            </Routes>
        </Router>
        </>
    )
}
