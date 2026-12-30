// Exercise 5: Demonstrating Node Modules, Buffers, Streams, and File System (fs)
const fs = require('fs');
const path = require('path');
const { formatStudentSummary } = require('./modules/studentHelper');

const dataDir = path.join(__dirname, 'data');
const logFile = path.join(dataDir, 'students-log.txt');
const copiedFile = path.join(dataDir, 'students-log-copy.txt');

console.log('=== 1. Custom Node Module ===');
const sampleStudent = { studentId: 101, studentName: 'Aarav Sharma', department: 'CSE', marks: 92 };
console.log(formatStudentSummary(sampleStudent));

console.log('\n=== 2. Buffers ===');
const buf = Buffer.from('Wipro TalentNext Node.js Buffer Demo', 'utf-8');
console.log('Buffer bytes:', buf);
console.log('Buffer length:', buf.length, 'bytes');
console.log('Decoded UTF-8:', buf.toString('utf-8'));

console.log('\n=== 3. File System (fs) ===');
fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(
  logFile,
  '101,Aarav Sharma,CSE,92\n102,Priya Nair,ECE,88\n103,Rohan Verma,IT,81\n',
  'utf-8'
);
const content = fs.readFileSync(logFile, 'utf-8');
console.log('Written & read back from data/students-log.txt:\n' + content.trim());

console.log('\n=== 4. Streams (Readable -> Writable pipe) ===');
const readStream = fs.createReadStream(logFile, { encoding: 'utf-8' });
const writeStream = fs.createWriteStream(copiedFile);

readStream.on('data', (chunk) => {
  console.log(`Stream chunk received (${chunk.length} chars)`);
});

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Stream copy completed -> data/students-log-copy.txt');
});
