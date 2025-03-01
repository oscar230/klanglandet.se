import Curve from "../../components/Curve";
import Header from "../../components/Header";
import './About.css';
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import { Link } from "react-router-dom";

function About() {

    return (
        <div className="about-page">
            <Header />
            <FadeInAnimationWrapper>
                <div className="about-page__content" >
                    <h1>Klanglandet</h1>
                    <p>En plattform för elektronisk musik, konst och dans i Värmland</p>
                    <Link to={'/kontakt'} className="link">Kontakta oss</Link>
                    <h2>Vår historia – att skapa en ny plats för kultur i Värmland</h2>
                    <p>Klanglandet föddes ur en önskan att ge plats åt de konstformer som länge saknat utrymme i Värmland. Elektronisk musik, alternativ konst och dans har potential att både inspirera och förena, men har ofta hamnat i skuggan av andra kulturella uttryck. Vi ville ändra på det genom att skapa en plattform där dessa konstformer inte bara får synas utan också utvecklas och lyfta regionens kulturliv. Klanglandet handlar om att bygga något nytt – en scen för kreativitet, innovation och gemenskap som reflekterar Värmlands unika anda.</p>
                    <p>2024 blev ett genombrottsår med lanseringen av Klanglandet Festival. Festivalen lockade 243 besökare till Östanås och blev snabbt ett unikt tillskott till Värmlands kulturliv. Under två dagar fylldes festivalen av elektronisk musik framförd av 20 DJs, från lokala talanger till nationellt etablerade namn. Vi kompletterade musikupplevelsen med visuella konstinstallationer och aktiviteter som cirkus, yoga, dans och graffitiworkshops. Dessa workshops gav besökare möjlighet att inte bara uppleva utan också själva delta i skapandet, vilket breddade festivalens attraktion för olika målgrupper.</p>
                    <p>Festivalen var inte bara en plats för underhållning – den blev en mötesplats där konst och musik förenades, och där gränser mellan olika generationer och bakgrunder suddades ut. Familjevänliga inslag under dagtid skapade en välkomnande atmosfär för yngre besökare och deras föräldrar, medan kvällarna erbjöd en mer traditionell festivalupplevelse med fokus på musik och konst.</p>
                    <h2>Vårt syfte – att skapa ett levande kulturliv för alla</h2>
                    <p>Klanglandets syfte är att ge elektronisk musik, konst och dans en tydlig och självklar plats i Värmlands kulturliv. Vi vill skapa en scen där dessa uttryck inte bara presenteras utan blir en del av regionens identitet och en kraft för kreativ utveckling.</p>
                    <p>För oss handlar det inte bara om att erbjuda en upplevelse – vi vill också bidra till en långsiktig utveckling av kulturen i regionen. Klanglandet strävar efter att vara en katalysator som för människor samman, inspirerar och bygger broar mellan generationer, kulturer och konstformer.</p>
                    <h2>Våra grundvärden – upplevelse, gemenskap och hållbarhet</h2>
                    <p>
                        Klanglandets arbete vilar på tre grundpelare:
                        <ol>
                            <li><b>Upplevelse</b><br />Vårt fokus är att skapa minnesvärda och högkvalitativa upplevelser som engagerar och inspirerar. Genom musik, konst och dans erbjuder vi besökarna möjlighet att fördjupa sig i uttryck som berör och öppnar nya perspektiv. Med inslag som workshops och familjevänliga aktiviteter breddar vi dessutom tillgängligheten för olika målgrupper, men festivalens huvudfokus ligger på att erbjuda en upplevelse som kan njutas både passivt och aktivt.</li>
                            <li><b>Gemenskap</b><br />Klanglandet är en plats där människor möts. Våra evenemang bygger på idén att konst och musik kan föra människor samman, oavsett bakgrund eller erfarenhet. Det handlar inte bara om att skapa för publiken, utan också om att skapa med publiken, när det passar. Genom att inkludera både etablerade kreatörer och nykomlingar vill vi stärka samhörigheten inom kulturscenen och bidra till en inkluderande och levande gemenskap.</li>
                            <li><b>Hållbarhet</b><br />Vi ser kultur som en viktig del av en hållbar samhällsutveckling. Därför arbetar vi aktivt med både social och miljömässig hållbarhet i allt vi gör. Våra evenemang planeras för att minimera miljöpåverkan, och vi strävar efter att använda lokala resurser och samarbeta med lokala aktörer för att skapa långsiktiga positiva effekter för Värmland.</li>
                        </ol>
                    </p>
                    <h2>Vad vi gör – en ny kulturscen i Värmland</h2>
                    <p>
                        <ol>
                            <li><b>Etablerar mötesplatser för konst och musik</b><br />Vi skapar evenemang som sammanför olika konstformer och ger besökare möjlighet att uppleva något utöver det vanliga. Klanglandet Festival är ett exempel på hur musik, konst och dans kan kombineras för att erbjuda en helhetsupplevelse som både inspirerar och engagerar.</li>
                            <li><b>Ger kreatörer en scen att utvecklas på</b><br />Vi skapar plattformar där kreatörer kan visa upp sina verk och nå ut till en bredare publik. Från lokala talanger till nationella och internationella gäster – Klanglandet är en plats där nya idéer får möta verkligheten.</li>
                            <li><b>Stärker den lokala kulturens attraktionskraft</b><br />Genom våra evenemang bidrar vi till att sätta Värmland på kartan som en region där kultur, kreativitet och innovation står i centrum. Vi samarbetar med lokala aktörer och nätverk för att skapa en hållbar kulturscen som stärker både regionens identitet och ekonomiska utveckling.</li>
                        </ol>
                    </p>
                    <h2>Framtiden för Klanglandet Festival</h2>
                    <p>Vår ambition är att göra Klanglandet Festival till ett årligt evenemang som lockar besökare från hela Sverige och internationellt. Vi vill fortsätta att utveckla festivalen till en plattform där konst, musik och dans inte bara möts, utan där nya idéer och samarbeten föds.</p>
                    <h2>Tillsammans för kulturens framtid i Värmland</h2>
                    <p>Klanglandet är bara i början av sin resa. Med rätt stöd och samarbeten kan vi fortsätta att växa och skapa en hållbar, inkluderande och inspirerande kulturscen i Värmland. Vi är övertygade om att elektronisk musik, konst och dans har en viktig roll att spela i regionens kulturella framtid – och vi ser fram emot att göra den visionen till verklighet.</p>
                    {/* <h2>Klanglandet i sammarbete med Europeiska unionen</h2>
                    <img src="/eu/EN_FundedbytheEU_RGB_NEG.png" alt="Europeiska unionen" className="funding" /> */}
                    {/* <h2>Klanglandet i sammarbete med Karlstads kommun</h2>
                    <img src="/karlstads-kommun/PV_Karlstad_RGB_NEG_72.png" alt="Karlstads kommun" className="funding" /> */}
                    {/* <h2>Klanglandet i sammarbete med Region Värmland</h2>
                    <img src="/region-varmland/huvudlogotyp-regionvarmland-vit-300.png" alt="Region Värmland" className="funding" /> */}
                    {/* <h2>Klanglandet i sammarbete med Prästgårdens Måleri</h2>
                    <img src="/prastgardens-maleri.png" alt="Prästgårdens Måleri" className="funding" /> */}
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

export default About;