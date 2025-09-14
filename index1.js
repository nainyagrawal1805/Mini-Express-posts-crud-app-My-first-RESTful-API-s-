const express= require("express");
const app=express();
 const port =8080;
 const path=require("path");

  app.set("view engine", "ejs");
  app.set("views",path.join(__dirname,"views"));
  app.use(express.static(path.join(__dirname, "public")));
  app.use(express.urlencoded({extended:true}));

  app.use(express.json());

  const methodOverride = require("method-override");
   app.use(methodOverride("_method"));




  const { v4: uuidv4 } = require('uuid');


  
  let posts =[

  {  
    id: uuidv4(),
    username:"nainyagr",
    content:"hey this is nainy",
  },

  {  
    id: uuidv4(),
    username:"ashishagr",
    content:"hey this is ashish",
  },

  { 
    id:uuidv4(),
    username:"nayanagr",
    content:"hey this is nayan",
  }

  ];


  app.get("/posts",(req,res)=>{
    posts = posts.map(p => ({...p, id: uuidv4()}));   
    // this above line creates unique id evrytime on refreshing
    res.render("index1.ejs", {posts});
  });

  app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
  });

  // ye get request bhejega form ko submit krte hi..
  // but hume after submit post request bhejni h

  app.post("/posts",(req,res)=>{
    // console.log(req.body);
    let id=uuidv4();
    let {username,content}=req.body;
    posts.push({id,username,content});
    // res.send("post request send");
    res.redirect("/posts");

    // ab ye by default get request hi bhejega and /posts mtlb apna upr vaala jisme hum index1.js ko render krva rhe
    // jaisehi humne push kr diya post ko...we will redirect it to shuru vaali get api (index1.ejs)

  });

  // ab hum jo username aur content fill kr rhe h we want ki vo hamare post vaale 
  // array me add ho jae to hum req.body se use access krke use post ke array me
  // push kr denge

  // ab hume do alag alag tabs kholne pd rhe h one for post req send(new.ejs) and other
  // index1.ejs bhi..to ab hume sab path ko aise krna pdega ki vo sath ho jae



  app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("post",{post});
    // res.send("yes");
  });


  app.patch("/posts/:id", (req,res)=>{
    let {id}=req.params;
    let post=posts.find((p) =>id===p.id);
    let newCon=req.body.content;
    post.content=newCon;
     res.redirect("/posts");
  });


  app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
        let post=posts.find((p) =>id===p.id);

    res.render("edit",{post});

  });

  app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
   posts= posts.filter((p) => id!==p.id);
  //  res.send("done");
   
    res.redirect("/posts");
  });
  


  app.listen(port,()=>{
    console.log("port is listening :8080");
  });