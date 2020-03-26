'use strict';
var cp = require('child_process'),
  url_to_open = 'http://localhost:4200/';
cp.spawn('C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe', ['-new-tab', url_to_open]);
console.log('Hello world');
