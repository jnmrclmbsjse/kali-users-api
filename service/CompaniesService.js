'use strict';


/**
 * Create a new company entity
 *
 * body Companies 
 * returns inline_response_201
 **/
exports.createCompany = function(body) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "status" : "success",
  "payload" : {
    "id" : "507f1f77bcf86cd799439011",
    "somedata" : "string"
  }
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Get list of companies
 *
 * offset Integer The number of items to skip before starting to collect the result set (optional)
 * limit Integer The numbers of items to return (optional)
 * returns List
 **/
exports.getCompanies = function(offset,limit) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "name" : "Kali",
  "email" : "info@kali.com"
}, {
  "name" : "Kali",
  "email" : "info@kali.com"
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Get company details
 *
 * id String 
 * returns Companies
 **/
exports.getCompany = function(id) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "name" : "Kali",
  "email" : "info@kali.com"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Update a company object
 *
 * body Companies 
 * id String 
 * returns inline_response_201
 **/
exports.updateCompany = function(body,id) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "status" : "success",
  "payload" : {
    "id" : "507f1f77bcf86cd799439011",
    "somedata" : "string"
  }
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}

