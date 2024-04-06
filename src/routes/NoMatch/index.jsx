import { Link } from "react-router-dom";
import Header from "../../components/Header";
import './NoMatch.css'
import BuyButton from "../../components/BuyButton";

function NoMatch() {
    return (
        <div className="no-match-page">
            <Header />
            <div>
                <h1>Åh nej!</h1>
                <p>Nu har du gått vilse i Klanglandet... Sidan du letar efter finns inte.</p>
                <Link to={'/'} className="button-lookalike">Gå till start</Link>
                <BuyButton>köp biljetter</BuyButton>
            </div>
        </div>
    );
}

export default NoMatch;