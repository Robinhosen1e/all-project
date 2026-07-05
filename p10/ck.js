const setLocalStorage = () => {

    const number = Math.ceil(Math.random() * 100)
    console.log(number);
    localStorage.setItem('number' , number)
}

const setObject = () => {
    const customer = {name:'Robin', ago:17 , products:5 , prices:500}
    const customerJson = JSON.stringify(customer)
    localStorage.setItem('customer' , customerJson);
}

const rendObject = () => {
    const customerJson = localStorage.getItem('customer')
    const customer = JSON.parse(customerJson)
    console.log(customer);
}

const numLocalStorage = () => {
    const number = localStorage.getItem('number');
    console.log('save number' , number);
}