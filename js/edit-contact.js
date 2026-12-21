const $ = (id) => {
    return document.getElementById(id);
}

let contactUrl = new URLSearchParams(window.location.search);
let contactId = Number(contactUrl.get('id'));

let formControl = $('contact-form');
let contacts = JSON.parse(localStorage.getItem("contactDetail"));

let index = contacts.findIndex((contactsId) => contactsId.id === contactId);

let firstName = $('first-name');
let lastName = $('last-name');
let phone = $('phone');
let alt_phone = $('alt-phone');
let email = $('email');
let company = $('company');
let job_title = $('job-title');

firstName.value = contacts[index].first_name;
lastName.value = contacts[index].last_name;
phone.value = contacts[index].phone;
alt_phone.value = contacts[index].alternative_phone;
email.value = contacts[index].email;
company.value = contacts[index].company_name;
job_title.value = contacts[index].job_title;


const validation = (fname, lname, phone, alt_phone, email, company, job) => {

    // First Name validation

    fname = fname.trim();

    if (fname == "") {
        $('first-name').classList.add("validation-border-danger");
        $('fname-error-msg').classList.add("validation-msg-danger");
        $('fname-error-msg').textContent = "First name is required..";
        return 0;
    }

    if (fname.length <= 2) {
        $('first-name').classList.add("validation-border-danger");
        $('fname-error-msg').classList.add("validation-msg-danger");
        $('fname-error-msg').textContent = "First name must be more than 2 characters..";
        return 0;
    }

    if (!/^[A-Za-z]+$/.test(fname)) {
        $('first-name').classList.add("validation-border-danger");
        $('fname-error-msg').classList.add("validation-msg-danger");
        $('fname-error-msg').textContent = "First name only contain characters..";
        return 0;
    }

    $('fname-error-msg').classList.remove("validation-msg-danger");
    $('first-name').classList.add("validation-border-success");
    $('fname-error-msg').textContent = "";

    // Last Name Validation

    lname = lname.trim();

    if (lname == "") {
        $('last-name').classList.add("validation-border-danger");
        $('lname-error-msg').classList.add("validation-msg-danger");
        $('lname-error-msg').textContent = "Last name is required..";
        return 0;
    }

    if (lname.length <= 2) {
        $('last-name').classList.add("validation-border-danger");
        $('lname-error-msg').textContent = "Last name must be more than 2 characters..";
        $('lname-error-msg').classList.add("validation-msg-danger");
        return 0;
    }

    if (!/^[A-Za-z]+$/.test(lname)) {
        $('last-name').classList.add("validation-border-danger");
        $('lname-error-msg').classList.add("validation-msg-danger");
        $('lname-error-msg').textContent = "Last name only contain characters..";
        return 0;
    }

    $('last-name').classList.remove("validation-border-danger");
    $('last-name').classList.add("validation-border-success");
    $('lname-error-msg').textContent = "";

    // Mobile number validation

    phone = phone.trim();

    if (phone == "") {
        $('phone').classList.add("validation-border-danger");
        $('phone-error-msg').classList.add("validation-msg-danger");
        $('phone-error-msg').textContent = "Mobile number is required..";
        return 0;
    }

    if (phone.length != 10) {
        $('phone').classList.add("validation-border-danger");
        $('phone-error-msg').textContent = "Mobile number must be 10 digits..";
        $('phone-error-msg').classList.add("validation-msg-danger");
        return 0;
    }

    $('phone').classList.remove("validation-border-danger");
    $('phone').classList.add("validation-border-success");
    $('phone-error-msg').textContent = "";

    // Alternative number Validation

    alt_phone = alt_phone.trim();

    if (alt_phone.length != 10 && alt_phone != "") {
        $('alt-phone').classList.add("validation-border-danger");
        $('alt-phone-error-msg').textContent = "Mobile number must be 10 digits..";
        $('alt-phone-error-msg').classList.add("validation-msg-danger");
        return 0;
    }

    $('alt-phone').classList.remove("validation-border-danger");
    $('alt-phone').classList.add("validation-border-success");
    $('alt-phone-error-msg').textContent = "";

    // Email validation

    email = email.trim();


    if (email == "") {
        $('email').classList.add("validation-border-danger");
        $('email-error-msg').textContent = "email is requied";
        $('email-error-msg').classList.add("validation-msg-danger");
        return 0;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        $('email').classList.add("validation-border-danger");
        $('email-error-msg').textContent = "please enter valid email..";
        $('email-error-msg').classList.add("validation-msg-danger");
        return 0;
    }

    $('email').classList.remove("validation-border-danger");
    $('email').classList.add("validation-border-success");
    $('email-error-msg').textContent = "";

    // Company name Validation


    if (company.trim() == "") {
        $('company').classList.add("validation-border-danger");
        $('company-error-msg').classList.add("validation-msg-danger");
        $('company-error-msg').textContent = "Company name is required..";
        return 0;
    }

    if (company.trim().length <= 2) {
        $('company').classList.add("validation-border-danger");
        $('company-error-msg').textContent = "Company name must be more than 2 characters..";
        $('company-error-msg').classList.add("validation-msg-danger");
        return 0;
    }

    if (!/^[a-zA-Z]+( [a-zA-Z]+)*$/.test(company)) {
        $('company').classList.add("validation-border-danger");
        $('company-error-msg').classList.add("validation-msg-danger");
        $('company-error-msg').textContent = "Company name only contain characters and spaces..";
        return 0;
    }

    $('company').classList.remove("validation-border-danger");
    $('company').classList.add("validation-border-success");
    $('company-error-msg').textContent = "";

    // Job Title Validation

    job = job.trim();

    if (job == "") {
        $('job-title').classList.add("validation-border-danger");
        $('job-error-msg').classList.add("validation-msg-danger");
        $('job-error-msg').textContent = "Job title is required..";
        return 0;
    }

    if (job.length < 3) {
        $('job-title').classList.add("validation-border-danger");
        $('job-error-msg').textContent = "Job title name must be more than 2 characters..";
        $('job-error-msg').classList.add("validation-msg-danger");
        return 0;
    }

    if (!/^[A-Za-z]+$/.test(job)) {
        $('job-title').classList.add("validation-border-danger");
        $('job-error-msg').classList.add("validation-msg-danger");
        $('job-error-msg').textContent = "Last name only contain characters..";
        return 0;
    }

    $('job-title').classList.remove("validation-border-danger");
    $('job-title').classList.add("validation-border-success");
    $('job-error-msg').textContent = "";
}


const formValidation = (e) =>{

    e.preventDefault();
    let error_return = validation(firstName.value, lastName.value, phone.value, alt_phone.value, email.value, company.value, job_title.value);

    if (error_return === 0) {
        return;
    }

    let contactObj = {
        id : contactId,
        first_name: firstName.value,
        last_name: lastName.value,
        phone : phone.value,
        alternative_phone: alt_phone.value,
        email : email.value,
        company_name: company.value,
        job_title : job_title.value,
    }

    contacts[index]=contactObj;
    localStorage.setItem("contactDetail", JSON.stringify(contacts))

}

formControl.addEventListener("submit", formValidation);
$('edit-btn').addEventListener("click",() =>{
    window.location.href = 'contacts.html'
})