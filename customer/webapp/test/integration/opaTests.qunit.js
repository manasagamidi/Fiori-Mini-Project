/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/crm/customer/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
