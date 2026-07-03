sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "com/studentapp/studentapp/model/models"
], function (UIComponent, JSONModel, models) {
    "use strict";

    return UIComponent.extend("com.studentapp.studentapp.Component", {

        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init: function () {

            // Call base component
            UIComponent.prototype.init.apply(this, arguments);

            // Device Model
            this.setModel(models.createDeviceModel(), "device");

            // Student Model
           var oStudentModel = new JSONModel();
           oStudentModel.loadData(sap.ui.require.toUrl("com/studentapp/studentapp/model/studentmodel.json"));
           this.setModel(oStudentModel);

            // Initialize Router
            this.getRouter().initialize();
        }

    });
});