const { When, Then,Given } = require('@cucumber/cucumber')


Given('hit the url {url}', async function (url) {
           // Write code here that turns the phrase above into concrete actions
           await page.goto('https://www.google.com');
         });

      When('page will be open', function () {
           // Write code here that turns the phrase above into concrete actions
           return 'pending';
         });   

       Then('verify title {string}', function (string) {
           // Write code here that turns the phrase above into concrete actions
           return 'pending';
        
        }); 
         