class ThemeToggle extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Toggle theme');
    button.innerHTML = 'NIGHT'; 
    
    const style = document.createElement('style');
    style.textContent = `
      button {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 10px;
        border: 2px solid var(--card-border);
        border-radius: 8px;
        background-color: var(--card-bg);
        color: var(--text-color);
        cursor: pointer;
        font-size: 14px;
        transition: all var(--transition-speed);
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(button);

    const setTheme = (isDark) => {
      if (isDark) {
        document.body.classList.add('dark-theme');
        button.innerHTML = 'DAY';
        localStorage.setItem('theme', 'dark');
      } else {
        document.body.classList.remove('dark-theme');
        button.innerHTML = 'NIGHT';
        localStorage.setItem('theme', 'light');
      }
    };

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setTheme(true);
    }

    button.addEventListener('click', () => {
      const isDark = document.body.classList.contains('dark-theme');
      setTheme(!isDark);
    });
  }
}

customElements.define('theme-toggle', ThemeToggle);

class RandomNumberGenerator extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'wrapper');

    const title = document.createElement('h2');
    title.textContent = 'Random Number Generator';

    const output = document.createElement('p');
    output.setAttribute('id', 'output');
    output.textContent = 'Click the button to generate a random number.';

    const button = document.createElement('button');
    button.textContent = 'Generate';
    button.addEventListener('click', () => {
      const randomNumber = Math.floor(Math.random() * 100) + 1;
      output.textContent = `Your random number is: ${randomNumber}`;
    });

    const style = document.createElement('style');
    style.textContent = `
      .wrapper {
        padding: 40px;
        border: 2px solid var(--card-border);
        border-radius: 16px;
        text-align: center;
        background-color: var(--card-bg);
        color: var(--text-color);
        transition: all var(--transition-speed);
        box-shadow: 0 10px 20px rgba(0,0,0,0.1);
      }
      button {
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        background-color: var(--primary-color);
        color: var(--button-text);
        cursor: pointer;
        font-size: 18px;
        transition: background-color var(--transition-speed);
      }
      p {
        font-size: 1.2rem;
        margin-bottom: 30px;
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(title);
    wrapper.appendChild(output);
    wrapper.appendChild(button);
  }
}

customElements.define('random-number-generator', RandomNumberGenerator);
