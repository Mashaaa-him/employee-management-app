function addContact() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let dept = document.getElementById("dept").value;
    let position = document.getElementById("position").value;

    if (!name || !email || !phone || !dept || !position) {
        alert("Please fill all fields!")
        return;
    }
    let contact = { name, email, phone, dept, position};
     let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
     contacts.push(contact);

     localStorage.setItem("contacts", JSON.stringify(contacts));

     alert("Contact Saved!");

     document.getElementById("name").value = "";
     document.getElementById("email").value = "";
     document.getElementById("phone").value = "";
     document.getElementById("dept").value = "";
     document.getElementById("position").value = "";
}
function loadContacts() {
  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  let container = document.getElementById("contactsContainer");

  container.innerHTML = "";

  contacts.forEach((c, index) => {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${c.name}</h3>
      <p><strong>Email:</strong> ${c.email}</p>
      <p><strong>Phone:</strong> ${c.phone}</p>
      <p><strong>Department:</strong> ${c.department}</p>
      <p><strong>Position:</strong> ${c.position}</p>
      <button onclick="editContact(${index})">Edit</button>
      <button onclick="deleteContact(${index})">Delete</button>
    `;

    container.appendChild(card);
  });
}