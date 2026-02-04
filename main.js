class LottoGenerator extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'wrapper');

    const button = document.createElement('button');
    button.textContent = 'Generate Numbers';
    button.addEventListener('click', () => this.generateNumbers());

    const numbersContainer = document.createElement('div');
    numbersContainer.setAttribute('class', 'numbers-container');

    const style = document.createElement('style');
    style.textContent = `
      .wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .numbers-container {
        display: flex;
        margin-top: 20px;
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(button);
    wrapper.appendChild(numbersContainer);
  }

  generateNumbers() {
    const numbersContainer = this.shadowRoot.querySelector('.numbers-container');
    numbersContainer.innerHTML = '';
    const numbers = new Set();
    while (numbers.size < 6) {
      numbers.add(Math.floor(Math.random() * 45) + 1);
    }

    for (const number of numbers) {
      const ball = document.createElement('div');
      ball.setAttribute('class', 'number-ball');
      ball.textContent = number;
      ball.style.backgroundColor = this.getColor(number);
      numbersContainer.appendChild(ball);
    }
  }

  getColor(number) {
    if (number >= 1 && number <= 10) {
      return '#fbc400';
    } else if (number >= 11 && number <= 20) {
      return '#69c8f2';
    } else if (number >= 21 && number <= 30) {
      return '#ff7272';
    } else if (number >= 31 && number <= 40) {
      return '#aaa';
    } else {
      return '#b0d840';
    }
  }
}

customElements.define('lotto-generator', LottoGenerator);
