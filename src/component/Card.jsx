import imageDesktop from '../assets/images/image-product-desktop.jpg'
import imageMobile from '../assets/images/image-product-mobile.jpg'
import iconCart from '../assets/images/icon-cart.svg'

function Card({ cardDetail }) {
    return (
        <article className="card">
            <PictureContent />
            <CardContent cardDetail={cardDetail} />

        </article>
    )
}

export default Card


function PictureContent() {
    return <picture className="card__media">
        <source media="(min-width: 37.5em)" srcSet={imageDesktop} />
        <img className="card__image" src={imageMobile} alt="Perfume mobile image" />
    </picture>
}

function CardContent({ cardDetail }) {
    return (
        cardDetail.map((card) => {
            return <div className="card__content" key={card.title}>
                <p className="card__category">{card.category}</p>
                <h1 className="card__title">{card.title}</h1>
                <p className="card__description">{card.description}</p>

                <p className="card__price">
                    <span className="card__price-current">${card.priceCurrent}</span>
                    <s className="card__price-original">
                        <span className="visually-hidden">Original price:</span> ${card.originalPrice}
                    </s>
                </p>

                <button className="btn" type="button">
                    <img className="btn__icon" src={iconCart} alt="" />
                    Add to Cart
                </button>
            </div>
        })
    )
}