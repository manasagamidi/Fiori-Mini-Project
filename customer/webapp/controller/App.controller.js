sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, MessageToast, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("crm.controller.App", {

        onInit: function () {

            // Load JSON Dataset
            var oModel = new JSONModel("model/customerData.json");
            this.getView().setModel(oModel);

        },

        // ================= ADD CUSTOMER =================
        onAddCustomer: function () {

            var oView = this.getView();
            var oModel = oView.getModel();
            var aCustomers = oModel.getProperty("/Customers");

            // Get form values
            var name = oView.byId("nameInput").getValue();
            var email = oView.byId("emailInput").getValue();
            var phone = oView.byId("phoneInput").getValue();
            var address = oView.byId("addressInput").getValue();
            var city = oView.byId("cityInput").getValue();
            var country = oView.byId("countryInput").getValue();
            var type = oView.byId("typeSelect").getSelectedKey();
            var company = oView.byId("companyInput").getValue();

            // ===== Validation =====
            if (!name || !email || !phone) {
                MessageToast.show("Please fill mandatory fields");
                return;
            }

            if (!email.includes("@")) {
                MessageToast.show("Enter valid email");
                return;
            }

            if (phone.length < 10) {
                MessageToast.show("Phone must be 10 digits");
                return;
            }

            // ===== Auto Generate Customer ID =====
            var newID = "C" + (aCustomers.length + 1001);

            // ===== Create Customer Object =====
            var newCustomer = {
                CustomerID: newID,
                Name: name,
                Email: email,
                Phone: phone,
                Address: address,
                City: city,
                Country: country,
                CustomerType: type,
                CompanyName: company,
                CreatedOn: new Date().toISOString().split("T")[0]
            };

            // Add to model
            aCustomers.push(newCustomer);
            oModel.setProperty("/Customers", aCustomers);

            MessageToast.show("Customer Added Successfully");

            // ===== Clear Form =====
            oView.byId("nameInput").setValue("");
            oView.byId("emailInput").setValue("");
            oView.byId("phoneInput").setValue("");
            oView.byId("addressInput").setValue("");
            oView.byId("cityInput").setValue("");
            oView.byId("countryInput").setValue("");
            oView.byId("companyInput").setValue("");

        },

        // ================= DELETE CUSTOMER =================
        onDeleteCustomer: function (oEvent) {

            var oModel = this.getView().getModel();
            var aCustomers = oModel.getProperty("/Customers");

            var oItem = oEvent.getSource().getParent().getParent();
            var index = this.byId("customerTable").indexOfItem(oItem);

            aCustomers.splice(index, 1);
            oModel.setProperty("/Customers", aCustomers);

            MessageToast.show("Customer Deleted");

        },

        // ================= SEARCH CUSTOMER =================
        onSearchCustomer: function (oEvent) {

            var sQuery = oEvent.getParameter("newValue");
            var oTable = this.byId("customerTable");
            var oBinding = oTable.getBinding("items");

            if (!sQuery) {
                oBinding.filter([]);
                return;
            }

            var filters = [
                new Filter("Name", FilterOperator.Contains, sQuery),
                new Filter("Email", FilterOperator.Contains, sQuery),
                new Filter("City", FilterOperator.Contains, sQuery),
                new Filter("Country", FilterOperator.Contains, sQuery)
            ];

            var oFilter = new Filter({
                filters: filters,
                and: false
            });

            oBinding.filter(oFilter);
        }

    });
});
