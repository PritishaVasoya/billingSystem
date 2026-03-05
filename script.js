let shirtList = [
    { id: 1, name: "Cotton Shirt", price: 100 },
    { id: 2, name: "Henley Shirt", price: 200 },
    { id: 3, name: "Oxford Shirt", price: 250 },
    { id: 4, name: "Flannel Shirt", price: 300 },
    { id: 5, name: "Denim Shirt", price: 350 },
    { id: 6, name: "Linen Shirt", price: 400 },
    { id: 7, name: "Poplin Shirt", price: 500 },
]

let tableBody = document.getElementById('tbody');
tableBody.innerHTML = '';
shirtList.forEach(shirt => {
    let tr = document.createElement('tr');
    tr.innerHTML = `<td>${shirt.id}</td><td>${shirt.name}</td><td>${shirt.price}</td> 
    <td><input type="number" id="quantity" placeholder="Quantity"></td>
    <td><input type="number" id="discount" placeholder="Discount"></td>
    <td><input type="number" id="total" placeholder="Total"></td>`
    tableBody.appendChild(tr);
});

let column = document.getElementById('column');
let newCell = column.insertCell();
newCell.innerHTML = `<b>Quantity</b>`;

let column2 = document.getElementById('column');
let newCell2 = column2.insertCell();
newCell2.innerHTML = `<b>Discount</b>`;

let column3 = document.getElementById('column');
let newCell3 = column3.insertCell();
newCell3.innerHTML = `<b>Total</b>`;
