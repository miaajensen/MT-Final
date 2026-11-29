import { NavLink } from 'react-router-dom';

function sidebar() {
    return (
        <aside className='sidebar'>
            <h2>Practice How You Play</h2>

            <nav>
                <NavLink to="/">Dashboard</NavLink>

                <NavLink to="/calendar">Calendar</NavLink>

                <NavLink to="/tasks">My Tasks</NavLink>

                <NavLink to="/events">Athletic Events</NavLink>

                <NavLink to="/goals">My Goals</NavLink>
            </nav>
        </aside>
    );
}

export default sidebar;