const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, 'data', 'documents.json');

if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([]), 'utf-8');  
}

function readData() {
    return JSON.parse(fs.readFileSync(dataFile, 'utf-8')); 
}

function writeDocument(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), 'utf-8');
}

const DocumentFunctions = {
    getDocuments: () => readData(),    
    create: (newDocument) => {
        const documents = readData();
        documents.push(newDocument);
        writeDocument(documents);
    }
};

module.exports = DocumentFunctions;
