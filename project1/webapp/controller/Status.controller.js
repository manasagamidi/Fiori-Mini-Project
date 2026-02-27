sap.ui.define([
"sap/ui/core/mvc/Controller"
], function(Controller){

return Controller.extend("project1.controller.Status", {

onBack: function(){

this.getOwnerComponent()
.getRouter()
.navTo("main");

},

statusColor: function(status){

switch(status){

case "Submitted":
return "Success";

case "Pending":
return "Warning";

case "Rejected":
return "Error";

default:
return "None";

}

}

});

});