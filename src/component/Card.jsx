import React from 'react'

function Card() {
    return (
        <article class="card">

            <CardContent />

        </article>
    )
}

export default Card


function PictureContent() {
    return <picture class="card__media">
        <source media="(min-width: 37.5em)" srcset="" />
        <img class="card__image" src="image-product-mobile.jpg" alt="..." />
    </picture>
}

function CardContent() {
    return (<div class="card__content">
        <p class="card__category">Perfume</p>
        <h1 class="card__title">Gabrielle Essence Eau De Parfum</h1>
        <p class="card__description">...</p>

        <p class="card__price">
            <span class="card__price-current">$149.99</span>
            <s class="card__price-original">
                <span class="visually-hidden">Original price:</span> $169.99
            </s>
        </p>

        <button class="btn" type="button">
            <img class="btn__icon" src="./" alt="" />
            Add to Cart
        </button>
    </div>)
}