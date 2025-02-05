const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

router.get('/activities', activityController.getActivities);

router.post('/activities', activityController.createActivity);

router.put('/activities/:id', activityController.updateActivity);

router.delete('/activities/:id', activityController.deleteActivity);

router.get('/activities/user/:id', activityController.getActivitiesPerUser);

router.get('/activities/:id', activityController.getActivityById);

module.exports = router;