sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("app01.controller.dashboard", {
        onInit() {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("RouteDashboard").attachPatternMatched(this._onObjectMatched,this);
            // initialize model/
            var oUserModel = new sap.ui.model.json.JSONModel();
            this.getView().setModel(oUserModel,"oUserModel");
        },
         _onObjectMatched: function(oEvent){
            var user_name = oEvent.getParameter("arguments").name;
            var user_pass = oEvent.getParameter("arguments").pass;
            var oUserModel = this.getView().getModel("oUserModel");
            oUserModel.setProperty("/username",user_name);
            oUserModel.setProperty("/password",user_pass);
        },
        logoutButton: function(){
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            
            oRouter.navTo("RoutePractice_1");
        }
    });
});