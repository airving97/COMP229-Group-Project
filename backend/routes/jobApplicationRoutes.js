const express = require('express')
const {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/jobApplicationController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router()

router.use(protect)
router.get('/', getApplications)
router.post('/', createApplication)
router.put('/:id', updateApplication)
router.delete('/:id', deleteApplication)

module.exports = router
