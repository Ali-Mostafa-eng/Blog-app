import express from "express";
import bodyParser from "body-parser";
const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let posts = [];

app.get("/", (req, res) => {
  res.render("index.ejs", { posts: posts });
});

app.post("/add-post", (req, res) => {
  const title = req.body.title;
  const content = req.body.content;
  const id = Date.now();
  posts.push({ id, title, content });
  res.redirect("/");
});

app.post("/delete-post", (req, res) => {
  const id = parseInt(req.body.id);
  posts = posts.filter((post) => post.id !== id);
  res.redirect("/");
});

app.post("/edit-post", (req, res) => {
  const id = parseInt(req.body.id);
  const title = req.body.title;
  const content = req.body.content;
  const post = posts.find((post) => post.id == id);
  if (post) {
    post.title = title;
    post.content = content;
  }
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
