import Espresso from './images/espresso.jpg'
import Latte from './images/latte.jpg'
import ColdBrew from './images/cold-brew.jpg'

const products = [
    {
        id: 1,
        title: "Espresso Coffee",
        image: Espresso,
        price: 5.99,
        description: "Espresso is a concentrated form of coffee produced by forcing hot water under high pressure through finely ground coffee beans."
    },
    {
        id: 2,
        title: "Latte",
        image: Latte,
        price: 6.99,
        description: "Latte is an Italian coffee drink made with one or two shots of espresso, steamed milk, and a small layer of foam on top."
    },
    {
        id: 3,
        title: "Cold Brew",
        image: ColdBrew,
        price: 7.49,
        description: "Cold brew coffee, also called cold water extraction or cold pressing, is a type of coffee prepared by the process of steeping coffee."
    }
]

export default products;