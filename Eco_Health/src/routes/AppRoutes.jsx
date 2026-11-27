import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import App from '../pages/App/index.jsx'
import Home from '../pages/Home/index.jsx'
import Calendario from '../pages/Calendario/index.jsx'
import Armazenamento from '../pages/Armazenamento/index.jsx'
import Triagem from '../pages/Triagem/index.jsx';
import Rastreabilidade from '../pages/Rastreabilidade/index.jsx';

export default function AppRoutes(){
    return(
        <>
        <Router>
            <Routes>
                <Route path='/' element={<App />}/>
                <Route path='/home' element={<Home />}/>
                <Route path='/calendario' element={<Calendario />}/>
                <Route path='/armazenamento' element={<Armazenamento />}/>
                <Route path='/Triagem' element={<Triagem />}/>
                <Route path='/Rastreabilidade' element={<Rastreabilidade />}/>
            </Routes>
        </Router>
        </>
    )
}