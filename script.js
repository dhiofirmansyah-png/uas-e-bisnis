/* =============================
   INTERAKSI CARD
============================= */
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        alert('Fitur detail produk belum dibuat.');
    });
});

/* =============================
   NAVBAR SCROLL
============================= */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* =============================
   POPUP CONTROL
============================= */
function openOrder() {
    document.getElementById("orderModal").style.display = "flex";
}

function closeOrder() {
    document.getElementById("orderModal").style.display = "none";
}

function closeSummary() {
    document.getElementById("summaryModal").style.display = "none";
}

/* =============================
   HARGA & TOTAL
============================= */
let pricePerItem = 1450000;

function updateTotal() {
    const qty = document.getElementById("qty").value;
    const total = pricePerItem * qty;

    document.getElementById("totalPrice").innerText =
        "IDR " + total.toLocaleString("id-ID");
}

/* =============================
   DATA SEMENTARA
============================= */
let orderData = {};
let selectedPayment = "";

/* =============================
   SUBMIT FORM PEMESANAN
============================= */
function submitOrder(event) {
    event.preventDefault();

    const productName = document.getElementById("productName").innerText;
    const size = document.getElementById("size").value;
    const color = document.getElementById("color").value;
    const qty = document.getElementById("qty").value;
    const address = document.getElementById("address").value;
    const total = document.getElementById("totalPrice").innerText;

    if (!size || !color || !address) {
        alert("Lengkapi semua data pesanan.");
        return;
    }

    orderData = {
        productName,
        size,
        color,
        qty,
        address,
        total
    };

    closeOrder();
    document.getElementById("paymentModal").style.display = "flex";
}

/* =============================
   PILIH METODE PEMBAYARAN
============================= */
function confirmPayment() {
    const payment = document.querySelector('input[name="payment"]:checked');

    if (!payment) {
        alert("Silakan pilih metode pembayaran.");
        return;
    }

    selectedPayment = payment.value;
    document.getElementById("paymentModal").style.display = "none";

    if (selectedPayment === "Transfer Bank") {
        document.getElementById("bankTotal").innerText = orderData.total;
        document.getElementById("bankModal").style.display = "flex";
    } 
    else if (selectedPayment === "E-Wallet") {
        document.getElementById("ewalletTotal").innerText = orderData.total;
        document.getElementById("ewalletModal").style.display = "flex";
    } 
    else {
        // COD langsung ke ringkasan
        showSummary("COD");
    }
}

/* =============================
   KONFIRMASI TRANSFER BANK
============================= */
function confirmBankPayment() {
    const bank = document.getElementById("bankName").value;
    showSummary("Transfer Bank (" + bank + ")");
    document.getElementById("bankModal").style.display = "none";
}

/* =============================
   KONFIRMASI E-WALLET
============================= */
function confirmEwalletPayment() {
    const wallet = document.getElementById("ewalletName").value;
    showSummary("E-Wallet (" + wallet + ")");
    document.getElementById("ewalletModal").style.display = "none";
}

/* =============================
   TAMPILKAN RINGKASAN (SATU PINTU)
============================= */
function showSummary(paymentText) {
    document.getElementById("sumProduct").innerText = orderData.productName;
    document.getElementById("sumSize").innerText = orderData.size;
    document.getElementById("sumColor").innerText = orderData.color;
    document.getElementById("sumQty").innerText = orderData.qty;
    document.getElementById("sumTotal").innerText = orderData.total;
    document.getElementById("sumAddress").innerText = orderData.address;
    document.getElementById("sumPayment").innerText = paymentText;

    document.getElementById("orderId").innerText =
        "ORD-" + Date.now();
    document.getElementById("orderDate").innerText =
        new Date().toLocaleString("id-ID");

    document.getElementById("summaryModal").style.display = "flex";
}
