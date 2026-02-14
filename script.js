const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btnclick = document.querySelector("form button");

const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");

const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (currcode in countryList) {
    let newoption = document.createElement("option");
    newoption.innerText = currcode;
    newoption.value = currcode;
    if (select.name === "from" && currcode === "USD") {
      newoption.selected = "selected";
    } else if (select.name === "to" && currcode === "INR") {
      newoption.selected = true;
    }
    select.append(newoption);
  }
  select.addEventListener("change", (evt) => {
    updateflag(evt.target);
  });
}

const updateflag = (Element) => {
  let currcode = Element.value;
  // console.log(currcode);
  let countrycode = countryList[currcode];
  let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
  let img = Element.parentElement.querySelector("img");
  img.src = newsrc;
};

btnclick.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector(".amount input");
  let amtval = amount.value;
  if (amtval === "" || amtval < 1) {
    amtval = 1;
    amount.value = "1";
  }
  // console.log(fromcurr.value);

  const url = `${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
  let responce = await fetch(url);
  let data = await responce.json();
  let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
  let finalamt = amtval * rate;

  msg.innerText = `${amtval} ${fromcurr.value} = ${finalamt} ${tocurr.value}`;
});
