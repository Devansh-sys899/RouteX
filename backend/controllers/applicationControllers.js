const express = require('express');
const Application = require('../models/applicationModels');

function fetchApplications(req,res) {
    try {
        const application = Application.getAll();
        return res.json(application);
    } catch (error) {
        throw new Error('Error fetching the applications');
    }
}

function submitApplication(req,res) {
    try {
        const { name,email,passportNumber,visaType } = req.body;
        const document = req.file ? req.file.path : '';
        const newApplication = {
            id : Date.now(),
            name,
            email,
            passportNumber,
            visaType,
            document,
            status : "Pending" 
        };
    
        Application.create(newApplication);
        
        return res.status(201).json({message : 'Application has been submitted succcessfully'}) 
    } catch (error) {
        return res.status(500).json({message : error.message})
    }
}

module.exports = { fetchApplications,submitApplication };   