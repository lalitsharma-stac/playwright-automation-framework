Feature: ecommerce validation 

  Scenario: hit the google site  
  Given hit the url "https://www.google.com"
    When page will be open
    Then verify title "Google"
