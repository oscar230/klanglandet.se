import FadeInAnimationWrapper from '../FadeInAnimationWrapper';
import './Modal.css';

function Modal({ details, setActiveCardIndex }) {
    const { name, desc, imgUrl, playUrl, socialMediaUrl } = details;
    console.log(details);
    return (
        <div className="modal__backdrop">
            <FadeInAnimationWrapper>
                <article className="modal">
                    <div className='modal__close' onClick={() => setActiveCardIndex(null)}>
                        <svg width="48" height="48" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16 2C8.2 2 2 8.2 2 16C2 23.8 8.2 30 16 30C23.8 30 30 23.8 30 16C30 8.2 23.8 2 16 2ZM16 28C9.4 28 4 22.6 4 16C4 9.4 9.4 4 16 4C22.6 4 28 9.4 28 16C28 22.6 22.6 28 16 28Z" fill="#839C8F" />
                            <path d="M21.4 23L16 17.6L10.6 23L9 21.4L14.4 16L9 10.6L10.6 9L16 14.4L21.4 9L23 10.6L17.6 16L23 21.4L21.4 23Z" fill="#839C8F" />
                        </svg>
                    </div>
                    <div className='modal__info'>
                        <div>
                            {name && <h2 className='modal__h2'>{name}</h2>}
                            {
                                imgUrl &&
                                <figure className='modal__figure'>
                                    <img src={imgUrl} />
                                </figure>
                            }
                            {playUrl && (typeof playUrl === 'string' ? (
                                <span>
                                    <p>
                                        Lyssna på{' '}
                                        <a className="link-inline" href={playUrl} target="_blank" rel="noopener noreferrer">
                                            {name}
                                        </a>.
                                    </p>
                                    <br />
                                </span>
                            ) : (
                                playUrl.map((url, idx) => (
                                    <span key={`play-${idx}`}>
                                        <p>
                                            Lyssna på{' '}
                                            <a className="link-inline" href={url} target="_blank" rel="noopener noreferrer">
                                                {name}
                                            </a>.
                                        </p>
                                        <br />
                                    </span>
                                ))
                            ))}

                            {socialMediaUrl && (typeof socialMediaUrl === 'string' ? (
                                <span>
                                    <p>
                                        Besök{' '}
                                        <a className="link-inline" href={socialMediaUrl} target="_blank" rel="noopener noreferrer">
                                            {name}
                                        </a>.
                                    </p>
                                    <br />
                                </span>
                            ) : (
                                socialMediaUrl.map((url, idx) => (
                                    <span key={`social-${idx}`}>
                                        <p>
                                            Besök{' '}
                                            <a className="link-inline" href={url} target="_blank" rel="noopener noreferrer">
                                                {name}
                                            </a>.
                                        </p>
                                        <p>aaaaa</p>
                                        <br />
                                    </span>
                                ))
                            ))}

                            {desc && <p>{desc}</p>}
                        </div>
                    </div>
                </article>
            </FadeInAnimationWrapper>
        </div>
    );
}

export default Modal;