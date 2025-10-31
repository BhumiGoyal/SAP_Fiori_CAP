sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("app01.controller.Practice_1", {
        onInit: function() {
        },
        loginButton: function(){
            let username= this.getView().byId("_IDGenInput1").getValue();
            let password= this.getView().byId("_IDGenInput2").getValue();
            if(username === '' || password == ''){
                MessageBox.error("Invalid Username/Password");
            }
            // else{
            //     let oModel = this.getView().getModel();
            //     oModel.read("/Employees",{
            //         filters: [
            //             new sap.ui.model.Filter("Firstname",sap.ui.model.FilterOperator.EQ, username),
            //             new sap.ui.model.Filter("Extension",sap.ui.model.FilterOperator.EQ, password)
            //         ],
            //         success: function(oData){
            //             MessageBox.success("Correct Credentials")
            //         }    
            //     })
            // }
            // alert("Username :"+username+"\nPassword :"+password);
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("RouteDashboard", {name: username, pass: password});
        },
        profile_dropdown: function(){
            alert("hi");
        }
    });
});