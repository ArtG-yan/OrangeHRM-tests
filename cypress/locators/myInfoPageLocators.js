const locators = {
    firstnameField: '[name=firstName]',
    lastnameField: '[name=lastName]',
    saveButton: '[class*=orangehrm-form-hint]+button.oxd-button',
    successMessage: '.oxd-toast-content--success p:nth-of-type(2)',
    profileName: '.oxd-userdropdown-name'
}
const constants = {
    buttonName: 'My Info'
}
const names = {
    firstname: 'Arthur',
    lastname: 'Ghamboyan',
    userName: 'Arthur Ghamboyan'
}
export{locators, constants, names}