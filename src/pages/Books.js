import React from "react";
import "../styles/Books.css"; 

import GeorgeOrwell from "../assets/GeorgeOrwell.webp";
import Heartless from "../assets/Heartless.jpg";
import NeverLie from "../assets/NeverLie.webp";
import PsychologyofMoney from "../assets/PsychologyofMoney.webp";
import ShoeDog from "../assets/ShoeDog.jpg";
import TheHandmaidsTale from "../assets/TheHandmaidsTale.jpg";
import TheInvisibleLifeofAddieLaRue from "../assets/TheInvisibleLifeofAddieLaRue.jpg";
import TheMidnightLibrary from "../assets/TheMidnightLibrary.webp";
import ThinkLikeaMonk from "../assets/ThinkLikeaMonk.jpg";
import Yellowface from "../assets/Yellowface.webp";

const booksList = [
  { id: 1,  name: "George Orwell", image: GeorgeOrwell, price: "$8.99" },
  { id: 2,  name: "Heartless", image: Heartless, price: "$10.49" },
  { id: 3,  name: "Never Lie", image: NeverLie, price: "$7.99" },
  { id: 4,  name: "Psychology of Money", image: PsychologyofMoney, price: "$9.99" },
  { id: 5,  name: "Shoe Dog", image: ShoeDog, price: "$10.99" },
  { id: 6,  name: "The Handmaid’s Tale", image: TheHandmaidsTale, price: "$8.99" },
  { id: 7,  name: "The Invisible Life of Addie LaRue", image: TheInvisibleLifeofAddieLaRue, price: "$13.99" },
  { id: 8,  name: "The Midnight Library", image: TheMidnightLibrary, price: "$4.99" },
  { id: 9,  name: "Think Like a Monk", image: ThinkLikeaMonk, price: "$3.99" },
  { id: 10, name: "Yellowface", image: Yellowface, price: "$2.99" },
];

const BookItem = ({ name, image, price }) => (
  <div className="book-card">
    <img src={image} alt={name} className="book-image" />
    <h3 className="book-title">{name}</h3>
    <p className="book-price">{price}</p>
  </div>
);

const Books = () => {
  return (
    <div className="books-page">
      <h2 className="books-heading">Our Books</h2>

      <div className="books-list">
         {booksList.map((item) => (
          <BookItem
            key={item.id}
            name={item.name}
            image={item.image}
            price={item.price}
          />
            ))}
          </div>

    </div>
  );
};

export default Books;
