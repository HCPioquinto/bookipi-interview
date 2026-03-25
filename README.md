# Quiz Builder / Player


## Start the App

- Make sure you are on  Node 20 or higher
- run npm install
- copy the .env.example and rename the copy to .env
- make sure the backend is running (instructions ommitted as code for backend is not here)
- run npm run dev


FOR BUILDING
go to baseurl/builder/quiz route to see the Builder Dashboard

FOR QUIZ PLAYING
go to baseurl to see all the existing quizzes that are Published and ready to play.



## ARCHITECTURAL DECISIONS 

Used Tanstack Start
PROS
- The Decision to use it outside of "out of curiousity" is that I want to use Vite to be able to develop as fast as possible as Vite is still faster compared to Next's Turbopack
- Since this is an SPA, it was easier to push out code as I don't need to declare use client or use server directives as opposed to the recent NextJS build.
- Typesafety in routes

CONS
- trade-off is that it has some small learning curve but it doesn't differ that much with NextJS

Routes and Pages components
- I realized after working for 4 different codebases that it is a better option to have a separate the Page Component from the Routing Library. In this architecture, if there will be a need to move to a different library that uses a different routing style (e.g. migrating this codebase to next js), the core functions won't be that big of a problem since the Pages are Decoupled from the Route thus making the Page Component stand on it's own without depending on the Route.

Tailwind
- This is my go to styling. One of the reasons is that it's more coherent and easier to memorize the syntax of it vs bootstrap. The neat thing is that it purges unused css making it lighter 
- Cons is that it will make your component more intimidating looking due to a lengthy classname. Also prettier won't work properly for this.

Code 
- Most components have separated "useLogic" hook as to differentiate the View of the component and it's handling and logic. This is to prevent a lot of scrolling. When dealing with errors, I can easily check if the View is the problem or the Logic behind it is the problem.

UseQueryWrapper
- Used a useQueryWrapper as I have done on my previous project to make it easier for me to do fetching data as it makes more sense to me to have the queryWrapper be on the same style as Axios. Didn't use axios for now as fetch does the job perfectly anyway.
- No useMutation wrapper as I am not yet familiar or quite unsure as well on how to execute the useMutations. Most of these can be handled by a simple fetch as well and I don't think I need a feature from the "useMutation" to handle the POST, PATCH or DELETE Calls.


## ANTI CHEAT SUMMARY
A lightweight anti cheat and it just listens for global 
events such as 
Clipboard events: where I can listen for copy, cut and paste events.
VisibilityChange: Identifier if the user left the tab 
Window blur / focus : Identifier if the user is outside the current browser window.





