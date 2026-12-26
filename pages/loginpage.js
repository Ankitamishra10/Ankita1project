class Loginpage{
    constructor(page){
    this.page=page
    this.baseURL=process.env.BASE_URL


    //locators
    this.usernameInput= this.page.getByPlaceholder('Username');
    this.passwordInput= this.page.getByPlaceholder('Password');
    this.loginButton= this.page.getByRole('button',{name:'Login'})
    }

    async open(){
    console.log(`opening base URL: ${this.baseURL}`)
     await  this.page.goto(this.baseURL)
     console.log('landing page successfully opened')
    }

    async login(username,password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        // await page.getByPlaceholder('Username').fill(users.standardUser.username);
        // await page.getByPlaceholder('Password').fill(users.standardUser.password);
        // await page.getByRole('button',{name:'Login'}).click()
    }
}
module.exports = {Loginpage};