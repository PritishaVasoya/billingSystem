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

function renderValue(product) {
    let tableBody = document.createElement('tbody');
    tableBody.innerHTML += `<tr>
    <td>${product.id}</td>
    <td>${product.name}</td>
    <td class="price">${product.price}</td>
    <td><input type="number" oninput="calculateDiscount(event)" id="quantity" class="qty"></td>
    <td><input type="text" id="discount" class="discount" readonly></td>
    <td><input type="text" id="total" class="total" readonly></td>
    </tr>`
    table.appendChild(tableBody);
}

let arr = [];
function calculateDiscount(e) {
    if (e.target.classList.contains('qty')) {
        const row = e.target.closest('tr');
        const qty = e.target.value;
        const discountInput = row.querySelector('.discount');
        const totalValue = row.querySelector('.total');
        const price = row.querySelector('.price').innerHTML;
        if (qty >= 2 && qty < 3) {
            discountInput.value = parseInt(10)
        } else if (qty >= 3 && qty < 4) {
            discountInput.value = parseInt(15)
        } else if (qty >= 4 && qty < 5) {
            discountInput.value = parseInt(20)
        } else if (qty >= 5) {
            discountInput.value = parseInt(50)
        } else {
            discountInput.value = '0'
        }
        let discount = discountInput.value;
        let totalPrice = price * qty;
        let discountInRs = (totalPrice * discount) / 100;
        let total = totalPrice - discountInRs;
        totalValue.value = total;
        arr.push(parseInt(totalValue.value));
        return arr;
    }
}

function countTotal() {
    document.getElementById('totalValue').value = arr.reduce(getSum, 0);
    function getSum(total, num) {
        return total + num;
    }
}

shirtList.map((prod, i) => renderValue(prod, i))
displayTableHead();