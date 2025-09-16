const chai = require('chai')
const sinon = require('sinon')
global.expect = chai.expect

// Create a simple global window object for browser-like environment
global.window = global;
global.document = {};

// Load the source code
const fs = require('fs')
const path = require('path')
const src = fs.readFileSync(path.resolve(__dirname, '..', 'index.js'), 'utf-8')

// Execute the source code in global scope
const vm = require('vm');
const context = vm.createContext(global);
vm.runInContext(src, context);

// Make sure all variables and functions are available on window object
global.window.customerName = global.customerName;
global.window.bestCustomer = global.bestCustomer;
global.window.leastFavoriteCustomer = global.leastFavoriteCustomer;
global.window.upperCaseCustomerName = global.upperCaseCustomerName;
global.window.setBestCustomer = global.setBestCustomer;
global.window.overwriteBestCustomer = global.overwriteBestCustomer;
global.window.changeLeastFavoriteCustomer = global.changeLeastFavoriteCustomer;