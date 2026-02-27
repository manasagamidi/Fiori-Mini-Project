sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function(UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("project1.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {

            UIComponent.prototype.init.apply(this, arguments);

            let data = {
                customers: JSON.parse(localStorage.getItem("customers")) || [],
                newCustomer: {
                    name: "",
                    email: "",
                    phone: "",
                    company: "",
                    status: "Draft",
                    emailVerified: false,
                    otpVerified: false
                }
            };

            let model = new JSONModel(data);

            this.setModel(model);

            this.getRouter().initialize();

        }

    });
});