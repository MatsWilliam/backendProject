let users = [
  { id: 1, name: "Anna" },
  { id: 2, name: "Erik" }
];

function getAllUsers(req, res) {
  res.json(users);
}

function createUser(req, res) {
  if (!req.body.name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const newUser = {
    id: users.length + 1,
    name: req.body.name
  };
  users.push(newUser);
  res.status(201).json(newUser);
}

// Exportera som ett objekt
export default { getAllUsers, createUser };
