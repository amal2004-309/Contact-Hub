

var addBtn = document.querySelector('.addBtn');  // Button to appear model
var modelAdd = document.querySelector('.model-add');  // Model
var addBtnPhone = document.querySelector('.addBtnphone')// in phone

//************************************************************* */

//! Model Button in large screen
addBtn.addEventListener('click', () => {
    modelAdd.classList.remove('d-md-none');
    modelAdd.classList.remove('d-none');
    document.querySelector('.updateBtn').classList.add('d-none');
});
//! Model Button in small screen
addBtnPhone.addEventListener('click', () => {
    modelAdd.classList.remove('d-md-none');
    modelAdd.classList.remove('d-none');
});

//! Exit Add Model 
var exitModel = document.querySelector('.exit-model');
exitModel.addEventListener('click', () => {
    modelAdd.classList.add('d-none');
});

var saveButton = document.querySelector('.saveModel');
saveButton.addEventListener('click', () => {
    modelAdd.classList.add('d-none');
    Swal.fire({
    title: "Added!",
    text: "Your contact is has been added successfully!",
    icon: "success",
    showConfirmButton: false ,
    timer: 1500,
    });
});

var updateBtn = document.querySelector('.updateBtn');
updateBtn.addEventListener('click', () => {
    modelAdd.classList.add('d-none');
    Swal.fire({
    title: "updated!",
    text: "Your contact is has been updated successfully!",
    icon: "success",
    showConfirmButton: false ,
    timer: 1500,
    });
});

//! cancel button 
var cancelButton = document.querySelector('.cancelModel');
cancelButton.addEventListener('click', () => {
    modelAdd.classList.add('d-none');
});

//! update button 
var cancelButton = document.querySelector('.updateBtn');
cancelButton.addEventListener('click', () => {
    modelAdd.classList.add('d-none');
});

//************************************************************* */

//! Take and select input value from user

var userNameInput = document.getElementById('FullNameInput');
var userNumberInput = document.getElementById('PhoneNumberInput');
var userEmailInput = document.getElementById('EmailAddressInput');
var userAddressInput = document.getElementById('AddressInput');
var userGroupInput = document.getElementById('GroupInput');
var useNoteInput = document.getElementById('NotesInput');
var userFavInput = document.getElementById('favInput');
var userEmergencyInput = document.getElementById('emergencyInput');


//! insilize List

var usersList = [];
var favList = [];
var emergencyList = []


var data = 'userData';

// ==>  if condition to check if localStorage is empty or no

if (localStorage.getItem(data) === null) {
    usersList = [];
}
else{
    var returnList = localStorage.getItem(data); // get Data from local storage
    usersList = JSON.parse(returnList);   // convert from String to JSON
    displayUserContact();  
    getFavouriteContact();
    getEmergenctContact();

}

checkContact();

//! Check items is empty or no

function checkContact() {
    if (usersList.length != 0) {   // not empty
    
    document.querySelector('.contact-container').classList.replace('d-flex','d-none') ;       
}
else{   // empty
    document.querySelector('.contact-container').classList.replace('d-none','d-flex');      
}
}

//! Check fav contact is empty or no

function checkFav() {
    if (favList.length != 0) {   // فى عناصر
        document.querySelector('.favourite-empty').classList.replace('d-flex','d-none');
    }
    else{
        document.querySelector('.favourite-empty').classList.replace('d-none','d-flex');
    }
}

//! Check emergency contact is empty or no

function checkEmergency() {
    if (emergencyList.length != 0) {
        document.querySelector('.emergancy-empty').classList.replace('d-flex','d-none');
    }
    else{
        document.querySelector('.emergancy-empty').classList.replace('d-none','d-flex');
    }
}


//! ==> Create User Function

function createUserContact() {
    var user = {    //  <== create object  called user
        name : userNameInput.value,
        phone : userNumberInput.value,
        email : userEmailInput.value,
        address : userAddressInput.value,
        group : userGroupInput.value,
        fav : userFavInput.checked,     // <== Value is True or False
        emergency : userEmergencyInput.checked,   // <==Value is True or False
    }

    if (user.fav) {
        favList.push(user);   // add favourite contact in favList 
    }

    if (user.emergency) {
        emergencyList.push(user); // add emergency contact in emergencyList
    }

    usersList.push(user);    // Create list 
    localStorage.setItem(data, JSON.stringify(usersList));
    // Display user from user list
    displayUserContact();
    getEmergenctContact();
    getFavouriteContact();
    checkContact();
    changeEmergency();
    changeFav();
    checkFav();
    checkEmergency();
}

