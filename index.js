const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());
let notes = [
  {
    id: "1",
    name: "HTML is easy",
    number: "123",
  },
  {
    id: "2",
    name: "Browser can execute only JavaScript",
    number: "123123213",
  },
  {
    id: "3",
    name: "GET and POST are the most important methods of HTTP protocol",
    number: "34534534",
  },
];

app.get("/", (req, resp) => {
  resp.send("hola");
});

app.get("/api/notes", (request, response) => {
  response.json(notes);
});

app.get("/api/notes/:id", (request, response) => {
  const id = Number(request.params.id);
  const note = notes.find((note) => {
    console.log(note.id, typeof note.id, id, typeof id, note.id === id);
    return note.id === id;
  });
  if (note) {
    response.json(note);
  } else {
    response.status(404).end();
  }
});
app.delete("/api/notes/:id", (request, response) => {
  const id = Number(request.params.id);
  notes = notes.filter((note) => note.id !== id);

  response.status(204).end();
});
app.post("/api/notes", (request, response) => {
  const note = request.body;
  console.log(note);
  response.json(note);
});
const PORT = 3001;
app.listen(PORT, () => console.log("hola mundo en el puerto 3001"));
