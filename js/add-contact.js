const $ = (id) => {
    return document.getElementById(id);
}

let formControl = $('contact-form');

// Validations 

const validation = (fname, lname, phone, alt_phone, email, company, job) => {

    // First Name validation

    fname = fname.trim();

    if (fname == "") {
        $('first-name').classList.add("validation-border-danger");
        $('fname-error-msg').classList.add("validation-msg-danger");
        $('fname-error-msg').textContent = "First name is required..";
        return 0;
    }

    if(fname.length <= 2) {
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

// form Validation

const formValidation = (submit) => {

    submit.preventDefault();
    let firstName = $('first-name').value;
    let lastName = $('last-name').value;
    let phone = $('phone').value;
    let alt_phone = $('alt-phone').value;
    let email = $('email').value;
    let company = $('company').value;
    let job_title = $('job-title').value;


    let error_return = validation(firstName, lastName, phone, alt_phone, email, company, job_title);

    if (error_return === 0) {
        return;
    }

    let contactObj = {
        id : Date.now(),
        first_name: firstName,
        last_name: lastName,
        phone,
        alternative_phone: alt_phone,
        email,
        company_name: company,
        job_title,
        favorite : false
    }


    contactsArray.push(contactObj);


    localStorage.setItem("contactDetail", JSON.stringify(contactsArray));

    if (!formControl.reset()) {
        $('first-name').classList.remove("validation-border-success");
        $('last-name').classList.remove("validation-border-success");
        $('phone').classList.remove("validation-border-success");
        $('alt-phone').classList.remove("validation-border-success");
        $('email').classList.remove("validation-border-success");
        $('company').classList.remove("validation-border-success");
        $('job-title').classList.remove("validation-border-success");
    }

}

let contactsArray = JSON.parse(localStorage.getItem("contactDetail")) || [];

// Events

formControl.addEventListener("submit", formValidation);

$('first-name').addEventListener("focus", () => {
    $('first-name').classList.remove("validation-border-danger");
})


