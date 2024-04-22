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
                        {/* {workShops && workShops.map(workShop => {
                            return (
                                <article
                                    className={`work-shops__work-shop ${activeCardIndex === workShop.id ? 'is-active' : ''}`}
                                    key={workShop.id}
                                    onClick={() => handleOnClick(workShop.id)}
                                >
                                    <h3>{workShop.name}</h3>
                                </article>
                            );
                        })} */}
                        <p>Kommer inom kort...</p>

                    </div>

                    <div className="work-shops-page__button">
                        <p>Vill du vara med och bidra? Bli funktionär!</p>
                        <Link className="button-lookalike" to={'/funktionar'}>Läs mer</Link>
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
function getWorkShops() {

    const workShops = [
        {
            name: 'Workshop One',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            // imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Lorem Ipsum',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Dolor Set',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Consectur',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Adipiscing Elit',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Sed Vitae',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Justo Eu Libero',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Habitan Tris',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Malesuada',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'DJ Netus',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            // imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Fermewntum',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
        {
            name: 'Fusce Morbi',
            desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae justo eu libero fermentum malesuada. Fusce consectetur orci id eros pulvinar, sed sollicitudin nisi varius. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla facilisi.',
            imgUrl: 'oscar-andersson.png'
        },
    ];

    // Add id based on index and return
    return workShops.map((workShop, index) => ({
        id: index + 1,
        ...workShop
    }));
}

export default WorkShops;