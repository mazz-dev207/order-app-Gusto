const search = document.querySelector('input[type="search"]');
let allproduct;
const carduri = document.querySelector(".cards");
const categories = document.querySelectorAll(".category");
const bar = document.querySelector(".navbar button");
const navoptions = document.querySelector(".nav-options");
const reducereform = document.querySelector(".cod");
const reducerebtn = reducereform.querySelector("button");
const reducerecod = reducereform.querySelector("input");
const reducere = document.querySelectorAll(".part-cost .cost-reducere");
const detaliireducere = document.querySelectorAll(".details-order p");
const cards = [];
let reduceretext,
  reducereaplicata = false;
let idStorage = localStorage.length;
search.addEventListener("input", verificare);
function verificare() {
  categories.forEach((button) => {
    button.classList.remove("selected");
  });
  const cardale = document.querySelectorAll(".card");

  cardale.forEach((card) => {
    const type = card.querySelector(".container h4");
    const data = card.getAttribute("data-category");
    if (type.textContent.toLowerCase().includes(search.value.toLowerCase())) {
      card.style.display = "";
      categories.forEach((button) => {
        const mancare = button.getAttribute("data-category");
        if (card.dataset.category === mancare) {
          button.classList.add("selected");
        } else {
          button.classList.remove("selected");
        }
      });
    } else {
      card.style.display = "none";
    }
  });
}

