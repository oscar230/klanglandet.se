import Curve from "../../components/Curve";
import Header from "../../components/Header";
import './Map.css';
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";

function Map() {

    return (
        <div className="about-page">
            <Header />
            <FadeInAnimationWrapper>
                <div className="about-page__content" >
                    <h1>Under festivalen</h1>
                    <h2>Festivalkarta</h2>
                    <ul className="map-legend">
                        <li>
                            <p>Vid symbolen <img src="/map/information.png" alt="Informationssymbolen som syns på kartan" /> finns information, karta, brandsläckare och förbandslåda.</p>
                        </li>
                        <li>
                            <p>Det finns en samlingsplats för krissituationer på gräsmattan vid entrén.</p>
                        </li>
                    </ul>
                    <a href="/map/map_a1.png" target="_blank">
                        <img className="map" src="/map/map_a1.png" alt="Karta över festivalområdet" />
                    </a>
                    <h2>Trivselregler</h2>
                    <p>
                        <ul className="rules">
                            <li><p>Visa hänsyn för naturen, medbesökare, ansvariga och lokalbefolkningen.</p></li>
                            <li><p>Avstå från att medtaga drycker i glasflaskor, tänk på naturen och våra fötter.</p></li>
                            <li><p>Skräp och pant hör hemma i dedikerade sopkärl och pantlådor och fimpar är särskilt olämpliga i gräs och stigar och vägar.</p></li>
                            <li><p>Klanglandet är en trygg plats där alla vänligt sinnade är välkomna.</p></li>
                            <li><p>Tänk på att hålla avstånd mellan tält campingen. Fordonscamping och tältcamping sker på olika platser.</p></li>
                            <li><p>Armbandet du får i entren bärs under hela festivalen.</p></li>
                            <li><p>Det är eldningsförbud på hela festivalområdet förutom på förutbestämda tider i grillstugan.</p></li>
                        </ul>
                    </p>
                    <p>Om alla följer dessa regler får vi en fin gemenskap tillsammans, om man bryter mot dessa regler kan det leda till att ditt festivalarmband klipps.</p>
                    <h2>Grillstugan</h2>
                    <p>Grillstugan är den enda platsen på festivalområdet som tillåter eldning. Grillstugan är öppen fredag 17:00 till 20:00, lördag 12:00 till 14:00 och lördag 17:00 till 20:00.</p>
                    <h2>Lost and found</h2>
                    <p>Upphittade värdesaker hittar ni i baracken vid entrén, fråga en arrangör ifall du behöver tillgång till baracken. Det är inte tillåtet att beträda baracken utan tillstånd från en arrangör.</p>
                    <h2>Ström</h2>
                    <p>Ström för att ladda telefoner och dylikt hittar ni under solscenens aktiva timmar vid informationssymbolen intill denna scen. Det finns ström vid chillen under hela festivalen.</p>
                    <h2>Dryck</h2>
                    <p>Tänk på att vi inte har dryck till försäljning, så ta med dig detta.</p>
                    <h2>Musik</h2>
                    <a href="/poster-lineup.png" target="_blank">
                        <img className="poster" src="/poster-lineup.png" alt="Poster of artist lineup" />
                    </a>
                    <h2>Aktiviteter</h2>
                    <a href="/poster-workshops.png" target="_blank">
                        <img className="poster" src="/poster-workshops.png" alt="Poster of workshop lineup" />
                    </a>
                </div>
            </FadeInAnimationWrapper>

            <section className="about-page__curves">
                <Curve color={'blue'} />
                <Curve color={'yellow'} />
                <Curve color={'green'} />
            </section>
        </div>
    );
}

export default Map;