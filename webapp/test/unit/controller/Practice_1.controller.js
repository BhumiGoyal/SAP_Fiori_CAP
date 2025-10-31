/*global QUnit*/

sap.ui.define([
	"app01/controller/Practice_1.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Practice_1 Controller");

	QUnit.test("I should test the Practice_1 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
