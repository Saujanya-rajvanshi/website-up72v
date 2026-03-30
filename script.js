function sendOrder() {
    let name = document.getElementById("name").value;
    let item = document.getElementById("item").value;
    let quantity = document.getElementById("quantity").value;

    if (name === "" || quantity === "") {
        alert("Please fill all details!");
        return;
    }

    let message = `Hello, I am ${name}. I want to order:\nItem: ${item}\nQuantity: ${quantity}\nFrom Yudhvi 72`;

    let phoneNumber = "919XXXXXXXXX"; // replace with real number

    let url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}