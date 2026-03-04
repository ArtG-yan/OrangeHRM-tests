import LoginPage from "../pages/loginPage"
import { constants } from "../locators/loginPageLocators"
describe('Tests login functionality', () => {
    const loginPage = new LoginPage()   
  it('Test login with valid credentials', () => {
    loginPage.open()
    loginPage.typeUsername(constants.username)
    loginPage.typePassword(constants.password)
    loginPage.clickLoginButton()
    loginPage.assertLogoIsVisible()
    loginPage.assertDashboardIsVisible()
  })
})        