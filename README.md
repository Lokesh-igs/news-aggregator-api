Step:1
 npm install

 Step:2
  Have to add dummy api key in .env file for new api 
  website :https://newsapi.org/docs
  removed my key due to security purpose

  for jwt already provided dummy key so that will work as it is.

  Step:3
   Run using this command : node src/server.js


 Steps to test using post man
 
 1.Register api 

   Method:POST
   URL:http://localhost:3000/api/auth/register
   Body:{"email":"test@mail.com","password":"123456"}
   Response:{
    "message": "User registered"
    }

2.Login api

    Method:Post
    URL:http://localhost:3000/api/auth/login
    Body:{
    "email": "test@mail.com",
    "password": "123456"
    }
    Response:{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RAbWFpbC5jb20iLCJpYXQiOjE3Njg4MzE0NDcsImV4cCI6MTc2ODgzNTA0N30.EX20WN6Mfd8z4wqan0BIFc8AZFLSp0yrcxew9QWz5xQ"
    }

 3.set preference api to set preference category for the particular user,
    have to provide valid token from login api in the header section.

    Method:Post
    URL:http://localhost:3000/api/news/preferences
    Header : Authorization:Bearer 
    Body: {
            "preferences": [
                "technology",
                "sports"
            ]
            }
    Response:{
            "message": "Preferences updated"
            }   

4. To get all the news.
    have to provide valid token from login api in the header section.
    Method:get
    URL:http://localhost:3000/api/news
    Header : Authorization:Bearer 







 