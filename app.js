const STORAGE_KEY = "gardenQrProductsV1";
const starterItems = [
  {id:"p1",category:"Sıcak Kahveler",name:"Americano",description:"Espresso ve sıcak su.",price:95,image:"https://images.unsplash.com/photo-1510707577719-ae7c14805e76?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p2",category:"Sıcak Kahveler",name:"Cappuccino",description:"Espresso, sıcak süt ve kadifemsi süt köpüğü.",price:120,image:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p3",category:"Sıcak Kahveler",name:"Caffè Latte",description:"Espresso ve yumuşak dokulu süt.",price:115,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p4",category:"Soğuk Kahveler",name:"Iced Latte",description:"Buz, espresso ve soğuk süt.",price:130,image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p5",category:"Soğuk Kahveler",name:"Cold Brew",description:"Uzun süre soğuk demleme kahve.",price:125,image:"https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p6",category:"Tatlılar",name:"San Sebastian",description:"Kremamsı dokulu fırın cheesecake.",price:160,image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p7",category:"Tatlılar",name:"Brownie",description:"Yoğun çikolatalı, yumuşak dokulu kek.",price:140,image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p8",category:"Soğuk İçecekler",name:"Limonata",description:"Ferahlatıcı limon aroması.",price:90,image:"https://images.unsplash.com/photo-1513558161293-cf1b6fc8d8ae?auto=format&fit=crop&w=900&q=85",available:true}
];

function getProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) {}
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(starterItems));
  return starterItems;
}
function money(value) {
  return new Intl.NumberFormat("tr-TR", {style:"currency", currency:"TRY", maximumFractionDigits:2}).format(Number(value) || 0);
}

const grid = document.getElementById("productGrid");
const tabs = document.getElementById("categoryTabs");
const search = document.getElementById("searchInput");
const title = document.getElementById("sectionTitle");
const empty = document.getElementById("emptyMessage");
let activeCategory = "Tümü";

function renderMenu() {
  const products = getProducts().filter(p => p.available !== false);
  const categories = ["Tümü", ...new Set(products.map(p => p.category))];
  if (!categories.includes(activeCategory)) activeCategory = "Tümü";

  tabs.innerHTML = "";
  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "tab" + (category === activeCategory ? " active" : "");
    button.textContent = category;
    button.addEventListener("click", () => { activeCategory = category; renderMenu(); });
    tabs.appendChild(button);
  });

  const query = search.value.trim().toLocaleLowerCase("tr");
  const shown = products.filter(p =>
    (activeCategory === "Tümü" || p.category === activeCategory) &&
    `${p.name} ${p.description} ${p.category}`.toLocaleLowerCase("tr").includes(query)
  );
  title.textContent = activeCategory === "Tümü" ? "Menü" : activeCategory;
  grid.innerHTML = shown.map(p => `
    <article class="card">
      ${p.image ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.outerHTML='<div class=&quot;card-placeholder&quot;>GARDEN</div>'">` : `<div class="card-placeholder">GARDEN</div>`}
      <div class="info">
        <div class="name">${escapeHtml(p.name)}</div>
        <div class="desc">${escapeHtml(p.description || "")}</div>
        <div class="price">${money(p.price)}</div>
      </div>
    </article>`).join("");
  empty.hidden = shown.length !== 0;
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
search.addEventListener("input", renderMenu);
window.addEventListener("storage", renderMenu);
renderMenu();
