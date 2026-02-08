const fs = require('fs');
const path = require('path')
const filepath = path.join(__dirname, 'data', 'application.json')

function getApplications() {
    if(!fs.existsSync(filepath)) return [];
    return JSON.parse(fs.readFileSync(filepath));
}

function writeApplication(data) {
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

const Application = {
    getAll: () => getApplications(),
    create: (newApplication) => {
        const applications = getApplications();
        applications.push(newApplication);
        writeApplication(applications);
        return newApplication;
    }  
}

module.exports = Application;
 


