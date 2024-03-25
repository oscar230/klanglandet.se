function Curve({ color }) {

    if (color === 'green') {
        return (
            <svg className="curve--green" width="864" height="728" viewBox="0 0 864 728" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M375.102 553.256C564.287 553.256 803.257 645.092 863 727H1V1C12.3796 130.48 114.795 138.754 157.469 224.385C200.142 310.015 126.496 553.256 375.102 553.256Z" fill="#B0BA91" stroke="#212121" />
            </svg>
        );
    } else if (color === 'blue') {
        return (
            <svg className="curve--blue" width="636" height="664" viewBox="0 0 636 664" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M298.424 560.629C205.693 636.384 29.8494 617.957 1 663H635V1C629.505 72.2048 576.889 237.682 459.843 308.113C313.535 396.153 391.154 484.874 298.424 560.629Z" fill="#839C8F" stroke="#212121" />
            </svg>
        );
    } else if (color === 'yellow') {
        return (
            <svg className="curve--yellow" width="1072" height="764" viewBox="0 0 1072 764" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M252 350C232.5 227 1 123 1 0V760.943L1071 763.5C1069 754.123 1027.3 648.424 874.5 619.861C402.5 531.631 276.334 503.49 252 350Z" fill="#F7EBAE" stroke="#212121" />
            </svg>
        );
    } else if (color === 'pink') {
        return (
            <svg className="curve--pink" width="1443" height="750" viewBox="0 0 1443 750" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M677.536 633.33C466.919 718.926 67.5255 698.105 2 749H1442V1C1429.52 81.455 1310.01 268.429 1044.17 348.01C711.859 447.487 888.154 547.734 677.536 633.33Z" fill="#E8A682" stroke="#212121" />
            </svg>
        );
    } else {
        return <p>Add props color.</p>
    }

}

export default Curve;