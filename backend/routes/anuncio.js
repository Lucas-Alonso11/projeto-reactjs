const express = require('express');
const anuncioController = require('../controllers/anuncioController');

const router = express.Router();
router.get('/', anuncioController.listar)

module.exports=router;