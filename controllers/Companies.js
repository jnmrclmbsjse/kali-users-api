'use strict';

var utils = require('../utils/writer.js');
var Companies = require('../service/CompaniesService');

module.exports.createCompany = function createCompany (req, res, next, body) {
  Companies.createCompany(body)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getCompanies = function getCompanies (req, res, next, offset, limit) {
  Companies.getCompanies(offset, limit)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.getCompany = function getCompany (req, res, next, id) {
  Companies.getCompany(id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.updateCompany = function updateCompany (req, res, next, body, id) {
  Companies.updateCompany(body, id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};
