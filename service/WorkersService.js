'use strict';


/**
 * Create a new worker entity
 *
 * body WorkersRequest 
 * returns inline_response_201
 **/
exports.createWorker = function(body) {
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
 * Get worker details
 *
 * id String 
 * returns WorkersResponse
 **/
exports.getWorker = function(id) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "id" : "507f1f77bcf86cd799439011",
  "account_id" : "507f1f77bcf86cd799439011"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Get list of workers
 *
 * offset Integer The number of items to skip before starting to collect the result set (optional)
 * limit Integer The numbers of items to return (optional)
 * returns List
 **/
exports.getWorkers = function(offset,limit) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = [ {
  "id" : "507f1f77bcf86cd799439011",
  "account_id" : "507f1f77bcf86cd799439011"
}, {
  "id" : "507f1f77bcf86cd799439011",
  "account_id" : "507f1f77bcf86cd799439011"
} ];
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Update a worker object
 *
 * body Workers 
 * id String 
 * returns inline_response_201
 **/
exports.updateWorker = function(body,id) {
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

