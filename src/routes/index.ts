const expressRouter = require('express');
const router = expressRouter.Router();
const authRoutes = require('./auth.routes');

router.get('/', (req:any, res:any) => res.send('Bienvenido al backend de este proyecto!'));
router.use('/auth', authRoutes);


module.exports = router;