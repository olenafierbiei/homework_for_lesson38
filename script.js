class WorldClock {
  constructor(city, offset) {
    this.city = city;
    this.offset = parseInt(offset);
    this.id = Date.now(); // унікальний ID
    this.element = this._createMarkup(); // створюємо HTML вузол
  }

  // Метод для розрахунку часу
  _calcTime(showDate = false) {
    const now = new Date();
    // Переводимо в UTC, потім додаємо зміщення міста
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const cityTime = new Date(utc + (3600000 * this.offset));

    return showDate ? cityTime.toLocaleString() : cityTime.toLocaleTimeString();
  }

  _createMarkup() {
    const wrapper = document.createElement('div');
    wrapper.className = 'clock-item';
    wrapper.id = `clock-${this.id}`;

    wrapper.innerHTML = `
            <div class="display-circle">
                <span class="display-city">${this.city}</span>
                <span class="display-time" id="time-${this.id}">--:--:--</span>
            </div>
            <div class="clock-btns">
                <button class="btn-time">Час</button>
                <button class="btn-datetime">Дата/Час</button>
                <button class="btn-delete">Видалити</button>
            </div>
        `;

    // 1 кнопка — Текстовий варіант часу
    wrapper.querySelector('.btn-time').onclick = () => {
      wrapper.querySelector(`#time-${this.id}`).innerText = this._calcTime(false);
    };

    // 2 кнопка — Поточна дата й час
    wrapper.querySelector('.btn-datetime').onclick = () => {
      wrapper.querySelector(`#time-${this.id}`).innerText = this._calcTime(true);
    };

    // 3 кнопка — Видалення
    wrapper.querySelector('.btn-delete').onclick = () => {
      this.deleteClock();
    };

    return wrapper;
  }

  deleteClock() {
    this.element.remove();
    console.log(`Годинник ${this.city} видалено`);
  }
}

// Управління головним інтерфейсом
document.addEventListener('DOMContentLoaded', () => {
  const wall = document.getElementById('clockWall');
  const addBtn = document.getElementById('addClockBtn');

  addBtn.onclick = () => {
    const city = document.getElementById('cityInput').value || "Kyiv";
    const offset = document.getElementById('offsetInput').value || 0;

    const clock = new WorldClock(city, offset);
    wall.appendChild(clock.element);

    document.getElementById('cityInput').value = ""; // очистити поле
  };
});