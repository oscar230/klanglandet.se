import { useState } from "react";
import Curve from "../../components/Curve";
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import Header from "../../components/Header";
import './WorkShops.css';
import Modal from "../../components/Modal";
import BuyButton from "../../components/BuyButton";
import { Link } from "react-router-dom";

function WorkShops() {
    const [activeCardIndex, setActiveCardIndex] = useState(null);
    const workShops = getWorkShops();

    function handleOnClick(id) {
        setActiveCardIndex(id);
    }

    return (
        <>
            <div className="work-shops-page">
                <Header />
                <FadeInAnimationWrapper>
                    <h1>Workshops</h1>

                    <div className="work-shops-page__work-shops">
                        {
                            workShops.length > 0 ?
                                workShops && workShops.map(workShop => {
                                    return (
                                        <article
                                            className={`work-shops__work-shop ${activeCardIndex === workShop.id ? 'is-active' : ''}`}
                                            key={workShop.id}
                                            onClick={() => handleOnClick(workShop.id)}
                                        >
                                            <h3 className="link">{workShop.name}</h3>
                                        </article>
                                    );
                                })
                                :
                                <div>
                                    <p>Välkomna till vår öpnna workshop den 20 juli mellan 11:00-15:00 i Östanås!</p>
                                    <p>Alla, både medlemmar i föreningen och utomstående besökare, är välkomna att delta helt utan kostnad. Deltagarna kommer att erbjudas en mängd olika konstnärliga material att arbeta med, inklusive målarfärger, penslar, papper, lera och mycket mer. Det kommer även finnas olika typer av underlag att måla på, såsom trä, målardukar och papper, vilket möjliggör olika skapandeuttryck.</p>
                                    <p>Våra erfarna workshopledare kommer att finnas på plats för att erbjuda vägledning och inspiration. De kommer att stötta och uppmuntra er att utforska platsen för att hämta inspiration innan ni sätter er ned för att skapa era verk.</p>
                                    <p>Som en extra höjdpunkt inkluderar vår workshop även en spännande DJ-workshop. Deltagarna får chansen att inte bara lyssna på livemusik utan också lära sig konsten att mixa musik själva. Detta ger en interaktiv och lärorik upplevelse där ni kan utforska olika aspekter av kreativitet, både visuellt och auditivt.</p>
                                    <p>Under DJ-workshopen kommer erfarna DJs att vara på plats för att visa och lära ut grundläggande tekniker för att mixa musik. Ni får prova på att använda mixningsutrustning och utforska hur man skapar sömlösa övergångar mellan låtar. Detta är en fantastisk möjlighet för alla som är intresserade av musikproduktion eller bara vill ha kul med musikens magi.</p>
                                    <p>För de som känner sig hungriga under dagen kommer det att finnas möjlighet att köpa pizza från Kirill, en pizzabagare från Ukraina. Intäkterna från försäljningen kommer att gå till återuppbyggnad och hjälpinsatser i Ukraina.</p>
                                    <p>Vi ser fram emot att se er alla där och dela denna kreativa och inspirerande dag med er!</p>
                                </div>
                        }

                    </div>

                    <div className="work-shops-page__button">
                        <p>Vill du vara med och bidra?</p>
                        <Link className="link" to={'/funktionar'}>Bli funktionär</Link>
                    </div>

                </FadeInAnimationWrapper>
                <Curve color={'blue'} />
                <Curve color={'pink'} />
            </div>
            {
                activeCardIndex && workShops && (
                    <Modal details={workShops[activeCardIndex - 1]} setActiveCardIndex={setActiveCardIndex} />
                )
            }
        </>
    );
}

// Lägg till workshops här
// Lägg till bilden i /public mappen och lägg till bildens namn.fil i imgUrl
// Om inge bild finns, lägg inte till imgUrl (se första objektet)
function getWorkShops() {

    const workShops = [
        // {
        //     name: 'Workshop One',
        //     desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
        // },
        // {
        //     name: 'Lorem Ipsum',
        //     desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
        //     imgUrl: 'oscar-andersson.png'
        // }
    ];

    // Add id based on index and return
    return workShops.map((workShop, index) => ({
        id: index + 1,
        ...workShop
    }));
}

export default WorkShops;