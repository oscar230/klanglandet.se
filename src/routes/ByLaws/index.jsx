import Curve from "../../components/Curve";
import Header from "../../components/Header";
import './ByLaws.css';
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";

function ByLaws() {

    return (
        <div className="about-page">
            <Header />
            <FadeInAnimationWrapper>
                <div className="about-page__content" >
                    <h1>Stadgar för Klanglandet</h1>
                    <p>
                        <b>§1 Namn</b>
                        <p>Föreningens namn är Klanglandet</p>
                        <b>§2 Syfte</b>
                        <p>Föreningens syfte är att främja och sprida kunskap om dans, konst och elektronisk musik, samt att skapa en gemenskap för personer som är intresserade av dessa kulturyttringar.</p>
                        <b>§3 Medlemskap</b>
                        <p>Alla personer som stödjer föreningens syfte är välkomna att bli medlemmar. Medlemskap beviljas av styrelsen efter att medlemsavgift erlagts.</p>
                        <b>§4 Styrelse</b>
                        <p>Föreningen leds av en styrelse bestående av 3 personer, varav en är ordförande och en är kassör. Styrelsen väljs av föreningens medlemmar vid årsmötet och är ansvarig för att leda föreningen och fatta beslut om dess verksamhet.</p>
                        <b>§5 Årsmöte</b>
                        <p>Föreningen håller årsmöte en gång per år, där medlemmarna har möjlighet att påverka föreningens verksamhet och välja en ny styrelse.</p>
                        <b>§6 Verksamhet</b>
                        <p>Föreningens verksamhet omfattar att anordna dansföreställningar, konstutställningar och musikfestivaler med inriktning på elektronisk musik. Föreningen kan också anordna workshops och utbildningar inom dans, konst och elektronisk musik, samt andra evenemang som relaterar till föreningens syfte.</p>
                        <b>§7 Medlemsavgift</b>
                        <p>Föreningen tar ut en årlig medlemsavgift som fastställs av årsmötet.</p>
                        <b>§8 Stadgeändring</b>
                        <p>Stadgeändringar kan endast göras på årsmöte, och kräver minst 3 röster från föreningens medlemmar.</p>
                        <b>§9 Upplösning</b>
                        <p>Föreningen kan upplösas om minst två tredjedelar av medlemmarna röstar för det på årsmötet. Vid upplösning av föreningen ska föreningens tillgångar användas för att främja dans, konst och elektronisk musik på något sätt som föreningens medlemmar beslutar.</p>
                    </p>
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

export default ByLaws;