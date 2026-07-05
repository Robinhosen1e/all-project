const productCardHandles = () => {

    const productE1 = document.getElementById('product');
    const quantityE1 = document.getElementById('quantity');
    const product = productE1.value;
    const quantity = parseInt(quantityE1.value);
    console.log('product add ', product , quantity);

    displayProduct(product , quantity)
    addProductToCard(product , quantity)

    productE1.value = '';
    quantityE1.value = '';
}


const getCard = ()=>{
    let card = {};

    const cardJson = localStorage.getItem('card')
    if(cardJson){
        card = JSON.parse(cardJson)
    }
    return card ;
}

const addProductToCard = (product , quantity) =>{
    const card = getCard();
    
    if(card[product]){
        card[product] = card [product] + quantity
    }else{
        card[product] = quantity;
    }
    console.log('card' , card);
    const cardJson = JSON.stringify(card);
    localStorage.setItem('card' , cardJson)
}

const displayProduct = (product , quantity)=> {
    const li = document.createElement('li');
    li.innerText = `${product} : ${quantity}`

    // get the ul

    const ul = document.getElementById('product-container')
    ul.appendChild(li);
}

const displayStoreProduct = () => {
    const card =getCard();
    for(const product in card){
        const quantity = card[product]
        console.log(product , quantity);
        displayProduct(product , quantity)
    }
}

displayStoreProduct();