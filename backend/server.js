require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/connect');
const authRoutes = require('./routes/auth.routes');
const employeRoutes = require('./routes/employe.routes');
const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/tickets', require('./routes/ticket.routes'));
app.use('/api/techniciens', require('./routes/technicien.routes'));
app.use('/api/employes', employeRoutes);
app.use('/api/auth', authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Serveur démarré sur le port ${process.env.PORT}`);
});