//! Display user contact in html

function displayUserContact() {
    var cartona = ``;
    for (let index = 0; index < usersList.length; index++) {
        cartona += `
                <div class="col-sm-12 col-lg-6  p-0  rounded-4 cardContact">
                        
                            <div class="d-flex align-items-center gap-2 px-3 pt-3">
                                    <div class="usercharacter bg-warning ">
                                        <span class="fw-bolder fs-5 text-white">A</span>
                                    </div>
                                <div>
                                    <h6 class="my-0 py-0">${usersList[index].name}</h6>
                                    <div class="d-flex gap-2 align-items-center mt-2">
                                        <div class="py-1 px-2 rounded-3  phoneNumber"><i class="fa-solid fa-phone"></i></div>
                                        <div><span style="font-size: 14px; color: #727171;">${usersList[index].phone}</span></div>
                                    </div>
                                </div>
                            </div>

                            <div class="my-3 d-flex gap-2 px-3">
                                <div class="py-1 px-2 rounded-3  email"><i class="fa-solid fa-envelope"></i></div>
                                <div><span style="font-size: 14px; color: #727171;">${usersList[index].email}</span></div>
                            </div>

                            <div class="my-3 d-flex gap-2 px-3">
                                <div class="py-1 px-2 rounded-3  location"><i class="fa-solid fa-location-dot"></i></div>
                                <div><span style="font-size: 14px; color: #727171;">${usersList[index].address}</span></div>
                            </div>
                            <div class="badge-info px-3">
                                <span class="badge py-2 px-3 text-bg-primary">${usersList[index].group}</span>
                            </div>

                            <div class="d-flex justify-content-between align-items-center mt-3 footer-curd p-3">
                                <div class="d-flex gap-2">
                                    <button class="border-0 py-1 px-2 rounded-3 phone"><a href="tel:"><i class="fa-solid fa-phone"></i></a></button>
                                    <button class="border-0 py-1 px-2 rounded-3 mail"><a href="mailto:"><i class="fa-solid fa-envelope"></i></a></button>
                                </div>
                                <div class="d-flex gap-3 edit-icon">
                                    ${usersList[index].fav? `<span onclick="changeFav(${index})" style="background-color: #FEF3C6" class="py-1 px-2 rounded-3 p-2  star"><i style="color:#FFB900" class="fa-solid fa-star"></i></i></span>`:`<span onclick="changeFav(${index})" class="py-1 px-2 rounded-3 p-2 star"><i class="fa-regular fa-star"></i></i></span>`}
                                    ${usersList[index].emergency?`<span onclick="changeEmergency(${index})" style="background-color: #FFE4E6"  class="py-1 px-2 rounded-3 p-2 heart"><i style="color: #FF2056" class="fa-solid fa-heart-pulse"></i></i></span>`:`<span onclick="changeEmergency(${index})" class="py-1 px-2 rounded-3 p-2 heart"><i class="fa-regular fa-heart"></i></i></span>`}
                                    <span onclick="updateItem(${index})" class="py-1 px-2 rounded-3 p-2 pen"><i class="fa-solid fa-pen"></i></span>
                                    <span onclick="DeleteContact(${index})" class="py-1 px-2 rounded-3 p-2 basket"><i class="fa-solid fa-trash"></i></span>
                                </div>
                            </div>
                        </div>
        
        `
    }
    document.getElementById('addedContact').innerHTML = cartona;
    document.getElementById('total').innerHTML = usersList.length;

}

//! Favourite Contact List

function getFavouriteContact() {

    favList = [];  // ==> to reset list

    for (let index = 0; index < usersList.length; index++) {
        if (usersList[index].fav) {   //if (true)
            favList.push(usersList[index])    // <== create favourite list
        }
    }

    var cartona = ``;
    for (let index = 0; index < favList.length; index++) {
        cartona += `
                <div class="d-flex justify-content-between align-items-center m-3 p-2 favelement rounded-3">
                            <div class="d-flex align-items-center gap-2">
                                <div style="background: linear-gradient(to right, #FFAC00, #FF7800);" class="icon bg-danger rounded-3 px-3 py-2 "><span class="text-white">A</span></div>
                                <div>
                                    <p style="font-size: 12px;" class="my-0 py-0">${favList[index].name}</p>
                                    <p style="font-size: 12px; color: #727171;" class="my-0 py-0">${favList[index].phone}</p>
                                </div>
                            </div>
                            <div>
                                <button class="border-0 py-1 px-2 rounded-3 phone"><a href="tel:"><i class="fa-solid fa-phone"></i></a></button>
                            </div>
                </div>
            `
    }

    document.getElementById('favourite-body').innerHTML = cartona;
    document.getElementById('tatalfav').innerHTML = favList.length;
    checkFav();
}


