import LoginPage from "../pages/loginPage"
import MyInfoPage from "../pages/myInfoPage"
import { constants } from "../locators/loginPageLocators"
import { names } from "../locators/myInfoPageLocators" 
describe('Tests edit personal details functionality', () => {
  const loginPage = new LoginPage()
  const myInfoPage = new MyInfoPage()
  beforeEach(() => {
    loginPage.open()
     loginPage.typeUsername(constants.username)
     loginPage.typePassword(constants.password)
     loginPage.clickLoginButton()
     myInfoPage.clickMyInfoButton()
  })  
  it('Test edit first and last name', () => {
     myInfoPage.typeFirstName(names.firstname)
     myInfoPage.typeLastName(names.lastname)
     myInfoPage.clickSaveButton()
     myInfoPage.assertSuccessMessage()
     myInfoPage.assertProfileName()
  })
})

