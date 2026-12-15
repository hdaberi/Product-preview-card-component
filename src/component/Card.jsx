const imageDesktop = '../../src/assets/images/image-product-desktop.jpg'
const imageMobile = '../../src/assets/images/image-product-mobile.jpg'

function Card({ cardDetail }) {
    return (
        <article class="card">
            <PictureContent />
            <CardContent cardDetail={cardDetail} />

        </article>
    )
}

export default Card


function PictureContent() {
    return <picture class="card__media">
        <source media="(min-width: 37.5em)" srcset={imageDesktop} />
        <img class="card__image" src={imageMobile} alt="Perfume mobile image" />
    </picture>
}

function CardContent({ cardDetail }) {
    return (
        cardDetail.map((card) => {
            return <div class="card__content">
                <p class="card__category">{card.category}</p>
                <h1 class="card__title">{card.title}</h1>
                <p class="card__description">{card.description}</p>

                <p class="card__price">
                    <span class="card__price-current">${card.priceCurrent}</span>
                    <s class="card__price-original">
                        <span class="visually-hidden">Original price:</span> ${card.originalPrice}
                    </s>
                </p>

                <button class="btn" type="button">
                    <img class="btn__icon" src="../../src/assets/images/icon-cart.svg" alt="Add to Cart" />
                    Add to Cart
                </button>
            </div>
        })
    )
}