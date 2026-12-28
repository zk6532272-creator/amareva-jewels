const defaultProducts = [
  {id:1,name:"Golden Glow",description:"A graceful everyday statement piece.",price:"Rs. 1,500",image:""},
  {id:2,name:"Pearl Essence",description:"A timeless touch for special moments.",price:"Rs. 1,800",image:""},
  {id:3,name:"Classic Charm",description:"Simple, elegant and easy to style.",price:"Rs. 1,200",image:""}
];
const products = JSON.parse(localStorage.getItem("amarevaProducts") || "null") || defaultProducts;
const grid = document.getElementById("product-grid");
const empty = document.getElementById("empty-note");
function render(){
  grid.innerHTML = "";
  empty.hidden = products.length !== 0;
  products.forEach(p=>{
    const card=document.createElement("article"); card.className="product-card";
    const photo=document.createElement("div"); photo.className="product-photo";
    if(p.image){const img=document.createElement("img");img.src=p.image;img.alt=p.name;photo.appendChild(img);}
    else {const span=document.createElement("span");span.className="product-placeholder";span.textContent="Amareva";photo.appendChild(span);}
    const info=document.createElement("div");info.className="product-info";
    const h=document.createElement("h3");h.textContent=p.name;
    const d=document.createElement("p");d.textContent=p.description;
    const row=document.createElement("div");row.className="price-row";
    const price=document.createElement("span");price.className="price";price.textContent=p.price;
    const order=document.createElement("a");order.className="order-link";order.textContent="Enquire ↗";order.href="https://wa.me/923120553059?text="+encodeURIComponent("Assalamualaikum, I am interested in "+p.name+". Please share details.");
    order.target="_blank";order.rel="noopener";row.append(price,order);info.append(h,d,row);card.append(photo,info);grid.appendChild(card);
  });
}
render();document.getElementById("year").textContent=new Date().getFullYear();
