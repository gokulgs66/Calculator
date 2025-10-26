let display = document.getElementById("display");
      let all = document.querySelectorAll(".all");
      let equal = document.getElementById("equal");
      let clear = document.getElementById("clear");

      for (let i = 0; i < all.length; i++) {
        all[i].addEventListener("click", function () {
          display.value += this.textContent;
        });
      }

      equal.addEventListener("click", function () {
        try {
          display.value = eval(display.value);
        } catch {
          display.value = "Syntax error";
        }
      });

      clear.addEventListener("click", function () {
        display.value = "";
      });