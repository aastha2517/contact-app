const $ = (id) => {
  return document.getElementById(id);
}

let contacts = JSON.parse(localStorage.getItem("contactDetail"));

let all_contacts = document.querySelector('#all-contacts');

let filterContacts;

let str = "";
const renderCard = (allContacts) => {
  str = "";
  allContacts.forEach((contact) => {
    str += `<tr data-id="${contact.id}" class = "contactCard">
                  <td>
                    <div class="contact-cell-name">
                      <div class="avatar avatar-md avatar-blue">${contact.first_name.split(" ")[0][0]}${contact.last_name.split(" ")[0][0]}</div>
                      <div class="contact-name-meta">
                        <a href="contact-details.html?id=${contact.id}" class="contact-primary-name">
                          ${contact.first_name}${" "}${contact.last_name}
                          </a>
                        
                        <span class="contact-sub-title">${contact.job_title} • ${contact.company_name}</span>
                      </div>
                    </div>
                  </td>
                  <td>+91 ${contact.phone}</td>
                  <td>${contact.email}</td>
                  <td>
                    <span class="${(contact.favorite)?'star-favorite':'star-outline'}" title="Starred Favorite" id="favorite-icon">
                      <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    </span></td>
                  <td>
                    <div class="table-actions">
                      <a href="contact-details.html?id=${contact.id}" class="btn btn-secondary btn-sm" title="View Profile">View</a>
                      <a href="edit-contact.html?id=${contact.id}" class="btn btn-neutral-outline btn-sm" title="Edit Contact">Edit</a>
                      <a href="#delete-1" class="btn btn-danger-outline btn-sm" title="Delete Contact">Delete</a>
                    </div>
                  </td>
                </tr>`
  });

  all_contacts.innerHTML = str;

}

renderCard(contacts);


// delete model

let reminderID = null;

all_contacts.addEventListener("click", (e) => {

  let delete_btn = e.target.closest('.btn-danger-outline[title = "Delete Contact"]');
  let contactCard = e.target.closest('.contactCard');

  reminderID = contactCard.dataset.id;

  let findObj = contacts.find(ele => {
    return reminderID == ele.id;
  })

  if (!delete_btn) {
    return;
  }

  let model_name_letter = document.getElementById('name-letter-model');
  model_name_letter.innerHTML = findObj.first_name.split(" ")[0][0] + findObj.last_name.split(" ")[0][0];

  let name_model = document.getElementById('name-model');
  name_model.innerHTML = `${findObj.first_name} ${findObj.last_name}`;

  let mobile_model = document.getElementById('mobile-model');
  mobile_model.innerHTML = `+91 ${findObj.phone}`;

})

let cancel_btn_model = document.getElementById('Cancel-btn-model');
let close_btn_model = document.getElementById('close-btn-model');

let cancel_close_btn = [close_btn_model, cancel_btn_model];

cancel_close_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    reminderID = null;
  })
})

let conform_btn = document.getElementById('conform-btn-model')

conform_btn.addEventListener("click", (e) => {
  contacts = contacts.filter((contact) => {
    return reminderID != contact.id;
  })

  localStorage.setItem("contactDetail", JSON.stringify(contacts));

  window.location.href = 'contacts.html';
})


// Favorite

let favContacts = JSON.parse(localStorage.getItem("FavoriteContacts"))||[];

all_contacts.addEventListener("click", (e) => {
  
  let favIcon = e.target.closest('#favorite-icon');

  if(!favIcon){
    return;
  }

  let favID = e.target.closest('.contactCard').dataset.id;

  let favContactIndex = favContacts.findIndex((contact)=>{
    return (contact.id) == favID;
  })

  let contactIndex = contacts.findIndex((contact)=>{
    return (contact.id) == favID;
  })


  if(favContactIndex != -1){ 

    favContacts = favContacts.filter((contact)=>{
      return contact.id != favID;
    })
    
    contacts[contactIndex].favorite = false;
    localStorage.setItem("contactDetail", JSON.stringify(contacts));
    renderCard(contacts)
    localStorage.setItem("FavoriteContacts", JSON.stringify(favContacts));
    return;

  }else{

    contacts[contactIndex].favorite = true;
    renderCard(contacts)
    favContacts.push(contacts[contactIndex])
    localStorage.setItem("contactDetail", JSON.stringify(contacts));
    localStorage.setItem("FavoriteContacts", JSON.stringify(favContacts));
    return
  }
  
  
})


