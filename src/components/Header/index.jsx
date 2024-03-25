import { useEffect } from "react";
import { Link } from "react-router-dom";

function Header() {

    return (
        <header>
            <nav>
                <Link to={'/festivalen'}>Festivalen</Link>
                <Link to={'/om-oss'}>Om oss</Link>
                <Link to={'/funktionar'}>Funktionär</Link>
            </nav>
            <div>
                <button>Köp biljett här</button>
            </div>
        </header>
    );
}

export default Header;