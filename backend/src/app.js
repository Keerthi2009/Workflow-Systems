// src/app.js
require('dotenv').config()
const express = require('express')
const { sequelize } = require('./models')
const cors = require('cors');

const authRoutes = require('./routes/auth.routes')
const workflowRoutes = require('./routes/workflow.routes')
const requestRoutes = require('./routes/request.routes')
const approvalRoutes = require('./routes/approval.routes')
const adminRoutes = require('./routes/admin.routes')

const app = express()
app.use(
  cors({
    origin: 'http://localhost:5173', // frontend URL
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/workflows', workflowRoutes)
app.use('/api/requests',requestRoutes)
app.use('/api/approvals',approvalRoutes)
app.use('/api/admin', adminRoutes);

sequelize.authenticate().then(() => {
  console.log('DB Connected')
})

app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
)
