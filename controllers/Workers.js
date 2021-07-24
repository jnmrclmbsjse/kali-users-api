'use strict';

var utils = require('../utils/writer.js');
var Workers = require('../service/WorkersService');

module.exports.createWorker = function createWorker (req, res, next, body) {
  Workers.createWorker(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getWorker = function getWorker (req, res, next, id) {
  Workers.getWorker(id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getWorkers = function getWorkers (req, res, next, offset, limit) {
  Workers.getWorkers(offset, limit)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.updateWorker = function updateWorker (req, res, next, body, id) {
  Workers.updateWorker(body, id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
