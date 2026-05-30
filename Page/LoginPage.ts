import { Page, Locator ,expect} from '@playwright/test';

//class is a blueprint. Which is used to create object. It defines properties (class variables) and functionalities (methods). Page Object is a specific application of this concept where every webpage is written as a class
export class LoginPage {
  private page:Page
  private emailInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private browseEvent:Locator;

  constructor(page:Page){
    this.page=page
    this.emailInput=page.locator("#email")
    this.passwordInput=page.locator("#password")
    this.loginButton=page.locator("#login-btn")
    this.browseEvent=page.locator("span:has-text('Browse Events →')")
  }
 
  async navigate(): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/login');
  }
  async login(){
    await this.emailInput.fill("prasannarao.leo@gmail.com")
    await this.passwordInput.fill("Dvithi@123456")
    await this.loginButton.click()
    await expect(this.browseEvent).toBeVisible()
  }
}

