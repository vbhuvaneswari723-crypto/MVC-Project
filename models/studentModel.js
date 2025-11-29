const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '../data/students.json');

exports.readStudentsData = () => {
    try {
        const data = fs.readFileSync(dataFilePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.log('Error reading file:', err);
        return [];
    }
};
exports.writeStudentsData = (data) => {
    try {
        fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (err) {
        console.log('Error writing to file:', err);
    }
};


