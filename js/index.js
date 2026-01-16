const API_URL = "https://696a0abd3a2b2151f846e900.mockapi.io/contact";

let editId = "";

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const searchInput = document.getElementById("search");
const contactList = document.getElementById("contactList");


async function getContact() {
    try {
        const response = await fetch(API_URL);
        const contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        alert("Failed to load contacts");
    }
}


function displayContacts(list) {
    contactList.innerHTML = ""

    for (let i = 0; i < list.length; i++) {
        const contact = list[i];

        contactList.innerHTML += `
        <div class = "contact">
        <p><strong>${contact.name}</strong></p>
        <p>${contact.phone}</p>
        <button onclick="editContact(${contact.id})">Edit</button>
        <button onclick="deleteContact(${contact.id})">Delete</button>

        </div>
        `;
    }
}


form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (nameInput.value === "" || phoneInput.value === "") {
        alert("Please fill all fields");
        return;
    }
    const contactData = {
        name: nameInput.value,
        phone: phoneInput.value
    };

    try {
        if (editId != "") {
            await fetch(`${API_URL}/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(contactData)
            });
            editId = "";
            form.querySelector("button").innerText = "Add Contact";
        } else {
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(contactData)
            });
        }
        form.reset();
        getContact();
    } catch (error) {
        alert("error saving contacts")
    }
});


async function editContact(id) {
    const response = await fetch(`${API_URL}/${id}`);
    const contact = await response.json();

    nameInput.value = contact.name;
    phoneInput.value = contact.phone;


    editId = id;

    form.querySelector("button").innerText = "Update Contact";

}

async function deleteContact(id) {
    if (!confirm("Are you sure you want to delete this contact")) return;

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    getContact();
}

searchInput.addEventListener("input", async () => {
    const response = await fetch(API_URL);
    const contacts = await response.json();

    let result = [];

    for (let i = 0; i < contacts.length; i++) {
        const contact = contacts[i];

        if (
            contact.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
            contact.phone.includes(searchInput.value)
        ) {
            result.push(contact)
        }
    }
    displayContacts(result)
});


getContact();