//! Emergency Contact List

function getEmergenctContact() {

    emergencyList = [];    // ==> to reset list

    for (let index = 0; index < usersList.length; index++) {
        if (usersList[index].emergency) {   //if true
            emergencyList.push(usersList[index])
        }
    }

    var cartona = ``;
    for (let index = 0; index < emergencyList.length; index++) {
        cartona += `
                <div class="d-flex justify-content-between align-items-center m-3 p-2 favelement rounded-3">
                            <div class="d-flex align-items-center gap-2">
                                <div style="background: linear-gradient(to right, #FFAC00, #FF7800);" class="icon bg-danger rounded-3 px-3 py-2 "><span class="text-white">A</span></div>
                                <div>
                                    <p style="font-size: 12px;" class="my-0 py-0">${emergencyList[index].name}</p>
                                    <p style="font-size: 12px; color: #727171;" class="my-0 py-0">${emergencyList[index].phone}</p>
                                </div>
                            </div>
                            <div>
                                <button class="border-0 py-1 px-2 rounded-3 phone"><a href="tel:"><i class="fa-solid fa-phone"></i></a></button>
                            </div>
                </div>
        `
    }
    document.getElementById('emergancy-body').innerHTML = cartona;
    document.getElementById('totalEmergency').innerHTML = emergencyList.length;
    checkEmergency();
}

//! Change favourite state function

function changeFav(index) {
    usersList[index].fav = !usersList[index].fav;   //==> toggle value
    localStorage.setItem(data, JSON.stringify(usersList));
    displayUserContact();
    getFavouriteContact();
}


//! Change Emergency state function

function changeEmergency(index) {
    usersList[index].emergency = !usersList[index].emergency;   //==> toggle value
    localStorage.setItem(data, JSON.stringify(usersList));
    displayUserContact();
    getEmergenctContact();
}

//! Delete contact function

function DeleteContact(index) {

    Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete amalkkk? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes delete it!",
    confirmButtonColor: "#dc3545",
    cancelButtonText:"Cancel",
}).then((result) => {

    if (result.isConfirmed) {
    
    Swal.fire({
        title: "Deleted!",
        text: "Your contact is has been deleted successfully!",
        icon: "success",
        showConfirmButton: false ,
        timer: 1500,
    });

        usersList.splice(index,1);
        localStorage.setItem(data, JSON.stringify(usersList));
        displayUserContact();
        getEmergenctContact();
        getFavouriteContact();
        checkContact();
    } 
    else if (result.isDismissed) {
    // لو دوستي زرار الإلغاء
        // usersList.splice(index,1);
        localStorage.setItem(data, JSON.stringify(usersList));
        displayUserContact();
        getEmergenctContact();
        getFavouriteContact();
        checkContact();
    }

});

}


// var currentItem;
var currentItem;
function updateItem(index) {
    document.querySelector('.model-add').classList.remove('d-none');
    currentItem = index;

    document.querySelector('.saveModel').classList.add('d-none');
    document.querySelector('.updateBtn').classList.remove('d-none');

    userNameInput.value = usersList[index].name;
    userNumberInput.value = usersList[index].phone;
    userEmailInput.value = usersList[index].email;
    userAddressInput.value = usersList[index].address;
    userGroupInput.value = usersList[index].group;
    userFavInput.checked = usersList[index].fav;
    userEmergencyInput.checked = usersList[index].emergency;
}

function updateContact() {
      var user = {    //  <== create object  called user
        name : userNameInput.value,
        phone : userNumberInput.value,
        email : userEmailInput.value,
        address : userAddressInput.value,
        group : userGroupInput.value,
        fav : userFavInput.checked,     // <== Value is True or False
        emergency : userEmergencyInput.checked,   // <==Value is True or False
    }
    usersList.splice(currentItem, 1,user);
    localStorage.setItem(data,JSON.stringify(usersList));
    getFavouriteContact();
    getEmergenctContact();
    displayUserContact();

    document.querySelector('.saveModel').classList.replace('d-block', 'd-none')
    document.querySelector('.updateContact').classList.replace('d-none', 'd-block')
}


//! Clear Function

