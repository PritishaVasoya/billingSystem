let shirtList = [
    { id: 1, name: "Cotton Shirt", price: 100 },
    { id: 2, name: "Henley Shirt", price: 200 },
    { id: 3, name: "Oxford Shirt", price: 250 },
    { id: 4, name: "Flannel Shirt", price: 300 },
    { id: 5, name: "Denim Shirt", price: 350 },
    { id: 6, name: "Linen Shirt", price: 400 },
    { id: 7, name: "Poplin Shirt", price: 500 },
    { id: 8, name: "Poplin Shirt", price: 470 }
]

let table = document.getElementById('myTable');

function displayTableHead() {
    let table = document.getElementById('myTable');
    let header = document.createElement("thead");
    header.innerHTML += `<tr>
    <th>ID</th>
    <th>Name</th>
    <th>Price (₹)</th>
    <th>Quantity</th>
    <th>Discount (%)</th>
    <th>Total (₹)</th>
    </tr>`
    table.appendChild(header);
}

function renderValue(product, i) {
    let tableBody = document.createElement('tbody');
    tableBody.innerHTML += `<tr>
    <td>${product.id}</td>
    <td>${product.name}</td>
    <td class="price">${product.price}</td>
    <td><input type="number" oninput="calculateDiscount(event)" id="quantity" class="qty""></td>
    <td><input type="text" id="discount" class="discount" readonly></td>
    <td><input type="text" id="total" class="total" readonly></td>
    </tr>`
    table.appendChild(tableBody);
}

function calculateDiscount(e) {
    if (e.target.classList.contains('qty')) {
        let row = e.target.closest("tr");
        let qty = e.target.value;
        let discount = row.querySelector('.discount');
        let total = row.querySelector('.total');
        let price = row.querySelector('.price').innerText;

        if (qty >= 2 && qty < 3) {
            discount.value = parseInt(10)
        } else if (qty >= 3 && qty < 4) {
            discount.value = parseInt(15);
        } else if (qty >= 4 && qty < 5) {
            discount.value = parseInt(20);
        } else if (qty >= 5) {
            discount.value = parseInt(50);
        } else {
            discount.value = parseInt(0)
        }
        let totalValue = price * qty;
        let discountValue = (totalValue * discount.value) / 100;
        total.value = totalValue - parseInt(discountValue);
    }
}

function countTotal() {
    let total = 0;
    let totalRow = document.querySelectorAll('.total');
    for (let i = 0; i < totalRow.length; i++) {
        total += parseInt(totalRow[i].value);
    }
    document.getElementById('totalValue').value = total;
}

shirtList.map((prod, i) => renderValue(prod, i))
displayTableHead();
