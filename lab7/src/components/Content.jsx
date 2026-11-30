import React, { Component } from "react";

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isSixthActive: false,
      isSeventhActive: false,
    };
  }

  toggleSixth = () => {
    this.setState((prev) => ({ isSixthActive: !prev.isSixthActive }));
  };

  toggleSeventh = () => {
    this.setState((prev) => ({ isSeventhActive: !prev.isSeventhActive }));
  };

  render() {
    const { isSixthActive, isSeventhActive } = this.state;

    return (
      <div>
        <p>
          <strong>Дата та місце народження:</strong> 24 лютого 2007 року, м. Бровари, Україна.
        </p>

        <p>
          <strong>Освіта:</strong> Броварський ліцей № 2 ім. В.О. Сухомлинського; Факультет
          інформатики та обчислювальної техніки (ФІОТ) НТУУ «КПІ ім. Ігоря Сікорського»,
          спеціальність 126 «Інформаційні системи та технології».
        </p>

        <h3>Мої хобі:</h3>
        <ul>
          <li>Гра на акустичній гітарі</li>
          <li>Настільні ігри</li>
          <li>Малювання</li>
          <li>Комп&apos;ютерні ігри</li>
        </ul>

        <h3
          onClick={this.toggleSixth}
          className={`clickable ${isSixthActive ? "active-id" : ""}`}
        >
          Улюблені фільми та книги:
        </h3>

        <ol
          onClick={this.toggleSeventh}
          className={`clickable ${isSeventhActive ? "active-selector" : ""}`}
        >
          <li>«Бійцівський клуб»</li>
          <li>«Метро 2033»</li>
          <li>Фанат кіновсесвіту Марвел</li>
        </ol>

        <h3>Улюблене місто</h3>
        <p>
          Київ — столиця та найбільше місто України, розташоване на берегах річки Дніпро. Місто
          поєднує багатовікову історичну архітектуру Подолу та Верхнього міста із сучасним
          динамічним ритмом, затишними парками на схилах Дніпра та активним студентським і
          культурним життям.
        </p>
      </div>
    );
  }
}

export default Content;