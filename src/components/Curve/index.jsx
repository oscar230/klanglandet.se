function Curve({ color }) {

    <svg width="1440" height="759" viewBox="0 0 1440 759" fill="none" xmlns="http://www.w3.org/2000/svg">
    </svg>

    if (color === 'green') {
        return (
            <svg className="curve--green curve" width="1440" height="759" viewBox="0 0 1440 759"  fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M374.102 585.256C563.287 585.256 802.257 677.092 862 759H0V33C11.3796 162.48 113.795 170.754 156.469 256.385C199.142 342.015 125.496 585.256 374.102 585.256Z" fill="#B0BA91" stroke="#212121" />
            </svg>
        );
    } else if (color === 'blue') {
        return (
            <svg className="curve--blue curve" width="1440" height="759" viewBox="0 0 1440 759" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1028.04 656.629C914.54 732.384 699.311 713.957 664 759H1440V97C1433.27 168.205 1368.87 333.682 1225.61 404.113C1046.54 492.153 1141.54 580.874 1028.04 656.629Z" fill="#839C8F" stroke="#212121" />
            </svg>
        );
    } else if (color === 'yellow') {
        return (
            <svg className="curve--yellow curve" width="1440" height="759" viewBox="0 0 1440 759" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M246 350.5C226.5 227.5 -5 123.5 -5 0.5V761.443L1065 764C1063 754.623 1021.3 648.924 868.5 620.361C396.5 532.131 270.334 503.99 246 350.5Z" fill="#F7EBAE" stroke="#212121" />
            </svg>
        );
    } else if (color === 'pink') {
        return (
            <svg className="curve--pink curve" width="1440" height="759" viewBox="0 0 1440 759" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M675.536 643.33C464.919 728.926 65.5255 708.105 0 759H1440V11C1427.52 91.455 1308.01 278.429 1042.17 358.01C709.859 457.487 886.154 557.734 675.536 643.33Z" fill="#E8A682" stroke="#212121" />
            </svg>
        );
    } else {
        return <p>Add props color.</p>
    }

}

export default Curve;