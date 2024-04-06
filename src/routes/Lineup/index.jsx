import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './Lineup.css';

function Lineup() {
    return (
        <div className="lineup-page">
            <Header />
            <FadeInAnimationWrapper>
                <h1>Lineup</h1>
                <div className="grid-container">
                    <p>Kommer inom kort...</p>
                </div>
            </FadeInAnimationWrapper>
            <Curve color={'blue'} />
        </div>
    );
}

export default Lineup;