import './index.css';
import { useNavigate } from 'react-router-dom'

export default function ButtonMenuHome({icon, desc, route}){
    const navigate = useNavigate()

    return(
        <div className="homeButton" onClick={()=>navigate(route)}>
            <img src={`/assets/icons/${icon}.svg`} alt="icon" />
            <p className="desc">{desc}</p>
        </div>
    )
}