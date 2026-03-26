function addData() {
    let company = document.getElementById("company").value;
    let status = document.getElementById("status").value;

    if (company === "") return;

    let table = document.getElementById("tableBody");
    let row = table.insertRow();

    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);

    cell1.innerHTML = company;
    cell2.innerHTML = status;

    let btn = document.createElement("button");
    btn.innerHTML = "Delete";

    btn.onclick = function () {
        row.remove();
    };

    cell3.appendChild(btn);

    document.getElementById("company").value = "";
}