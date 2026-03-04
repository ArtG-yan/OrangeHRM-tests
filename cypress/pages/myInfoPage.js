import { locators, constants, names } from "../locators/myInfoPageLocators"
class MyInfoPage {
    clickMyInfoButton() {
        cy.contains(constants.buttonName).click()
    }
    typeFirstName(firstname) {
        cy.get(locators.firstnameField).clear().type(firstname)
    }
    typeLastName(lastname) {
        cy.get(locators.lastnameField).clear().type(lastname)
    }
    clickSaveButton() {
        cy.get(locators.saveButton).click()
    }
    assertSuccessMessage() {
        cy.get(locators.successMessage).should('exist').and('be.visible')
    }
    assertProfileName() {
        cy.reload()
        cy.get(locators.profileName).should('exist').and('contain.text', names.userName)
    }
}
export default MyInfoPage
