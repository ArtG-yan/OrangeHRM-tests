import { locators, constants } from "../locators/loginPageLocators"
class LoginPage {
    open() {
        cy.visit(constants.url)
    }
    typeUsername(username) {
        cy.get(locators.usernameField).type(username)
    }
    typePassword(password) {
        cy.get(locators.passwordField).type(password)
    }
    clickLoginButton() {
        cy.get(locators.loginButton).click()
    }
    assertLogoIsVisible() {
        cy.get(locators.logo).should('exist').and('be.visible')
    }
    assertDashboardIsVisible() {
        cy.get(locators.dashboard).contains(constants.dashboardText).should('exist').and('be.visible')
    }
}
export default LoginPage
