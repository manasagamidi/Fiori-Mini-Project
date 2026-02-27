sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/base/Log"
], function (UIComponent, JSONModel, Log) {
    "use strict";

    return UIComponent.extend("com.crm.customer.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            // Create JSON Model
            var oModel = new JSONModel();

            // Load Local Dataset
            var sPath = sap.ui.require.toUrl("com/crm/customer/model/customerData.json");

            oModel.loadData(sPath, null, true);

            // Error Handling
            oModel.attachRequestFailed(function () {
                Log.error("❌ Failed to load customerData.json. Check file path: webapp/model/");
            });

            // Set Model to App
            this.setModel(oModel);

            // Initialize Router
            this.getRouter().initialize();
        }
    });
});
