const fs = require('fs');
   const path = './db.json';

       function readTodos() {
    const data = fs.readFileSync(path, 'utf8')
        return JSON.parse(data);
}
         function writeTodos(todos) {
    fs.writeFileSync(path, JSON.stringify(todos, null, 2))
}
module.exports = { readTodos, writeTodos }