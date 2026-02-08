const express = require('express');
const fs = require('fs');
const unzipper = require('unzipper');
const path = require('path');
const DocumentFunctions = require('../models/documentModels');

const requiredFiles = ['passport.pdf', 'photo.jpg', 'visa_application.pdf'];

async function extractZip(zipPath, extractTo) {
    return new Promise((resolve,reject) => {
        fs.createReadStream(zipPath)
        .pipe(unzipper.Extract(({path : extractTo})))
        .on('close', resolve)
        .on('error', reject);
    })
}

async function uploadZip(req,res) {
    if(!req.file) {
        return res.status(400).json({message : 'No file uploaded'});
    }

    const zipPath = req.file.path;
    const extractTo = `uploads/${Date.now()}`;

    fs.mkdirSync(extractTo, {recursive : true});

    try {
        await extractZip(zipPath,extractTo);

        const extractedFiles = fs.readdirSync(extractTo);
        const extractedSet = new Set(extractedFiles.map(file => file.toLowerCase()));
        const missingFiles = requiredFiles.filter(file => !extractedSet.has(file.toLowerCase()))

        const newDocument = {
            id : Date.now(),
            folder : extractTo, extractedFiles, missingFiles,
            uploadDate : new Date(),
        }

        DocumentFunctions.create(newDocument);

        res.status(201).json({message : "Zip extracted successfully", extractedFiles, missingFiles});
    } catch (error) {
        res.status(500).json({message : error.message});
    }
}

function fetchDocuments(req,res) {
    res.json(DocumentFunctions.getDocuments());
}

module.exports = {fetchDocuments,uploadZip}