const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./model/chat.js");
const methodOverride = require('method-override');
const ExpressError = require("./ExpressError.js");
const { errorMonitor } = require("events");

main().then(() => {
    console.log("connection succesfully");
})
    .catch(err => { console.log(err) });

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

// let chat1 = new Chat({
//     from: "Yug",
//     to: "Utsav",
//     msg: "send me your exam sheets",
//     date: new Date()
// });

// chat1.save().then((res) => {
//     console.log(res);
// });

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

let port = 3030;
app.listen(port, () => {
    console.log(`Your server is start now: ${port}`);
});

app.get("/", (req, res) => {
    res.send("Your request is working");
});


// index route
app.get("/chats", async (req, res) => {
    let chats = await Chat.find();
    res.render("index.ejs", { chats });
});

// new route 
app.get("/chats/new", (req, res, next) => {
    // throw new ExpressError(404,"Page not Found");
    res.render("new.ejs");
});

// create route
app.post("/chats", async (req, res, next) => {
    try {
        let { from, to, msg } = req.body;
        let newChat = new Chat({
            from: from,
            to: to,
            msg: msg,
            date: new Date(),
        });
        await newChat.save();
        res.redirect("/chats");
    }
    catch (err) {
        next(err);
    }
});

function wrapasync(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch((err) => console.log(err));
    }
}

//NEW show route
app.get("/chats/:id", wrapasync(async (req, res, next) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    if (!chat) {
        next(new ExpressError(404, "chat not found!"));
    }
    res.render("edit.ejs", { chat });
})
);

// edit route
app.get("/chats/:id/edit", wrapasync(async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
})
);

// updated route
app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    let updatedMsg = await Chat.findByIdAndUpdate(id,
        { msg: newMsg },
        { runValidators: true, new: true },
    );
    res.redirect("/chats");
});

// destroy route 
app.delete("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let deleteChat = await Chat.findByIdAndDelete(id);
    console.log(deleteChat);
    res.redirect("/chats");
});

const handleValidationErr = (err)=>{
    console.log("This is the validation error.please follow rules");
    console.dir(err.message);
    return err;
}
//error name find 
app.use((err,req,res,next)=>{
    console.log(err.name);
    if(err.name === "ValidationError"){
        err = handleValidationErr(err);
    }
    next(err);
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    let { status = 500, message = "Message Error Occured" } = err;
    res.status(status).send(message);
});
