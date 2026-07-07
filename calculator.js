class Calculator {
  input;
  output;
  buttons;

  constructor() {
    this.input = document.querySelector("#input");
    this.output = document.querySelector("#output");
    this.buttons = document.querySelectorAll(".btn");

    this.input.value = "";
    this.output.textContent = "";

    this.buttons.forEach((btn) => {
      btn.addEventListener("click", this.handleButtonClick);
    });
  }
  evaluate() {
    const value = this.input.value;
    const result = math.evaluate(value);
    this.output.textContent = result;
  }
  handleButtonClick = (event) => {
    const value = event.target.textContent;

    const result = this.output.textContent;
    if (result) {
      this.input.value = result;
      this.output.textContent = "";
    }

    if (value === "CP") {
      const result = this.output.textContent;
      if (result === "") {
        return;
      }
      navigator.clipboard.writeText(result);
    } else if (value === "AC") {
      this.input.value = "";
      this.output.textContent = "";
    } else if (value === "DEL") {
      this.input.value = this.input.value.slice(0, -1);
    } else if (value === "√") {
      this.input.value += "sqrt(";
    } else if (value === "=") {
      this.evaluate();
    } else if (
      value === "sin" ||
      value === "cos" ||
      value === "tan" ||
      value === "log"
    ) {
      this.input.value += value + "(";
    } else if (value === "x") {
      this.input.value += "*";
    } else if (value === "π") {
      this.input.value += "pi";
    } else {
      this.input.value += value;
    }
}
}
