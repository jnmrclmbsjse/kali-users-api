'use strict';


/**
 * Create a new account entity
 *
 * body AccountsRequest 
 * returns inline_response_201
 **/
exports.createAccount = function(body) {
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
 * Get account details
 *
 * id String 
 * returns AccountsResponse
 **/
exports.getAccount = function(id) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "id" : "507f1f77bcf86cd799439011"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Get list of accounts
 *
 * offset Integer The number of items to skip before starting to collect the result set (optional)
 * limit Integer The numbers of items to return (optional)
 * returns List
 **/
exports.getAccounts = function(offset,limit) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "id" : "507f1f77bcf86cd799439011"
}, {
  "id" : "507f1f77bcf86cd799439011"
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Update an account object
 *
 * body Accounts 
 * id String 
 * returns inline_response_201
 **/
exports.updateAccount = function(body,id) {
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

