import { NavLink } from "react-router-dom";
import tests from "../data/tests";

import '../styles/Tests.css';

export default function Tests(){
    const links = [];

    for(const id in tests){
        links.push(<NavLink key={id}  to={`/tests/${id}`} className="test-link">
            {tests[id].title}
        </NavLink>);
    }
    return(
        <div className="tests">
            <h1>All available tests</h1>
            <div className="tests-grid">
                {links}
            </div>
        </div>
    );
}