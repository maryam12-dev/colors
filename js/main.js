const main = document.querySelector('.main');
const search = document.querySelector('#find-input');
const sort = document.querySelector('#sort-cost');
const filter = document.querySelector('#filter-good');



fetch('https://dummyjson.com/products')
    .then((response) => response.json())
    .then((data) => {
        products = data.products.slice(0, 16);
        renderApi(products);
    });


function renderApi(data) {
    main.innerHTML = '';

    data.map((item) => {
        const card = document.createElement('div');
        card.classList.add('card');

        const image = document.createElement('img');
        image.src = item.thumbnail;
        image.alt = item.id;

        const title = document.createElement('h2');
        title.textContent = item.title;

        const desc = document.createElement('p');
        desc.textContent = item.description;

        const good = document.createElement('p');
        good.classList.add('good');
        good.textContent = `  ${item.rating}`;

        const cost = document.createElement('div');
        cost.classList.add('cost');
        cost.textContent = `${item.price}`;

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(good);
        card.appendChild(cost);

        main.appendChild(card);
    });
}

sort.addEventListener('click', () => {
    const sortProducts = products.sort((a, b) => a.price - b.price);
    renderApi(sortProducts);
});


filter.addEventListener('click', () => {
    const filterProducts = products.filter(
        (item) => parseFloat(item.rating) > 4.5,
    );
    renderApi(filterProducts);
});

search.addEventListener('input', (event) => {
    const value = event.target.value.toLowerCase();
    console.log(value);

    const searchProducts = products.filter((item) =>
        item.title.toLowerCase().includes(value),
    );

    renderApi(searchProducts);
});