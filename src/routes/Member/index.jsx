import Curve from "../../components/Curve";
import Header from "../../components/Header";
import './Member.css';
import FadeInAnimationWrapper from "../../components/FadeInAnimationWrapper";
import { Link } from "react-router-dom";

function Member() {

    return (
        <div className="about-page">
            <Header />
            <FadeInAnimationWrapper>
                <div className="about-page__content" >
                    <h1>Bli medlem</h1>
                    <nav>
                        <Link to={'/stadgar'} className="link">Stadgar</Link>
                        <Link to={'https://forms.gle/FkNqjdNsPZzEyXnQ8'} className="link">Registrera dig som medlem</Link>
                    </nav>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque quis elit turpis. Cras ut maximus nulla. Duis at tincidunt magna. Morbi sagittis vehicula elit tristique consequat. Suspendisse laoreet mi non pretium rhoncus. Nam tellus purus, fermentum eget turpis in, ullamcorper rhoncus purus. Curabitur suscipit sit amet ipsum vitae mattis. Mauris ullamcorper nibh risus, finibus malesuada lectus ultricies non. Sed eget elementum odio.
                        <br />
                        Quisque eleifend eget urna eu aliquam. Nulla in suscipit ligula. Mauris bibendum risus ut dolor placerat, vitae pellentesque lectus feugiat. Curabitur molestie nisi turpis, ac tristique justo ornare vitae. Donec erat libero, imperdiet eu convallis elementum, vehicula vitae ex. In hac habitasse platea dictumst. Fusce ultricies accumsan urna sit amet sagittis. Etiam aliquam at elit at mollis. Cras risus ligula, venenatis eu efficitur non, tempor at libero. Nulla ut elementum arcu. Curabitur imperdiet vel erat non aliquam. Praesent molestie, mauris sit amet molestie interdum, neque erat rutrum justo, accumsan maximus turpis nibh non ipsum.
                        <br />
                        Nunc sit amet purus molestie, mattis lorem eget, elementum purus. Praesent ultricies quam a ipsum efficitur, eget suscipit nunc convallis. Integer egestas turpis non ante ultrices rhoncus. Mauris rutrum massa lacinia, faucibus orci sed, tempor quam. In at velit quis dolor iaculis fringilla. Pellentesque gravida diam facilisis volutpat tincidunt. Phasellus euismod a nisi id lacinia. Aenean bibendum mauris eget tellus sagittis ultricies. Proin in pharetra risus. Aenean venenatis consequat erat.
                        <br />
                        Quisque lobortis congue sagittis. Etiam in est at lacus euismod pulvinar. Quisque id erat sit amet arcu tincidunt cursus. Donec pretium augue vel urna fermentum consequat. Nam at ante aliquet, suscipit eros at, tincidunt diam. Ut porttitor blandit mi at laoreet. Morbi auctor eu augue ac condimentum.
                        <br />
                        Integer nulla sem, tristique in elit nec, placerat dictum augue. Aliquam erat volutpat. Cras et metus enim. Donec ut ipsum mollis, bibendum turpis sed, consequat ligula. Curabitur interdum massa id mi imperdiet, elementum aliquet nisl porta. Vestibulum in eros elit. Donec maximus nisi risus, ut tempor felis tristique nec. Etiam a enim id ipsum fermentum gravida ut vel sem. Curabitur vitae tempus leo. Fusce velit ex, molestie ac tortor mattis, ullamcorper consectetur magna. Suspendisse euismod lacus at odio mattis, eu consectetur arcu laoreet.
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

export default Member;