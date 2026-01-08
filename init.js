const mongoose = require("mongoose");
const Chat = require("./model/chat.js");

main().then(()=>{
    console.log("connection succesfully");
})
.catch(err => {console.log(err)});

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

let chatInit = ([
  {
    from: "Utsav",
    to: "Yug",
    msg: "I'll send them tonight",
    date: new Date()
  },
  {
    from: "Yug",
    to: "Utsav",
    msg: "Don't forget bro!",
    date: new Date()
  },
  {
    from: "Utsav",
    to: "Yug",
    msg: "Sure, already scanned.",
    date: new Date()
  },
  {
    from: "Yug",
    to: "Utsav",
    msg: "Perfect. Thanks!",
    date: new Date()
  },
  {
    from: "Yug",
    to: "Riya",
    msg: "Hey! Are you coming to the seminar?",
    date: new Date()
  },
  {
    from: "Riya",
    to: "Yug",
    msg: "Yes, I’ll be there by 10 AM.",
    date: new Date()
  },
  {
    from: "Yug",
    to: "Riya",
    msg: "Okay, see you there!",
    date: new Date()
  }
]);

Chat.insertMany(chatInit);