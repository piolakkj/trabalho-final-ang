import express from 'express';

const api = express();

// C reate
// R ead
// U pdate
// D elete

let last_update = 1;
let users = [
    { id: 1, name: "Luidi Augusto", age: 18, email: "luidi@gmail.com" },
    { id: 2, name: "João Silva", age: 25, email: "joao@gmail.com" },
];

api.use(express.json()); 

// buscar usuarios (read)
api.get('/users', (req, res) => {
    res.status(200).json(users);
})

api.post('/users/cadastrar', (req, res) => {
    // dete ter: id, nome e email.
    const {nome, email} = req.body;
    
    const userTemp = {
        id: last_update++,
        name: nome,
        email: email,
    }

    if (!nome || !email) {
         res.status(400).json({ error: "Nome e email são obrigatórios." });
         return;
    } 

    users.push(userTemp);
    res.status(201).json({ message: "Usuário cadastrado com sucesso!" });
})

api.listen(9090, () => {
    console.log("Servidor rodando na porta 9090");
});