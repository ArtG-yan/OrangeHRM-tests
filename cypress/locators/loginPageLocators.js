const locators = {
    usernameField: 'input[name=username]',
    passwordField: 'input[type=password]',
    loginButton: 'button[type=submit]',
    logo: '.oxd-brand-banner',
    dashboard: 'h6.oxd-text'

}
const constants = {
    url: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    username: 'Admin',
    password: 'admin123',
    dashboardText: 'Dashboard'
}
export {locators, constants}
