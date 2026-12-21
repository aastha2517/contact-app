const $ = (id) => {
    return document.getElementById(id);
}

const urlParams = new URLSearchParams(window.location.search);
const contactId = Number(urlParams.get('id'));

let contacts = JSON.parse(localStorage.getItem("contactDetail"));

let contactObj = contacts.filter((contactsId) => contactsId.id === contactId);


$('detail-avatar').innerHTML = `${contactObj[0].first_name.split(" ")[0][0]}${contactObj[0].last_name.split(" ")[0][0]}`
$('detail-fullname').innerHTML = `${contactObj[0].first_name} ${contactObj[0].last_name}`;
$('detail-phone').innerHTML = `+91 ${contactObj[0].phone}`;
$('detail-alt-phone').innerHTML = `+91 ${contactObj[0].alternative_phone}`;
$('detail-email').innerHTML = contactObj[0].email;
$('detail-name').innerHTML = `${contactObj[0].first_name} ${contactObj[0].last_name}`;
$('detail-company').innerHTML = contactObj[0].company_name;
$('detail-job').innerHTML = contactObj[0].job_title;
