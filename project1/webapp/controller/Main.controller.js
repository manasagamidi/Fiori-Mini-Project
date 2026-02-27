sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/ValueState"
], function (Controller, MessageToast, ValueState) {

    "use strict";

    return Controller.extend("project1.controller.Main", {

        // validation flags
        emailValid: false,
        phoneValid: false,
        otpVerified: false,
        generatedOTP: null,


        // --------- LOAD EMAILJS (FIX FOR emailjs not defined) ----------
        loadEmailJS: function () {
            return new Promise((resolve, reject) => {

                if (window.emailjs) {
                    resolve();
                    return;
                }

                var script = document.createElement("script");
                script.src = "https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js";

                script.onload = function () {
                    emailjs.init("DIH73N6XbkP-8_zT4");   // <-- PUT YOUR PUBLIC KEY HERE
                    resolve();
                };

                script.onerror = reject;
                document.head.appendChild(script);
            });
        },


        // EMAIL VALIDATION
        onEmailChange: function (oEvent) {

            let email = oEvent.getParameter("value");
            let input = this.byId("emailInput");

            let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;

            if (emailRegex.test(email)) {
                input.setValueState(ValueState.Success);
                input.setValueStateText("Valid Email");
                this.emailValid = true;
            } else {
                input.setValueState(ValueState.Error);
                input.setValueStateText("Enter valid email");
                this.emailValid = false;
                this.otpVerified = false;
            }
        },


        // MOBILE VALIDATION
        onPhoneChange: function (oEvent) {

            let phone = oEvent.getParameter("value");
            let input = this.byId("phoneInput");

            let phoneRegex = /^[6-9]\d{9}$/;

            if (phoneRegex.test(phone)) {
                input.setValueState(ValueState.Success);
                input.setValueStateText("Valid Mobile Number");
                this.phoneValid = true;
            } else {
                input.setValueState(ValueState.Error);
                input.setValueStateText("Enter valid 10-digit mobile number");
                this.phoneValid = false;
            }
        },


        // --------- SEND OTP VIA EMAIL (FIXED) ----------
        onSendOTP: function () {

            let userEmail = this.byId("emailInput").getValue();

            if (!userEmail) {
                MessageToast.show("Enter email first");
                return;
            }

            // Generate OTP
            this.generatedOTP = Math.floor(1000 + Math.random() * 9000);
            this.otpVerified = false;

            // Load EmailJS first (fix)
            this.loadEmailJS().then(() => {

                emailjs.send("service_jbb7b1m", "template_pr409tc", {
                    to_email: userEmail,        // FIXED variable
                    otp_code: this.generatedOTP
                })
                .then(() => {
                    MessageToast.show("OTP sent to " + userEmail);
                })
                .catch((error) => {
                    console.error(error);
                    MessageToast.show("Failed to send OTP");
                });

            }).catch(() => {
                MessageToast.show("EmailJS failed to load");
            });
        },


        // VERIFY OTP (unchanged)
        onVerifyOTP: function () {

            let enteredOTP = this.byId("otpInput").getValue();
            let input = this.byId("otpInput");

            if (!enteredOTP) {
                input.setValueState(ValueState.Error);
                input.setValueStateText("Enter OTP");
                return;
            }

            if (enteredOTP == this.generatedOTP) {
                input.setValueState(ValueState.Success);
                input.setValueStateText("OTP Verified");
                this.otpVerified = true;
                MessageToast.show("OTP Verified Successfully");
            } else {
                input.setValueState(ValueState.Error);
                input.setValueStateText("Invalid OTP");
                this.otpVerified = false;
                MessageToast.show("Incorrect OTP");
            }
        },


        // SUBMIT CUSTOMER (unchanged)
        onSubmit: function () {

            let model = this.getView().getModel();
            let customer = model.getProperty("/newCustomer");

            if (!customer.name || customer.name.trim() === "") {
                MessageToast.show("Enter Customer Name");
                return;
            }

            if (!this.emailValid) {
                MessageToast.show("Enter valid Email");
                return;
            }

            if (!this.phoneValid) {
                MessageToast.show("Enter valid Mobile Number");
                return;
            }

            if (!this.otpVerified) {
                MessageToast.show("Verify OTP first");
                return;
            }

            customer.status = "Submitted";

            let customers = model.getProperty("/customers");
            customers.push({ ...customer });

            model.setProperty("/customers", customers);
            localStorage.setItem("customers", JSON.stringify(customers));

            model.setProperty("/newCustomer", {
                name: "",
                email: "",
                phone: "",
                company: "",
                status: "Draft"
            });

            this.byId("emailInput").setValueState(ValueState.None);
            this.byId("phoneInput").setValueState(ValueState.None);
            this.byId("otpInput").setValue("");
            this.byId("otpInput").setValueState(ValueState.None);

            this.emailValid = false;
            this.phoneValid = false;
            this.otpVerified = false;
            this.generatedOTP = null;

            MessageToast.show("Customer Onboarded Successfully");
        },


        // NAVIGATION
        onViewStatus: function () {
            this.getOwnerComponent().getRouter().navTo("status");
        }

    });
});