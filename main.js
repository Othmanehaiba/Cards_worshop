let add = document.getElementById("ajouter");
let form = document.querySelector(".form-container");
let fullname = document.getElementById("fullname");
let bday = document.getElementById("birthday");
let adrs = document.getElementById("adress");
let city = document.getElementById("city");
let phone = document.getElementById("phone");
let email = document.getElementById("email");
let img = document.getElementById("image");
let submit = document.querySelector("#submit");
let pic = document.getElementById("profilePic");
let data = [];
let mode = "add";
let curr_card = null;

img.addEventListener("change", (e) => {
  const file = e.target.files[0];
  console.log(file);
  if (file) pic = URL.createObjectURL(file);
});

add.addEventListener("click", () => {
  form.style.display = "block";
  add.style.display = "none";
});
function resetForm() {
  fullname.value = "";
  bday.value = "";
  adrs.value = "";
  city.value = "";
  phone.value = "";
  email.value = "";
  img.value = "";
  pic.src = "";
  pic.style.display = "none";
  imageBase64 = "";
}
submit.addEventListener("click", (e) => {
  e.preventDefault();
  const user_data = {
    Full_name: fullname.value,
    Birthday: bday.value,
    Adress: adrs.value,
    City: city.value,
    Phone_number: phone.value,
    Email: email.value,
    Image: img,
  };
  data.push(user_data);
  console.log(data);

  localStorage.setItem("user_data", JSON.stringify(data));
});

submit.addEventListener("click", () => {
  if (!fullname.value) {
    alert("Ce champ est obligatoire");
  } else if (!bday.value) {
    alert("Ce champ est obligatoire");
  } else if (!adrs.value) {
    alert("Ce champ est obligatoire");
  } else if (!city.value) {
    alert("Ce champ est obligatoire");
  } else if (!phone.value) {
    alert("Ce champ est obligatoire");
  } else if (!email.value) {
    alert("Ce champ est obligatoire");
  } else if (!img.value) {
    alert("Ce champ est obligatoire");
  } else {
    const savedUser = JSON.parse(localStorage.getItem("userData"));
    let card_1 = document.createElement("div");
    card_1.classList.add("id-card");
    card_1.innerHTML = `<div class="card-header">
      <img src="${pic}" alt="Profile Photo" class="profile-pic">
      <h2>${fullname.value}</h2>
    <p>ID Card</p>
  </div>
  
  <div class="card-body">
  <div class="info-item">
  <span class="label">Birthday:</span>
  <span class="value" id="bday">${bday.value}</span>
  </div>
  <div class="info-item">
  <span class="label">Email:</span>
  <span class="value" id="mail">${email.value}</span>
  </div>
  <div class="info-item">
  <span class="label">Address:</span>
  <span class="value" id="adr">${adrs.value}</span>
  </div>
  <div class="info-item">
  <span class="label">City:</span>
  <span class="value" id="city">${city.value}</span>
  </div>
  <div class="info-item">
  <span class="label">Phone:</span>
  <span class="value" id="number">${phone.value}</span>
  </div>
  <button class="btn modify">Modify</button>
  <button class="btn delete">Delete</button>
  </div>`;
    let style = document.createElement("style");
    style.innerText = `body {
    font-family: 'Poppins', sans-serif;
    background: #f4f4f9;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    }
    
    .id-card {
      width: 340px;
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      text-align: center;
      transition: 0.3s ease;
     
    }
        
    .id-card:hover {
      transform: scale(1.03);
      box-shadow: 0 6px 25px rgba(0, 0, 0, 0.2);
    }
            
    .card-header {
      background: linear-gradient(135deg, #0078ff, #00c6ff);
      color: white;
      padding: 20px;
    }
                
    .profile-pic {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      border: 3px solid white;
      object-fit: cover;
      margin-bottom: 10px;
    }
                    
    .card-body {
      padding: 20px;
      text-align: left;
    }
                        
    .info-item {
      margin: 8px 0;
      display: flex;
      justify-content: space-between;
    }
                            
    .label {
      font-weight: 600;
      color: #333;
    }
                                
    .value {
      color: #555;
      text-align: right;
      max-width: 180px;
      word-wrap: break-word;
    }
.btn {
  padding: 8px 15px;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.btn.modify {
  background-color: #007bff;
  color: white;
}

.btn.modify:hover {
  background-color: #0056b3;
}

.btn.delete {
  background-color: #dc3545;
  color: white;
}

.btn.delete:hover {
  background-color: #b02a37;
}
`;
    card_1.append(style);
    document.body.append(card_1);

    const deleteBtn = card_1.querySelector(".delete"); // the deleting function
    deleteBtn.addEventListener("click", () => {
      card_1.remove();
    });

    form.style.display = "none";
    add.style.display = "block";
    const modifyBtn = document.querySelector(".modify");

    modifyBtn.addEventListener("click", () => {
      mode = "modify";
      curr_card = card_1;

      form.style.display = "block";
      add.style.display = "none";

      fullname.value = card_1.querySelector("h2").textContent;
      bday.value = card_1.querySelector("#bday").textContent;
      email.value = card_1.querySelector("#mail").textContent;
      adrs.value = card_1.querySelector("#adr").textContent;
      city.value = card_1.querySelector("#city").textContent;
      phone.value = card_1.querySelector("#number").textContent;
    });
    resetForm();
  }
  if (mode === "modify" && curr_card) {
    card_1.querySelector("h2").textContent = fullname.value;
    card_1.querySelector("#bday").textContent = bday.value;
    card_1.querySelector("#mail").textContent = email.value;
    card_1.querySelector("#adr").textContent = adrs.value;
    card_1.querySelector("#city").textContent = city.value;
    card_1.querySelector("#number").textContent = phone.value;

    form.style.display = "none";
    add.style.display = "block";
    mode = "add";
    curr_card = null;
  }
});
