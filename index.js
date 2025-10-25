import e from "express";
const app = e();

app.use(e.json());

let task = [
  {
    id: 1,
    title: "Homework",
    status: "Yes",
  },
];

// to send the data from client side
app.post("/addtask", (req, res, next) => {
  task = [...task, req.body];
  res.send("Added Successfully");
  next();
});
// to get the data at the route when client is accessing it
app.get("/addtask", (req, res, next) => {
  console.log(task);
  res.send("Fetch Successfully");
  next();
});
// to update the data
app.put("/addtask", (req, res, next) => {
  for (let i = 0; i < task.length; i++) {
    if (task[i].id == req.body.id) {
      task[i].title = req.body.title;
      task[i].status = req.body.status;
    }
  }
  task = [...task];
  res.send(task);
});
// To delete the data
app.delete("/addtask", (req, res, next) => {
  task = task.filter((el) => {
    if (el.id != req.body.id) {
      return el;
    }
  });
  task = [...task];
  res.send(task);
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
