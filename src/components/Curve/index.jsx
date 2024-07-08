function Curve({ color }) {

    if (color === 'green') {
        return (
            <img src="/shapes/green.png" className="curve--green curve" />

        );
    } else if (color === 'blue') {
        return (
            <img src="/shapes/blue.png" className="curve--blue curve" />
        );
    } else if (color === 'yellow') {
        return (
            <img src="/shapes/yellow.png" className="curve--yellow curve" />
        );
    } else if (color === 'pink') {
        return (
            <img src="/shapes/pink.png" className="curve--pink curve" />
        );
    } else {
        return <p>Add props color.</p>
    }

}

export default Curve;