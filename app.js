const express = require('express');
const app = express();
const todoRoutes = require('./src/kafka/routes/todo');
require('./src/kafka/consumer'); // start kafka consumer

app.use(express.json());
app.use('/todos', todoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
