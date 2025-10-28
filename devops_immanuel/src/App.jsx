import React from "react";

function App(){
/*
data = [{
  "type": "general",
  "setup": "What is the least spoken language in the world?",
  "punchline": "Sign Language",
  "id": 247
},
{
  "type": "general",
  "setup": "Why do pirates not know the alphabet?",
  "punchline": "They always get stuck at \"C\".",
  "id": 349
},
{
  "type":"general",
  "setup":"hello ?",
   "punchline": "What u speak hello means what ? ",
   "id":350
}] */
return (
  <>
     <h1>Joke App</h1>
     <br></br>
     <input name="text" placeholder="Enter the joke" /> <button>Submit</button>
     <br></br>
     <p>
      { "Why do pirates not know the alphabet?" }
     </p>
     <p>{ "Sign Language"} </p>

     <p>{"why does private does not know the alphabet"}</p>
     <p>{"They always get stuck at \"C\"."}</p>
     <p>{"create a joke app using raect https://official-joke-api.appspot.com/random_joke the app display new jokes coreectly "}</p>
  </>
)

}
export default App;