function clearInputs(){
    productCateInput.value = "";
    productDescInput.value = "";
    productNameInput.value = "";
    productPriceInput.value = "";
}

var serachInput = document.getElementById('serachInput');

function searchContact() {
    var cartona = ``;
    for (let index = 0; index < usersList.length; index++) {
        if (usersList[index].name.toLowerCase().includes(serachInput.value.toLowerCase()) || usersList[index].phone.includes(serachInput.value) || usersList[index].email.toLowerCase().includes(serachInput.value.toLowerCase())) {
            cartona += `
                <div class="col-sm-12 col-lg-6  p-0  rounded-4 cardContact">
                        
                            <div class="d-flex align-items-center gap-2 px-3 pt-3">
                                    <div class="usercharacter bg-warning ">
                                        <span class="fw-bolder fs-5 text-white">A</span>
                                    </div>
                                <div>
                                    <h6 class="my-0 py-0">${usersList[index].name}</h6>
                                    <div class="d-flex gap-2 align-items-center mt-2">
                                        <div class="py-1 px-2 rounded-3  phoneNumber"><i class="fa-solid fa-phone"></i></div>
                                        <div><span style="font-size: 14px; color: #727171;">${usersList[index].phone}</span></div>
                                    </div>
                                </div>
                            </div>

                            <div class="my-3 d-flex gap-2 px-3">
                                <div class="py-1 px-2 rounded-3  email"><i class="fa-solid fa-envelope"></i></div>
                                <div><span style="font-size: 14px; color: #727171;">${usersList[index].email}</span></div>
                            </div>

                            <div class="my-3 d-flex gap-2 px-3">
                                <div class="py-1 px-2 rounded-3  location"><i class="fa-solid fa-location-dot"></i></div>
                                <div><span style="font-size: 14px; color: #727171;">${usersList[index].address}</span></div>
                            </div>
                            <div class="badge-info px-3">
                                <span class="badge py-2 px-3 text-bg-primary">${usersList[index].group}</span>
                            </div>

                            <div class="d-flex justify-content-between align-items-center mt-3 footer-curd p-3">
                                <div class="d-flex gap-2">
                                    <button class="border-0 py-1 px-2 rounded-3 phone"><a href="tel:"><i class="fa-solid fa-phone"></i></a></button>
                                    <button class="border-0 py-1 px-2 rounded-3 mail"><a href="mailto:"><i class="fa-solid fa-envelope"></i></a></button>
                                </div>
                                <div class="d-flex gap-3 edit-icon">
                                    ${usersList[index].fav? `<span onclick="changeFav(${index})" style="background-color: #FEF3C6" class="py-1 px-2 rounded-3 p-2  star"><i style="color:#FFB900" class="fa-solid fa-star"></i></i></span>`:`<span onclick="changeFav(${index})" class="py-1 px-2 rounded-3 p-2 star"><i class="fa-regular fa-star"></i></i></span>`}
                                    ${usersList[index].emergency?`<span onclick="changeEmergency(${index})" style="background-color: #FFE4E6"  class="py-1 px-2 rounded-3 p-2 heart"><i style="color: #FF2056" class="fa-solid fa-heart-pulse"></i></i></span>`:`<span onclick="changeEmergency(${index})" class="py-1 px-2 rounded-3 p-2 heart"><i class="fa-regular fa-heart"></i></i></span>`}
                                    <span onclick="updateContact(${index})" class="py-1 px-2 rounded-3 p-2 pen"><i class="fa-solid fa-pen"></i></span>
                                    <span onclick="DeleteContact(${index})" class="py-1 px-2 rounded-3 p-2 basket"><i class="fa-solid fa-trash"></i></span>
                                </div>
                            </div>
                        </div>
        
        `
        }
        
    }

    document.getElementById('addedContact').innerHTML = cartona;
}


//!  ==> validation Function

var globalPattern = {
    FullNameInput: /^[A-Za-z\s]{2,50}$/ ,
    PhoneNumberInput: /^(010|011|012|015)[0-9]{8}$/,
    EmailAddressInput: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
}

function validation(testInput) {
    var term = testInput.value;
    var pattern = globalPattern[testInput.id];
    var isMatched = pattern.test(term);
    if (isMatched) {
        testInput.nextElementSibling.classList.add('d-none');
        testInput.classList.remove('border-danger');

    } else {
        testInput.nextElementSibling.classList.remove('d-none');
        testInput.classList.add('border-danger');
        testInput.classList.remove('outline');
    }
}