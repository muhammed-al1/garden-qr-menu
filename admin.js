const STORAGE_KEY = "gardenQrProductsV1";
const DEFAULT_ITEMS = [
  {id:"p1",category:"Sıcak Kahveler",name:"Americano",description:"Espresso ve sıcak su.",price:95,image:"https://images.unsplash.com/photo-1510707577719-ae7c14805e76?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p2",category:"Sıcak Kahveler",name:"Cappuccino",description:"Espresso, sıcak süt ve kadifemsi süt köpüğü.",price:120,image:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p3",category:"Sıcak Kahveler",name:"Caffè Latte",description:"Espresso ve yumuşak dokulu süt.",price:115,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p4",category:"Soğuk Kahveler",name:"Iced Latte",description:"Buz, espresso ve soğuk süt.",price:130,image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p5",category:"Soğuk Kahveler",name:"Cold Brew",description:"Uzun süre soğuk demleme kahve.",price:125,image:"https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p6",category:"Tatlılar",name:"San Sebastian",description:"Kremamsı dokulu fırın cheesecake.",price:160,image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p7",category:"Tatlılar",name:"Brownie",description:"Yoğun çikolatalı, yumuşak dokulu kek.",price:140,image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",available:true},
  {id:"p8",category:"Soğuk İçecekler",name:"Limonata",description:"Ferahlatıcı limon aroması.",price:90,image:"https://images.unsplash.com/photo-1513558161293-cf1b6fc8d8ae?auto=format&fit=crop&w=900&q=85",available:true}
];
const $ = id => document.getElementById(id);
function getProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) { try { return JSON.parse(saved); } catch(e) {} }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS));
  return DEFAULT_ITEMS;
}
function saveProducts(items) { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function formatPrice(value) {
  return new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY",maximumFractionDigits:2}).format(Number(value)||0);
}

const loginPanel = $("loginPanel");
const dashboard = $("dashboard");
const loginForm = $("loginForm");
const loginError = $("loginError");
const productForm = $("productForm");
let editingId = null;

function showDashboard() {
  loginPanel.hidden = true;
  dashboard.hidden = false;
  renderAdmin();
}
loginForm.addEventListener("submit", event => {
  event.preventDefault();
  if ($("username").value.trim() === "admin" && $("password").value === "garden123") {
    sessionStorage.setItem("gardenDemoLoggedIn", "yes");
    loginError.textContent = "";
    showDashboard();
  } else loginError.textContent = "Kullanıcı adı veya şifre hatalı.";
});
$("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("gardenDemoLoggedIn");
  dashboard.hidden = true;
  loginPanel.hidden = false;
});
$("newProductBtn").addEventListener("click", resetForm);
$("cancelEditBtn").addEventListener("click", resetForm);

function renderAdmin() {
  const items = getProducts();
  $("totalCount").textContent = items.length;
  $("categoryCount").textContent = new Set(items.map(p=>p.category)).size;
  $("activeCount").textContent = items.filter(p=>p.available !== false).length;
  $("categoryOptions").innerHTML = [...new Set(items.map(p=>p.category))].map(c=>`<option value="${escapeHtml(c)}">`).join("");
  $("productTable").innerHTML = items.map(p => `
    <tr>
      <td><div class="product-cell">${p.image ? `<img class="thumb" src="${escapeHtml(p.image)}" alt="" onerror="this.style.visibility='hidden'">` : `<span class="thumb"></span>`}<span>${escapeHtml(p.name)}</span></div></td>
      <td>${escapeHtml(p.category)}</td>
      <td>${formatPrice(p.price)}</td>
      <td><span class="status ${p.available===false?'off':''}">${p.available===false?'Gizli':'Yayında'}</span></td>
      <td><div class="row-actions"><button class="small-btn" data-edit="${escapeHtml(p.id)}">Düzenle</button><button class="small-btn delete" data-delete="${escapeHtml(p.id)}">Sil</button></div></td>
    </tr>`).join("");
  $("productTable").querySelectorAll("[data-edit]").forEach(btn=>btn.addEventListener("click",()=>editProduct(btn.dataset.edit)));
  $("productTable").querySelectorAll("[data-delete]").forEach(btn=>btn.addEventListener("click",()=>deleteProduct(btn.dataset.delete)));
}
function resetForm() {
  editingId = null;
  productForm.reset();
  $("productId").value = "";
  $("productAvailable").checked = true;
  $("formTitle").textContent = "Yeni ürün ekle";
  $("formMessage").textContent = "";
}
function editProduct(id) {
  const p = getProducts().find(item=>item.id===id);
  if (!p) return;
  editingId = id;
  $("productId").value = id;
  $("productName").value = p.name;
  $("productCategory").value = p.category;
  $("productPrice").value = p.price;
  $("productDescription").value = p.description || "";
  $("productImage").value = p.image || "";
  $("productAvailable").checked = p.available !== false;
  $("formTitle").textContent = "Ürünü düzenle";
  $("formMessage").textContent = "";
  $("productName").focus();
}
function deleteProduct(id) {
  const p = getProducts().find(item=>item.id===id);
  if (!p || !confirm(`"${p.name}" menüden silinsin mi?`)) return;
  saveProducts(getProducts().filter(item=>item.id!==id));
  if (editingId===id) resetForm();
  renderAdmin();
}
productForm.addEventListener("submit", event => {
  event.preventDefault();
  const items = getProducts();
  const product = {
    id: editingId || `p_${Date.now()}`,
    name: $("productName").value.trim(),
    category: $("productCategory").value.trim(),
    price: Number($("productPrice").value),
    description: $("productDescription").value.trim(),
    image: $("productImage").value.trim(),
    available: $("productAvailable").checked
  };
  if (!product.name || !product.category || !Number.isFinite(product.price) || product.price < 0) return;
  const next = editingId ? items.map(p=>p.id===editingId?product:p) : [...items,product];
  saveProducts(next);
  resetForm();
  $("formMessage").textContent = "Ürün kaydedildi.";
  renderAdmin();
});
if (sessionStorage.getItem("gardenDemoLoggedIn")==="yes") showDashboard();