categories.forEach((category) => {
  category.addEventListener("click", select);
  function select() {
    categories.forEach((button) => {
      button.classList.remove("selected");
    });
    const mancare = category.getAttribute("data-category");
    const cardale = document.querySelectorAll(".card");
    cardale.forEach((card) => {
      if (card.dataset.category == mancare) {
        card.style.display = "";
      } else if (mancare === null) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
    category.classList.add("selected");
  }
});
const ordertake = document.querySelector("#order");
const options = ordertake.querySelector(".options");
const orderbtn = document.querySelectorAll(".price button");
let currentcost = 0,
  sters = false;
let actualcost = document.createElement("p");
const lei = document.createElement("p");
const cos = [];
ordertake.style.display = "none";
function saveCart() {
  localStorage.setItem(cos[idStorage].nume, JSON.stringify(cos[idStorage]));
  idStorage++;
}

function updateCart(cheie) {
  let item = localStorage.getItem(cheie);
  const cucu = JSON.parse(item);
  const nume = cos.find((product) => product.nume === cheie);
  cucu.cantitate = nume.cantitate;
  localStorage.setItem(nume.nume, JSON.stringify(cucu));
}

function sterge() {
  const allitems = document.querySelectorAll(".option");
  allitems.forEach((item) => {
    item.remove();
  });
  actualcost.textContent = "0";
  currentcost = 0;
  idStorage = 0;
  cos.forEach((item) => {
    localStorage.removeItem(item.nume);
  });
  cos.length = 0;
  totalchange();
  sters = true;
  updatecos();
}

reducerecod.style.display = "none";
detaliireducere.forEach((element) => {
  if (element.textContent == "Reducere") {
    reduceretext = element;
  }
});
reducere.forEach((redus) => {
  redus.style.display = "none";
  reduceretext.style.display = "none";
});
reducerebtn.addEventListener("click", reducereinput);
function reducereinput() {
  reducerebtn.style.display = "none";
  reducerecod.style.display = "";
}
reducerecod.addEventListener("input", reducereid);
function reducereid() {
  if (reducerecod.value == "mazzsef" && reducereaplicata == false) {
    reducere.forEach((redus) => {
      redus.style.display = "";
      reduceretext.style.display = "";
    });
    reducereaplicata = true;
    totalchange();
  }
}
const number = document.querySelector(".number");
const numbertotal = document.createElement("h4");
const lei2 = document.createElement("h4");
lei2.textContent = "lei";
numbertotal.classList.add("number-total");
numbertotal.textContent = currentcost;
number.appendChild(numbertotal);
number.appendChild(lei2);
function totalchange() {
  if (reducereaplicata == false && currentcost > 0) {
    numbertotal.textContent = currentcost + 12;
  } else {
    numbertotal.textContent = currentcost + 12 - 5;
  }
  if (currentcost == 0) {
    numbertotal.textContent = currentcost;
  }
  number.appendChild(numbertotal);
  number.appendChild(lei2);
}
const cartbutton = document.querySelector(".cart-button");

let cartcount = document.createElement("span");
cartcount.setAttribute("id", "cart-count");
cartcount.classList.add("cart-count");
cartcount.textContent = "0";
cartbutton.appendChild(cartcount);
function updatecos() {
  let total = 0;

  for (let i = 0; i < cos.length; i++) {
    total += cos[i].cantitate;
  }

  cartcount.textContent = total;
}
const cartbtn = document.querySelector(".special");
const main = document.querySelector("main");
let folosit = false;
cartbtn.addEventListener("click", cartapear);
function cartapear() {
  if (folosit == false) {
    ordertake.style.display = "";
    main.style.gridTemplateColumns = "7fr 3fr";
    folosit = true;
  } else if (folosit == true) {
    ordertake.style.display = "none";
    main.style.gridTemplateColumns = "";
    folosit = false;
  }
}

bar.addEventListener("click", responsive);
function responsive() {
  if (getComputedStyle(navoptions).display === "none") {
    navoptions.style.display = "flex";
    navoptions.style.flexDirection = "column";
  } else {
    navoptions.style.display = "none";
  }
}
const finalbtn = document.querySelector(".order-btn");
finalbtn.addEventListener("click", orderSend);
let use = false;
const messagecontainer = document.createElement("div");
const message = document.createElement("p");
function orderSend() {
  const details = document.querySelector(".details");

  if (currentcost === 0) {
    details.classList.add("wrong-details");
    setTimeout(() => {
      details.classList.remove("wrong-details");
    }, 500);
    if (use === false) {
      messagecontainer.classList.add("message-order");
      messagecontainer.style.backgroundColor = "#fee2e2";
      messagecontainer.style.color = "#e60c0c ";
      messagecontainer.style.border = "1px solid #fca5a5";
      details.append(messagecontainer);
      message.textContent = "Trebuie sa alegi un preparat";
      messagecontainer.append(message);
      use = true;
    }
  } else {
    setTimeout(() => {
      messagecontainer.remove();
    }, 5000);
    message.textContent = "Comanda Trimisa";
    messagecontainer.classList.add("message-order");
    messagecontainer.style.backgroundColor = "#dcfce7 ";
    messagecontainer.style.color = "#14532d ";
    messagecontainer.style.border = "1px solid #bbf7d0";
    details.append(messagecontainer);
    messagecontainer.append(message);
    sterge();
    updatecos();
    totalchange();
    use = false;
  }
}
async function incarcaMeniul() {
  try {
    const response = await fetch("produse.json");
    const produse = await response.json();
    produse.forEach((produs) => {
      cards.push(produs);
      const card = document.createElement("div");
      card.classList.add("card");
      card.dataset.category = produs.categorie;
      const cardimg = document.createElement("img");
      cardimg.src = produs.imagine;
      const numeImagine = produs.imagine
        .split("/")
        .pop()
        .replace(/\.avif$/i, "");

      if (numeImagine !== "mancarebile") {
        cardimg.srcset = `images/responsive/${numeImagine}-400.avif 400w, images/responsive/${numeImagine}-600.avif 600w`;

        cardimg.sizes = "(max-width: 600px) 90vw, 301px";
      }
      cardimg.fetchPriority = "high";
      cardimg.alt = produs.descriere;
      card.append(cardimg);
      const container = document.createElement("div");
      container.classList.add("container");
      const title = document.createElement("h4");
      title.textContent = produs.nume;
      container.append(title);
      const descriere = document.createElement("p");
      descriere.textContent = produs.descriere;
      container.append(descriere);
      const price = document.createElement("div");
      price.classList.add("price");
      const pricetag = document.createElement("h4");
      pricetag.textContent = produs.pret;
      pricetag.textContent = pricetag.textContent.replace(".", ",") + " lei";
      price.append(pricetag);
      const pricebutton = document.createElement("button");
      pricebutton.dataset.category = produs.categorie;
      pricebutton.textContent = "Adauga";
      price.append(pricebutton);
      container.append(price);
      card.append(container);
      carduri.append(card);
      pricebutton.addEventListener("click", order);
      const partcost = document.querySelector(".part-cost");
      actualcost.classList.add("cost");
      function order() {
        const existingItems = options.querySelectorAll(".option");
        let ok = false;
        lei.textContent = "lei";
        existingItems.forEach((item) => {
          const exist = item.querySelector(".quantity-details h4");
          if (exist.textContent === produs.nume) {
            ok = true;
            const quantityproduct = item.querySelector(".quantity-product");
            quantityproduct.textContent =
              Number(quantityproduct.textContent) + 1;
            actualcost.textContent = Number(actualcost.textContent);
            const produs = cos.find((item) => item.nume === exist.textContent);
            produs.cantitate++;
            actualcost.textContent = currentcost + produs.pret;
            currentcost = currentcost + produs.pret;
            partcost.appendChild(actualcost);
            partcost.appendChild(lei);
            totalchange();
            updatecos();
            updateCart(produs.nume);
          }
        });
        if (ok === false) {
          const newitem = document.createElement("div");
          newitem.classList.add("option");
          options.appendChild(newitem);
          const quantity = document.createElement("div");
          quantity.classList.add("quantity");
          newitem.appendChild(quantity);
          const imgfood = document.createElement("img");
          imgfood.src = produs.imagine;
          quantity.appendChild(imgfood);
          const quantitydetails = document.createElement("div");
          quantitydetails.classList.add("quantity-details");
          quantity.appendChild(quantitydetails);
          const foodname = document.createElement("h4");
          foodname.textContent = produs.nume;
          quantitydetails.appendChild(foodname);
          const priceoptions = document.createElement("div");
          priceoptions.classList.add("price-options");
          newitem.appendChild(priceoptions);
          const price = document.createElement("div");
          price.classList.add("price-quantity");
          priceoptions.appendChild(price);
          const pricetag = document.createElement("h4");
          pricetag.textContent = produs.pret;
          pricetag.textContent =
            pricetag.textContent.replace(".", ",") + " lei";
          if (reducereaplicata == true && sters == false) {
            currentcost = produs.pret + currentcost + 5;
          } else {
            currentcost = produs.pret + currentcost;
          }
          price.appendChild(pricetag);
          const xbtn = document.createElement("button");
          xbtn.addEventListener("click", stergfa);
          price.appendChild(xbtn);
          const x = document.createElement("i");
          x.classList.add("fa-solid");
          x.classList.add("fa-x");
          xbtn.appendChild(x);
          const quantityselector = document.createElement("div");
          quantityselector.classList.add("quantity-selector");
          quantitydetails.appendChild(quantityselector);
          const quantitybtnminus = document.createElement("button");
          quantitybtnminus.classList.add("quantity-btn");
          quantitybtnminus.classList.add("minus");
          quantitybtnminus.textContent = "-";
          quantityselector.appendChild(quantitybtnminus);
          const quantityselect = document.createElement("span");
          quantityselect.classList.add("quantity-product");
          quantityselect.textContent = 1;
          quantityselector.appendChild(quantityselect);
          const quantitybtnplus = document.createElement("button");
          quantitybtnplus.classList.add("quantity-btn");
          quantitybtnplus.classList.add("plus");
          quantitybtnplus.textContent = "+";
          quantityselector.appendChild(quantitybtnplus);
          quantitybtnplus.addEventListener("click", adun);
          cos.push({
            nume: foodname.textContent,
            pret: produs.pret,
            cantitate: 1,
          });
          numbertotal.textContent = currentcost;
          actualcost.textContent = currentcost;
          partcost.appendChild(actualcost);
          partcost.appendChild(lei);
          totalchange();
          updatecos();
          saveCart();
          function adun() {
            quantityselect.textContent = Number(quantityselect.textContent) + 1;
            actualcost.textContent = currentcost + produs.pret;
            currentcost = Number(actualcost.textContent);
            partcost.appendChild(actualcost);
            totalchange();
            partcost.appendChild(lei);
            const product = cos.find((item) => item.nume === produs.nume);
            product.cantitate++;
            updatecos();
            updateCart(product.nume);
          }
          quantitybtnminus.addEventListener("click", scad);
          function scad() {
            if (quantityselect.textContent > 1) {
              quantityselect.textContent =
                Number(quantityselect.textContent) - 1;
              actualcost.textContent = currentcost - produs.pret;
              currentcost = Number(actualcost.textContent);
              totalchange();
              partcost.appendChild(actualcost);
              partcost.appendChild(lei);
              const product = cos.find((item) => item.nume === produs.nume);
              product.cantitate--;
              updatecos();
              updateCart(product.nume);
            }
          }
          function stergfa() {
            const product = cos.find((item) => item.nume === produs.nume);
            actualcost.textContent =
              currentcost - produs.pret * product.cantitate;
            currentcost = Number(actualcost.textContent);
            const index = cos.indexOf(product);
            cos.splice(index, 1);
            partcost.appendChild(actualcost);
            partcost.appendChild(lei);
            sters = true;
            idStorage = localStorage.length;
            localStorage.removeItem(product.nume);
            newitem.remove();
            updatecos();
            totalchange();
          }
        }
      }
      actualcost.textContent = currentcost;
      partcost.appendChild(actualcost);
      partcost.appendChild(lei);
      const deleteitems = document.querySelector(".icon");
      deleteitems.addEventListener("click", sterge);
    });
    loadCart();
  } catch (error) {
    // Prindem și afișăm eventualele erori (ex: numele fișierului e greșit)
    console.error("A apărut o eroare la încărcarea datelor:", error);
  }
}
function loadCart() {
  if (localStorage.length > 0) {
    for (let i = 0; i < localStorage.length; i++) {
      let KeyName = localStorage.key(i);
      let jsonString = localStorage.getItem(KeyName);
      if (jsonString) {
        let produsActual = JSON.parse(jsonString);
        const product = cards.find((item) => item.nume === produsActual.nume);
        if (product) {
          cos.push(produsActual);
          const partcost = document.querySelector(".part-cost");
          const newitem = document.createElement("div");
          newitem.classList.add("option");
          options.appendChild(newitem);
          const quantity = document.createElement("div");
          quantity.classList.add("quantity");
          newitem.appendChild(quantity);
          const imgfood = document.createElement("img");
          imgfood.src = product.imagine;
          quantity.appendChild(imgfood);
          const quantitydetails = document.createElement("div");
          quantitydetails.classList.add("quantity-details");
          quantity.appendChild(quantitydetails);
          const foodname = document.createElement("h4");
          foodname.textContent = product.nume;
          quantitydetails.appendChild(foodname);
          const priceoptions = document.createElement("div");
          priceoptions.classList.add("price-options");
          newitem.appendChild(priceoptions);
          const price = document.createElement("div");
          price.classList.add("price-quantity");
          priceoptions.appendChild(price);
          const pricetag = document.createElement("h4");
          pricetag.textContent = product.pret + " lei";
          currentcost = product.pret * cos[i].cantitate + currentcost;
          price.appendChild(pricetag);
          const xbtn = document.createElement("button");
          xbtn.addEventListener("click", stergfa);
          price.appendChild(xbtn);
          const x = document.createElement("i");
          x.classList.add("fa-solid");
          x.classList.add("fa-x");
          xbtn.appendChild(x);
          const quantityselector = document.createElement("div");
          quantityselector.classList.add("quantity-selector");
          quantitydetails.appendChild(quantityselector);
          const quantitybtnminus = document.createElement("button");
          quantitybtnminus.classList.add("quantity-btn");
          quantitybtnminus.classList.add("minus");
          quantitybtnminus.textContent = "-";
          quantityselector.appendChild(quantitybtnminus);
          const quantityselect = document.createElement("span");
          quantityselect.classList.add("quantity-product");
          quantityselect.textContent = cos[i].cantitate;
          quantityselector.appendChild(quantityselect);
          const quantitybtnplus = document.createElement("button");
          quantitybtnplus.classList.add("quantity-btn");
          quantitybtnplus.classList.add("plus");
          quantitybtnplus.textContent = "+";
          lei.textContent = "lei ";
          quantityselector.appendChild(quantitybtnplus);
          quantitybtnplus.addEventListener("click", adun);
          numbertotal.textContent = currentcost;
          actualcost.textContent = currentcost;
          partcost.appendChild(actualcost);
          partcost.appendChild(lei);
          totalchange();
          updatecos();
          idStorage = localStorage.length;
          function adun() {
            quantityselect.textContent = Number(quantityselect.textContent) + 1;
            actualcost.textContent = currentcost + product.pret;
            currentcost = Number(actualcost.textContent);
            partcost.appendChild(actualcost);
            totalchange();
            partcost.appendChild(lei);
            const produs = cos.find((item) => item.nume === product.nume);
            produs.cantitate++;
            localStorage.setItem(cos[i].nume, JSON.stringify(cos[i]));
            updatecos();
          }
          quantitybtnminus.addEventListener("click", scad);
          function scad() {
            if (quantityselect.textContent > 1) {
              quantityselect.textContent =
                Number(quantityselect.textContent) - 1;
              actualcost.textContent = currentcost - product.pret;
              currentcost = Number(actualcost.textContent);
              totalchange();
              partcost.appendChild(actualcost);
              partcost.appendChild(lei);
              const produs = cos.find((item) => item.nume === product.nume);
              produs.cantitate--;
              localStorage.setItem(cos[i].nume, JSON.stringify(cos[i]));
              updatecos();
            }
          }
          function stergfa() {
            const produs = cos.find((item) => item.nume === titlu.textContent);
            actualcost.textContent =
              currentcost - produs.pret * produs.cantitate;
            currentcost = Number(actualcost.textContent);
            const index = cos.indexOf(produs);
            cos.splice(index, 1);
            partcost.appendChild(actualcost);
            partcost.appendChild(lei);
            totalchange();
            sters = true;
            localStorage.removeItem(titlu.textContent);
            idStorage = localStorage.length;
            newitem.remove();
            updatecos();
          }
        }
      }
    }
  }
}
incarcaMeniul();
loadCart();
