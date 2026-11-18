import { Link } from 'react-router-dom';

function Nuvber(){
    return(
        <nav>
            <h2>Task Manager</h2>
            <div>
                <Link to="/">Главная</Link>
                <Link to="/stats">Статистика</Link>
            </div>
        </nav>
    )
}