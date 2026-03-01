import React from "react";

function App() {

  const myName = "Володимир";

  const imageUrl = "https://media.istockphoto.com/id/1317323736/uk/%D1%84%D0%BE%D1%82%D0%BE/%D0%B2%D0%B8%D0%B4-%D0%BD%D0%B0-%D0%BD%D0%B5%D0%B1%D0%BE-%D0%BD%D0%B0%D0%BF%D1%80%D1%8F%D0%BC%D0%BE%D0%BA-%D0%B4%D0%B5%D1%80%D0%B5%D0%B2.jpg?s=612x612&w=0&k=20&c=VcJxQIonARiTckTBQCtLlfQztwuPGPrr2CB8i1SausM=";
  const imageAlt = "Приклад зображення";

  const favoriteSite = {
    назва_сайту: "Google",
    url: "https://www.google.com/"
  };

  const num1 = 10;
  const num2 = 15;
  const sum = num1 + num2;

  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{myName}</h1>

      <p>Ласкаво просимо до нашого сайту!</p>

      <img src={imageUrl} alt={imageAlt} />

      <p>
        Мій улюблений сайт:{" "}
        <a href={favoriteSite.url} target="_blank" rel="noopener noreferrer">
          {favoriteSite.назва_сайту}
        </a>
      </p>

      <p>Сума чисел: {sum}</p>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
  